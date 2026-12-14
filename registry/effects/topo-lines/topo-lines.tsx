import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { useSeconds, useUnit } from '../../lib/motion';
import { cssColor, Shader } from '../../lib/shader';

export const topoLinesSchema = z.object({
  color: z.string(),
  lineCount: z.number().min(6).max(60),
  lineWidth: z.number().min(0.5).max(3),
  majorLines: z.boolean(),
  elevation: z.number().min(0).max(2.5),
  foreground: z.number().min(0).max(1),
  scale: z.number().min(0.4).max(3),
  detail: z.number().min(0).max(1),
  tilt: z.number().min(15).max(90),
  speed: z.number().min(0).max(1.5),
  direction: z.enum(['forward', 'backward', 'left', 'right']),
  morph: z.number().min(0).max(1),
  glow: z.number().min(0).max(1.5),
  depthOfField: z.number().min(0).max(1),
  fog: z.number().min(0).max(1),
  brightness: z.number().min(0.2).max(2),
  opacity: z.number().min(0).max(1),
  markers: z.enum(['none', 'plus', 'dots']),
  glitch: z.number().min(0).max(1),
  intro: z.boolean(),
  lightMode: z.boolean(),
  backgroundColor: z.string(),
  seed: z.number().min(0).max(100),
  loopFrames: z.number().int().min(0).max(1800),
});

export type TopoLinesProps = z.infer<typeof topoLinesSchema> & { children?: React.ReactNode };

