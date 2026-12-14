import type React from 'react';

/** A CSS mask from SVG shapes drawn on a w by h board. Blur softens every edge. */
export const svgMask = (w: number, h: number, shapes: string, blur = 0): React.CSSProperties => {
  const soft = blur > 0.05;
  const filter = soft ? `<filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${blur.toFixed(2)}"/></filter>` : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${filter}<g fill="#fff"${soft ? ' filter="url(#b)"' : ''}>${shapes}</g></svg>`;
  const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return { maskImage: url, WebkitMaskImage: url, maskSize: '100% 100%', WebkitMaskSize: '100% 100%', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' };
};

export type Point = [number, number];

/** The part of a w by h frame on the near side of a line through (px, py) with normal (nx, ny). */
export const clipFrame = (w: number, h: number, px: number, py: number, nx: number, ny: number): Point[] => {
  const corners: Point[] = [[0, 0], [w, 0], [w, h], [0, h]];
  const side = ([x, y]: Point) => (x - px) * nx + (y - py) * ny;
  const out: Point[] = [];
  corners.forEach((a, i) => {
    const b = corners[(i + 1) % 4];
    const sa = side(a);
    const sb = side(b);
    if (sa <= 0) out.push(a);
    if (sa <= 0 !== sb <= 0) {
      const k = sa / (sa - sb);
      out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
    }
  });
  return out;
};

/** Points as a CSS clip-path polygon in pixels. */
export const polygon = (points: Point[]) => (points.length < 3 ? 'polygon(0 0, 0 0, 0 0)' : `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`);

/** The part of a convex polygon on the near side of a line through (px, py) with normal (nx, ny). */
export const clipPolygon = (points: Point[], px: number, py: number, nx: number, ny: number): Point[] => {
  const side = ([x, y]: Point) => (x - px) * nx + (y - py) * ny;
  const out: Point[] = [];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const sa = side(a);
    const sb = side(b);
    if (sa <= 0) out.push(a);
    if (sa <= 0 !== sb <= 0) {
      const k = sa / (sa - sb);
      out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
    }
  });
  return out;
};
