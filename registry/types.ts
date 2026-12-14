import type { ComponentType } from 'react';
import type { z } from 'zod';

export type Kind = 'scene' | 'effect' | 'transition' | 'template' | 'lib';

export type Group = 'Content' | 'Timing' | 'Look' | 'Caption' | 'Media';

export type Control =
  | { type: 'text' }
  | { type: 'list' }
  | { type: 'select'; options: string[]; labels?: string[] }
  | { type: 'color' }
  | { type: 'colors' }
  | { type: 'slider'; min: number; max: number; step: number; unit?: string }
  | { type: 'switch' }
  | { type: 'file' }
  | { type: 'theme' }
  | null;

export type Prop = {
  name: string;
  type: string;
  default: unknown;
  description: string;
  group: Group;
  control: Control;
};

export type ItemFile = { source: string; target: string };

export type ItemMeta = {
  name: string;
  title: string;
  description: string;
  kind: Kind;
  category: string;
  access: 'free' | 'pro';
  order: number;
  frames: number;
  poster: number;
  component: string;
  dependencies: string[];
  registryDependencies: string[];
  files: ItemFile[];
  props: Prop[];
  prompt?: string;
  pro?: boolean;
  free?: boolean;
};

export type Lane = { label: string; from: number; to: number; off?: boolean };

export type VideoDemo<S extends z.ZodType = z.ZodType> = {
  component: ComponentType<z.infer<S>>;
  schema: S;
  props: z.infer<S>;
  durationInFrames: number | ((props: z.infer<S>) => number);
  fps?: number;
  width?: number;
  height?: number;
  lanes?: (props: z.infer<S>) => Lane[];
};

export type Category = { id: string; title: string };