export const topoLinesDefaults: z.infer<typeof topoLinesSchema> = {
  color: '#4f7cff',
  lineCount: 22,
  lineWidth: 1.2,
  majorLines: true,
  elevation: 1,
  foreground: 0.2,
  scale: 1,
  detail: 0.35,
  tilt: 32,
  speed: 0.25,
  direction: 'forward',
  morph: 0.2,
  glow: 0.6,
  depthOfField: 0.4,
  fog: 0.35,
  brightness: 1,
  opacity: 1,
  markers: 'none',
  glitch: 0,
  intro: true,
  lightMode: false,
  backgroundColor: '#05070d',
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
uniform float uReal;uniform vec3 uCol;uniform float uCount;uniform float uWidth;uniform float uMajor;uniform float uElev;uniform float uElevRef;uniform float uFg;uniform float uScale;uniform float uDetail;uniform float uTilt;uniform vec2 uCam;uniform float uMorph;uniform float uGlow;uniform float uDof;uniform float uFog;uniform float uBright;uniform float uOpacity;uniform vec3 uMouse;uniform vec3 uPoint;uniform float uHover;uniform float uMRad;uniform float uMStr;uniform vec2 uLook;uniform vec3 uClick;uniform vec2 uClickCam;uniform float uFx;uniform float uMarks;uniform float uGlitch;uniform float uLight;
uniform vec3 uK1;uniform vec3 uK2;uniform vec3 uK3;uniform vec2 uKc1;uniform vec2 uKc2;uniform vec2 uKc3;
vec3 gLift;vec3 gPeak;vec3 gP1;vec3 gP2;vec3 gP3;vec2 gCam;
float land(vec2 p){
  vec2 q=p*0.6/uScale;
  vec2 m=vec2(uMorph,uMorph*0.7);
  float n=vn(q+m)*0.62+vn(q*2.1-m+vec2(7.3,2.9))*0.26+vn(q*4.3+vec2(1.7,9.2))*0.12;
  float h=pow(smoothstep(0.56,0.93,n),1.25)*1.6;
  float near=mix(uFg,1.0,smoothstep(0.8,4.5,length(p-gCam)));
  h=h*near*uElev+(vn(p*1.9+vec2(3.1,5.7)+m*2.0)-0.45)*0.09*uDetail*near;
  vec2 d=p-gLift.xy;
  h+=exp(-dot(d,d)/(0.7*uMRad*uMRad))*gLift.z;
  d=p-gPeak.xy;h+=exp(-dot(d,d)/0.14)*gPeak.z;
  d=p-gP1.xy;h+=exp(-dot(d,d)/0.14)*gP1.z;
  d=p-gP2.xy;h+=exp(-dot(d,d)/0.14)*gP2.z;
  d=p-gP3.xy;h+=exp(-dot(d,d)/0.14)*gP3.z;
  return h;
}
vec3 camRay(vec2 uv,float asp){
  float pitch=uTilt-uLook.y;
  vec3 fwd=vec3(sin(uLook.x)*cos(pitch),-sin(pitch),cos(uLook.x)*cos(pitch));
  vec3 right=normalize(vec3(fwd.z,0.0,-fwd.x)+vec3(0.0001,0.0,0.0));
  vec3 up=cross(fwd,right);
  vec2 c=(uv-0.5)*vec2(asp,1.0);
  return normalize(fwd*1.25+right*c.x+up*c.y);
}
vec2 groundHit(vec3 ro,vec3 rd){
  float t=rd.y<-0.01?ro.y/-rd.y:14.0;
  return ro.xz+rd.xz*min(t,14.0);
}
vec3 peakAt(vec3 k,vec2 kc,float camH,float asp){
  vec2 cg=groundHit(vec3(kc.x,camH,kc.y),camRay(k.xy,asp));
  float env=uFx>1.5?smoothstep(0.0,0.5,k.z)*exp(-max(k.z-0.5,0.0)*0.35)*step(0.0,k.z)*step(k.z,20.0):0.0;
  return vec3(cg,env*0.62);
}
void main(){
  float asp=uResolution.x/uResolution.y;
  vec2 st=gl_FragCoord.xy/uResolution;
  float band=floor(st.y*26.0);
  float slot=floor(uReal*9.0);
  float gl=step(1.0-0.1*uGlitch,h21(vec2(band*0.37,slot)))*step(0.001,uGlitch);
  gl=max(gl,step(uClick.z,0.22)*step(0.6,h21(vec2(band,floor(uClick.z*30.0))))*step(0.001,uGlitch));
  st.x+=(h21(vec2(band,slot+5.0))-0.5)*0.12*gl;
  float camH=mix(1.7,5.5,smoothstep(0.7,1.57,uTilt));
  gCam=uCam;
  vec3 ro=vec3(uCam.x,camH,uCam.y);
  vec3 mrd=camRay(uMouse.xy,asp);
  vec2 mg=groundHit(ro,mrd);
  gLift=vec3(mg,uHover<0.5?uMouse.z*uMStr*0.55:0.0);
  gPeak=peakAt(uClick,uClickCam,camH,asp);
  gP1=peakAt(uK1,uKc1,camH,asp);
  gP2=peakAt(uK2,uKc2,camH,asp);
  gP3=peakAt(uK3,uKc3,camH,asp);
  vec3 rd=camRay(st,asp);
  float t=0.2;
  float hit=0.0;
  float prev=0.2;
  for(int i=0;i<64;i++){
    vec3 p=ro+rd*t;
    if(p.y<land(p.xz)){hit=1.0;break;}
    prev=t;
    t+=0.05+t*0.05;
    if(t>16.0){break;}
  }
  if(hit<0.5){gl_FragColor=vec4(0.0);return;}
  float a=prev;float b=t;
  for(int i=0;i<6;i++){
    float mid=0.5*(a+b);
    vec3 p=ro+rd*mid;
    if(p.y<land(p.xz)){b=mid;}else{a=mid;}
  }
  t=0.5*(a+b);
  vec3 pos=ro+rd*t;
  float h=land(pos.xz);
  float e=0.02+t*0.004;
  float hx=land(pos.xz+vec2(e,0.0))-h;
  float hz=land(pos.xz+vec2(0.0,e))-h;
  vec3 nrm=normalize(vec3(-hx,e,-hz));
  float unit=uCount/uElevRef;
  float lv=h*unit;
  float gw=length(vec2(hx,hz))/e*unit;
  float wpp=t/(uResolution.y*1.25);
  float ndv=clamp(dot(nrm,-rd),0.15,1.0);
  float nearest=floor(lv+0.5);
  float df=abs(lv-nearest);
  vec2 gl2=vec2(hx,hz)/e*unit;
  vec2 fd=normalize(rd.xz+vec2(0.0,0.0001));
  float gpx=length(vec2(dot(gl2,vec2(fd.y,-fd.x))*wpp,dot(gl2,fd)*wpp/ndv));
  float dpx=df/max(gpx,0.00001);
  float major=uMajor*step(abs(mod(nearest,5.0)),0.5);
  float focus=uPoint.z>0.01?length(vec3(mg.x-ro.x,camH,mg.y-ro.z)):camH*2.2;
  float blur=uDof*abs(t-focus)/focus*3.0*(uResolution.y/600.0);
  float hw=uWidth*0.5*(1.0+0.5*major)*(1.0+0.5/(1.0+t));
  float line=(1.0-smoothstep(hw-0.7,hw+0.7+blur,dpx))*smoothstep(0.02,0.12,gw)/(1.0+blur*0.35);
  float halo=exp(-dpx/(hw*3.0+1.5+blur))*uGlow*0.24*smoothstep(0.02,0.12,gw);
  float fogv=exp(-t*t*uFog*0.03-t*uFog*0.12);
  float lightv=0.6+0.5*clamp(h/(uElevRef*1.2),0.0,1.0)+0.35*major;
  vec2 md=pos.xz-mg;
  float mnear=exp(-dot(md,md)/(1.1*uMRad*uMRad))*uPoint.z;
  if(uHover>0.5&&uHover<1.5){
    float mlv=land(mg)*unit;
    lightv+=exp(-pow((lv-mlv)*1.4,2.0))*mnear*uMStr*2.2;
  }else{
    lightv+=mnear*uMStr*1.4;
  }
  if(uFx>0.5&&uFx<1.5){
    float cr=length(pos.xz-gPeak.xy);
    lightv+=exp(-pow((cr-uClick.z*2.6)/0.35,2.0))*exp(-uClick.z*0.7)*1.8*step(0.0,uClick.z);
  }
  float mark=0.0;
  if(uMarks>0.5){
    vec2 gq=pos.xz/1.4;
    vec2 gi=floor(gq);
    vec2 gf=(fract(gq)-0.5)*1.4;
    float sp=wpp*1.4;
    float blink=step(0.82,h21(gi))*(0.5+0.5*sin(uReal*3.0+h21(gi+3.0)*6.28));
    if(uMarks<1.5){mark=(1.0-smoothstep(sp,sp*2.0,min(abs(gf.x),abs(gf.y))))*step(max(abs(gf.x),abs(gf.y)),0.07);}
    else{mark=1.0-smoothstep(0.02,0.02+sp*1.5,length(gf));}
    mark*=0.55+blink;
    vec2 gcen=(gi+0.5)*1.4;
    float tgt=exp(-dot(gcen-mg,gcen-mg)/(1.2*uMRad*uMRad))*uPoint.z;
    float fr=abs(max(abs(gf.x),abs(gf.y))-0.14);
    mark+=(1.0-smoothstep(sp,sp*2.0,fr))*step(0.07,min(abs(gf.x),abs(gf.y)))*tgt;
  }
  float k=(line+halo)*lightv*(1.0+0.7*clamp((uCount-22.0)/38.0,0.0,1.0))+mark*0.8;
  k*=fogv*uBright*(1.0+gl*0.8);
  k=clamp(k,0.0,1.0);
  vec3 colr=mix(uCol,vec3(1.0),clamp(k*k*0.75+mnear*0.2*line,0.0,1.0));
  if(uLight>0.5){gl_FragColor=ink(uCol*0.6,clamp((line*lightv+mark)*fogv*uBright,0.0,1.0),uOpacity);return;}
  gl_FragColor=vec4(colr*k,k)*uOpacity;
}`;

export const TopoLines: React.FC<TopoLinesProps> = ({ children, ...raw }) => {
  const { fps } = useVideoConfig();
  const real = useSeconds();
  const u = useUnit();
  const p = raw;
  const color = cssColor(p.color);
  const intro = p.intro ? Math.min(1, real / 2.4) : 1;
  const rest = [0.5, 0.5, 99];
  const uniforms = (seconds: number) => {
    const t = seconds + p.seed * 10;
    const move = p.speed * 1.4 * t;
    return {
      uReal: real, uCol: color, uCount: Math.max(1, p.lineCount), uWidth: p.lineWidth * 2.5 * u, uMajor: p.majorLines ? 1 : 0,
      uElev: p.elevation * (0.04 + 0.96 * intro * intro * (3 - 2 * intro)), uElevRef: Math.max(0.05, p.elevation), uFg: p.foreground,
      uScale: Math.max(0.05, p.scale), uDetail: p.detail, uTilt: (Math.max(5, Math.min(p.tilt, 90)) * Math.PI) / 180,
      uCam: [p.direction === 'left' ? -move : p.direction === 'right' ? move : 0, p.direction === 'forward' ? move : p.direction === 'backward' ? -move : 0],
      uMorph: t * p.morph * 0.5, uGlow: p.glow, uDof: p.depthOfField, uFog: p.fog, uBright: p.brightness * Math.min(1, intro * 3), uOpacity: p.opacity,
      uMouse: [0.5, 0.5, 0], uPoint: [0.5, 0.5, 0], uHover: 0, uMRad: 1, uMStr: 0, uLook: [0, 0], uClick: rest, uClickCam: [0, 0],
      uK1: rest, uK2: rest, uK3: rest, uKc1: [0, 0], uKc2: [0, 0], uKc3: [0, 0], uFx: 0,
      uMarks: p.markers === 'plus' ? 1 : p.markers === 'dots' ? 2 : 0, uGlitch: p.glitch, uLight: p.lightMode ? 1 : 0,
    };
  };
  return (
    <AbsoluteFill style={{ background: p.backgroundColor }}>
      <Shader fragment={FRAGMENT} loop={p.loopFrames / fps} uniforms={uniforms} />
      {children}
    </AbsoluteFill>
  );
};
