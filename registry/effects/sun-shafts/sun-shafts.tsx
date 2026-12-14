import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { useSeconds } from '../../lib/motion';
import { cssColor, Shader } from '../../lib/shader';

export const sunShaftsSchema = z.object({
  raysOrigin: z.enum(['top-center', 'top-left', 'top-right', 'left', 'right', 'bottom-center', 'bottom-left', 'bottom-right']),
  raysColor: z.string(),
  raysSpeed: z.number().min(0).max(3),
  lightSpread: z.number().min(0.1).max(2),
  rayLength: z.number().min(0.5).max(4),
  rayDensity: z.number().min(0.3).max(4),
  tilt: z.number().min(-60).max(60),
  raySharpness: z.number().min(0).max(1),
  glow: z.number().min(0).max(2),
  haze: z.number().min(0).max(1),
  atmosphere: z.number().min(0).max(1),
  intensity: z.number().min(0.2).max(2),
  pulsating: z.boolean(),
  fadeDistance: z.number().min(0.2).max(5),
  saturation: z.number().min(0).max(2),
  noiseAmount: z.number().min(0).max(0.5),
  distortion: z.number().min(0).max(1),
  intro: z.boolean(),
  lightMode: z.boolean(),
  opacity: z.number().min(0).max(1),
  backgroundColor: z.string(),
  seed: z.number().min(0).max(100),
  loopFrames: z.number().int().min(0).max(1800),
});

export type SunShaftsProps = z.infer<typeof sunShaftsSchema> & { children?: React.ReactNode };

export const sunShaftsDefaults: z.infer<typeof sunShaftsSchema> = {
  raysOrigin: 'top-center',
  raysColor: '#ffffff',
  raysSpeed: 1,
  lightSpread: 0.7,
  rayLength: 3,
  rayDensity: 1.5,
  tilt: 0,
  raySharpness: 0.8,
  glow: 0.6,
  haze: 0.1,
  atmosphere: 0.4,
  intensity: 2,
  pulsating: false,
  fadeDistance: 2.2,
  saturation: 1,
  noiseAmount: 0,
  distortion: 0,
  intro: true,
  lightMode: false,
  opacity: 1,
  backgroundColor: '#0a0a12',
  seed: 0,
  loopFrames: 0,
};

