export type Point = { x: number; y: number };
export type Size = { width: number; height: number };
export type Transform = Point & { scale: number };

export const MIN_SCALE = 1;
export const MAX_SCALE = 5;
export const DOUBLE_TAP_SCALE = 2.5;
export const IDENTITY: Transform = { scale: MIN_SCALE, x: 0, y: 0 };

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const distance = (a: Point, b: Point) =>
  Math.hypot(b.x - a.x, b.y - a.y);

export const midpoint = (a: Point, b: Point): Point => ({
  x: (a.x + b.x) / 2,
  y: (a.y + b.y) / 2,
});

export function fitContain(image: Size, viewport: Size): Size {
  const ratio = Math.min(
    viewport.width / image.width,
    viewport.height / image.height,
  );
  return { width: image.width * ratio, height: image.height * ratio };
}

export function clampTransform(
  transform: Transform,
  image: Size,
  viewport: Size,
): Transform {
  const scale = clamp(transform.scale, MIN_SCALE, MAX_SCALE);
  const fitted = fitContain(image, viewport);
  const maxX = Math.max(0, (fitted.width * scale - viewport.width) / 2);
  const maxY = Math.max(0, (fitted.height * scale - viewport.height) / 2);
  return {
    scale,
    x: clamp(transform.x, -maxX, maxX),
    y: clamp(transform.y, -maxY, maxY),
  };
}

export function zoomAround(
  start: Transform,
  from: Point,
  to: Point,
  targetScale: number,
  viewport: Size,
): Transform {
  const scale = clamp(targetScale, MIN_SCALE, MAX_SCALE);
  const ratio = scale / start.scale;
  const centerX = viewport.width / 2;
  const centerY = viewport.height / 2;
  return {
    scale,
    x: to.x - centerX - ratio * (from.x - centerX - start.x),
    y: to.y - centerY - ratio * (from.y - centerY - start.y),
  };
}

export function toggleZoom(
  current: Transform,
  tap: Point,
  viewport: Size,
): Transform {
  const isZoomed = current.scale > MIN_SCALE + 0.01;
  return isZoomed
    ? IDENTITY
    : zoomAround(IDENTITY, tap, tap, DOUBLE_TAP_SCALE, viewport);
}
