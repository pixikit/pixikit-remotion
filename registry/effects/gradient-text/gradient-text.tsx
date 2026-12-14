import React from 'react';
import { z } from 'zod';
import { useFrame30 } from '../../lib/motion';
import { TextBlock } from '../../lib/text-block';

export const gradientTextSchema = z.object({
  text: z.string(),
  colors: z.array(z.string()),
  variant: z.enum(['pan', 'shine']),
  duration: z.number().min(10).max(900),
  angle: z.number().min(0).max(360),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(400),
  fontWeight: z.number().min(100).max(900),
  color: z.string(),
});

export type GradientTextProps = z.infer<typeof gradientTextSchema>;

export const gradientTextDefaults: GradientTextProps = {
  text: 'Write once.\nPost anywhere.',
  colors: ['#4da3ff', '#8b5cf6', '#ff7a45'],
  variant: 'pan',
  duration: 90,
  angle: 100,
  y: 44,
  fontSize: 116,
  fontWeight: 800,
  color: '#ffffff',
};

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

export const GradientText: React.FC<GradientTextProps> = (p) => {
  const frame = useFrame30();
  const palette = p.colors.length ? p.colors : [p.color];
  const n = palette.length;
  const turn = (((frame / Math.max(1, p.duration)) % 1) + 1) % 1;
  const pan = p.variant === 'pan';
  const image = pan
    ? `repeating-linear-gradient(${p.angle}deg, ${[...palette, palette[0]].map((c, i) => `${c} ${turn * 300 + (300 * i) / n}%`).join(', ')})`
    : `linear-gradient(${p.angle}deg, ${p.color} 34%, ${palette.map((c, i) => `${c} ${n === 1 ? 50 : 42 + (16 * i) / (n - 1)}%`).join(', ')}, ${p.color} 66%)`;
  const shine = 100 * (1 - easeInOut(Math.min(1, turn * 2)));

  return (
    <TextBlock y={p.y} fontSize={p.fontSize} fontWeight={p.fontWeight}>
      <span
        style={{
          display: 'inline-block',
          whiteSpace: 'pre-line',
          padding: '0.12em 0.08em',
          backgroundImage: image,
          backgroundSize: pan ? undefined : '250% 100%',
          backgroundPosition: pan ? undefined : `${shine}% 0`,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        {p.text}
      </span>
    </TextBlock>
  );
};
