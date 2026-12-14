import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { useSeconds } from '../../lib/motion';
import { cssColor, Shader } from '../../lib/shader';

export const galaxyFieldSchema = z.object({
  starColors: z.array(z.string()),
  hueShift: z.number().min(0).max(360),
  saturation: z.number().min(0).max(1),
  density: z.number().min(0.3).max(3),
  glowIntensity: z.number().min(0).max(1),
  starSize: z.number().min(0.3).max(3),
  flareIntensity: z.number().min(0).max(4),
  twinkleIntensity: z.number().min(0).max(1),
  starSpeed: z.number().min(0).max(4),
  speed: z.number().min(0).max(3),
  rotationSpeed: z.number().min(0).max(0.5),
  layers: z.number().min(2).max(8),
  direction: z.enum(['forward', 'backward']),
  autoCenterRepulsion: z.number().min(0).max(5),
  intro: z.boolean(),
  transparent: z.boolean(),
  backgroundColor: z.string(),
  lightMode: z.boolean(),
  opacity: z.number().min(0).max(1),
  focalX: z.number().min(0).max(1),
  focalY: z.number().min(0).max(1),
  angle: z.number().min(-180).max(180),
  loopFrames: z.number().int().min(0).max(1800),
});

export type GalaxyFieldProps = z.infer<typeof galaxyFieldSchema> & { children?: React.ReactNode };

