import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import { z } from 'zod';
import { mix, progress, zEasing } from '../../lib/motion';

export const riseCutSchema = z.object({
  durationInFrames: z.number().int().min(2).max(90),
  distance: z.number().min(-300).max(300),
  easing: zEasing,
  fadeFrom: z.number().min(0).max(1),
  blackFrames: z.number().int().min(0).max(10),
  backgroundColor: z.string(),
});

export type RiseCutProps = z.infer<typeof riseCutSchema>;

export const riseCutDefaults: RiseCutProps = {
  durationInFrames: 8,
  distance: 62,
  easing: 'easeOutQuart',
  fadeFrom: 1,
  blackFrames: 0,
  backgroundColor: '#000000',
};

const RiseCut: React.FC<TransitionPresentationComponentProps<RiseCutProps>> = ({ children, presentationDirection, presentationProgress, passedProps: p }) => {
  const u = useVideoConfig().width / 1080;
  if (presentationDirection === 'exiting') return <AbsoluteFill>{children}</AbsoluteFill>;
  const frame = presentationProgress * p.durationInFrames - p.blackFrames;
  const span = Math.max(1, p.durationInFrames - p.blackFrames);
  const t = progress(frame, 0, span, p.easing);
  return (
    <AbsoluteFill style={{ background: p.backgroundColor }}>
      {frame < 0 ? null : <AbsoluteFill style={{ transform: `translateY(${(1 - t) * p.distance * u}px)`, opacity: mix(p.fadeFrom, 1, progress(frame, 0, span)) }}>{children}</AbsoluteFill>}
    </AbsoluteFill>
  );
};

/** For <TransitionSeries.Transition presentation={riseCut()} />. */
export const riseCut = (props: Partial<RiseCutProps> = {}): TransitionPresentation<RiseCutProps> => ({
  component: RiseCut,
  props: { ...riseCutDefaults, ...props },
});
