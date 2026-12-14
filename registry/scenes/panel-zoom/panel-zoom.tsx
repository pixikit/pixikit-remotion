import React from 'react';
import { z } from 'zod';
import { Panel, SpeakerPanel, Stage } from '../../lib/backdrop';
import { SceneCaption } from '../../lib/caption';
import { Media } from '../../lib/media';
import { mix, progress, useFrame30 } from '../../lib/motion';
import { zTheme } from '../../lib/theme';

export const panelZoomSchema = z.object({
  screen: z.string(),
  fit: z.enum(['cover', 'contain']),
  scaleFrom: z.number().min(0).max(1),
  originX: z.number().min(0).max(100),
  originY: z.number().min(0).max(100),
  push: z.number().min(1).max(1.3),
  panelTop: z.number().min(60).max(600),
  panelHeight: z.number().min(200).max(820),
  duration: z.number().int().min(30).max(300),
  enterAt: z.number().min(0).max(120),
  enterFrames: z.number().min(1).max(60),
  theme: zTheme,
  accent: z.string(),
  speaker: z.string(),
  caption: z.string(),
  keyword: z.string(),
  showCaption: z.boolean(),
});

export type PanelZoomProps = z.infer<typeof panelZoomSchema>;

export const panelZoomDefaults: PanelZoomProps = {
  screen: '',
  fit: 'cover',
  scaleFrom: 0.55,
  originX: 15,
  originY: 30,
  push: 1.04,
  panelTop: 252,
  panelHeight: 612,
  duration: 60,
  enterAt: 2,
  enterFrames: 10,
  theme: 'paper',
  accent: '#1e88ff',
  speaker: '',
  caption: 'open the calendar',
  keyword: 'calendar',
  showCaption: true,
};

export const PanelZoom: React.FC<PanelZoomProps> = (p) => {
  const frame = useFrame30();
  const grow = progress(frame, p.enterAt, p.enterFrames, 'easeOutCubic');
  const fade = progress(frame, p.enterAt, Math.min(3, p.enterFrames));
  const drift = progress(frame, p.enterAt + p.enterFrames, Math.max(1, p.duration - p.enterAt - p.enterFrames));
  return (
    <Stage theme={p.theme} guides="split">
      <Panel theme={p.theme} top={p.panelTop} height={p.panelHeight} style={{ opacity: fade, transform: `scale(${mix(p.scaleFrom, 1, grow)})`, transformOrigin: `${p.originX}% ${p.originY}%` }}>
        <div style={{ width: '100%', height: '100%', transform: `scale(${mix(1, p.push, drift)})`, transformOrigin: `${p.originX}% ${p.originY}%` }}>
          <Media src={p.screen} fit={p.fit} />
        </div>
      </Panel>
      {p.showCaption ? <SceneCaption text={p.caption} keyword={p.keyword} theme={p.theme} accent={p.accent} frame={frame - p.enterAt - 4} /> : null}
      <SpeakerPanel theme={p.theme} src={p.speaker} />
    </Stage>
  );
};
