import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { cssColor, Shader } from '../../lib/shader';

export const jumpStreaksSchema = z.object({
  speed: z.number().min(0.1).max(3),
  primaryColor: z.string(),
  secondaryColor: z.string(),
  tertiaryColor: z.string(),
  streakCount: z.number().min(32).max(256),
  stretchFactor: z.number().min(0.01).max(0.2),
  intensity: z.number().min(0).max(3),
  rotation: z.number().min(-3.14).max(3.14),
  fadePower: z.number().min(0.5).max(4),
  opacity: z.number().min(0).max(1),
  backgroundColor: z.string(),
  seed: z.number().min(0).max(100),
  loopFrames: z.number().int().min(0).max(1800),
});

export type JumpStreaksProps = z.infer<typeof jumpStreaksSchema> & { children?: React.ReactNode };

export const jumpStreaksDefaults: z.infer<typeof jumpStreaksSchema> = {
  speed: 0.5,
  primaryColor: '#5227FF',
  secondaryColor: '#FF9FFC',
  tertiaryColor: '#B19EEF',
  streakCount: 128,
  stretchFactor: 0.05,
  intensity: 1,
  rotation: 0,
  fadePower: 2,
  opacity: 1,
  backgroundColor: '#05030f',
  seed: 0,
  loopFrames: 0,
};

const FRAGMENT = `uniform float uT;uniform vec3 uMouse;uniform vec4 uBg;uniform float uInk;uniform vec3 uK0;uniform vec3 uK1;uniform vec3 uK2;uniform vec3 uK3;
float h11(float p){p=fract(p*0.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 p3=fract(vec3(p.xyx)*0.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float vn(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h21(i),h21(i+vec2(1.0,0.0)),f.x),mix(h21(i+vec2(0.0,1.0)),h21(i+vec2(1.0,1.0)),f.x),f.y);}
float fbm(vec2 p){float a=0.5;float s=0.0;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.3,9.1);a*=0.5;}return s/0.9375;}
uniform float uSpeed;uniform float uInt;uniform float uRot;uniform float uOp;uniform float uStretch;uniform float uFade;uniform float uComp;uniform float uCount;uniform vec3 uC0;uniform vec3 uC1;uniform vec3 uC2;
vec4 layer(float r,float a,float nA,float seed){
  vec4 acc=vec4(0.0);
  float ib=floor(a/6.2831853*nA);
  for(int di=-1;di<=1;di++){
    float i=mod(ib+float(di)+nA,nA);
    vec2 id=vec2(i,seed);
    vec3 h=vec3(h21(id),h21(id+7.7),h21(id+19.3));
    float z=fract(h.x*13.0+uT*uSpeed*0.35*(0.35+0.65*h.y));
    float sq=1.0-0.3*uComp;
    float rh=(0.1+1.6*pow(z,2.3))*sq;
    float zt=max(z-uStretch*(1.0+3.0*h.y)*(1.0-0.6*uComp),0.0);
    float rt=(0.1+1.6*pow(zt,2.3))*sq;
    float as=(i+0.5+(h.z-0.5)*0.8)/nA*6.2831853;
    float da=a-as;da=mod(da+3.14159265,6.2831853)-3.14159265;
    float t=(r-rt)/max(rh-rt,1e-4);
    float w=(0.0014+0.0105*rh)*(0.6+0.8*h.y)*(0.3+0.7*clamp(t,0.0,1.0));
    float soft=0.06;
    float along=smoothstep(-soft,soft,t)*(1.0-smoothstep(1.0-soft,1.0+soft,t));
    float cross=1.0-smoothstep(w*0.45,w*1.25,abs(da)*r);
    float core=1.0-smoothstep(0.0,w*0.6,abs(da)*r);
    float vis=pow(smoothstep(0.0,0.35,z),uFade*0.5)*(1.0-smoothstep(0.93,1.0,z));
    vec3 c=h.z<0.4?uC0:(h.z<0.75?uC1:uC2);
    float hd=smoothstep(0.55,1.0,t);
    float k=along*cross*vis*(0.25+0.9*t*t);
    acc+=vec4(c*k+vec3(core*along*vis*(0.1+0.7*hd)),k);
  }
  return acc;
}
void main(){
  vec2 res=uResolution;
  vec2 p=(gl_FragCoord.xy-0.5*res)/res.y;
  float r=length(p);
  float a=atan(p.y,p.x)+uRot;a=mod(a,6.2831853);
  vec4 acc=vec4(0.0);
  acc+=layer(r,a,uCount*0.5,1.0);
  acc+=layer(r,a,uCount*0.7,11.0);
  acc+=layer(r,a,uCount*0.9,23.0);
  acc+=layer(r,a,uCount*1.2,37.0);
  vec3 c=acc.rgb*uInt;
  float al=clamp(max(c.r,max(c.g,c.b)),0.0,1.0)*uOp;
  vec3 sc=c/max(max(c.r,max(c.g,c.b)),0.001);
  gl_FragColor=vec4(sc*al,al);
}`;

export const JumpStreaks: React.FC<JumpStreaksProps> = ({ children, ...raw }) => {
  const { fps } = useVideoConfig();
  const p = raw;
  const bg = cssColor(p.backgroundColor);
  const rest = [0.5, 0.5, 99];
  const colors = { uC0: cssColor(p.primaryColor), uC1: cssColor(p.secondaryColor), uC2: cssColor(p.tertiaryColor) };
  const uniforms = (seconds: number) => ({
    uT: seconds + p.seed * 10, uMouse: [0.5, 0.5, 0], uBg: [bg[0], bg[1], bg[2], 1], uInk: 0, uK0: rest, uK1: rest, uK2: rest, uK3: rest,
    uSpeed: p.speed, uInt: p.intensity, uRot: p.rotation, uOp: p.opacity, uStretch: p.stretchFactor, uFade: p.fadePower, uComp: 0,
    uCount: Math.round(p.streakCount), ...colors,
  });
  return (
    <AbsoluteFill>
      <Shader fragment={FRAGMENT} loop={p.loopFrames / fps} uniforms={uniforms} />
      {children}
    </AbsoluteFill>
  );
};
