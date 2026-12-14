import React from 'react';
import { random } from 'remotion';
import { z } from 'zod';
import { Stage } from '../../lib/backdrop';
import { SceneCaption } from '../../lib/caption';
import { font } from '../../lib/fonts';
import { mix, progress, useFrame30 } from '../../lib/motion';
import { themes, zTheme } from '../../lib/theme';

export const blockSortSchema = z.object({
  labels: z.array(z.string()),
  counts: z.array(z.string()),
  badge: z.string(),
  cols: z.number().int().min(2).max(8),
  duration: z.number().int().min(30).max(300),
  rowsAt: z.number().min(0).max(120),
  sortAt: z.number().min(0).max(200),
  flyFrames: z.number().min(1).max(40),
  stagger: z.number().min(0).max(10),
  arc: z.number().min(-400).max(400),
  seed: z.string(),
  theme: zTheme,
  accent: z.string(),
  badgeColor: z.string(),
  caption: z.string(),
  keyword: z.string(),
  showCaption: z.boolean(),
});

export type BlockSortProps = z.infer<typeof blockSortSchema>;

export const blockSortDefaults: BlockSortProps = {
  labels: ['Monday', 'Wednesday', 'Friday'],
  counts: ['4', '7', '7'],
  badge: 'Week planned',
  cols: 6,
  duration: 110,
  rowsAt: 6,
  sortAt: 16,
  flyFrames: 7,
  stagger: 2,
  arc: 120,
  seed: 'sort',
  theme: 'navy',
  accent: '#1e88ff',
  badgeColor: '#2ecc71',
  caption: 'spread over three days',
  keyword: 'three days',
  showCaption: true,
};

const CELL = 78;
const GAP = 18;
const SLOT = 60;
const SLOT_GAP = 13;
const ROW_TOP = 564;
const ROW_STEP = 216;
const ROW_HEIGHT = 180;
const SLOT_LEFT = 444;

export const BlockSort: React.FC<BlockSortProps> = (p) => {
  const frame = useFrame30();
  const t = themes[p.theme];
  const counts = p.labels.map((_, i) => Math.max(0, Math.round(Number(p.counts[i]) || 0)));
  const total = counts.reduce((a, b) => a + b, 0);
  const pileWidth = p.cols * (CELL + GAP) - GAP;
  const pileLeft = 540 - pileWidth / 2;
  const order = Array.from({ length: total }, (_, i) => i).sort((a, b) => random(`${p.seed}-${a}`) - random(`${p.seed}-${b}`));
  const slots: { x: number; y: number }[] = [];
  counts.forEach((count, r) => {
    for (let k = 0; k < count; k++) slots.push({ x: SLOT_LEFT + k * (SLOT + SLOT_GAP), y: ROW_TOP + r * ROW_STEP + (ROW_HEIGHT - SLOT) / 2 });
  });
  const landed = p.sortAt + Math.max(0, total - 1) * p.stagger + p.flyFrames;
  const badge = progress(frame, landed + 2, 4, 'easeOutBack');
  const badgeTop = ROW_TOP + p.labels.length * ROW_STEP + 12;
  return (
    <Stage theme={p.theme}>
      {p.labels.map((label, r) => {
        const row = progress(frame, p.rowsAt + r * 2, 4);
        return (
          <div key={r} style={{ position: 'absolute', left: 72, right: 72, top: ROW_TOP + r * ROW_STEP, height: ROW_HEIGHT, borderRadius: 30, border: `3px dashed ${t.line}`, opacity: row, filter: `blur(${(1 - row) * 6}px)` }}>
            <span style={{ position: 'absolute', left: 36, top: 0, bottom: 0, display: 'flex', alignItems: 'center', font: font(43, 700), whiteSpace: 'nowrap' }}>{label}</span>
          </div>
        );
      })}
      {order.map((cell, n) => {
        const from = { x: pileLeft + (cell % p.cols) * (CELL + GAP), y: 180 + Math.floor(cell / p.cols) * (CELL + GAP) };
        const to = slots[n] ?? from;
        const fly = progress(frame, p.sortAt + n * p.stagger, p.flyFrames, 'easeInOutCubic');
        const size = mix(CELL, SLOT, fly);
        const enter = progress(frame, (cell % p.cols) + Math.floor(cell / p.cols), 5, 'easeOutBackSoft');
        return (
          <div
            key={cell}
            style={{
              position: 'absolute',
              left: mix(from.x, to.x, fly),
              top: mix(from.y, to.y, fly) - p.arc * 4 * fly * (1 - fly),
              width: size,
              height: size,
              borderRadius: mix(18, 15, fly),
              background: p.accent,
              boxShadow: '0 6px 15px rgba(0,0,0,0.25)',
              transform: `scale(${enter})`,
            }}
          />
        );
      })}
      {p.badge ? (
        <div style={{ position: 'absolute', left: 0, right: 0, top: badgeTop, display: 'flex', justifyContent: 'center' }}>
          <span style={{ padding: '27px 66px', borderRadius: 120, background: p.badgeColor, color: '#ffffff', font: font(66, 700), whiteSpace: 'nowrap', opacity: Math.min(1, badge * 3), transform: `scale(${badge})` }}>{p.badge}</span>
        </div>
      ) : null}
      {p.showCaption ? <SceneCaption text={p.caption} keyword={p.keyword} theme={p.theme} accent={p.accent} frame={frame - 10} top={badgeTop + 276} /> : null}
    </Stage>
  );
};
