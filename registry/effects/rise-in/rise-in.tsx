import React from 'react';
import { z } from 'zod';
import { EntranceBox, entranceIn, useEntranceExit } from '../../lib/entrance';
import { mix, progress, useFrame30, useUnit, zEasing } from '../../lib/motion';

export const riseInSchema = z.object({
  delay: z.number().min(0).max(300),
  duration: z.number().min(1).max(60),
  distance: z.number().min(-400).max(400),
  easing: zEasing,
  fadeFrom: z.number().min(0).max(1),
  from: z.enum(["bottom", "top", "left", "right"]),
  mask: z.boolean(),
  stagger: z.number().min(0).max(30),
  order: z.enum(["forward", "reverse", "center", "edge"]),
  spring: z.enum(['smooth', 'snappy', 'bouncy']),
  exit: z.boolean(),
  exitInFrames: z.number().min(0).max(120),
  exitAtInFrames: z.number().min(0).max(1800),
  exitTravel: z.number().min(0).max(2),
  exitDirection: z.enum(['reverse', 'continue']),
  block: z.boolean(),
});

export type RiseInProps = z.infer<typeof riseInSchema>;

export const riseInDefaults: RiseInProps = {
  delay: 6,
  duration: 8,
  distance: 62,
  easing: 'easeOutQuart',
  fadeFrom: 1,
  from: 'bottom',
  mask: false,
  stagger: 0,
  order: 'forward',
  spring: 'smooth',
  exit: false,
  exitInFrames: 0,
  exitAtInFrames: 0,
  exitTravel: 0.6,
  exitDirection: 'reverse',
  block: false,
};

export const RiseIn: React.FC<RiseInProps & { children?: React.ReactNode }> = ({ children, ...p }) => {
  const frame = useFrame30();
  const u = useUnit();
  const { out, travel, side } = useEntranceExit(p, p.duration);
  const across = p.from === 'left' || p.from === 'right';
  const way = p.from === 'top' || p.from === 'left' ? -1 : 1;
  const style = (delay: number): React.CSSProperties => {
    const t = entranceIn(p.spring, frame, delay, p.duration, progress(frame, delay, p.duration, p.easing));
    const shift = (1 - t + travel * side) * p.distance * u * way;
    return { transform: across ? `translateX(${shift}px)` : `translateY(${shift}px)`, opacity: frame >= delay ? mix(p.fadeFrom, 1, progress(frame, delay, p.duration)) * (1 - out) : 0 };
  };
  const items = React.Children.toArray(children);
  const n = items.length;
  const rank = (i: number) => (p.order === 'reverse' ? n - 1 - i : p.order === 'center' ? Math.abs(i - (n - 1) / 2) : p.order === 'edge' ? Math.min(i, n - 1 - i) : i);
  const first = Math.min(...items.map((_, i) => rank(i)));
  const split = p.stagger > 0 && n > 1;
  return (
    <EntranceBox block={p.block} style={{ overflow: p.mask ? 'hidden' : undefined, ...(split ? null : style(p.delay)) }}>
      {split
        ? items.map((child, i) => (
            <EntranceBox key={i} block={p.block} style={style(p.delay + (rank(i) - first) * p.stagger)}>
              {child}
            </EntranceBox>
          ))
        : children}
    </EntranceBox>
  );
};
