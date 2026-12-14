import { spring } from 'remotion';

const run = (frame: number, damping: number, stiffness: number) =>
  frame <= 0 ? 0 : spring({ frame, fps: 30, config: { damping, stiffness, mass: 1 } });

/** A quick spring with almost no overshoot, 0 to 1 from frame 0. */
export const snappy = (frame: number) => run(frame, 20, 200);

/** A slow spring with no overshoot. */
export const soft = (frame: number) => run(frame, 200, 100);

/** A spring that overshoots and settles. */
export const bouncy = (frame: number) => run(frame, 10, 160);
