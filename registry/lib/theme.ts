import { z } from 'zod';

export const zTheme = z.enum(['paper', 'navy', 'ink', 'mint', 'white']);
export type ThemeName = z.infer<typeof zTheme>;

export type Theme = {
  title: string;
  bg: string;
  ink: string;
  dim: string;
  line: string;
  panel: string;
  dark: boolean;
};

export const themes: Record<ThemeName, Theme> = {
  paper: { title: 'Paper', bg: '#e3dcd0', ink: '#111111', dim: '#6b6558', line: '#3d8fd6', panel: '#ffffff', dark: false },
  navy: { title: 'Navy', bg: '#1b3557', ink: '#ffffff', dim: '#a9bbd3', line: '#5aa7e8', panel: '#ffffff', dark: true },
  ink: { title: 'Ink', bg: '#0c0c0e', ink: '#ffffff', dim: '#9a9aa3', line: '#3d8fd6', panel: '#ffffff', dark: true },
  mint: { title: 'Mint', bg: '#cfe9dc', ink: '#0f2a1f', dim: '#4c6d5e', line: '#1f9d6b', panel: '#ffffff', dark: false },
  white: { title: 'White', bg: '#ffffff', ink: '#111111', dim: '#737373', line: '#3d8fd6', panel: '#ffffff', dark: false },
};

export const themeNames = Object.keys(themes) as ThemeName[];
