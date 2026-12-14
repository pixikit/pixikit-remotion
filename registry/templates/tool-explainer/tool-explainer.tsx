import React from 'react';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { z } from 'zod';
import { zTheme } from '../../lib/theme';
import { BadgeList, badgeListDefaults } from '../../scenes/badge-list/badge-list';
import { FacePushIn, facePushInDefaults } from '../../scenes/face-push-in/face-push-in';
import { PanelZoom, panelZoomDefaults } from '../../scenes/panel-zoom/panel-zoom';
import { PriceStrike, priceStrikeDefaults } from '../../scenes/price-strike/price-strike';
import { TypedHeadline, typedHeadlineDefaults } from '../../scenes/typed-headline/typed-headline';
import { zoomBlur } from '../../transitions/zoom-blur/zoom-blur';

export const toolExplainerSchema = z.object({
  headline: z.string(),
  typed: z.string(),
  oldLabel: z.string(),
  pricePrefix: z.string(),
  oldPrice: z.number().min(0),
  features: z.array(z.string()),
  featureNotes: z.array(z.string()),
  featureColors: z.array(z.string()),
  badge: z.string(),
  callLine: z.string(),
  callWord: z.string(),
  captions: z.array(z.string()),
  keywords: z.array(z.string()),
  showCaptions: z.boolean(),
  theme: zTheme,
  accent: z.string(),
  screen: z.string(),
  speaker: z.string(),
  hookFrames: z.number().int().min(30).max(300),
  priceFrames: z.number().int().min(30).max(300),
  listFrames: z.number().int().min(30).max(300),
  screenFrames: z.number().int().min(30).max(300),
  callFrames: z.number().int().min(30).max(600),
  transitionFrames: z.number().int().min(2).max(20),
});

export type ToolExplainerProps = z.infer<typeof toolExplainerSchema>;

export const toolExplainerDefaults: ToolExplainerProps = {
  headline: 'Plan your week',
  typed: 'In one place',
  oldLabel: 'OLD TOOL STACK',
  pricePrefix: '$',
  oldPrice: 480,
  features: ['Calendar', 'Composer', 'Inbox', 'Analytics'],
  featureNotes: ['Plan the month', 'Write once', 'Every reply', 'What worked'],
  featureColors: ['#1e88ff', '#30a46c', '#8e4ec6', '#f5a524'],
  badge: 'Included',
  callLine: 'Just comment',
  callWord: '“FoPost”',
  captions: ['every post, planned', 'you do not need this', 'all in FoPost', 'open the calendar'],
  keywords: ['planned', 'not', 'FoPost', 'calendar'],
  showCaptions: true,
  theme: 'paper',
  accent: '#1e88ff',
  screen: '',
  speaker: '',
  hookFrames: 60,
  priceFrames: 64,
  listFrames: 66,
  screenFrames: 60,
  callFrames: 84,
  transitionFrames: 8,
};

export const toolExplainerDuration = (p: ToolExplainerProps) =>
  p.hookFrames + p.priceFrames + p.listFrames + p.screenFrames + p.callFrames - 4 * p.transitionFrames;

export const ToolExplainer: React.FC<ToolExplainerProps> = (p) => {
  const look = { theme: p.theme, accent: p.accent, showCaption: p.showCaptions };
  const say = (i: number) => ({ caption: p.captions[i] ?? '', keyword: p.keywords[i] ?? '' });
  const cut = () => (
    <TransitionSeries.Transition
      presentation={zoomBlur({ durationInFrames: p.transitionFrames })}
      timing={linearTiming({ durationInFrames: p.transitionFrames })}
    />
  );
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={p.hookFrames}>
        <TypedHeadline {...typedHeadlineDefaults} {...look} {...say(0)} title={p.headline} typed={p.typed} duration={p.hookFrames} screen={p.screen} speaker={p.speaker} />
      </TransitionSeries.Sequence>
      {cut()}
      <TransitionSeries.Sequence durationInFrames={p.priceFrames}>
        <PriceStrike {...priceStrikeDefaults} {...look} {...say(1)} label={p.oldLabel} prefix={p.pricePrefix} value={p.oldPrice} duration={p.priceFrames} screen={p.screen} speaker={p.speaker} />
      </TransitionSeries.Sequence>
      {cut()}
      <TransitionSeries.Sequence durationInFrames={p.listFrames}>
        <BadgeList {...badgeListDefaults} {...look} {...say(2)} names={p.features} notes={p.featureNotes} colors={p.featureColors} badge={p.badge} duration={p.listFrames} />
      </TransitionSeries.Sequence>
      {cut()}
      <TransitionSeries.Sequence durationInFrames={p.screenFrames}>
        <PanelZoom {...panelZoomDefaults} {...look} {...say(3)} duration={p.screenFrames} screen={p.screen} speaker={p.speaker} />
      </TransitionSeries.Sequence>
      {cut()}
      <TransitionSeries.Sequence durationInFrames={p.callFrames}>
        <FacePushIn {...facePushInDefaults} line={p.callLine} punch={p.callWord} duration={p.callFrames} speaker={p.speaker} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
