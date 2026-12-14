import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { useSeconds, useUnit } from '../../lib/motion';
import { cssColor, Shader } from '../../lib/shader';

export const scanBeamSchema = z.object({
  preset: z.enum(['scanner', 'phosphor', 'ember', 'ice', 'mono', 'dense', 'storm', 'calm']),
  color1: z.string(),
  color2: z.string(),
  color3: z.string(),
  speed: z.number().min(0).max(2),
  sweepSpeed: z.number().min(0).max(1.5),
  sweepWidth: z.number().min(0.4).max(4),
  trail: z.number().min(0).max(1),
  reverse: z.boolean(),
  scale: z.number().min(0.5).max(3),
  frequency: z.number().min(0.2).max(4),
  ripple: z.number().min(0).max(1),
  bandDensity: z.number().min(3).max(40),
  lineWidth: z.number().min(0.4).max(4),
  glow: z.number().min(0).max(1.5),
  scanDirection: z.enum(['vertical', 'horizontal', 'diagonal']),
  colorSpread: z.number().min(0).max(1),
  brightness: z.number().min(0.2).max(2),
  vignette: z.number().min(0).max(1),
  scanline: z.boolean(),
  scanlineIntensity: z.number().min(0).max(1),
  grain: z.boolean(),
  grainIntensity: z.number().min(0).max(0.2),
  opacity: z.number().min(0).max(1),
  intro: z.boolean(),
  lightMode: z.boolean(),
  blend: z.enum(['normal', 'screen', 'lighten', 'overlay', 'soft-light', 'multiply']),
  loopFrames: z.number().int().min(0).max(1800),
});

export type ScanBeamProps = z.infer<typeof scanBeamSchema> & { children?: React.ReactNode };

export const scanBeamDefaults: z.infer<typeof scanBeamSchema> = {
  preset: 'scanner',
  color1: '#5227ff',
  color2: '#ff9ffc',
  color3: '#ffffff',
  speed: 0.5,
  sweepSpeed: 0.25,
  sweepWidth: 1.6,
  trail: 0.5,
  reverse: false,
  scale: 1.5,
  frequency: 2,
  ripple: 0.22,
  bandDensity: 11,
  lineWidth: 1.2,
  glow: 0.6,
  scanDirection: 'vertical',
  colorSpread: 0.7,
  brightness: 1,
  vignette: 0.3,
  scanline: true,
  scanlineIntensity: 0.5,
  grain: true,
  grainIntensity: 0.04,
  opacity: 1,
  intro: true,
  lightMode: false,
  blend: 'screen',
  loopFrames: 0,
};

const OPTIONS = {
  preset: ['scanner', 'phosphor', 'ember', 'ice', 'mono', 'dense', 'storm', 'calm'],
  scanDirection: ['vertical', 'horizontal', 'diagonal'],
  mouseMode: ['repel', 'attract'],
  clickEffect: ['ping', 'none'],
} as const;

const PRESETS: Record<string, Record<string, unknown>> = {
  scanner: { trail: 0.5, ripple: 0.22, colorSpread: 0.7, color1: '#5227ff', color2: '#ff9ffc', color3: '#ffffff', speed: 0.5, sweepSpeed: 0.25, scanDirection: 'vertical', frequency: 2, bandDensity: 11, lineWidth: 1.2, glow: 0.6, sweepWidth: 1.6 },
  phosphor: { trail: 0.9, ripple: 0.14, colorSpread: 0.2, color1: '#14532d', color2: '#4ade80', color3: '#ecfccb' },
  ember: { speed: 0.7, ripple: 0.32, color1: '#7c2d12', color2: '#fb923c', color3: '#fff7ed' },
  ice: { sweepSpeed: 0.3, scanDirection: 'diagonal', color1: '#1e3a8a', color2: '#60a5fa', color3: '#ffffff' },
  mono: { colorSpread: 0, color1: '#3f3f46', color2: '#d4d4d8', color3: '#ffffff' },
  dense: { frequency: 1.6, ripple: 0.14, bandDensity: 26, lineWidth: 0.8, glow: 0.4 },
  storm: { speed: 1.2, sweepSpeed: 0.6, sweepWidth: 1, frequency: 3, ripple: 0.6, colorSpread: 0.9 },
  calm: { speed: 0.22, sweepSpeed: 0.12, trail: 0.95, ripple: 0.12, glow: 0.8 },
};

