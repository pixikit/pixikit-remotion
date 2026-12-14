import React from 'react';
import { AbsoluteFill } from 'remotion';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { DEMO } from '../../_demo/stage';
import { FONT } from '../../lib/fonts';
import { Media } from '../../lib/media';
import { useUnit } from '../../lib/motion';
import { GlossPass, glossPassDefaults, glossPassSchema, type GlossPassProps } from './gloss-pass';

const Demo: React.FC<GlossPassProps> = (props) => {
  const u = useUnit();
  return (
    <TextStage line="A shine that passes over any layer.">
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', top: '-6%' }}>
        <div style={{ position: 'relative', width: 860 * u, height: 500 * u, borderRadius: 44 * u, overflow: 'hidden', boxShadow: `0 ${30 * u}px ${90 * u}px rgba(0,0,0,0.5)` }}>
          <GlossPass {...props}>
            <AbsoluteFill style={{ background: 'linear-gradient(135deg, #1e88ff 0%, #0d4fb8 100%)', padding: 56 * u, justifyContent: 'space-between', color: '#ffffff', fontFamily: FONT }}>
              <div style={{ width: 120 * u, height: 120 * u, borderRadius: 30 * u, overflow: 'hidden' }}>
                <Media src={DEMO.mark} />
              </div>
              <div style={{ fontSize: 76 * u, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
                Plan every post
                <br />
                in one calendar
              </div>
            </AbsoluteFill>
          </GlossPass>
        </div>
      </AbsoluteFill>
    </TextStage>
  );
};

export const demo: VideoDemo<typeof glossPassSchema> = {
  component: Demo,
  schema: glossPassSchema,
  props: glossPassDefaults,
  durationInFrames: 45,
  lanes: (props) => [
    { label: 'Shine', from: props.delay, to: props.delay + props.frames },
    { label: 'Pause', from: props.delay + props.frames, to: props.delay + props.frames + props.pause },
  ],
};
