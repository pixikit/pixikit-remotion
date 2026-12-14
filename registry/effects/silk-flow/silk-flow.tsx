import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { useSeconds } from '../../lib/motion';
import { cssColor, Shader } from '../../lib/shader';

export const silkFlowSchema = z.object({
  preset: z.enum(['satin', 'classic', 'champagne', 'midnight', 'emerald', 'graphite', 'velvet']),
  color: z.string(),
  sheenColor: z.string(),
  speed: z.number().min(0).max(20),
  scale: z.number().min(0.3).max(3),
  rotation: z.number().min(0).max(6.28),
  noiseIntensity: z.number().min(0).max(5),
  sheen: z.number().min(0).max(1.5),
  depth: z.number().min(0).max(1),
  glow: z.number().min(0).max(1),
  ripple: z.number().min(0).max(3),
  wave: z.number().min(0).max(4),
  variation: z.number().min(0).max(20),
  intro: z.boolean(),
  fade: z.number().min(0).max(1),
  lightMode: z.boolean(),
  loopFrames: z.number().int().min(0).max(1800),
});

export type SilkFlowProps = z.infer<typeof silkFlowSchema> & { children?: React.ReactNode };

export const silkFlowDefaults: z.infer<typeof silkFlowSchema> = {
  preset: 'satin',
  color: '#7B7481',
  sheenColor: '#ffffff',
  speed: 5,
  scale: 1,
  rotation: 0,
  noiseIntensity: 1.5,
  sheen: 0.5,
  depth: 0.5,
  glow: 0.3,
  ripple: 1,
  wave: 1,
  variation: 0,
  intro: true,
  fade: 0,
  lightMode: false,
  loopFrames: 0,
};

const PRESETS: Record<string, Record<string, unknown>> = {
  satin: {},
  classic: { sheen: 0, depth: 0, glow: 0 },
  champagne: { sheen: 0.6, depth: 0.55, glow: 0.35, color: '#b08d57', sheenColor: '#fff3dc' },
  midnight: { sheen: 0.55, glow: 0.4, color: '#2a4bd7', speed: 3.5, variation: 3 },
  emerald: { color: '#12805f', variation: 7, sheenColor: '#e3fff4', rotation: 0.35 },
  graphite: { color: '#8d8a96', sheen: 0.7, depth: 0.7, glow: 0.2, noiseIntensity: 1 },
  velvet: { color: '#8f2747', depth: 0.65, sheenColor: '#ffd9e2', speed: 4, scale: 1.25, ripple: 1.8, wave: 1.6 },
};

const UNTOUCHED: Record<string, unknown[]> = { sheen: [0.5], depth: [0.5], glow: [0.3], color: ['#7B7481', '#5227ff'], sheenColor: ['#ffffff'], speed: [5], variation: [0], rotation: [0], noiseIntensity: [1.5], scale: [1], ripple: [1], wave: [1] };

const same = (a: unknown, b: unknown) => JSON.stringify(a).toLowerCase() === JSON.stringify(b).toLowerCase();

function withPreset<T extends { preset: string }>(raw: T): T {
  const next = PRESETS[raw.preset];
  if (!next) return raw;
  const out: Record<string, unknown> = { ...raw };
  for (const key in next) {
    if (out[key] === undefined || (UNTOUCHED[key] ?? []).some((value) => same(out[key], value))) out[key] = next[key];
  }
  return out as unknown as T;
}

