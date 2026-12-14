import React from 'react';
import { z } from 'zod';
import { progress, useFrame30 } from '../../lib/motion';
import { TextBlock } from '../../lib/text-block';

export const maskLinesSchema = z.object({
  lines: z.array(z.string()),
  stagger: z.number().min(0).max(60),
  lineFrames: z.number().min(1).max(90),
  lineGap: z.number().min(0).max(1),
  from: z.enum(['below', 'above']),
  exit: z.boolean(),
  durationInFrames: z.number().int().min(10).max(900),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(600),
  fontWeight: z.number().min(100).max(900),
  color: z.string(),
});

export type MaskLinesProps = z.infer<typeof maskLinesSchema>;

export const maskLinesDefaults: z.infer<typeof maskLinesSchema> = {
  lines: ['Plan every post', 'in one calendar', 'with FoPost'],
  stagger: 6,
  lineFrames: 16,
  lineGap: 0.18,
  from: 'below',
  exit: true,
  durationInFrames: 90,
  y: 44,
  fontSize: 118,
  fontWeight: 800,
  color: '#ffffff',
};

export const MaskLines: React.FC<MaskLinesProps> = (p) => {
  const frame = useFrame30();
  const way = p.from === 'below' ? 1 : -1;
  const outAt = p.durationInFrames - p.lineFrames - Math.max(0, p.lines.length - 1) * p.stagger;
  return (
    <TextBlock y={p.y} fontSize={p.fontSize} fontWeight={p.fontWeight} color={p.color} lineHeight={1.1}>
      {p.lines.map((line, i) => {
        const arrived = progress(frame, i * p.stagger, p.lineFrames, 'easeOutQuart');
        const left = p.exit ? progress(frame, outAt + i * p.stagger, p.lineFrames, 'easeInCubic') : 0;
        return (
          <span key={i} style={{ display: 'block', overflow: 'hidden', padding: '0.08em 0', marginTop: i ? `${p.lineGap - 0.26}em` : 0 }}>
            <span style={{ display: 'block', whiteSpace: 'pre', transform: `translateY(${way * (1 - arrived - left) * 115}%)` }}>{line}</span>
          </span>
        );
      })}
    </TextBlock>
  );
};
