export type Point = { x: number; y: number };

/** "12, 40" entries as points. Entries that are not two numbers are dropped. */
export const parsePoints = (entries: string[]): Point[] =>
  entries
    .map((entry) => entry.split(',').map((part) => Number(part.trim())))
    .filter((pair) => pair.length === 2 && pair.every((n) => Number.isFinite(n)))
    .map(([x, y]) => ({ x, y }));

/** Numbers from a list of text entries. */
export const parseNumbers = (entries: string[]): number[] => entries.map((entry) => Number(entry.trim())).filter((n) => Number.isFinite(n));

const cubic = (a: Point, b: Point, c: Point, d: Point, t: number, tension: number): Point => {
  const k = tension / 2;
  const m1 = { x: (c.x - a.x) * k, y: (c.y - a.y) * k };
  const m2 = { x: (d.x - b.x) * k, y: (d.y - b.y) * k };
  const t2 = t * t;
  const t3 = t2 * t;
  const h1 = 2 * t3 - 3 * t2 + 1;
  const h2 = t3 - 2 * t2 + t;
  const h3 = -2 * t3 + 3 * t2;
  const h4 = t3 - t2;
  return { x: h1 * b.x + h2 * m1.x + h3 * c.x + h4 * m2.x, y: h1 * b.y + h2 * m1.y + h3 * c.y + h4 * m2.y };
};

/** A smooth line through the points as evenly spaced samples. smoothing 0 keeps straight legs. */
export const sampleRoute = (points: Point[], smoothing: number, perLeg = 24): Point[] => {
  if (points.length < 2) return points;
  const raw: Point[] = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[Math.max(0, i - 1)];
    const b = points[i];
    const c = points[i + 1];
    const d = points[Math.min(points.length - 1, i + 2)];
    for (let s = 0; s < perLeg; s += 1) raw.push(cubic(a, b, c, d, s / perLeg, smoothing * 2));
  }
  raw.push(points[points.length - 1]);
  const lengths = [0];
  for (let i = 1; i < raw.length; i += 1) lengths.push(lengths[i - 1] + Math.hypot(raw[i].x - raw[i - 1].x, raw[i].y - raw[i - 1].y));
  const total = lengths[lengths.length - 1] || 1;
  const count = raw.length;
  const even: Point[] = [];
  let j = 1;
  for (let i = 0; i < count; i += 1) {
    const want = (i / (count - 1)) * total;
    while (j < raw.length - 1 && lengths[j] < want) j += 1;
    const span = lengths[j] - lengths[j - 1] || 1;
    const t = (want - lengths[j - 1]) / span;
    even.push({ x: raw[j - 1].x + (raw[j].x - raw[j - 1].x) * t, y: raw[j - 1].y + (raw[j].y - raw[j - 1].y) * t });
  }
  return even;
};

/** The point and heading (degrees) at a share of the route from 0 to 1. */
export const pointAt = (route: Point[], share: number): Point & { angle: number } => {
  if (!route.length) return { x: 0, y: 0, angle: 0 };
  if (route.length === 1) return { ...route[0], angle: 0 };
  const at = Math.max(0, Math.min(1, share)) * (route.length - 1);
  const i = Math.min(route.length - 2, Math.floor(at));
  const t = at - i;
  const a = route[i];
  const b = route[i + 1];
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, angle: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI };
};

/** The route as an SVG path. */
export const routePath = (route: Point[]) => route.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ');
