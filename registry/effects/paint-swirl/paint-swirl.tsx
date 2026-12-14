import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { useSeconds, useUnit } from '../../lib/motion';
import { cssColor, Shader } from '../../lib/shader';

export const paintSwirlSchema = z.object({
  color1: z.string(),
  color2: z.string(),
  color3: z.string(),
  contrast: z.number().min(1).max(8),
  lighting: z.number().min(0).max(1.2),
  swirl: z.number().min(0).max(1),
  speed: z.number().min(0).max(3),
  rotationSpeed: z.number().min(-5).max(5),
  scale: z.number().min(0.4).max(3),
  detail: z.number().min(1).max(8),
  pixelSize: z.number().min(0).max(12),
  crt: z.number().min(0).max(1),
  intro: z.boolean(),
  lightMode: z.boolean(),
  opacity: z.number().min(0).max(1),
  offsetX: z.number().min(-0.5).max(0.5),
  offsetY: z.number().min(-0.5).max(0.5),
  seed: z.number().min(0).max(100),
  loopFrames: z.number().int().min(0).max(1800),
});

export type PaintSwirlProps = z.infer<typeof paintSwirlSchema> & { children?: React.ReactNode };

export const paintSwirlDefaults: z.infer<typeof paintSwirlSchema> = {
  color1: '#DE443B',
  color2: '#006BB4',
  color3: '#162325',
  contrast: 3.5,
  lighting: 0.4,
  swirl: 0.25,
  speed: 1,
  rotationSpeed: 0,
  scale: 1,
  detail: 5,
  pixelSize: 1.5,
  crt: 0,
  intro: true,
  lightMode: false,
  opacity: 1,
  offsetX: 0,
  offsetY: 0,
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
uniform float uT;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform float uContrast;uniform float uGloss;uniform float uSwirl;uniform float uSpin;uniform float uScale;uniform float uDetail;uniform vec2 uOff;uniform float uPix;uniform float uCrt;uniform vec3 uMouse;uniform float uStir;uniform float uLm;uniform float uOpacity;
vec2 fold(vec2 uv,float t){
  float r=length(uv);
  float a=atan(uv.y,uv.x)+uSpin+uSwirl*10.0*(0.55-r)-t*0.12;
  vec2 q=vec2(cos(a),sin(a))*r*64.0;
  float f=1.0;
  for(int i=0;i<8;i++){
    float k=float(i);
    if(k>=uDetail)break;
    q+=vec2(sin(q.y*0.12*f+t*0.6+k*1.3)+0.6*sin((q.x+q.y)*0.083*f-t*0.4+k),cos(q.x*0.11*f-t*0.5+k*2.1)+0.6*cos((q.x-q.y)*0.071*f+t*0.3+k*0.7))*(15.0/pow(f,0.8));
    q=rot(0.45)*q;
    f*=1.36;
  }
  return q;
}
float field(vec2 q,float r){return sin(q.x*0.16)+sin(q.y*0.15+sin(q.x*0.08)*1.3)+(r-0.25)*6.5;}
void main(){
  vec2 fc=gl_FragCoord.xy;
  if(uPix>0.5){fc=(floor(fc/uPix)+0.5)*uPix;}
  float diag=length(uResolution);
  vec2 uv=(fc-0.5*uResolution)/diag-uOff;
  vec2 m=(uMouse.xy-0.5)*uResolution/diag-uOff;
  uv-=m*0.18*uMouse.z;
  vec2 dm=uv-(m*0.82);
  float near=exp(-dot(dm,dm)*38.0)*uMouse.z;
  uv=m*0.82+rot((0.9+uStir*1.6)*near)*dm;
  uv/=max(uScale,0.05);
  float r=length(uv);
  float t=uT*0.07;
  vec2 q=fold(uv,t);
  float n=field(q,r);
  float e=0.0008;
  float nx=field(fold(uv+vec2(e,0.0),t),r);
  float ny=field(fold(uv+vec2(0.0,e),t),r);
  vec2 g=clamp(vec2(nx-n,ny-n)/e*0.0035,-3.0,3.0);
  float kc=max(uContrast,0.2)*0.22;
  float w1=smoothstep(0.5-0.5/kc,0.5+0.5/kc,n*0.5+0.24);
  float w2=smoothstep(0.5-0.5/kc,0.5+0.5/kc,-n*0.5-0.04);
  vec3 gap=mix(uC3,mix(uC3,vec3(1.0),0.86),uLm);
  vec3 c=gap;
  c=mix(c,uC1,w1);
  c=mix(c,uC2,w2);
  vec3 nrm=normalize(vec3(-g,1.0));
  float spec=pow(max(dot(nrm,normalize(vec3(-0.45,0.6,0.75))),0.0),7.0);
  float sheen=pow(max(dot(nrm,normalize(vec3(0.3,0.5,1.0))),0.0),3.0);
  c+=(spec*1.7+sheen*0.25-0.22)*uGloss*0.75*(w1+w2);
  c*=1.0-0.2*(1.0-max(w1,w2))*(1.0-uLm);
  c=mix(c,vec3(1.0),0.3*uLm);
  if(uCrt>0.0){
    vec2 st=gl_FragCoord.xy/uResolution;
    float sl=0.5+0.5*sin(gl_FragCoord.y*3.14159/max(uPix,2.0));
    c*=1.0-uCrt*0.1*sl;
    vec2 e2=st*(1.0-st);
    c*=mix(1.0,clamp(pow(e2.x*e2.y*16.0,0.1),0.0,1.0),uCrt);
  }
  c+=(h21(gl_FragCoord.xy)-0.5)/255.0;
  gl_FragColor=vec4(clamp(c,0.0,1.0),1.0)*uOpacity;
}`;

export const PaintSwirl: React.FC<PaintSwirlProps> = ({ children, ...raw }) => {
  const { fps } = useVideoConfig();
  const real = useSeconds();
  const u = useUnit();
  const p = raw;
  const c1 = cssColor(p.color1);
  const c2 = cssColor(p.color2);
  const c3 = cssColor(p.color3);
  const uniforms = (seconds: number) => {
    const intro = p.intro ? Math.min(1, real / 2.2) : 1;
    const io = 1 - intro;
    return {
      uT: seconds * p.speed + p.seed * 10, uC1: c1, uC2: c2, uC3: c3, uContrast: p.contrast, uGloss: p.lighting,
      uSwirl: p.swirl + io * io * 0.8, uSpin: seconds * p.rotationSpeed * 0.12 + io * io * io * 5, uScale: p.scale,
      uDetail: Math.max(1, Math.min(8, Math.round(p.detail))), uOff: [p.offsetX, p.offsetY], uPix: p.pixelSize * 2.5 * u, uCrt: p.crt,
      uMouse: [0.5, 0.5, 0], uStir: 0, uLm: p.lightMode ? 1 : 0, uOpacity: p.opacity * (0.2 + 0.8 * Math.min(1, intro * 3)),
    };
  };
  return (
    <AbsoluteFill>
      <Shader fragment={FRAGMENT} loop={p.loopFrames / fps} uniforms={uniforms} />
      {children}
    </AbsoluteFill>
  );
};
