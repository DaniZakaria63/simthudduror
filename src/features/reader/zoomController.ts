import {
  Animated,
  PanResponder,
  type GestureResponderEvent,
  type NativeTouchEvent,
} from 'react-native';

import {
  clampTransform,
  distance,
  IDENTITY,
  midpoint,
  toggleZoom,
  zoomAround,
  type Point,
  type Size,
  type Transform,
} from './zoomMath';

type Gesture = {
  fingers: number;
  focal: Point;
  spread: number;
  start: Transform;
};

const AXES = ['scale', 'x', 'y'] as const;
const TAP_SLOP = 8;
const DOUBLE_TAP_MS = 260;
const DOUBLE_TAP_SLOP = 32;
const SPRING = {
  damping: 18,
  stiffness: 180,
  mass: 0.9,
  useNativeDriver: true,
};

export function createZoomController(image: Size) {
  const values = {
    scale: new Animated.Value(IDENTITY.scale),
    x: new Animated.Value(IDENTITY.x),
    y: new Animated.Value(IDENTITY.y),
  };
  let viewport: Size = { width: 0, height: 0 };
  let current = IDENTITY;
  let gesture: Gesture | null = null;
  let isMultiTouch = false;
  let lastTap: { point: Point; time: number } | null = null;
  let reduceMotion = false;

  const isReady = () => image.width > 0 && viewport.width > 0;
  const fit = (transform: Transform) =>
    clampTransform(transform, image, viewport);

  const commit = (transform: Transform) => {
    current = transform;
    AXES.forEach(axis => values[axis].setValue(transform[axis]));
  };

  const settle = (transform: Transform) => {
    if (reduceMotion) {
      commit(transform);
      return;
    }
    Animated.parallel(
      AXES.map(axis =>
        Animated.spring(values[axis], { ...SPRING, toValue: transform[axis] }),
      ),
    ).start();
  };

  const begin = ({ nativeEvent: { touches } }: GestureResponderEvent) => {
    isMultiTouch = isMultiTouch || touches.length > 1;
    gesture =
      touches.length > 0 ? { ...measure(touches), start: current } : null;
  };

  const move = (event: GestureResponderEvent) => {
    const { touches } = event.nativeEvent;
    if (!isReady() || touches.length === 0) {
      return;
    }
    const now = measure(touches);
    if (gesture?.fingers !== now.fingers) {
      begin(event);
      return;
    }
    const { start, focal, spread } = gesture;
    const targetScale = (start.scale * now.spread) / spread;
    commit(fit(zoomAround(start, focal, now.focal, targetScale, viewport)));
  };

  const tap = (point: Point) => {
    const time = Date.now();
    const isDoubleTap =
      lastTap !== null &&
      time - lastTap.time <= DOUBLE_TAP_MS &&
      distance(lastTap.point, point) <= DOUBLE_TAP_SLOP;
    lastTap = isDoubleTap ? null : { point, time };
    settle(fit(isDoubleTap ? toggleZoom(current, point, viewport) : current));
  };

  const { panHandlers } = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: event => {
      isMultiTouch = false;
      AXES.forEach(axis => values[axis].stopAnimation());
      begin(event);
    },
    onPanResponderStart: begin,
    onPanResponderMove: move,
    onPanResponderEnd: begin,
    onPanResponderRelease: ({ nativeEvent }, { dx, dy }) => {
      if (!isReady()) {
        return;
      }
      if (!isMultiTouch && Math.hypot(dx, dy) <= TAP_SLOP) {
        tap(toPoint(nativeEvent));
        return;
      }
      lastTap = null;
      settle(fit(current));
    },
    onPanResponderTerminate: () => {
      if (isReady()) {
        settle(fit(current));
      }
    },
  });

  return {
    values,
    panHandlers,

    setViewport(next: Size) {
      viewport = next;
      if (isReady()) {
        commit(fit(current));
      }
    },

    setReduceMotion(enabled: boolean) {
      reduceMotion = enabled;
    },

    attach() {
      const listeners = AXES.map(axis =>
        values[axis].addListener(({ value }) => {
          current = { ...current, [axis]: value };
        }),
      );
      return () =>
        AXES.forEach((axis, index) => {
          values[axis].stopAnimation();
          values[axis].removeListener(listeners[index]);
        });
    },
  };
}

function toPoint({ locationX, locationY }: NativeTouchEvent): Point {
  return { x: locationX, y: locationY };
}

function measure([first, second]: readonly NativeTouchEvent[]) {
  const a = toPoint(first);
  if (!second) {
    return { fingers: 1, focal: a, spread: 1 };
  }
  const b = toPoint(second);
  return {
    fingers: 2,
    focal: midpoint(a, b),
    spread: Math.max(distance(a, b), 1),
  };
}
