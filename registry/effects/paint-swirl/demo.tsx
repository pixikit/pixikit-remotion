import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { PaintSwirl, paintSwirlDefaults, paintSwirlSchema, type PaintSwirlProps } from './paint-swirl';

const Demo: React.FC<PaintSwirlProps> = (props) => (
  <PaintSwirl {...props}>
    <BrandLockup />
  </PaintSwirl>
);

export const demo: VideoDemo<typeof paintSwirlSchema> = {
  component: Demo,
  schema: paintSwirlSchema,
  props: paintSwirlDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
