import {
  Animated,
  PanResponder,
  type GestureResponderEvent,
  type PanResponderCallbacks,
  type PanResponderGestureState,
} from 'react-native';

import { createZoomController } from '../zoomController';
import type { Point } from '../zoomMath';

const IMAGE = { width: 200, height: 400 };
const VIEWPORT = { width: 400, height: 800 };
const CENTER = { x: 200, y: 400 };
const PINCH = [
  { x: 150, y: 400 },
  { x: 250, y: 400 },
];
const WIDE_PINCH = [
  { x: 100, y: 400 },
  { x: 300, y: 400 },
];

const spring = jest.spyOn(Animated, 'spring');
const create = jest.spyOn(PanResponder, 'create');
const now = jest.spyOn(Date, 'now');

beforeEach(() => {
  now.mockReturnValue(1000);
  spring.mockImplementation((value, { toValue }) => {
    const target = toValue as number;
    return {
      start: () => (value as Animated.Value).setValue(target),
      stop: jest.fn(),
      reset: jest.fn(),
    } as unknown as Animated.CompositeAnimation;
  });
});

const toEvent = (points: Point[], released = points[0] ?? CENTER) => {
  const toTouch = ({ x, y }: Point) => ({ locationX: x, locationY: y });
  return {
    nativeEvent: { ...toTouch(released), touches: points.map(toTouch) },
  } as unknown as GestureResponderEvent;
};

function setup(image = IMAGE, isMeasured = true) {
  const zoom = createZoomController(image);
  const callbacks = create.mock.calls.at(-1)?.[0] as PanResponderCallbacks;
  const detach = zoom.attach();
  if (isMeasured) {
    zoom.setViewport(VIEWPORT);
  }
  const fire = (
    name: keyof PanResponderCallbacks,
    event: GestureResponderEvent,
    dx = 0,
  ) => callbacks[name]?.(event, { dx, dy: 0 } as PanResponderGestureState);

  return {
    zoom,
    detach,
    fire,
    grant: (...points: Point[]) => fire('onPanResponderGrant', toEvent(points)),
    start: (...points: Point[]) => fire('onPanResponderStart', toEvent(points)),
    move: (...points: Point[]) => fire('onPanResponderMove', toEvent(points)),
    lift: (...points: Point[]) =>
      fire('onPanResponderEnd', toEvent(points, CENTER)),
    release: (point = CENTER, dx = 0) =>
      fire('onPanResponderRelease', toEvent([], point), dx),
    read: () => {
      const { scale, x, y } = zoom.values;
      return [scale, x, y].map(value =>
        (value as unknown as { __getValue(): number }).__getValue(),
      );
    },
  };
}

type Setup = ReturnType<typeof setup>;

function doubleTap({ grant, release }: Setup, point = CENTER) {
  [0, 1].forEach(() => {
    grant(point);
    release(point);
  });
}

describe('zoomController', () => {
  it('claims touches', () => {
    const { fire } = setup();
    expect(fire('onStartShouldSetPanResponder', toEvent([CENTER]))).toBe(true);
    expect(fire('onMoveShouldSetPanResponder', toEvent([CENTER]))).toBe(true);
  });

  it('zooms with two fingers and stops at the largest scale', () => {
    const page = setup();
    page.grant(...PINCH);
    page.move(...WIDE_PINCH);
    expect(page.read()).toEqual([2, 0, 0]);
    page.move({ x: -900, y: 400 }, { x: 1300, y: 400 });
    expect(page.read()[0]).toBe(5);
  });

  it('pans a zoomed page and stops at its edges', () => {
    const page = setup();
    doubleTap(page);
    expect(page.read()).toEqual([2.5, 0, 0]);
    page.grant(CENTER);
    page.move({ x: 250, y: 380 });
    expect(page.read()).toEqual([2.5, 50, -20]);
    page.move({ x: 2000, y: 380 });
    expect(page.read()[1]).toBe(300);
  });

  it('does not pan at the smallest scale', () => {
    const page = setup();
    page.grant(CENTER);
    page.move({ x: 300, y: 500 });
    expect(page.read()).toEqual([1, 0, 0]);
  });

  it('does not jump when a finger joins or leaves', () => {
    const page = setup();
    page.grant(PINCH[0]);
    page.start(...PINCH);
    page.move(...WIDE_PINCH);
    page.lift(WIDE_PINCH[1]);
    page.move(WIDE_PINCH[1]);
    expect(page.read()).toEqual([2, 0, 0]);
    page.move(...PINCH);
    expect(page.read()).toEqual([2, 0, 0]);
  });

  it('resets on a second double tap', () => {
    const page = setup();
    doubleTap(page);
    doubleTap(page);
    expect(page.read()).toEqual([1, 0, 0]);
  });

  it('needs two quick taps in the same place', () => {
    const page = setup();
    page.grant(CENTER);
    page.release();
    now.mockReturnValue(1500);
    page.grant(CENTER);
    page.release();
    page.grant({ x: 20, y: 20 });
    page.release({ x: 20, y: 20 });
    expect(page.read()[0]).toBe(1);
  });

  it('does not count a pinch or a drag as a tap', () => {
    const page = setup();
    page.grant(CENTER);
    page.release();
    page.grant(...PINCH);
    page.release();
    page.grant(CENTER);
    page.release(CENTER, 40);
    page.grant(CENTER);
    page.release();
    expect(page.read()[0]).toBe(1);
  });

  it('settles when the gesture is taken away', () => {
    const page = setup();
    page.grant(...PINCH);
    page.move(...WIDE_PINCH);
    page.fire('onPanResponderTerminate', toEvent([]));
    expect(spring).toHaveBeenCalled();
    expect(page.read()).toEqual([2, 0, 0]);
  });

  it('stays inside the page after a rotation', () => {
    const page = setup();
    doubleTap(page, { x: 0, y: 0 });
    expect(page.read()).toEqual([2.5, 300, 600]);
    page.zoom.setViewport({ width: 800, height: 400 });
    expect(page.read()).toEqual([2.5, 0, 300]);
  });

  it.each([
    ['an unmeasured viewport', IMAGE, false],
    ['an image without a size', { width: 0, height: 0 }, true],
  ])('ignores gestures with %s', (_, image, isMeasured) => {
    const page = setup(image, isMeasured);
    page.grant(...PINCH);
    page.move(...WIDE_PINCH);
    page.release();
    page.fire('onPanResponderTerminate', toEvent([]));
    expect(page.read()).toEqual([1, 0, 0]);
  });

  it('skips the spring when motion is reduced', () => {
    const page = setup();
    spring.mockClear();
    page.zoom.setReduceMotion(true);
    doubleTap(page);
    expect(spring).not.toHaveBeenCalled();
    expect(page.read()[0]).toBe(2.5);
  });

  it('stops listening once detached', () => {
    const { zoom, detach } = setup();
    const remove = jest.spyOn(zoom.values.scale, 'removeListener');
    detach();
    expect(remove).toHaveBeenCalledTimes(1);
  });
});
