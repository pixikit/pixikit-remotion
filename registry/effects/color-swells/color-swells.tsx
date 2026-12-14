import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { cssColor, Shader } from '../../lib/shader';

export const colorSwellsSchema = z.object({
  speed: z.number().min(0).max(6),
  color1: z.string(),
  color2: z.string(),
  frequency: z.number().min(0.1).max(6),
  intensity: z.number().min(0.1).max(6),
  complexity: z.number().min(0).max(2.5),
  opacity: z.number().min(0).max(1),
  transparent: z.boolean(),
  backgroundColor: z.string(),
  seed: z.number().min(0).max(100),
  loopFrames: z.number().int().min(0).max(1800),
  steps: z.number().int().min(0).max(12),
});

export type ColorSwellsProps = z.infer<typeof colorSwellsSchema> & { children?: React.ReactNode };

export const colorSwellsDefaults: z.infer<typeof colorSwellsSchema> = {
  speed: 1,
  color1: '#00ff88',
  color2: '#0088ff',
  frequency: 1,
  intensity: 1,
  complexity: 1,
  opacity: 1,
  transparent: false,
  backgroundColor: '#0a0a12',
  seed: 0,
  loopFrames: 0,
  steps: 0,
};

const FRAGMENT = `uniform float uT;
uniform float uTr;
uniform vec4 uBg;
uniform float uOpacity;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform float uFrequency;
uniform float uIntensity;
uniform float uComplexity;
uniform float uSteps;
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
vec3 hueRot(vec3 c,float a){
  float k=cos(a);
  float s=sin(a);
  mat3 m=mat3(0.299+0.701*k+0.168*s,0.587-0.587*k+0.330*s,0.114-0.114*k-0.497*s,0.299-0.299*k-0.328*s,0.587+0.413*k+0.035*s,0.114-0.114*k+0.292*s,0.299-0.300*k+1.250*s,0.587-0.588*k-1.050*s,0.114+0.886*k-0.203*s);
  return clamp(m*c,0.0,1.0);
}
vec4 finish(vec3 col,float a){
  a=clamp(a,0.0,1.0);
  vec4 fg=vec4(col*a,a)*uOpacity;
  vec4 bg=vec4(uBg.rgb*uBg.a,uBg.a);
  return fg+bg*(1.0-fg.a);
}
void main(){
  vec2 p=(gl_FragCoord.xy-0.5*uResolution)/uResolution.y;
  float t=uT*0.3;
  vec2 q=p*(1.2+uFrequency*1.4);
  for(int i=0;i<6;i++){
    float fi=float(i);
    if(fi>=1.0+uComplexity*2.0)break;
    q+=0.55/(1.0+fi*0.6)*vec2(sin(q.y*1.6+t+fi*1.9),cos(q.x*1.4-t*0.8+fi*2.6));
  }
  float m=sin(q.x*1.7+q.y*1.1+t*0.5);
  float k=0.35+uIntensity*0.9;
  float cover=smoothstep(-0.18/k,0.18/k,m);
  float line=exp(-pow((m-0.0)*(5.0+uIntensity*3.0),2.0));
  float inner=smoothstep(0.55,1.0,m);
  vec3 col=mix(uColor1,uColor2,clamp(line*0.9+inner*0.35,0.0,1.0));
  float alpha=max(cover*0.92,line);
  if(uSteps>0.5){
    float band=min(floor(clamp(0.5+0.5*m,0.0,1.0)*(uSteps+1.0)),uSteps);
    col=mix(uColor1,uColor2,(band-1.0)/max(uSteps-1.0,1.0));
    alpha=step(0.5,band);
  }
  gl_FragColor=finish(col,alpha);
}`;

export const ColorSwells: React.FC<ColorSwellsProps> = ({ speed, color1, color2, frequency, intensity, complexity, opacity, transparent, backgroundColor, seed, loopFrames, steps, children }) => {
  const { fps } = useVideoConfig();
  const bg = cssColor(backgroundColor);
  const c1 = cssColor(color1);
  const c2 = cssColor(color2);
  return (
    <AbsoluteFill>
      <Shader
        fragment={FRAGMENT}
        loop={loopFrames / fps}
        uniforms={(seconds) => ({
          uT: seconds * speed + seed * 10,
          uTr: seconds,
          uBg: transparent ? [0, 0, 0, 0] : [bg[0], bg[1], bg[2], 1],
          uOpacity: opacity,
          uColor1: c1,
          uColor2: c2,
          uFrequency: frequency,
          uIntensity: intensity,
          uComplexity: complexity,
          uSteps: steps,
        })}
      />
      {children}
    </AbsoluteFill>
  );
};
