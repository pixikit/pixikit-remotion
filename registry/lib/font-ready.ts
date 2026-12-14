import { useLayoutEffect, type DependencyList } from 'react';
import { continueRender, delayRender } from 'remotion';

/** Runs paint for the frame, and again once the fonts are in, holding the render until then. */
export const usePaint = (paint: () => void, deps: DependencyList) => {
  useLayoutEffect(() => {
    paint();
    if (typeof document === 'undefined' || !document.fonts || document.fonts.status === 'loaded') return;
    const handle = delayRender('Waiting for fonts');
    let live = true;
    document.fonts.ready.then(() => {
      if (live) paint();
      continueRender(handle);
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
