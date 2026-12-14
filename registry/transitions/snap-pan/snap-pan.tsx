import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import { z } from 'zod';

export const snapPanSchema = z.object({
  durationInFrames: z.number().int().min(2).max(90),
  direction: z.enum(['left', 'right', 'up', 'down']),
  blur: z.number().min(0).max(120),
  travel: z.number().min(0.2).max(1),
  punch: z.number().min(1).max(5),
});

export type SnapPanProps = z.infer<typeof snapPanSchema>;

export const snapPanDefaults: z.infer<typeof snapPanSchema> = {
  durationInFrames: 14,
  direction: 'left',
  blur: 26,
  travel: 1,
  punch: 2.2,
};

const SnapPan: React.FC<TransitionPresentationComponentProps<SnapPanProps>> = ({ children, presentationDirection, presentationProgress, passedProps: p }) => {
const { width, height } = useVideoConfig();
  const id = React.useId().replace(/:/g, '');
  const t = presentationProgress;
  const a = Math.pow(t, p.punch);
  const e = a / (a + Math.pow(1 - t, p.punch));
  const exiting = presentationDirection === 'exiting';
  const sideways = p.direction === 'left' || p.direction === 'right';
  const sign = p.direction === 'left' || p.direction === 'up' ? -1 : 1;
  const shift = (exiting ? e : e - 1) * sign * (sideways ? width : height) * p.travel;
  const blur = (p.blur * width * Math.sin(Math.PI * t)) / 1080;
  const fade = p.travel < 1 ? (exiting ? 1 - e : e) : 1;
  return (
    <AbsoluteFill>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={sideways ? `${blur} 0` : `0 ${blur}`} />
        </filter>
      </svg>
      <AbsoluteFill style={{ transform: sideways ? `translateX(${shift}px)` : `translateY(${shift}px)`, filter: blur > 0.3 ? `url(#${id})` : undefined, opacity: fade }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** For <TransitionSeries.Transition presentation={snapPan()} />. */
export const snapPan = (props: Partial<SnapPanProps> = {}): TransitionPresentation<SnapPanProps> => ({
  component: SnapPan,
  props: { ...snapPanDefaults, ...props },
});
