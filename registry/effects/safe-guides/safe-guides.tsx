import React from 'react';
import { AbsoluteFill, getRemotionEnvironment } from 'remotion';
import { z } from 'zod';
import { FONT } from '../../lib/fonts';
import { useUnit } from '../../lib/motion';
import { withAlpha } from '../../lib/number';

export const safeGuidesSchema = z.object({
  preset: z.enum(['all', 'tiktok', 'reels', 'shorts']),
  mode: z.enum(['zones', 'outline']),
  showLabels: z.boolean(),
  includeInRender: z.boolean(),
  opacity: z.number().min(0.05).max(1),
  color: z.string(),
});

export type SafeGuidesProps = z.infer<typeof safeGuidesSchema>;

export const safeGuidesDefaults: SafeGuidesProps = {
  preset: 'all',
  mode: 'zones',
  showLabels: true,
  includeInRender: false,
  opacity: 0.5,
  color: '#ff4d7d',
};

type Margins = { top: number; bottom: number; left: number; right: number };

// Typical interface margins as a percent of a 9:16 frame.
const PRESETS: Record<'tiktok' | 'reels' | 'shorts', Margins> = {
  tiktok: { top: 7, bottom: 19, left: 3, right: 13 },
  reels: { top: 11, bottom: 17, left: 3, right: 11 },
  shorts: { top: 8, bottom: 20, left: 3, right: 11 },
};

const marginsOf = (preset: SafeGuidesProps['preset']): Margins => {
  if (preset !== 'all') return PRESETS[preset];
  const all = Object.values(PRESETS);
  const most = (key: keyof Margins) => Math.max(...all.map((m) => m[key]));
  return { top: most('top'), bottom: most('bottom'), left: most('left'), right: most('right') };
};

export const SafeGuides: React.FC<SafeGuidesProps> = (p) => {
  const u = useUnit();
  if (getRemotionEnvironment().isRendering && !p.includeInRender) return null;
  const m = marginsOf(p.preset);
  const fill = p.mode === 'zones' ? withAlpha(p.color, p.opacity * 0.55) : 'transparent';
  const hatch = p.mode === 'zones' ? `repeating-linear-gradient(135deg, ${withAlpha(p.color, p.opacity * 0.5)} 0 ${6 * u}px, transparent ${6 * u}px ${22 * u}px)` : undefined;
  const zone = (style: React.CSSProperties, label: string) => (
    <div style={{ position: 'absolute', background: fill, backgroundImage: hatch, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style }}>
      {p.showLabels ? <span style={{ font: `700 ${26 * u}px/1.15 ${FONT}`, color: '#ffffff', background: withAlpha(p.color, 0.92), padding: `${7 * u}px ${12 * u}px`, borderRadius: 8 * u, textAlign: 'center', whiteSpace: 'pre' }}>{label}</span> : null}
    </div>
  );
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {zone({ left: 0, right: 0, top: 0, height: `${m.top}%` }, 'Top bar')}
      {zone({ left: 0, right: 0, bottom: 0, height: `${m.bottom}%` }, 'Caption and buttons')}
      {zone({ right: 0, width: `${m.right}%`, top: `${m.top}%`, bottom: `${m.bottom}%` }, 'Side\nbuttons')}
      {zone({ left: 0, width: `${m.left}%`, top: `${m.top}%`, bottom: `${m.bottom}%` }, '')}
      <div style={{ position: 'absolute', left: `${m.left}%`, right: `${m.right}%`, top: `${m.top}%`, bottom: `${m.bottom}%`, border: `${3 * u}px dashed ${withAlpha(p.color, Math.min(1, p.opacity + 0.4))}`, borderRadius: 14 * u }}>
        {p.showLabels ? <span style={{ position: 'absolute', left: 14 * u, top: 14 * u, font: `700 ${26 * u}px/1 ${FONT}`, color: '#ffffff', background: withAlpha(p.color, 0.92), padding: `${7 * u}px ${12 * u}px`, borderRadius: 8 * u }}>Safe area</span> : null}
      </div>
    </AbsoluteFill>
  );
};
