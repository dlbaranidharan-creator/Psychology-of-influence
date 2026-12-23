import * as THREE from 'three';
export {THREE};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,k)=>a+(b-a)*k;
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const back=(x)=>{x=clamp(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// keyframe track: [[t,v],...] v number or array
export function key(tr,t){ if(t<=tr[0][0])return tr[0][1]; for(let i=1;i<tr.length;i++){ if(t<tr[i][0]){const k=ss(tr[i-1][0],tr[i][0],t),a=tr[i-1][1],b=tr[i][1];return Array.isArray(a)?a.map((v,j)=>lerp(v,b[j],k)):lerp(a,b,k)}} return tr[tr.length-1][1];}
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// grain
const grain=(()=>{const c=cv(512,512),x=c.getContext('2d'),d=x.createImageData(512,512),r=rng(7);for(let i=0;i<d.data.length;i+=4){const v=r();const a=v>.5;d.data[i]=d.data[i+1]=d.data[i+2]=a?255:40;d.data[i+3]=Math.abs(v-.5)*34}x.putImageData(d,0,0);x.globalAlpha=.10;for(let i=0;i<420;i++){x.strokeStyle=r()>.5?'#fff':'#543';x.lineWidth=.8;x.beginPath();const a=r()*512,b=r()*512,q=r()*6.3;x.moveTo(a,b);x.quadraticCurveTo(a+9*Math.cos(q),b+9*Math.sin(q),a+22*Math.cos(q+.7),b+22*Math.sin(q+.7));x.stroke()}return c})();
export const CREAM='#fbf4e4';
export function blob(x,pts,ten=.5){const n=pts.length;x.beginPath();x.moveTo(...pts[0]);for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];const k=ten/3*2;x.bezierCurveTo(p1[0]+(p2[0]-p0[0])*k/2,p1[1]+(p2[1]-p0[1])*k/2,p2[0]-(p3[0]-p1[0])*k/2,p2[1]-(p3[1]-p1[1])*k/2,p2[0],p2[1])}x.closePath()}
export function poly(x,pts){x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath()}
export const mir=h=>{const o=h.slice(),m=h.filter(p=>Math.abs(p[0])>1e-6).reverse().map(p=>[-p[0],p[1]]);return o.concat(m)};
export function ell(x,cx,cy,rx,ry=rx,rot=0){x.beginPath();x.ellipse(cx,cy,rx,ry,rot,0,7);}
export function rr(x,a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
export function text(x,s,cx,cy,size,font='Lilita One',col='#222',align='center',w=400){x.save();x.translate(cx,cy);x.scale(1,-1);x.scale(.01,.01);x.font=`${w} ${size*100}px "${font}"`;x.textAlign=align;x.textBaseline='middle';x.fillStyle=col;x.fillText(s,0,0);x.restore()}
export const fill=(x,c)=>{x.fillStyle=c;x.fill()};
export const stroke=(x,c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()};
const tex=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};
export {tex,cv};
/* card: b=[x0,y0,x1,y1] bounds in units (pivot at 0,0), draw(ctx) y-up units */
export function card(b,draw,o={}){
  const {edge=.035,ppu=300,shadow=true,grainA=1,thick=true,edgeCol=CREAM}=o;
  const pad=edge+.03,x0=b[0]-pad,y0=b[1]-pad,w=b[2]-b[0]+2*pad,h=b[3]-b[1]+2*pad;
  const W=Math.ceil(w*ppu),H=Math.ceil(h*ppu),A=cv(W,H),a=A.getContext('2d');
  a.save();a.scale(W/w,-H/h);a.translate(-x0,-(y0+h));draw(a);a.restore();
  a.save();a.globalCompositeOperation='source-atop';a.globalAlpha=grainA;a.fillStyle=a.createPattern(grain,'repeat');a.fillRect(0,0,W,H);
  a.globalAlpha=1;const g=a.createLinearGradient(0,0,W*.4,H);g.addColorStop(0,'rgba(255,250,230,.13)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(40,10,50,.16)');a.fillStyle=g;a.fillRect(0,0,W,H);a.restore();
  const B=cv(W,H),c=B.getContext('2d');
  if(edge>0){const S=cv(W,H),s=S.getContext('2d');s.drawImage(A,0,0);s.globalCompositeOperation='source-in';s.fillStyle=edgeCol;s.fillRect(0,0,W,H);const e=edge*ppu;for(let i=0;i<20;i++)c.drawImage(S,e*Math.cos(i*Math.PI/10),e*Math.sin(i*Math.PI/10));}
  c.drawImage(A,0,0);
  const geo=new THREE.PlaneGeometry(w,h);geo.translate(x0+w/2,y0+h/2,0);
  const t=tex(B);const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:t,alphaTest:.5,alphaToCoverage:true,shadowSide:THREE.DoubleSide}));
  m.castShadow=shadow;m.receiveShadow=true;
  if(thick){const k=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:t,color:'#8d7f70',alphaTest:.5,side:THREE.DoubleSide,alphaToCoverage:true}));k.position.set(.012,-.012,-.022);m.add(k);}
  return m;
}
export const grp=(...c)=>{const g=new THREE.Group();c.forEach(q=>q&&g.add(q));return g};
export const at=(o,x=0,y=0,z=0,rz=0)=>{o.position.set(x,y,z);o.rotation.z=rz;return o};
export const pop=(o,t,t0,d=.55)=>{const k=back((t-t0)/d);o.rotation.x=(1-k)*Math.PI/2*.98;o.visible=t>=t0};
export const brad=()=>card([-.05,-.05,.05,.05],x=>{const g=x.createRadialGradient(-.02,.02,.005,0,0,.05);g.addColorStop(0,'#fff3b0');g.addColorStop(.5,'#d9a536');g.addColorStop(1,'#8a5a14');ell(x,0,0,.05);x.fillStyle=g;x.fill()},{edge:0,thick:false});
