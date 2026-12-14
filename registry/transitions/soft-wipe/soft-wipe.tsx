import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import { z } from 'zod';
import { easings } from '../../lib/motion';

export const softWipeSchema = z.object({
  durationInFrames: z.number().int().min(2).max(90),
  direction: z.enum(['left', 'right', 'up', 'down']),
  edgeSoftness: z.number().min(0).max(1),
  depth: z.number().min(0).max(0.4),
});

export type SoftWipeProps = z.infer<typeof softWipeSchema>;

export const softWipeDefaults: z.infer<typeof softWipeSchema> = {
  durationInFrames: 22,
  direction: 'right',
  edgeSoftness: 0.12,
  depth: 0.08,
};

const SoftWipe: React.FC<TransitionPresentationComponentProps<SoftWipeProps>> = ({ children, presentationDirection, presentationProgress, passedProps: p }) => {
const e = easings.easeInOutCubic(presentationProgress);
  if (presentationDirection === 'exiting') return <AbsoluteFill style={{ transform: `scale(${1 + p.depth * 0.5 * e})` }}>{children}</AbsoluteFill>;
  const soft = Math.max(0.001, p.edgeSoftness);
  const edge = e * (1 + soft) - soft;
  const mask = `linear-gradient(to ${p.direction === 'up' ? 'top' : p.direction === 'down' ? 'bottom' : p.direction}, #000 ${edge * 100}%, transparent ${(edge + soft) * 100}%)`;
  return <AbsoluteFill style={{ maskImage: mask, WebkitMaskImage: mask, transform: `scale(${1 + p.depth * (1 - e)})` }}>{children}</AbsoluteFill>;
};

/** For <TransitionSeries.Transition presentation={softWipe()} />. */
export const softWipe = (props: Partial<SoftWipeProps> = {}): TransitionPresentation<SoftWipeProps> => ({
  component: SoftWipe,
  props: { ...softWipeDefaults, ...props },
});