export const galaxyFieldDefaults: z.infer<typeof galaxyFieldSchema> = {
  starColors: [],
  hueShift: 140,
  saturation: 0,
  density: 1,
  glowIntensity: 0.3,
  starSize: 1,
  flareIntensity: 1,
  twinkleIntensity: 0.3,
  starSpeed: 0.5,
  speed: 1,
  rotationSpeed: 0.1,
  layers: 4,
  direction: 'forward',
  autoCenterRepulsion: 0,
  intro: true,
  transparent: false,
  backgroundColor: '#000000',
  lightMode: false,
  opacity: 1,
  focalX: 0.5,
  focalY: 0.5,
  angle: 0,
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
uniform float uT;uniform float uZ;uniform float uAng;uniform vec2 uRot;uniform vec2 uFocal;uniform float uDensity;uniform float uGlow;uniform float uSize;uniform float uFlare;uniform float uTwinkle;uniform float uLayers;uniform float uHue;uniform float uSat;uniform float uColN;uniform vec3 uC0;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform vec3 uMouse;uniform float uRep;uniform float uShift;uniform float uAuto;uniform float uWarp;uniform float uLight;uniform float uOpacity;uniform vec4 uBg;
vec3 hsv(float h,float s,float v){vec3 k=clamp(abs(mod(h*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0,0.0,1.0);return v*mix(vec3(1.0),k,s);}
vec3 tint(float h,float h2){
  if(uColN>0.5){float k=floor(h*uColN);return k<0.5?uC0:(k<1.5?uC1:(k<2.5?uC2:uC3));}
  return hsv(fract(uHue/360.0+(h-0.5)*0.22),clamp(uSat*(0.55+0.45*h2),0.0,1.0),1.0);
}
vec3 stars(vec2 uv,float seed,vec2 radial,float px,float sc){
  vec3 acc=vec3(0.0);
  vec2 id=floor(uv);vec2 gv=fract(uv)-0.5;
  for(int j=-1;j<=1;j++){for(int i=-1;i<=1;i++){
    vec2 o=vec2(float(i),float(j));
    vec2 cid=id+o;
    float n=h21(cid+seed);
    if(n>0.3*uDensity)continue;
    vec2 r=h22(cid*1.31+seed+3.7);
    vec2 d=gv-o-(r-0.5)*0.9;
    float along=dot(d,radial);
    d=(d-along*radial)+radial*along/(1.0+uWarp*3.5);
    float big=fract(n*91.7+r.x*7.3);
    float size=(0.3+0.7*big*big*big)*uSize;
    float dist=length(d);
    float gk=min(uGlow/0.3,4.0);
    float rad=(0.007*size*sc+px*1.0)*(0.6+0.4*gk);
    float core=1.0-smoothstep(0.0,rad,dist);
    float halo=exp(-dist/(rad*5.0))*0.5*big;
    float fl=smoothstep(0.9,0.99,big)*uFlare*(1.0-uWarp);
    float cross=(exp(-abs(d.x)/(px*0.9+0.0008))*exp(-abs(d.y)/(rad*4.5))+exp(-abs(d.y)/(px*0.9+0.0008))*exp(-abs(d.x)/(rad*4.5)))*0.55*fl;
    float tw=1.0-uTwinkle*(0.5+0.5*sin(uT*(1.2+r.y*4.0)+n*400.0));
    vec3 c=mix(tint(r.x,r.y),vec3(1.0),core*0.6);
    acc+=c*(core*(0.7+0.6*big)+halo+cross)*tw*gk;
  }}
  return acc;
}
void main(){
  vec2 p=(gl_FragCoord.xy-uFocal*uResolution)/uResolution.y;
  vec2 m=(uMouse.xy-uFocal)*uResolution/uResolution.y;
  float c0=uRot.x;float s0=uRot.y;
  vec3 light=vec3(0.0);
  for(int i=0;i<8;i++){
    float k=float(i);
    if(k>=uLayers)break;
    float depth=fract(k/uLayers+uZ);
    float scale=mix(16.0,2.2,depth);
    float fade=smoothstep(0.0,0.25,depth)*smoothstep(1.0,0.8,depth);
    vec2 q=p;
    vec2 dm=q-m;
    float r2=dot(dm,dm);
    q+=dm/(sqrt(r2)+0.02)*uRep*0.03*exp(-r2*7.0)*uMouse.z*(0.4+depth);
    q-=m*uShift*uMouse.z*0.25*depth;
    q+=normalize(q+vec2(0.0001))*uAuto*0.03*exp(-dot(q,q)*5.0)*(0.4+depth);
    q=mat2(c0,-s0,s0,c0)*(rot(uAng)*q);
    vec2 radial=normalize(q+vec2(0.00001));
    light+=stars(q*scale+k*vec2(37.7,91.3),k*17.0+1.0,radial,scale/uResolution.y,sqrt(scale))*fade*(0.5+0.5*depth);
  }
  light*=1.0+uWarp*0.6;
  if(uLight>0.5){
    float k=clamp(max(light.r,max(light.g,light.b)),0.0,1.0);
    vec3 inkc=mix(vec3(0.07,0.08,0.12),light/max(k,0.001)*0.35,uSat);
    vec4 o=ink(inkc,k,1.0);
    gl_FragColor=(vec4(uBg.rgb*uBg.a,uBg.a)*(1.0-o.a)+o)*uOpacity;
    return;
  }
  vec4 o=lit(light,1.0);
  gl_FragColor=(vec4(uBg.rgb*uBg.a,uBg.a)*(1.0-o.a)+o)*uOpacity;
}`;

export const GalaxyField: React.FC<GalaxyFieldProps> = ({ children, ...raw }) => {
  const { fps } = useVideoConfig();
  const real = useSeconds();
  const p = raw;
  const cols = p.starColors.slice(0, 4);
  const pick = (i: number) => (cols.length ? cssColor(cols[i % cols.length]) : [1, 1, 1]);
  const bg = cssColor(p.backgroundColor);
  const warp = p.intro ? Math.exp(-real * 1.6) : 0;
  const turn = (p.angle * Math.PI) / 180;
  const uniforms = (seconds: number) => ({
    uT: seconds * p.speed,
    uZ: (p.direction === 'backward' ? -1 : 1) * (p.starSpeed * p.speed * 0.12 * seconds + (p.intro ? (1.4 * (1 - Math.exp(-real * 1.6))) / 1.6 : 0)),
    uAng: seconds * p.rotationSpeed * p.speed, uRot: [Math.cos(turn), Math.sin(turn)], uFocal: [p.focalX, p.focalY],
    uDensity: p.density, uGlow: p.glowIntensity, uSize: p.starSize, uFlare: p.flareIntensity, uTwinkle: p.twinkleIntensity,
    uLayers: Math.max(2, Math.min(8, Math.round(p.layers))), uHue: p.hueShift, uSat: p.saturation, uColN: cols.length,
    uC0: pick(0), uC1: pick(1), uC2: pick(2), uC3: pick(3), uMouse: [0.5, 0.5, 0], uRep: 0, uShift: 0, uAuto: p.autoCenterRepulsion,
    uWarp: warp, uLight: p.lightMode ? 1 : 0, uOpacity: p.opacity, uBg: p.transparent ? [0, 0, 0, 0] : [bg[0], bg[1], bg[2], 1],
  });
  return (
    <AbsoluteFill>
      <Shader fragment={FRAGMENT} loop={p.loopFrames / fps} uniforms={uniforms} />
      {children}
    </AbsoluteFill>
  );
};
