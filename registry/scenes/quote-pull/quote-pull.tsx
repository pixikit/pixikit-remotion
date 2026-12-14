import React from 'react';
import { z } from 'zod';
import { Stage } from '../../lib/backdrop';
import { font } from '../../lib/fonts';
import { Media } from '../../lib/media';
import { useFrame30 } from '../../lib/motion';
import { withAlpha } from '../../lib/number';
import { ease, exitOf, rise, skinOf, spr } from '../../lib/parts';
import { zTheme } from '../../lib/theme';

export const quotePullSchema = z.object({
  quote: z.string(),
  emphasis: z.string(),
  author: z.string(),
  role: z.string(),
  initials: z.string(),
  avatar: z.string(),
  duration: z.number().int().min(60).max(300),
  theme: zTheme,
  accent: z.string(),
  charsPerLine: z.number().int().min(12).max(40),
  emphasisStyle: z.enum(['marker', 'accent']),
});

export type QuotePullProps = z.infer<typeof quotePullSchema>;

export const quotePullDefaults: QuotePullProps = {
  quote: 'We plan a whole week of posts in one sitting, and it goes out everywhere.',
  emphasis: 'one sitting',
  author: 'A FoPost customer',
  role: 'Social lead at a small studio',
  initials: 'FP',
  avatar: '',
  duration: 120,
  theme: 'paper',
  accent: '#1e88ff',
  charsPerLine: 22,
  emphasisStyle: 'marker',
};

const wrap = (text: string, max: number) => {
  const lines: string[] = [];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const last = lines[lines.length - 1];
    if (last !== undefined && (last + ' ' + word).length <= max) lines[lines.length - 1] = last + ' ' + word;
    else lines.push(word);
  }
  return lines.slice(0, 6);
};

export const QuotePull: React.FC<QuotePullProps> = (p) => {
  const frame = useFrame30();
  const s = skinOf(p.theme);
  const out = exitOf(frame, p.duration);
  const lines = wrap(p.quote, p.charsPerLine);
  const joined = lines.join(' ');
  const from = p.emphasis ? joined.toLowerCase().indexOf(p.emphasis.toLowerCase()) : -1;
  const to = from + p.emphasis.length;
  const size = Math.min(108, Math.round(1716 / p.charsPerLine));
  const lineH = Math.round(size * 1.2);
  const top = 960 - (lines.length * lineH + 330) / 2 + 130;
  const mark = spr(frame, 0, 'snappy');
  const authorIn = ease(frame, 14 + lines.length * 6 + 14, 14);
  let offset = 0;
  return (
    <Stage theme={p.theme}>
      <div style={{ position: 'absolute', inset: 0, opacity: out, transform: `translateY(${(1 - out) * 30}px)` }}>
        <svg width={150} height={120} viewBox="0 0 50 40" style={{ position: 'absolute', left: 96, top: top - 170, transform: `scale(${mark})`, transformOrigin: '0 100%' }}>
          <path d="M0 40V23C0 9 7 1 20 0v8c-6 1-9 5-9 11h9v21H0zm28 0V23C28 9 35 1 48 0v8c-6 1-9 5-9 11h9v21H28z" fill={p.accent} />
        </svg>
        {lines.map((line, i) => {
          const at = 8 + i * 6;
          const g = ease(frame, at, 16);
          const start = offset;
          offset += line.length + 1;
          const a = Math.max(0, from - start);
          const b = Math.min(line.length, to - start);
          const has = from >= 0 && b > a;
          const sweep = ease(frame, at + 16 + 10, 12);
          return (
            <div key={i} style={{ position: 'absolute', left: 96, top: top + i * lineH, width: 900, height: lineH, overflow: 'hidden' }}>
              <div style={{ font: font(size, 700, 1.2), letterSpacing: '-0.03em', color: s.ink, whiteSpace: 'pre', transform: `translateY(${(1 - g) * lineH}px)` }}>
                {has ? (
                  <>
                    {line.slice(0, a)}
                    <span style={p.emphasisStyle === 'marker' ? { backgroundImage: `linear-gradient(${withAlpha(p.accent, 0.34)}, ${withAlpha(p.accent, 0.34)})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 62%', backgroundSize: `${sweep * 100}% 72%`, borderRadius: 9, padding: '0 9px', margin: '0 -9px' } : { color: sweep > 0.5 ? p.accent : s.ink }}>{line.slice(a, b)}</span>
                    {line.slice(b)}
                  </>
                ) : (
                  line
                )}
              </div>
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 96, top: top + lines.length * lineH + 66, display: 'flex', alignItems: 'center', gap: 30, ...rise(authorIn, 24) }}>
          <div style={{ width: 114, height: 114, borderRadius: 999, overflow: 'hidden', background: p.accent, color: '#ffffff', font: font(42, 700), display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>{p.avatar ? <Media src={p.avatar} /> : p.initials}</div>
          <div>
            <div style={{ font: font(45, 700), color: s.ink, letterSpacing: '-0.01em' }}>{p.author}</div>
            <div style={{ font: font(36, 500), color: s.dim, marginTop: 6 }}>{p.role}</div>
          </div>
        </div>
      </div>
    </Stage>
  );
};
