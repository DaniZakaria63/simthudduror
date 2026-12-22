import {
  clampTransform,
  fitContain,
  IDENTITY,
  toggleZoom,
  zoomAround,
} from '../zoomMath';

const VIEWPORT = { width: 400, height: 800 };
const PORTRAIT = { width: 200, height: 400 };
const CENTER = { x: 200, y: 400 };

describe('zoomMath', () => {
  it('fits an image inside the viewport', () => {
    expect(fitContain({ width: 400, height: 200 }, VIEWPORT)).toEqual({
      width: 400,
      height: 200,
    });
    expect(fitContain(PORTRAIT, VIEWPORT)).toEqual(VIEWPORT);
  });

  it('clamps scale and translation to the image edges', () => {
    expect(
      clampTransform({ scale: 2, x: 999, y: -999 }, PORTRAIT, VIEWPORT),
    ).toEqual({ scale: 2, x: 200, y: -400 });
    expect(
      clampTransform({ scale: 9, x: 0, y: 0 }, PORTRAIT, VIEWPORT).scale,
    ).toBe(5);
  });

  it('keeps a letterboxed axis centred', () => {
    const wide = { width: 400, height: 200 };
    expect(clampTransform({ scale: 2, x: 50, y: 300 }, wide, VIEWPORT)).toEqual(
      { scale: 2, x: 50, y: 0 },
    );
  });

  it('keeps the content under the fingers while zooming', () => {
    const focal = { x: 100, y: 200 };
    const next = zoomAround(IDENTITY, focal, focal, 2, VIEWPORT);
    expect(next).toEqual({ scale: 2, x: 100, y: 200 });
    expect((focal.x - CENTER.x - next.x) / next.scale).toBe(focal.x - CENTER.x);
  });

  it('follows the finger when the scale does not change', () => {
    const start = { scale: 2, x: 10, y: 20 };
    expect(zoomAround(start, CENTER, { x: 230, y: 390 }, 2, VIEWPORT)).toEqual({
      scale: 2,
      x: 40,
      y: 10,
    });
  });

  it('toggles between fitted and zoomed', () => {
    expect(toggleZoom(IDENTITY, CENTER, VIEWPORT).scale).toBe(2.5);
    expect(toggleZoom({ scale: 3, x: 5, y: 5 }, CENTER, VIEWPORT)).toEqual(
      IDENTITY,
    );
  });
});