const FRAGMENT = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h22(vec2 p){float n=h21(p);return vec2(n,h21(p+n*37.1+11.3));}
float vn(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h21(i),h21(i+vec2(1.0,0.0)),f.x),mix(h21(i+vec2(0.0,1.0)),h21(i+vec2(1.0,1.0)),f.x),f.y);}
float fbm(vec2 p){float a=0.5;float s=0.0;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(17.3,9.1);a*=0.5;}return s/0.96875;}
mat2 rot(float a){float c=cos(a);float s=sin(a);return mat2(c,-s,s,c);}
vec3 sat3(vec3 c,float s){float l=dot(c,vec3(0.299,0.587,0.114));return max(mix(vec3(l),c,s),0.0);}
vec4 lit(vec3 c,float o){c=clamp(c,0.0,1.0);float a=max(c.r,max(c.g,c.b));return vec4(c,a)*o;}
vec4 ink(vec3 c,float k,float o){k=clamp(k,0.0,1.0)*o;return vec4(c*k,k);}
uniform float uT;uniform vec2 uSrc;uniform vec2 uDir;uniform vec3 uColor;uniform float uSpread;uniform float uLen;uniform float uDens;uniform float uSharp;uniform float uGlow;uniform float uHaze;uniform float uAtmo;uniform float uInt;uniform float uBreath;uniform float uFade;uniform float uSat;uniform float uInfl;uniform float uShadow;uniform vec3 uMouse;uniform float uA0;uniform float uA1;uniform float uNoise;uniform float uDist;uniform float uIntro;uniform float uLight;uniform float uOpacity;
float sang(vec2 a,vec2 b){return atan(a.x*b.y-a.y*b.x,dot(a,b));}
void main(){
  float asp=uResolution.x/uResolution.y;
  vec2 st=gl_FragCoord.xy/uResolution;st.y=1.0-st.y;
  vec2 P=vec2(st.x,st.y/asp);
  vec2 S=vec2(uSrc.x,uSrc.y/asp);
  vec2 M=vec2(uMouse.x,uMouse.y/asp);
  vec2 v=P-S;
  v+=uDist*0.02*vec2(sin(P.y*40.0+uT*2.3),cos(P.x*33.0-uT*1.9))*length(v);
  float dist=length(v);
  vec2 dir=normalize(mix(uDir,normalize(M-S),clamp(uInfl,0.0,1.0)*uMouse.z));
  float ang=sang(dir,v);
  float am=sang(dir,M-S);
  float dm=length(M-S);
  float halfA=max(uSpread,0.05)*1.6;
  float cone=pow(clamp(1.0-abs(ang)/halfA,0.0,1.0),1.2);
  float a=ang/halfA*uDens;
  float r1=0.5+0.5*sin(a*15.0+uT*0.35+sin(a*6.3-uT*0.22)*1.4);
  float r2=0.5+0.5*sin(a*34.0-uT*0.3+2.1+sin(a*11.0+uT*0.17));
  float sh=r1*(0.55+0.45*r2);
  sh=mix(0.55+0.45*sh,0.25+0.75*smoothstep(0.15,0.75,sh),clamp(uSharp,0.0,1.0));
  float hz=fbm(vec2(ang*5.0,dist*3.5-uT*0.12));
  sh*=mix(1.0,0.35+1.3*hz,clamp(uHaze,0.0,1.0));
  float reach=max(uLen*0.5*uIntro,0.001);
  float lenF=clamp(1.0-dist/reach,0.0,1.0);
  float fall=exp(-dist*4.0/max(uFade,0.05));
  float beam=cone*sh*lenF*fall;
  float shade=exp(-pow((ang-am)/(0.035+0.07*max(dist-dm,0.0)),2.0))*smoothstep(dm,dm+0.04,dist);
  beam*=1.0-0.8*shade*uShadow*uMouse.z;
  float p0=exp(-pow((dist-0.2-uA0*0.75)/0.1,2.0))*exp(-uA0*1.3);
  float p1=exp(-pow((dist-0.2-uA1*0.75)/0.1,2.0))*exp(-uA1*1.3);
  beam*=1.0+2.2*(p0+p1);
  beam*=1.0-uBreath*(0.25+0.25*sin(uT*1.6));
  float src=exp(-max(dist-0.2,0.0)*11.0)*uGlow*0.3*pow(clamp(1.0-abs(ang)/(halfA*2.2),0.0,1.0),0.6)*uIntro*(1.0+p0+p1);
  vec3 c=mix(uColor,uColor*vec3(0.5,0.68,1.0),clamp(uAtmo,0.0,1.0)*smoothstep(0.05,0.7,dist));
  float wide=pow(clamp(1.0-abs(ang)/(halfA*2.4),0.0,1.0),1.5)*exp(-dist*1.4/max(uFade,0.05))*uIntro;
  float gl2=uGlow*(0.75+0.25*uGlow);
  vec3 light=sat3(c,uSat)*(beam*0.3+gl2*(beam*0.5+wide*0.6)+src*0.6)*uInt;
  light*=1.0-clamp(uNoise,0.0,1.0)*1.6*h21(gl_FragCoord.xy+fract(uT)*91.0);
  light+=(h21(gl_FragCoord.xy)-0.5)/255.0;
  if(uLight>0.5){float k=clamp(dot(light,vec3(0.33))*1.1,0.0,1.0);vec3 inkc=mix(vec3(0.95,0.75,0.3),sat3(c,uSat)*vec3(0.25,0.45,0.95),0.5+0.5*smoothstep(0.0,0.6,dist));gl_FragColor=ink(inkc,k*0.75,uOpacity);return;}
  gl_FragColor=lit(light,uOpacity);
}`;

const ORIGIN: Record<string, [number, number, number, number]> = {
  'top-center': [0.5, -0.3, 0, 1],
  'top-left': [-0.12, -0.2, 0.7071, 0.7071],
  'top-right': [1.12, -0.2, -0.7071, 0.7071],
  left: [-0.2, 0.5, 1, 0],
  right: [1.2, 0.5, -1, 0],
  'bottom-center': [0.5, 1.3, 0, -1],
  'bottom-left': [-0.12, 1.2, 0.7071, -0.7071],
  'bottom-right': [1.12, 1.2, -0.7071, -0.7071],
};

export const SunShafts: React.FC<SunShaftsProps> = ({ children, ...raw }) => {
  const { fps } = useVideoConfig();
  const real = useSeconds();
  const p = raw;
  const color = cssColor(p.raysColor);
  const o = ORIGIN[p.raysOrigin] ?? ORIGIN['top-center'];
  const ta = (p.tilt * Math.PI) / 180;
  const i = p.intro ? Math.min(1, real / 1.8) : 1;
  const uniforms = (seconds: number) => ({
    uT: seconds * p.raysSpeed + p.seed * 10, uSrc: [o[0], o[1]], uDir: [o[2] * Math.cos(ta) - o[3] * Math.sin(ta), o[2] * Math.sin(ta) + o[3] * Math.cos(ta)],
    uColor: color, uSpread: p.lightSpread, uLen: p.rayLength, uDens: p.rayDensity, uSharp: p.raySharpness, uGlow: p.glow, uHaze: p.haze,
    uAtmo: p.atmosphere, uInt: p.intensity, uBreath: p.pulsating ? 1 : 0, uFade: p.fadeDistance, uSat: p.saturation, uInfl: 0, uShadow: 0,
    uMouse: [0.5, 0.5, 0], uA0: 99, uA1: 99, uNoise: p.noiseAmount, uDist: p.distortion, uIntro: 1 - (1 - i) * (1 - i),
    uLight: p.lightMode ? 1 : 0, uOpacity: p.opacity,
  });
  return (
    <AbsoluteFill style={{ background: p.backgroundColor }}>
      <Shader fragment={FRAGMENT} loop={p.loopFrames / fps} uniforms={uniforms} />
      {children}
    </AbsoluteFill>
  );
};
