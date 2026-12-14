import React from 'react';
import { z } from 'zod';
import { Stage } from '../../lib/backdrop';
import { font } from '../../lib/fonts';
import { useFrame30 } from '../../lib/motion';
import { exitOf, skinOf, spr } from '../../lib/parts';
import { zTheme } from '../../lib/theme';

export const chatThreadSchema = z.object({
  messages: z.array(z.string()),
  sides: z.array(z.string()),
  names: z.array(z.string()),
  showNames: z.boolean(),
  showTyping: z.boolean(),
  duration: z.number().int().min(60).max(600),
  stagger: z.number().min(6).max(90),
  theme: zTheme,
  accent: z.string(),
  bubbleRadius: z.number().min(0).max(60),
});

export type ChatThreadProps = z.infer<typeof chatThreadSchema>;

export const chatThreadDefaults: ChatThreadProps = {
  messages: ['Hi! Can I schedule one post to Instagram and LinkedIn together?', 'Yes. Write it once, then pick both accounts.', 'And the image sizes?', 'FoPost fits the image to each platform for you.', 'Perfect, thank you!'],
  sides: ['in', 'out', 'in', 'out', 'in'],
  names: ['You', 'FoPost', 'You', 'FoPost', 'You'],
  showNames: false,
  showTyping: true,
  duration: 162,
  stagger: 24,
  theme: 'paper',
  accent: '#1e88ff',
  bubbleRadius: 44,
};

const LINE = 60;
const CHARS = 27;
const TYPING = 114;

export const ChatThread: React.FC<ChatThreadProps> = (p) => {
  const frame = useFrame30();
  const s = skinOf(p.theme);
  const out = exitOf(frame, p.duration);
  const rows = p.messages.map((text, i) => {
    const incoming = !/^(out|right|me)/i.test(p.sides[i] ?? 'in');
    const lines = Math.max(1, Math.ceil(text.length / CHARS));
    const height = lines * LINE + 60 + (p.showNames ? 48 : 0);
    const at = 14 + i * p.stagger;
    const dots = incoming && p.showTyping;
    const typing = dots ? spr(frame, at - 12, 'soft') : 0;
    const pop = spr(frame, at, 'snappy');
    const space = dots ? typing * TYPING + spr(frame, at, 'soft') * (height - TYPING) : spr(frame, at, 'soft') * height;
    return { text, incoming, height, at, dots, typing, pop, space: space + (space > 0 ? 24 * Math.min(1, space / 60) : 0) };
  });
  const total = rows.reduce((sum, r) => sum + r.space, 0);
  let y = Math.min(1500, 960 + total / 2);
  return (
    <Stage theme={p.theme}>
      <div style={{ position: 'absolute', inset: 0, opacity: out }}>
        {[...rows].reverse().map((r, k) => {
          const i = rows.length - 1 - k;
          y -= r.space;
          const side: React.CSSProperties = r.incoming ? { left: 90 } : { right: 90 };
          const corner = r.incoming ? { borderBottomLeftRadius: 12 } : { borderBottomRightRadius: 12 };
          const origin = r.incoming ? '0 100%' : '100% 100%';
          const showDots = r.dots && frame >= r.at - 12 && frame < r.at;
          return (
            <React.Fragment key={i}>
              {showDots ? (
                <div style={{ position: 'absolute', left: 90, top: y, height: 90, padding: '0 36px', display: 'flex', alignItems: 'center', gap: 12, background: s.card, borderRadius: p.bubbleRadius, borderBottomLeftRadius: 12, boxShadow: '0 12px 30px rgba(0,0,0,0.08)', opacity: Math.min(1, r.typing * 3) }}>
                  {[0, 1, 2].map((d) => (
                    <span key={d} style={{ width: 18, height: 18, borderRadius: 999, background: s.muted, opacity: 0.4 + 0.6 * Math.max(0, Math.sin(((frame - r.at) / 12) * Math.PI * 2 - d * 0.9)) }} />
                  ))}
                </div>
              ) : null}
              {r.pop > 0 ? (
                <div style={{ position: 'absolute', top: y, ...side, maxWidth: 720, opacity: Math.min(1, r.pop * 2), transform: `scale(${0.8 + 0.2 * r.pop})`, transformOrigin: origin }}>
                  {p.showNames ? <div style={{ font: font(30, 600), color: s.dim, height: 48, textAlign: r.incoming ? 'left' : 'right', padding: '0 21px' }}>{p.names[i] ?? ''}</div> : null}
                  <div style={{ padding: '30px 39px', font: font(45, 500, LINE / 45), letterSpacing: '-0.01em', background: r.incoming ? s.card : p.accent, color: r.incoming ? s.text : '#ffffff', borderRadius: p.bubbleRadius, ...corner, boxShadow: r.incoming ? '0 12px 30px rgba(0,0,0,0.08)' : `0 15px 36px ${p.accent}44` }}>{r.text}</div>
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>
    </Stage>
  );
};