const FRAGMENT = `uniform float uT;
uniform vec2 uPtr;
uniform vec2 uLag;
uniform vec2 uVel;
uniform float uHover;
uniform vec3 uClick;
uniform float uIntro;
float hash(vec2 p){
  p=fract(p*vec2(123.34,456.21));
  p+=dot(p,p+45.32);
  return fract(p.x*p.y);
}
float vnoise(vec2 p){
  vec2 i=floor(p);
  vec2 f=fract(p);
  f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);
}
mat2 rot(float a){
  float c=cos(a);
  float s=sin(a);
  return mat2(c,-s,s,c);
}
float edge(vec2 uv,float f){
  vec2 e=smoothstep(vec2(0.0),vec2(0.001+f*0.5),uv)*smoothstep(vec2(0.0),vec2(0.001+f*0.5),1.0-uv);
  return mix(1.0,e.x*e.y,step(0.0001,f));
}
uniform vec3 uColor;
uniform vec3 uSheenC;
uniform float uScale;
uniform float uRot;
uniform float uGrain;
uniform float uSheen;
uniform float uDepth;
uniform float uGlow;
uniform float uRipple;
uniform float uWave;
uniform float uVar;
uniform float uOn;
uniform float uFade;
uniform float uLight;
void main(){
  vec2 uv=gl_FragCoord.xy/uResolution;
  float asp=uResolution.x/uResolution.y;
  vec2 p=(uv-0.5)*vec2(asp,1.0);
  vec2 m=(uPtr-0.5)*vec2(asp,1.0);
  vec2 lag=(uLag-0.5)*vec2(asp,1.0);
  float dm=length(p-m);
  vec2 q=p-(m-lag)*0.55*uOn*exp(-dm*dm*3.0);
  vec2 c=(uClick.xy-0.5)*vec2(asp,1.0);
  float dc=length(p-c);
  float age=uClick.z;
  float ring=sin(dc*20.0-age*8.0)*exp(-age*1.4)*(1.0-smoothstep(age*1.1-0.25,age*1.1+0.15,dc))*smoothstep(0.0,0.2,age)*exp(-dc*4.0);
  q=rot(uRot)*q*uScale;
  float t=uT;
  float sway=uWave*(0.1*sin(q.x*2.1+t*0.9+uVar*1.7)+0.035*sin(q.x*3.9-t*0.6+uVar*2.9));
  float band=(q.x*0.5+q.y+sway)*12.5+uVar*3.0;
  float fine=sin((q.x*0.62+q.y+sway*0.8)*27.0+t*1.3+uVar*2.0+1.4*sin(q.x*1.7-t*0.4));
  band+=uRipple*0.55*fine*(0.35+0.65*smoothstep(1.0,3.0,uRipple)+0.3*sin(q.x*2.6-q.y*1.9+t*1.1+uVar));
  float lo=vnoise(q*vec2(1.5,2.3)+vec2(t*0.07,-t*0.05)+uVar*5.0);
  float lo2=vnoise(rot(0.5)*q*vec2(0.8,3.4)-vec2(t*0.05,t*0.06)+uVar*9.0+7.0);
  band=band*0.95+(lo-0.5)*1.5*min(uWave+uRipple*0.5,1.0);
  band+=ring*0.7;
  float rise=uIntro*uIntro*(3.0-2.0*uIntro);
  float h=sin(band+0.75*sin(band))*0.5+0.5;
  float lit=pow(h,mix(0.55,mix(1.6,5.0,smoothstep(0.3,0.75,lo2)),uDepth))*(0.6+0.7*lo2);
  lit=mix(0.3*(1.0-uDepth)*(1.0-uDepth),1.0,lit);
  float turn=(uPtr.x-0.5)*1.6*uOn;
  float spec=pow(max(sin(band+0.75*sin(band)+0.55+turn),0.0),9.0)*(0.35+0.65*lo2);
  float near=exp(-dm*dm*5.0)*uOn*0.35;
  vec3 col=mix(uColor,vec3(1.0),0.16*lit)*lit*(0.95+0.5*near)+uColor*0.035;
  col+=mix(uColor,uSheenC,0.6)*spec*uSheen*(0.55+0.7*near);
  col+=uColor*pow(h,2.0)*uGlow*0.7;
  vec3 pale=mix(uColor*(0.82+0.18*lit),vec3(1.0),smoothstep(0.42,0.95,lit+spec*uSheen*0.5+uGlow*0.1));
  col=mix(col,pale,uLight);
  col=mix(mix(vec3(0.0),vec3(1.0),uLight),col,rise);
  float g=hash(gl_FragCoord.xy+fract(uT)*61.0)-0.5;
  col+=g*0.09*uGrain*(0.4+lit);
  float a=edge(uv,uFade);
  gl_FragColor=vec4(clamp(col,0.0,1.0)*a,a);
}`;

export const SilkFlow: React.FC<SilkFlowProps> = ({ children, ...raw }) => {
  const { fps } = useVideoConfig();
  const real = useSeconds();
  const p = withPreset(raw);
  const color = cssColor(p.color);
  const sheenColor = cssColor(p.sheenColor);
  const uniforms = (seconds: number) => ({
    uT: seconds * p.speed * 0.2, uPtr: [0.5, 0.5], uLag: [0.5, 0.5], uVel: [0, 0], uHover: 0, uClick: [0.5, 0.5, 99], uIntro: p.intro ? Math.min(real / 1.8, 1) : 1,
    uColor: color, uSheenC: sheenColor, uScale: p.scale, uRot: p.rotation, uGrain: p.noiseIntensity,
    uSheen: p.sheen, uDepth: p.depth, uGlow: p.glow, uRipple: p.ripple, uWave: p.wave, uVar: p.variation,
    uOn: 0, uFade: p.fade, uLight: p.lightMode ? 1 : 0,
  });
  return (
    <AbsoluteFill>
      <Shader fragment={FRAGMENT} loop={p.loopFrames / fps} uniforms={uniforms} />
      {children}
    </AbsoluteFill>
  );
};
