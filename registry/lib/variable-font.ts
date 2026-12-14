import { getInfo as geist } from '@remotion/google-fonts/Geist';
import { getInfo as inter } from '@remotion/google-fonts/Inter';
import { getInfo as montserrat } from '@remotion/google-fonts/Montserrat';
import { getInfo as raleway } from '@remotion/google-fonts/Raleway';
import { continueRender, delayRender } from 'remotion';
import { FONT } from './fonts';

const INFO = { Geist: geist, Inter: inter, Montserrat: montserrat, Raleway: raleway };

export type VariableFontName = keyof typeof INFO;

const started = new Set<string>();

/** A font family that takes any weight from 100 to 900. Holds the render until the file is in. */
export const variableFont = (name: VariableFontName) => {
  const family = `PixiKit ${name} Variable`;
  if (!started.has(name) && typeof document !== 'undefined' && typeof FontFace !== 'undefined') {
    started.add(name);
    const handle = delayRender(`Loading ${name}`);
    const face = new FontFace(family, `url(${INFO[name]().fonts.normal['400'].latin}) format('woff2')`, { weight: '100 900' });
    face
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
        continueRender(handle);
      })
      .catch(() => continueRender(handle));
  }
  return `'${family}', ${FONT}`;
};