function withPreset<T extends { preset: string }>(raw: T): T {
  const next = PRESETS[raw.preset];
  if (!next || raw.preset === 'scanner') return raw;
  const base = PRESETS['scanner'];
  const out: Record<string, unknown> = { ...raw };
  for (const key in next) {
    if (String(out[key]).toLowerCase() === String(base[key]).toLowerCase()) out[key] = next[key];
  }
  return out as unknown as T;
}

const FRAGMENT = `uniform float uT;uniform float uDpr;uniform vec2 uMouse;uniform float uHover;uniform float uIntroT;
uniform vec3 uClick0;uniform vec3 uClick1;uniform vec3 uClick2;uniform vec3 uClick3;
uniform float uPreset;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uSpeed;
uniform float uSweepSpeed;
uniform float uSweepWidth;
uniform float uTrail;
uniform float uReverse;
uniform float uScale;
uniform float uFrequency;
uniform float uRipple;
uniform float uBandDensity;
uniform float uLineWidth;
uniform float uGlow;
uniform float uScanDirection;
uniform float uColorSpread;
uniform float uBrightness;
uniform float uVignette;
uniform float uScanline;
uniform float uScanlineIntensity;
uniform float uGrain;
uniform float uGrainIntensity;
uniform float uOpacity;
uniform float uMouseInteraction;
uniform float uMouseMode;
uniform float uMouseRadius;
uniform float uMouseStrength;
uniform float uClickEffect;
uniform float uIntro;
uniform float uLightMode;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);}
float fbm(vec2 p){float a=0.5;float s=0.0;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+vec2(17.1,9.2);a*=0.5;}return s;}
mat2 rot(float a){float c=cos(a);float s=sin(a);return mat2(c,-s,s,c);}
uniform float uSweep;
float ping(vec3 c,vec2 p,float asp){
  float d=length(p-(c.xy-0.5)*vec2(asp,1.0));
  return exp(-pow((d-c.z*0.55)/0.05,2.0))*exp(-c.z*1.4);
}
void main(){
  vec2 fc=gl_FragCoord.xy;
  float asp=uResolution.x/uResolution.y;
  vec2 p=(fc-0.5*uResolution)/uResolution.y;
  vec2 m=(uMouse-0.5)*vec2(asp,1.0);
  float ang=uScanDirection<0.5?0.0:uScanDirection<1.5?1.5708:0.7854;
  vec2 q=rot(ang)*p/uScale;
  vec2 mq=rot(ang)*m/uScale;
  float t=uT;
  float k=uFrequency*3.1416/asp;
  float wave=uRipple*0.38*(sin(q.x*k+t*1.6)+0.35*sin(q.x*k*0.47-t*1.1+1.7));
  vec2 dm=q-mq;
  float rad=uMouseRadius*0.5/uScale;
  float near=uHover*exp(-dot(dm,dm)/(rad*rad));
  float bend=uMouseStrength*0.09*near*clamp(dm.y/rad,-1.0,1.0)*(uMouseMode<0.5?-1.0:1.0);
  float y=q.y-wave+bend;
  float dens=uBandDensity*1.63;
  float li=floor(y*dens+0.5);
  float yl=li/dens;
  float dpx=(y*dens-li)/dens*uScale*uResolution.y;
  float dirn=uReverse>0.5?-1.0:1.0;
  float span=uSweepWidth*0.6;
  float head=uSweep*dirn;
  float f=fract((head-yl*dirn)/span+0.5);
  float behind=f*span;
  float ahead=(1.0-f)*span;
  float lit=max(exp(-behind/(0.02+uTrail*0.34)),exp(-ahead/0.05));
  float hit=0.0;
  if(uClickEffect<0.5){
    hit=ping(uClick0,p,asp)+ping(uClick1,p,asp)+ping(uClick2,p,asp);
  }
  lit=clamp(lit+near*0.45+hit,0.0,1.4);
  float on=uIntro>0.5?smoothstep(0.0,0.9,uIntroT-(0.5-p.y)*0.5):1.0;
  float w=uLineWidth*uDpr*0.5*(1.0+lit*1.3);
  float o=uColorSpread*1.6*uDpr*lit;
  vec3 d3=abs(vec3(dpx-o,dpx,dpx+o));
  vec3 core=smoothstep(vec3(w+1.0*uDpr),vec3(w-0.2*uDpr),d3);
  float halo=uGlow*lit*exp(-abs(dpx)/(9.0*uDpr))*0.55;
  vec3 tint=mix(uColor1,uColor2,smoothstep(0.05,0.6,lit));
  tint=mix(tint,uColor3,smoothstep(0.6,1.0,lit));
  float level=(0.16+0.84*min(lit,1.0))*uBrightness*on;
  vec3 col=mix(tint*core.g,vec3(core.r,core.g,core.b)*mix(tint,vec3(1.0),0.5),uColorSpread*smoothstep(0.3,1.0,lit))*level;
  col+=mix(uColor2,uColor1,0.4)*halo*uBrightness*on;
  vec2 s=fc/uResolution;
  float vg=mix(1.0,smoothstep(0.0,0.5,min(min(s.x,1.0-s.x),min(s.y,1.0-s.y))*1.6),uVignette);
  col*=vg;
  if(uScanline>0.5)col*=1.0-uScanlineIntensity*0.55*(0.5+0.5*sin(fc.y/uDpr*2.0944));
  if(uGrain>0.5)col*=1.0+(hash(fc+fract(t)*57.3)-0.5)*uGrainIntensity*8.0;
  float a=clamp(max(col.r,max(col.g,col.b)),0.0,1.0);
  if(uLightMode>0.5){
    vec3 inkc=mix(uColor1,uColor2,smoothstep(0.1,0.8,lit))*0.6;
    gl_FragColor=vec4(inkc*a,a)*uOpacity;
  }else{
    gl_FragColor=vec4(min(col,vec3(1.0)),a)*uOpacity;
  }
}`;

