import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { SeamPill } from '../../effects/seam-pill/seam-pill';
import { Media } from '../../lib/media';
import { mix, progress, useFrame30, useUnit } from '../../lib/motion';

export const splitStageSchema = z.object({
  broll: z.string(),
  speaker: z.string(),
  phrases: z.array(z.string()),
  keyword: z.string(),
  seam: z.number().min(20).max(80),
  brollX: z.number().min(0).max(100),
  speakerX: z.number().min(0).max(100),
  speakerY: z.number().min(0).max(100),
  duration: z.number().int().min(20).max(600),
  framesPerPhrase: z.number().min(1).max(120),
  entrance: z.enum(['cut', 'pop', 'fade', 'rise']),
  entranceFrames: z.number().min(1).max(20),
  intro: z.boolean(),
  introFrames: z.number().min(1).max(40),
  introScale: z.number().min(1).max(2),
  introBlur: z.number().min(0).max(60),
  fontSize: z.number().min(30).max(140),
  accent: z.string(),
  textColor: z.string(),
  pillColor: z.string(),
  pillOpacity: z.number().min(0).max(1),
  seamColor: z.string(),
  openFromFull: z.boolean(),
  gap: z.number().min(0).max(120),
});

export type SplitStageProps = z.infer<typeof splitStageSchema>;

export const splitStageDefaults: SplitStageProps = {
  broll: '',
  speaker: '',
  phrases: ['Write it once', 'schedule it', 'post everywhere'],
  keyword: 'everywhere',
  seam: 50,
  brollX: 100,
  speakerX: 48,
  speakerY: 28,
  duration: 72,
  framesPerPhrase: 24,
  entrance: 'cut',
  entranceFrames: 4,
  intro: true,
  introFrames: 11,
  introScale: 1.38,
  introBlur: 18,
  fontSize: 66,
  accent: '#1d7cf2',
  textColor: '#ffffff',
  pillColor: '#3a3a3a',
  pillOpacity: 0.78,
  seamColor: '#000000',
  openFromFull: false,
  gap: 0,
};

export const SplitStage: React.FC<SplitStageProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const intro = p.intro ? progress(frame, 0, p.introFrames, 'easeInOutCubic') : 1;
  const open = p.openFromFull ? progress(frame, 0, p.introFrames, 'easeInOutCubic') : 1;
  const half = (p.gap * u) / 2;
  return (
    <AbsoluteFill style={{ background: p.seamColor }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: `calc(${p.seam}% - ${half}px)`, overflow: 'hidden', background: '#ffffff', transform: open < 1 ? `translateY(${(open - 1) * 100}%)` : undefined }}>
        <div style={{ width: '100%', height: '100%', transform: `scale(${mix(p.introScale, 1, intro)})`, transformOrigin: `${p.brollX}% 50%`, filter: intro < 1 ? `blur(${(1 - intro) * p.introBlur * u}px)` : 'none' }}>
          <Media src={p.broll} position={`${p.brollX}% 50%`} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, top: `calc(${p.seam * open}% + ${half * open}px)`, width: '100%', bottom: 0, overflow: 'hidden' }}>
        <Media src={p.speaker} position={`${p.speakerX}% ${p.speakerY}%`} />
      </div>
      <SeamPill
        phrases={p.phrases}
        keyword={p.keyword}
        framesPerPhrase={p.framesPerPhrase}
        entrance={p.entrance}
        entranceFrames={p.entranceFrames}
        y={p.seam}
        fontSize={p.fontSize}
        textColor={p.textColor}
        pillColor={p.pillColor}
        pillOpacity={p.pillOpacity}
        highlightColor={p.accent}
        highlightTextColor="#ffffff"
      />
    </AbsoluteFill>
  );
};
