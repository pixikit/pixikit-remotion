import type { Category } from './types';

export const categories: Record<'scenes' | 'effects' | 'transitions' | 'templates', Category[]> = {
  scenes: [
    { id: 'hooks', title: 'Hooks and titles' },
    { id: 'numbers', title: 'Numbers' },
    { id: 'lists', title: 'Lists' },
    { id: 'explainers', title: 'Explainers' },
    { id: 'screens', title: 'Screens and devices' },
    { id: 'talking-head', title: 'Talking head' },
  ],
  effects: [
    { id: 'captions', title: 'Captions' },
    { id: 'text', title: 'Text' },
    { id: 'numbers', title: 'Numbers' },
    { id: 'backgrounds', title: 'Backgrounds' },
    { id: 'entrances', title: 'Entrances' },
    { id: 'overlays', title: 'Overlays' },
    { id: 'motion', title: 'Motion and emphasis' },
  ],
  transitions: [{ id: 'transitions', title: 'Transitions' }],
  templates: [{ id: 'templates', title: 'Templates' }],
};