export const ScanBeam: React.FC<ScanBeamProps> = ({ children, ...raw }) => {
  const { fps } = useVideoConfig();
  const real = useSeconds();
  const u = useUnit();
  const p = withPreset(raw);
  const c1 = cssColor(p.color1);
  const c2 = cssColor(p.color2);
  const c3 = cssColor(p.color3);
  const uniforms = (seconds: number) => ({
    uT: seconds * p.speed, uDpr: 2.5 * u, uMouse: [0.5, 0.5], uHover: 0, uIntroT: p.intro ? real : 99,
    uClick0: [0, 0, 99], uClick1: [0, 0, 99], uClick2: [0, 0, 99], uClick3: [0, 0, 99], uSweep: seconds * p.sweepSpeed,
    uPreset: OPTIONS.preset.indexOf(p.preset), uColor1: c1, uColor2: c2, uColor3: c3, uSpeed: p.speed, uSweepSpeed: p.sweepSpeed,
    uSweepWidth: p.sweepWidth, uTrail: p.trail, uReverse: p.reverse ? 1 : 0, uScale: p.scale, uFrequency: p.frequency, uRipple: p.ripple,
    uBandDensity: p.bandDensity, uLineWidth: p.lineWidth, uGlow: p.glow, uScanDirection: OPTIONS.scanDirection.indexOf(p.scanDirection),
    uColorSpread: p.colorSpread, uBrightness: p.brightness, uVignette: p.vignette, uScanline: p.scanline ? 1 : 0,
    uScanlineIntensity: p.scanlineIntensity, uGrain: p.grain ? 1 : 0, uGrainIntensity: p.grainIntensity, uOpacity: p.opacity,
    uMouseInteraction: 0, uMouseMode: 0, uMouseRadius: 0.5, uMouseStrength: 0, uClickEffect: 1, uIntro: p.intro ? 1 : 0, uLightMode: p.lightMode ? 1 : 0,
  });
  return (
    <AbsoluteFill>
      {children}
      <Shader fragment={FRAGMENT} loop={p.loopFrames / fps} uniforms={uniforms} style={{ mixBlendMode: p.blend }} />
    </AbsoluteFill>
  );
};
