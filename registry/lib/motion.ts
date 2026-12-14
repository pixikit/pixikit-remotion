import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';

export const easings = {
  linear: Easing.linear,
  easeInCubic: Easing.in(Easing.cubic),
  easeOutCubic: Easing.out(Easing.cubic),
  easeInOutCubic: Easing.inOut(Easing.cubic),
  easeOutQuart: Easing.out(Easing.poly(4)),
  easeOutExpo: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  easeInOutSine: Easing.inOut(Easing.sin),
  easeOutBack: Easing.out(Easing.back(1.7)),
  easeOutBackSoft: Easing.out(Easing.back(1.4)),
} as const;

export type EasingName = keyof typeof easings;

export const zEasing = z.enum(Object.keys(easings) as [EasingName, ...EasingName[]]);

export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

/** 0 to 1 over [start, start + duration], clamped and eased. */
export const progress = (frame: number, start: number, duration: number, easing: EasingName = 'linear') =>
  interpolate(frame, [start, start + Math.max(1, duration)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easings[easing],
  });

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** The current frame counted at 30 fps, so timing props mean the same at any frame rate. */
export const useFrame30 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (frame * 30) / fps;
};

/** Seconds since the start of the sequence. */
export const useSeconds = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

/** Pixels per design pixel when a layer is drawn for a 1080 wide frame. */
export const useUnit = () => useVideoConfig().width / 1080;
