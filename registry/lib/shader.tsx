import React, { useLayoutEffect, useRef } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

export type ShaderValue = number | readonly number[];

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const HEADER = 'precision highp float;uniform float uTime;uniform vec2 uResolution;uniform vec2 uPointer;\n';

let probe: CanvasRenderingContext2D | null = null;

/** Any CSS colour as 0..1 [r, g, b]. */
export function cssColor(value: string): [number, number, number] {
  if (typeof document === 'undefined') return [0, 0, 0];
  probe ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!probe) return [0, 0, 0];
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = '#000';
  probe.fillStyle = value;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

type Gl = { gl: WebGLRenderingContext; program: WebGLProgram; locations: Map<string, WebGLUniformLocation | null> };

const mount = (canvas: HTMLCanvasElement, fragment: string): Gl => {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) throw new Error('WebGL is not available. Render with --gl=angle.');
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type) as WebGLShader;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(`Shader did not compile: ${gl.getShaderInfoLog(shader)}`);
    return shader;
  };
  const program = gl.createProgram() as WebGLProgram;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, HEADER + fragment));
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  return { gl, program, locations: new Map() };
};

type Uniforms = Record<string, ShaderValue>;

type PassProps = { fragment: string; uniforms?: Uniforms; seconds: number; w: number; h: number; style?: React.CSSProperties };

const Pass: React.FC<PassProps> = ({ fragment, uniforms, seconds, w, h, style }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef<Gl | null>(null);

  useLayoutEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const mounted = mount(el, fragment);
    state.current = mounted;
    return () => {
      mounted.gl.deleteProgram(mounted.program);
      state.current = null;
    };
  }, [fragment]);

  useLayoutEffect(() => {
    const s = state.current;
    if (!s) return;
    const { gl, program, locations } = s;
    const locate = (name: string) => {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
      return locations.get(name) ?? null;
    };
    gl.viewport(0, 0, w, h);
    gl.uniform1f(locate('uTime'), seconds);
    gl.uniform2f(locate('uResolution'), w, h);
    gl.uniform2f(locate('uPointer'), 0.5, 0.5);
    for (const name in uniforms) {
      const value = uniforms[name];
      const at = locate(name);
      if (at === null) continue;
      if (typeof value === 'number') gl.uniform1f(at, value);
      else if (value.length === 2) gl.uniform2f(at, value[0], value[1]);
      else if (value.length === 3) gl.uniform3f(at, value[0], value[1], value[2]);
      else if (value.length === 4) gl.uniform4f(at, value[0], value[1], value[2], value[3]);
    }
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  });

  return <canvas ref={canvas} width={w} height={h} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', ...style }} />;
};

type Props = {
  /** GLSL ES 1.00 fragment source. uTime (s), uResolution (px) and uPointer (rests at the centre) are declared for it. */
  fragment: string;
  /** Numbers, or arrays of 2, 3 or 4 numbers for vectors. A function gets the seconds the pass is drawn for. */
  uniforms?: Uniforms | ((seconds: number) => Uniforms);
  /** Seconds the shader is drawn for. Left out, it is the current frame over the frame rate. */
  time?: number;
  /** Seconds after which the picture repeats exactly: the shader is drawn twice and cross-faded. 0 leaves it free. */
  loop?: number;
  /** Canvas pixels per frame pixel. Lower it for heavy shaders. */
  resolution?: number;
  style?: React.CSSProperties;
};

/** A fragment shader over the whole frame, drawn once for the current frame. */
export const Shader: React.FC<Props> = ({ fragment, uniforms, time, loop = 0, resolution = 1, style }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const now = time ?? frame / fps;
  const w = Math.max(1, Math.round(width * resolution));
  const h = Math.max(1, Math.round(height * resolution));
  const at = (seconds: number) => (typeof uniforms === 'function' ? uniforms(seconds) : uniforms);
  if (loop <= 0) return <Pass fragment={fragment} uniforms={at(now)} seconds={now} w={w} h={h} style={style} />;
  const t = ((now % loop) + loop) % loop;
  return (
    <>
      <Pass fragment={fragment} uniforms={at(t)} seconds={t} w={w} h={h} style={style} />
      <Pass fragment={fragment} uniforms={at(t - loop)} seconds={t - loop} w={w} h={h} style={{ ...style, opacity: t / loop }} />
    </>
  );
};
