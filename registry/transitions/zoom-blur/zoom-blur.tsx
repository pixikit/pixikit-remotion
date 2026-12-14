import React, { useId } from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import { z } from 'zod';
import { clamp01, easings, mix } from '../../lib/motion';

export const zoomBlurSchema = z.object({
  durationInFrames: z.number().int().min(2).max(60),
  startScale: z.number().min(1).max(3),
  exitScale: z.number().min(1).max(3),
  blurPeak: z.number().min(0).max(80),
  direction: z.enum(['vertical', 'horizontal', 'both']),
  cutAt: z.number().min(0).max(0.9),
});

export type ZoomBlurProps = z.infer<typeof zoomBlurSchema>;

export const zoomBlurDefaults: ZoomBlurProps = {
  durationInFrames: 8,
  startScale: 1.38,
  exitScale: 1.12,
  blurPeak: 16,
  direction: 'vertical',
  cutAt: 0.3,
};

const ZoomBlur: React.FC<TransitionPresentationComponentProps<ZoomBlurProps>> = ({ children, presentationDirection, presentationProgress, passedProps: p }) => {
  const id = useId().replace(/:/g, '');
  const u = useVideoConfig().width / 1080;
  const entering = presentationDirection === 'entering';
  const cut = p.cutAt;
  const before = cut > 0 ? clamp01(presentationProgress / cut) : 1;
  const after = clamp01((presentationProgress - cut) / (1 - cut));
  const scale = entering ? mix(p.startScale, 1, easings.easeOutCubic(after)) : mix(1, p.exitScale, easings.easeInCubic(before));
  const blur = p.blurPeak * u * (entering ? 1 - easings.easeOutCubic(after) : easings.easeInCubic(before));
  const x = p.direction === 'vertical' ? blur * 0.12 : blur;
  const y = p.direction === 'horizontal' ? blur * 0.12 : blur;
  const shown = entering ? presentationProgress >= cut : presentationProgress < cut;
  return (
    <AbsoluteFill style={{ opacity: shown ? 1 : 0, overflow: 'hidden' }}>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={`${x} ${y}`} edgeMode="duplicate" />
        </filter>
      </svg>
      <AbsoluteFill style={{ transform: `scale(${scale})`, filter: blur > 0.05 ? `url(#${id})` : undefined }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** For <TransitionSeries.Transition presentation={zoomBlur()} />. */
export const zoomBlur = (props: Partial<ZoomBlurProps> = {}): TransitionPresentation<ZoomBlurProps> => ({
  component: ZoomBlur,
  props: { ...zoomBlurDefaults, ...props },
});
