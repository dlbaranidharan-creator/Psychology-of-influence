import {THREE,clamp,lerp,ss,back,key,rng,card,blob,poly,mir,ell,rr,text,fill,stroke,grp,at,pop,brad,cv,tex,CREAM} from './lib.js';
import {makeChar,guest,bustHead,bustBody} from './chars.js';
const TL=await(await fetch('timeline.json')).json(),L=TL.lines;
await Promise.all(['400 40px "Lilita One"','600 40px Fredoka','700 40px Fredoka','400 40px "IM Fell English"'].map(f=>document.fonts.load(f)));
const W=1080,H=1920,ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFShadowMap;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,W/H,.5,80);sc.background=new THREE.Color('#1b1210');
const key1=new THREE.DirectionalLight('#fff1d8',2.5);key1.castShadow=true;key1.shadow.mapSize.set(3072,3072);const sC=key1.shadow.camera;sC.left=-7.5;sC.right=7.5;sC.top=9;sC.bottom=-6;sC.near=1;sC.far=40;key1.shadow.bias=-.0015;key1.shadow.radius=5;sc.add(key1,key1.target);
const hemi=new THREE.HemisphereLight('#fff','#c4a89c',1.7);sc.add(hemi);
const PW=15,PL=12.5,GZ=-2.4;
function page(col,deco,ppu=100){const c=cv(PW*ppu,PL*ppu),x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,c.width,c.height);x.save();x.translate(c.width/2,c.height);x.scale(ppu,-ppu);deco&&deco(x);x.restore();const r=rng(3);for(let i=0;i<9000;i++){x.fillStyle=r()>.5?'rgba(255,255,255,.05)':'rgba(40,10,0,.05)';x.fillRect(r()*c.width,r()*c.height,1+r()*3,1+r()*3)}
 const g=x.createLinearGradient(0,c.height,0,c.height-1.4*ppu);g.addColorStop(0,'rgba(20,5,20,.5)');g.addColorStop(1,'rgba(20,5,20,0)');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);return tex(c)}
const pm=(t,s)=>new THREE.MeshLambertMaterial({map:t,side:s});
const geoP=new THREE.PlaneGeometry(PW,PL);geoP.translate(0,PL/2,0);
const wall=new THREE.Mesh(geoP,pm(null,THREE.FrontSide));wall.position.z=GZ-.03;wall.receiveShadow=true;
const floor=new THREE.Mesh(geoP,pm(null,THREE.BackSide));floor.rotation.x=Math.PI/2;floor.position.set(0,-.03,GZ);floor.receiveShadow=true;
const flip=grp();flip.position.z=GZ;const fUp=new THREE.Mesh(geoP,pm(null,THREE.BackSide)),fDn=new THREE.Mesh(geoP,pm(null,THREE.FrontSide));fUp.castShadow=true;fUp.receiveShadow=fDn.receiveShadow=true;fUp.position.z=-.01;fDn.position.z=.01;flip.add(fUp,fDn);sc.add(wall,floor,flip);
const planks=(a,b)=>x=>{for(let i=0;i<14;i++){x.fillStyle=i%2?a:b;x.fillRect(-8,i*.95,16,.95);for(let k=0;k<4;k++){x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-7+k*4+(i%2)*2,i*.95,.03,.95)}}};
const lion=makeChar('lion',5),dale=makeChar('dale',6),wolf=makeChar('wolf',1),holder={};
for(const c of[lion,dale,wolf]){const g=grp(c.root);holder[c.id]=g;sc.add(g);g.visible=false}
function put(c,x,y,z,t,p,o={}){const h=holder[c.id];h.visible=true;h.position.set(x,y,z);const s=o.s||1;h.scale.set(s,s,s);h.rotation.x=0;if(o.pop!=null)pop(h,t,o.pop,.6);c.pose(t,p)}
const sway=(t,a=.03,s=1.3,o=0)=>a*Math.sin(t*s+o);
const drop=(t,t0,d=.7)=>{const u=(t-t0)/d;if(u<0)return 9;return 9*Math.exp(-5.2*u)*Math.cos(u*7)*(u<2.2?1:0)};
const sets=[];const S=(def)=>{def.g=grp();def.build(def.g,def);def.g.visible=false;sc.add(def.g);sets.push(def)};
/* gold watch on the lion's left wrist */
const watch=card([-.2,-.2,.2,.2],x=>{rr(x,-.2,-.09,.4,.18,.03);fill(x,'#d9a21f');ell(x,0,0,.175);fill(x,'#ffe27a');ell(x,0,0,.125);fill(x,'#fffdf2');x.beginPath();x.moveTo(0,.08);x.lineTo(0,0);x.lineTo(.06,-.02);stroke(x,'#2a1a12',.022);for(let i=0;i<12;i++){const a=i*Math.PI/6;ell(x,.15*Math.cos(a),.15*Math.sin(a),.012);fill(x,'#fff')}},{edge:.02,ppu:500});
lion.R.v.base.e.add(at(watch,0,-.46,.09));
const glint=()=>{const c=card([-.3,-.3,.3,.3],x=>{x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?.055:.3;x.lineTo(r*Math.cos(a),r*Math.sin(a))}x.closePath();fill(x,'#fffbe0')},{edge:0,thick:false,grainA:0,shadow:false});c.material=new THREE.MeshBasicMaterial({map:c.material.map,alphaTest:.4});return c};
const gl=[glint(),glint(),glint()];lion.R.v.base.e.add(gl[0]);lion.B.add(gl[1]);lion.H.add(gl[2]);gl[0].position.set(.16,-.34,.16);gl[1].position.set(.12,.42,.3);gl[2].position.set(.17,-.33,.12);
const GL=(i,t,t0,s=1)=>{const u=(t-t0)/.55;gl[i].visible=u>0&&u<1;if(gl[i].visible){gl[i].scale.setScalar(s*Math.max(.01,Math.sin(u*Math.PI)));gl[i].rotation.z=u*1.6}};

/* A — conference room, 0–11 */
const T0=5.95; // the snub begins
const GU=[['bear','#6b2f4a',{hat:'top',tie:'#e6b84c'},-1.55,-.55],['cat','#2f7d78',{dress:1,hat:'tiara'},1.5,-.6],['pig','#394a78',{glasses:1,tie:'#c8414c'},-2.65,.35],['badger','#7a4a2a',{hat:'top',band:'#2f8f86'},2.6,.3],['rabbit','#b0476b',{dress:1},-1.05,-1.25],['sheep','#4b3f6b',{tie:'#f3bf3c'},1.0,-1.3],['duck','#2c5a48',{hat:'top'},-3.6,-.5],['mouse','#9a6a22',{dress:1,hat:'tiara'},3.6,-.5]];
S({t0:-9,light:['#ffe9c4',2.7,1.6],
 back:page('#24485a',x=>{x.fillStyle='#1d3c4c';for(let i=-8;i<8;i++)x.fillRect(i*1.0,0,.5,13);x.fillStyle='#3d2540';x.fillRect(-8,0,16,1.5);x.fillStyle='#d9a94a';x.fillRect(-8,1.5,16,.1);x.fillRect(-8,6.7,16,.12)}),
 floor:page('#7b2f3e',x=>{for(let i=-9;i<9;i++)for(let j=0;j<14;j++){poly(x,[[i,j+.5],[i+.5,j],[i+1,j+.5],[i+.5,j+1]]);x.fillStyle=(i+j)%2?'#8c3a49':'#6d2735';x.fill();ell(x,i+.5,j+.5,.07);fill(x,'#d9a94a')}}),
 build(g,d){
  d.door=at(card([-1.35,0,1.35,5.3],x=>{x.beginPath();x.moveTo(-1.35,0);x.lineTo(-1.35,4);x.arc(0,4,1.35,Math.PI,0,true);x.lineTo(1.35,0);x.closePath();fill(x,'#d9a94a');x.beginPath();x.moveTo(-1.1,0);x.lineTo(-1.1,4);x.arc(0,4,1.1,Math.PI,0,true);x.lineTo(1.1,0);x.closePath();const q=x.createRadialGradient(0,2.6,.2,0,2.6,3);q.addColorStop(0,'#fff4c8');q.addColorStop(1,'#f0b04a');x.fillStyle=q;x.fill();x.save();x.clip();x.fillStyle='rgba(255,255,255,.45)';for(let i=0;i<14;i++){const a=i*Math.PI/7;x.beginPath();x.moveTo(0,2.6);x.lineTo(5*Math.cos(a),2.6+5*Math.sin(a));x.lineTo(5*Math.cos(a+.2),2.6+5*Math.sin(a+.2));x.fill()}x.restore()},{ppu:150}),0,0,-2.1);
  d.win=[-3.6,3.6].map(X=>at(card([-1.1,0,1.1,4],x=>{x.fillStyle='#16303f';x.fillRect(-1.1,0,2.2,4);const r=rng(X>0?8:3);for(let i=0;i<5;i++){const h=1+r()*2.4;x.fillStyle='#2e5a70';x.fillRect(-1.1+i*.45,0,.4,h);x.fillStyle='#ffd57a';for(let k=0;k<h/.3-1;k++)for(const q of[.07,.22])if(r()>.4)x.fillRect(-1.1+i*.45+q,.15+k*.3,.09,.13)}x.strokeStyle='#d9a94a';x.lineWidth=.14;x.strokeRect(-1.1,0,2.2,4);x.fillStyle='#d9a94a';x.fillRect(-.05,0,.1,4);x.fillRect(-1.1,2.4,2.2,.09)},{ppu:140}),X,2,-2.15));
  d.ch=at(grp(card([-1.5,-1,1.5,.25],x=>{x.fillStyle='#e6b84c';x.fillRect(-.05,-.3,.1,.55);blob(x,[[-1.4,-.2],[0,-.62],[1.4,-.2],[1.3,-.38],[0,-.85],[-1.3,-.38]],.4);fill(x,'#e6b84c');for(let i=-3;i<4;i++){const X=i*.42,Y=-.25-.38*Math.cos(i*.45)+.1;rr(x,X-.05,Y,.1,.26,.02);fill(x,'#fff7e0');blob(x,[[X-.06,Y+.3],[X,Y+.5],[X+.06,Y+.3],[X,Y+.25]]);fill(x,'#ffb52e');poly(x,[[X-.06,Y-.14],[X+.06,Y-.14],[X,Y-.36]]);fill(x,'#cdeaf2')}},{ppu:220})),0,6.3,-.6);
  const ln=new THREE.Mesh(new THREE.PlaneGeometry(.04,6),new THREE.MeshLambertMaterial({color:'#d9a94a',side:2}));ln.position.y=3.2;d.ch.add(ln);
  d.gs=GU.map(([s,c,o,X,Z])=>{const q=guest(s,c,{...o,grin:1});q.position.set(X,0,Z);q.scale.setScalar(.93);g.add(q);return q});
  d.bub=[[-1.35,3.95],[1.3,4.0],[-2.75,4.15],[2.75,4.1]].map(([X,Y],i)=>{const c=card([-.5,-.38,.5,.36],x=>{rr(x,-.5,-.22,1,.58,.2);fill(x,'#fffaf0');poly(x,[[i%2?.1:-.1,-.2],[i%2?.32:-.32,-.2],[i%2?.3:-.3,-.38]]);fill(x,'#fffaf0');if(i%2){text(x,'HA HA',0,.06,.24,'Lilita One','#b22f28')}else text(x,'BLAH',0,.06,.27,'Lilita One','#24485a')});at(c,X,Y,.9);g.add(c);return c});
  // extending paw for the handshake shot
  d.paw=at(card([-.2,-.16,1.9,.16],x=>{rr(x,.35,-.15,1.55,.3,.1);fill(x,'#6b2f4a');rr(x,.25,-.17,.16,.34,.04);fill(x,'#fff');ell(x,.06,0,.2,.15);fill(x,'#8b5a3a')}),0,0,0);g.add(d.paw);
  g.add(d.door,...d.win,d.ch);d.con=[];const r=rng(9);for(let i=0;i<46;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.1,.06+r()*.06),new THREE.MeshLambertMaterial({color:['#ffd84a','#fff3b0','#e6b84c'][i%3],side:2}));m.castShadow=true;m.userData=[r()*5-2.5,r()*4,r()*2.4-.6,r()*6];g.add(m);d.con.push(m)}},
 cam:t=>{if(t<2.15)return{p:key([[0,[0,3.0,13.4]],[2.15,[0,2.8,11.6]]],t),l:[0,2.45,0]};
  if(t<3.75)return{p:key([[2.15,[.75,2.7,8.6]],[3.75,[.85,2.6,7.9]]],t),l:[.85,2.0,.8]};
  if(t<4.75)return{p:key([[3.75,[-.1,3.0,7.6]],[4.75,[.05,2.95,6.9]]],t),l:[0,2.75,.8]};
  if(t<8.55)return{p:key([[4.75,[0,3.1,11.8]],[6.0,[0,3.1,11.8]],[8.55,[0,3.5,16]]],t),l:key([[4.75,[0,2.4,0]],[8.55,[0,2.55,0]]],t)};
  return{p:key([[8.55,[.12,2.9,8.0]],[10.3,[0,2.85,7.1]],[11.3,[0,2.9,9.5]]],t),l:[0,2.55,.8]}},
 upd(t,d){
  const w=ss(0,1.7,t),walk=t<1.75?1:0,st=Math.sin(t*11);
  d.gs.forEach((q,i)=>{const a=T0+[0,.09,.2,.26,.13,.3,.36,.4][i],k=back((t-a)/.55);q.turn.rotation.y=Math.PI*(t<a?0:k)*(i%2?1:-1);const m=ss(a+.25,a+1.1,t),X=GU[i][3],Z=GU[i][4];
   // before: lean in, admire. after: shuffle away into pairs
   q.position.x=X+m*[-.3,.35,.35,-.3,-.35,.45,.9,-.9][i];q.position.z=Z+m*[-.3,-.3,.1,.1,.2,.1,0,0][i];q.position.y=t<T0?.05*Math.abs(Math.sin(t*5+i)):.03*Math.abs(Math.sin(t*4+i*1.7))*m;
   q.rotation.z=t<T0?sway(t,.03,2.4,i)-X*.02:sway(t,.035,2.2,i)+m*[-.05,.05,.06,-.06,.05,-.05,.06,-.06][i]});
  d.bub.forEach((b,i)=>{const t0=7.0+i*.2,k=back((t-t0)/.35);b.visible=t>t0&&t<8.55;b.scale.setScalar(Math.max(.01,k)*(1+.05*Math.sin(t*9+i*2)));b.rotation.z=sway(t,.06,3,i)});
  d.ch.rotation.z=sway(t,.025,1.4);
  d.con.forEach(m=>{const[a,b,c,q]=m.userData;const y=5.5-t*1.5+b;m.visible=t<4.75&&y>.05;m.position.set(a+.2*Math.sin(t*2+q),y,c);m.rotation.set(t*2+q,t*1.6+q,q)});
  // lion
  const sh=t>2.0&&t<3.9,snub=ss(6.1,6.6,t),cu=t>8.55,try2=ss(8.9,9.3,t)*(1-ss(9.7,10.1,t)),wl=ss(10.15,10.45,t);
  lion.legs[0].rotation.z=walk*st*.32*(1-ss(1.5,1.75,t));lion.legs[1].rotation.z=-walk*st*.32*(1-ss(1.5,1.75,t));
  const shake=sh?.12*Math.sin(t*15)*ss(2.45,2.6,t):0;
  put(lion,0,0,lerp(-1.7,.8,w),t,{dy:walk*.09*Math.abs(st),lean:walk*st*.045+(snub*(1-ss(8.2,8.5,t)))*.04*Math.sin(t*2.6),
   grin:t<6.25||try2>.5,smile:lerp(1,-.75,snub)+try2*1.6,brow:.6+.5*snub,browIn:lerp(.45,-.95,snub),open:t<6.3?.8:1,wide:1+.13*snub,
   lx:t<2?0:t<3.75?.6:t<6.2?0:cu?(t<8.95?-.9:t<9.7?.9:t<10.15?-.4:t<10.75?.45:0):Math.sin((t-6.2)*3.6),ly:cu&&t>10.2&&t<10.75?-.8:0,ears:.35*snub-try2*.3,tilt:-.04+.1*snub*(cu?1:0),mouth:t>6.35&&t<6.75?.3:undefined,
   l:t<3.8?[.35+walk*st*.25,1.9]:key([[3.8,[.5,2.2]],[4.7,[1.5,.7]],[5.9,[1.6,.6]],[6.5,[.3,.3]],[8.8,[.2,.2]],[9.2,[1.4,.9]],[9.7,[1.4,.9]],[10,[.2,.2]]],t),
   r:key([[0,[.4,1.8]],[1.9,[.4,1.8]],[2.35,[.75,.8+shake]],[3.6,[.75,.8+shake]],[3.8,[.6,2.1]],[4.7,[1.5,.7]],[5.9,[1.6,.6]],[6.5,[.3,.3]],[8.8,[.2,.2]],[10.0,[.2,.2]],[10.4,[.65,2.35]],[11,[.65,2.35]]],t)});
  d.paw.visible=t>2.0&&t<3.9;sc.updateMatrixWorld(true);const hp=lion.R.v.base.e.localToWorld(new THREE.Vector3(0,-.62,.2));d.paw.position.set(hp.x+lerp(1.6,.06,ss(2.05,2.4,t)),hp.y,hp.z+.02);d.paw.rotation.z=-.12+shake*.6;
  GL(0,t,t<4?2.75:10.4,1.3);GL(1,t,t<2?1.0:t<4?3.2:5.1,1.6);GL(2,t,4.05,1.5)}});

/* B — Manhattan 1936, 11–15.9 */
const bldg=(w,h,c,o={})=>card([-w/2,0,w/2,h+(o.sp||0)],x=>{const ww=o.win||'#ffe2a0';x.fillStyle=c;if(o.step){x.fillRect(-w/2,0,w,h*.62);x.fillRect(-w*.37,0,w*.74,h*.84);x.fillRect(-w*.24,0,w*.48,h)}else x.fillRect(-w/2,0,w,h);
  if(o.chrys){for(let i=0;i<5;i++){ell(x,0,h+i*.17,w*.24*(1-i*.17),.28);fill(x,i%2?'#d8c8a4':'#a99772')}poly(x,[[-.05,h+.7],[.05,h+.7],[0,h+o.sp]]);fill(x,'#d8c8a4')}
  else if(o.sp){x.fillStyle=c;x.fillRect(-w*.1,h,w*.2,o.sp*.4);poly(x,[[-.05,h+o.sp*.4],[.05,h+o.sp*.4],[0,h+o.sp]]);fill(x,'#d8c8a4')}
  const r=rng(Math.round(w*70+h*31));for(let y=.35;y<h-.3;y+=.36){const lim=!o.step?w/2:y<h*.6?w/2:y<h*.82?w*.37:w*.24;for(let X=-lim+.13;X<lim-.2;X+=.27){x.fillStyle=r()>.45?ww:'rgba(40,20,10,.4)';x.fillRect(X,y,.13,.2)}}
  if(o.shop){x.fillStyle='#4b2c1c';x.fillRect(-w/2,0,w,1.35);x.fillStyle='#ffe2a0';x.fillRect(-w/2+.15,.2,w-.3,.75);x.fillStyle=o.aw||'#a83a32';for(let i=0;i<8;i++){x.fillStyle=i%2?'#f6ead0':o.aw||'#a83a32';x.fillRect(-w/2+i*w/8,1.05,w/8,.34)}rr(x,-w/2+.1,1.45,w-.2,.42,.05);fill(x,'#2c1d18');text(x,o.shop,0,1.65,.27,'Lilita One','#ffd98a')}},{ppu:130,edge:.03});
const wheel=()=>card([-.27,-.27,.27,.27],x=>{ell(x,0,0,.27);fill(x,'#1c1716');ell(x,0,0,.16);fill(x,'#d8cbb0');for(let i=0;i<4;i++){const a=i*Math.PI/4;x.beginPath();x.moveTo(-.15*Math.cos(a),-.15*Math.sin(a));x.lineTo(.15*Math.cos(a),.15*Math.sin(a));stroke(x,'#7a6a55',.025)}ell(x,0,0,.05);fill(x,'#7a6a55')},{edge:.015});
const car=(c,taxi,m)=>{const b=card([-1.3,.1,1.35,1.25],x=>{blob(x,[[-1.2,.3],[-1.22,.62],[-.95,.78],[-.72,1.18],[.2,1.2],[.42,.8],[1.15,.74],[1.28,.5],[1.24,.28]],.35);fill(x,c);x.fillStyle='#22303a';poly(x,[[-.72,.78],[-.58,1.07],[-.24,1.08],[-.24,.78]]);x.fill();poly(x,[[-.14,.78],[-.14,1.08],[.13,1.07],[.29,.78]]);x.fill();blob(x,[[-1.25,.24],[-1.12,.58],[-.78,.62],[-.5,.3],[.42,.26],[.62,.6],[.96,.6],[1.24,.26]],.4);fill(x,taxi?'#26201c':'rgba(0,0,0,.35)');ell(x,1.24,.62,.08);fill(x,'#fff3b8');x.fillStyle='#d8cbb0';x.fillRect(1.18,.2,.16,.09);
   if(taxi){for(let i=0;i<13;i++){x.fillStyle=i%2?'#26201c':'#fff7e0';x.fillRect(-.88+i*.1,.66,.1,.08)}rr(x,-.42,1.1,.44,.15,.03);fill(x,'#fff7e0');x.save();x.translate(-.2,1.17);if(m)x.scale(-1,1);text(x,'TAXI',0,0,.14,'Lilita One','#26201c');x.restore()}});
  const w1=at(wheel(),-.82,.27,.04),w2=at(wheel(),.78,.27,.04),G=grp(b,w1,w2);G.w=[w1,w2];return G};
S({t0:11.0,light:['#ffd9a0',2.7,1.45],film:1,
 back:page('#e8c68c',x=>{const q=x.createLinearGradient(0,0,0,12);q.addColorStop(0,'#f6d79a');q.addColorStop(.5,'#e9b878');q.addColorStop(1,'#a9705a');x.fillStyle=q;x.fillRect(-8,0,16,13);ell(x,1.3,6.6,1.15);fill(x,'#fff0c0');x.fillStyle='rgba(255,244,214,.5)';for(const[a,b,s]of[[-4,8,1.2],[3.6,8.7,1],[-1.5,9.6,.8],[-3,5.6,.8]])for(let i=0;i<5;i++){ell(x,a+i*.5*s,b+.15*Math.sin(i*2),.55*s,.26*s);x.fill()}}),
 floor:page('#6b5a4c',x=>{x.fillStyle='#b59f82';x.fillRect(-8,8.6,16,4);x.fillStyle='#8f7a62';for(let i=-8;i<8;i++)x.fillRect(i,8.6,.04,4);x.fillStyle='#d8c6a2';x.fillRect(-8,8.5,16,.12);x.fillStyle='#b59f82';x.fillRect(-8,0,16,2.0);x.fillStyle='#d8c6a2';x.fillRect(-8,1.95,16,.1);x.fillStyle='#f0dcaa';for(let i=-8;i<8;i++)x.fillRect(i+.1,5.1,.6,.12)}),
 build(g,d){const B=(o,X,Z)=>{const q=at(o,X,0,Z);const p=grp();p.add(q);q.position.z=0;q.position.y=0;p.position.z=Z;g.add(p);return p};
  d.b=[[bldg(1.2,4.2,'#c49a72'),-3.9,-2.2],[bldg(1.4,6.3,'#b98d69',{step:1,sp:1.6}),-1.35,-2.2],[bldg(1.1,5.4,'#c7a077',{chrys:1,sp:1.9}),2.55,-2.2],[bldg(1.2,3.9,'#bd926c'),.5,-2.15],[bldg(1.3,4.6,'#c49a72',{step:1}),4.1,-2.2],
   [bldg(1.5,3.7,'#9a6a4e'),-2.9,-1.6],[bldg(1.3,3.0,'#a87656'),-.5,-1.6],[bldg(1.5,3.5,'#94634a',{step:1}),1.5,-1.6],[bldg(1.4,4.0,'#9f6e50'),3.3,-1.6],
   [bldg(2.3,4.7,'#6d4334',{shop:'DINER',aw:'#2f7d78'}),-3.0,-.85],[bldg(2.1,2.6,'#7d4e3a',{shop:'BOOKS'}),-.75,-.9],[bldg(2.0,2.9,'#744738',{shop:'HATS',aw:'#c98a2c'}),1.35,-.9],[bldg(2.2,5.0,'#6a4032',{shop:'BANK',aw:'#40507a'}),3.5,-.85]].map(([o,X,Z])=>B(o,X,Z));
  d.cars=[[car('#f0b52a',1),1.3,2.1,-3,1],[car('#7a2f35'),1.35,-1.7,3.4,1],[car('#f0b52a',1,1),2.35,-2.1,2.4,-1],[car('#2f4a5a'),2.3,-2.4,6.4,-1]];d.cars.forEach(c=>g.add(c[0]));
  d.ped=[['otter','#5c4a3a',{hat:'fedora',tie:'#8b2f35'},-.3,-2.4,.5],['cat','#8c4a5a',{dress:1},-.25,2.7,-.45],['bear','#3f4a56',{hat:'fedora',hc:'#3a3a40',tie:'#c98a2c'},-.35,.9,.4]].map(a=>{const q=guest(a[0],a[1],{...a[2],grin:1});q.scale.setScalar(.5);g.add(q);return[q,a[3],a[4],a[5]]});
  d.news=guest('mouse','#6b6a4a',{hat:'cap',tie:'#8b2f35',legs:'#4a4238',grin:1});d.news.scale.setScalar(.72);g.add(d.news);
  d.paper=card([-.5,-.6,.5,.6],x=>{x.fillStyle='#fbf3dc';x.fillRect(-.5,-.6,1,1.2);text(x,'EXTRA!',0,.4,.28,'Lilita One','#231a18');x.fillStyle='#8a7a64';x.fillRect(-.42,.2,.84,.03);x.fillRect(-.42,-.22,.38,.35);for(let i=0;i<6;i++)x.fillRect(.04,.1-i*.07,.38,.03);for(let i=0;i<4;i++)x.fillRect(-.42,-.32-i*.07,.84,.03)});g.add(d.paper);
  d.plane=grp(card([-.75,-.4,.75,.45],x=>{blob(x,[[-.7,.05],[-.2,.16],[.5,.14],[.68,0],[.5,-.14],[-.2,-.1]],.4);fill(x,'#a83a32');poly(x,[[-.68,.02],[-.75,.3],[-.52,.1]]);fill(x,'#a83a32');for(const Y of[.32,-.24]){rr(x,-.2,Y,.62,.07,.03);fill(x,'#f6ead0')}x.fillStyle='#4a3a2c';x.fillRect(-.1,-.2,.03,.55);x.fillRect(.3,-.2,.03,.55);ell(x,.72,0,.03,.3);fill(x,'rgba(60,40,30,.6)')}));
  d.ban=card([-2.9,-.45,0,.45],x=>{x.beginPath();x.moveTo(0,0);x.lineTo(-.28,.36);x.lineTo(-2.9,.36);x.lineTo(-2.68,0);x.lineTo(-2.9,-.36);x.lineTo(-.28,-.36);x.closePath();fill(x,'#fbf3dc');text(x,'1936',-1.5,-.01,.7,'Lilita One','#a83a32')});at(d.ban,-.95,0,-.02);d.plane.add(d.ban);g.add(d.plane)},
 cam:t=>({p:key([[11.0,[0,5.4,14.6]],[11.9,[-.3,9.8,12.6]],[13.0,[-.2,7.6,12.4]],[14.7,[.1,3.2,12.0]],[15.9,[.15,3.0,12.6]]],t),l:key([[11.0,[0,3.2,0]],[11.9,[-.2,2.2,-.6]],[13.0,[-.1,2.9,-.4]],[14.7,[.1,2.7,0]],[15.9,[.1,2.7,0]]],t)}),
 upd(t,d,T){d.b.forEach((b,i)=>pop(b,t,T+.5+(12-i)*0+i*.035,.55));
  d.cars.forEach(([c,z,X,o,dir],i)=>{const x=X+dir*((t-13)*1.5)+(i==0?-3.2:0);c.visible=t>T+.75;c.position.set(x,.02*Math.abs(Math.sin(t*13+i)),z);c.scale.x=dir;const s=clamp(back((t-T-.75-i*.08)/.4),.01,1.2);c.scale.y=s;c.w.forEach(w=>w.rotation.z=-t*6)});
  d.ped.forEach(([q,z,X,v],i)=>{q.visible=t>T+.9;q.position.set(X+v*(t-13)*1.3,.05*Math.abs(Math.sin(t*7+i)),z);q.rotation.z=.05*Math.sin(t*7+i);q.scale.y=.5*clamp(back((t-T-.9)/.4),.02,1.2)});
  const nk=ss(12.9,13.3,t);d.news.visible=d.paper.visible=t>12.9;d.news.position.set(-.95,.06*Math.abs(Math.sin(t*6)),3.5);d.news.position.y+=-(1-back((t-12.9)/.5))*2.4;d.news.rotation.z=sway(t,.05,3);d.paper.position.set(-.38,d.news.position.y+2.35+.1*Math.sin(t*8),3.62);d.paper.scale.setScalar(.8);d.paper.rotation.z=-.12+.1*Math.sin(t*8);
  d.plane.position.set(-1.9+(t-11.6)*2.0,5.75+.12*Math.sin(t*2),.4);d.plane.rotation.z=.04*Math.sin(t*2.3);d.plane.visible=t>11.6;d.ban.rotation.y=.18*Math.sin(t*5)}});

/* C — publishing office, 15.9–22 */
const cover=(x,s=1)=>{x.fillStyle='#a8322c';x.fillRect(-.8*s,0,1.6*s,2.2*s);x.fillStyle='#e6b84c';x.lineWidth=.03*s;x.strokeStyle='#e6b84c';x.strokeRect(-.72*s,.08*s,1.44*s,2.04*s);text(x,'HOW TO WIN',0,1.82*s,.22*s,'Lilita One','#fff3d8');text(x,'FRIENDS',0,1.54*s,.33*s,'Lilita One','#ffd95e');text(x,'AND INFLUENCE',0,1.26*s,.17*s,'Lilita One','#fff3d8');text(x,'PEOPLE',0,1.02*s,.33*s,'Lilita One','#ffd95e');x.fillStyle='#e6b84c';x.fillRect(-.4*s,.74*s,.8*s,.025*s);text(x,'Dale Carnegie',0,.45*s,.21*s,'IM Fell English','#fff3d8')};
const TB=[[-1.85,2.1],[1.85,2.1],[-1.0,2.5],[1.05,2.5],[0,2.85]];
S({t0:15.9,light:['#ffcf85',2.9,1.25],film:1,
 back:page('#8a5a38',x=>{x.fillStyle='#7a4d2f';for(let i=-8;i<8;i++)x.fillRect(i,0,.06,13);x.fillStyle='#5b3822';x.fillRect(-8,0,16,1.9);x.fillStyle='#a8713f';x.fillRect(-8,1.9,16,.12);x.fillStyle='rgba(255,214,130,.32)';for(let i=0;i<4;i++){poly(x,[[3.2+i*.75,12],[3.8+i*.75,12],[-1.6+i*1.3,0],[-2.8+i*1.3,0]]);x.fill()}}),floor:page('#6a4128',planks('#6f452b','#623b23')),
 build(g,d){
  d.win=at(card([-1,0,1,3.4],x=>{x.fillStyle='#ffe3a0';x.fillRect(-1,0,2,3.4);x.fillStyle='#d9a667';const r=rng(4);for(let i=0;i<5;i++)x.fillRect(-1+i*.4,0,.36,.8+r()*1.5);x.strokeStyle='#4a2c1a';x.lineWidth=.14;x.strokeRect(-1,0,2,3.4);x.fillStyle='#4a2c1a';x.fillRect(-.05,0,.1,3.4);x.fillRect(-1,1.7,2,.09)},{ppu:170}),1.75,3.3,-2.1);d.wg=grp(d.win);
  // printing press
  d.pr=grp(at(card([-1.7,0,1.7,3.5],x=>{x.fillStyle='#2f3a3c';rr(x,-1.6,0,3.2,.5,.05);x.fill();x.fillRect(-1.45,.4,.34,2.9);x.fillRect(1.1,.4,.34,2.9);x.fillStyle='#46565a';rr(x,-1.6,2.9,3.2,.5,.1);x.fill();text(x,'PRESS No. 7',0,3.14,.26,'Lilita One','#e6b84c');x.fillStyle='#222b2d';x.fillRect(-1.12,.5,2.24,2.4);for(const[X,Y]of[[-1.28,.7],[-1.28,2.7],[1.27,.7],[1.27,2.7]]){ell(x,X,Y,.07);fill(x,'#d9a94a')}},{ppu:180}),0,0,0));
  d.rl=[[0,2.35,.42,1],[0,1.5,.42,-1]].map(([X,Y,R,s])=>{const c=at(card([-R,-R,R,R],x=>{ell(x,0,0,R);fill(x,'#8d9a9c');ell(x,0,0,R*.8);fill(x,'#66777a');for(let i=0;i<6;i++){const a=i*Math.PI/3;x.beginPath();x.moveTo(0,0);x.lineTo(R*.78*Math.cos(a),R*.78*Math.sin(a));stroke(x,'#aebabc',.05)}ell(x,0,0,.09);fill(x,'#d9a94a')}),X,Y,.12);c.userData=s;d.pr.add(c);return c});
  d.fw=at(card([-.85,-.85,.85,.85],x=>{ell(x,0,0,.78);stroke(x,'#a83a32',.15);for(let i=0;i<5;i++){const a=i*1.2566;x.beginPath();x.moveTo(0,0);x.lineTo(.74*Math.cos(a),.74*Math.sin(a));stroke(x,'#a83a32',.09)}ell(x,0,0,.15);fill(x,'#d9a94a')}),1.3,1.9,.25);d.pr.add(d.fw);
  d.sh=[0,1,2,3].map(()=>{const c=card([-.42,-.3,.42,.3],x=>{x.fillStyle='#fbf3dc';x.fillRect(-.42,-.3,.84,.6);x.fillStyle='#8a7a64';for(let i=0;i<5;i++)x.fillRect(-.34,.18-i*.1,.68-(i%3)*.12,.03)},{thick:false});d.pr.add(c);return c});
  d.pr.position.set(-1.65,0,-1.4);
  d.desk=grp(card([-2.7,0,2.7,1.45],x=>{x.fillStyle='#7a4526';x.fillRect(-2.6,0,5.2,1.3);x.fillStyle='#5e3218';for(const X of[-2.4,-.75,.9])x.fillRect(X,.2,1.5,.85);x.fillStyle='#d9a94a';for(const X of[-1.65,0,1.65]){ell(x,X,.65,.07);x.fill()}x.fillStyle='#a8683a';x.fillRect(-2.7,1.24,5.4,.21)},{ppu:220}));d.desk.position.z=.6;
  d.lamp=grp(card([-.5,0,.5,1.35],x=>{rr(x,-.26,0,.52,.1,.04);fill(x,'#d9a94a');x.fillStyle='#d9a94a';x.fillRect(-.03,.1,.06,.8);blob(x,[[-.48,.85],[-.36,1.22],[.36,1.22],[.48,.85]],.3);fill(x,'#2f7d58');ell(x,0,.85,.42,.05);fill(x,'#fff0b8')}));d.lamp.position.set(2.0,1.45,.7);
  d.tray=at(card([-.45,0,.45,.5],x=>{for(let i=0;i<6;i++){x.fillStyle=i%2?'#f3e6c6':'#fbf3dc';x.fillRect(-.42+(i%3)*.02,i*.08,.82,.07)}}),-1.95,1.45,.7);d.tg=grp(d.tray);
  d.book=grp();for(let i=3;i>=0;i--){const c=card([-.8,0,.8,2.2],x=>{if(i)  {x.fillStyle=i==3?'#7a2320':'#f6ead0';x.fillRect(-.8,0,1.6,2.2)}else cover(x)},{ppu:460,edge:i?0:.02});c.position.set(i*.03,-i*.0,-i*.035);d.book.add(c)}
  d.st=TB.map(([X,Z],k)=>{const G=grp();G.position.set(X,0,Z);const n=[15,15,9,9,5][k],R=rng(k+2);G.it=[];for(let i=0;i<n;i++){const col=['#a8322c','#a8322c','#8f2823'][Math.floor(R()*3)];const c=card([-.58,0,.58,.24],x=>{rr(x,-.58,0,1.16,.24,.03);fill(x,col);x.fillStyle='#e6b84c';x.fillRect(-.5,.03,.03,.18);x.fillRect(.47,.03,.03,.18);text(x,'HOW TO WIN FRIENDS',0,.115,.115,'Lilita One','#ffe9b8')},{ppu:260,edge:.018});c.userData=[(R()-.5)*.14,i*.262,(R()-.5)*.03];G.add(c);G.it.push(c)}g.add(G);return G});
  d.sign=at(grp(card([-1.95,-1.35,1.95,0],x=>{rr(x,-1.95,-1.35,3.9,1.35,.12);fill(x,'#a8322c');rr(x,-1.87,-1.27,3.74,1.19,.08);stroke(x,'#ffe9b8',.03);text(x,'OVER 30 MILLION',0,-.45,.46,'Lilita One','#ffd95e');text(x,'COPIES SOLD',0,-.93,.42,'Lilita One','#fff')},{ppu:260})),0,6.3,.9);for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.022,9),new THREE.MeshLambertMaterial({color:'#f1e2c2',side:2}));m.position.set(s*1.5,4.4,-.02);d.sign.add(m)}
  g.add(d.wg,d.pr,d.desk,d.lamp,d.tg,d.book,d.sign)},
 cam:t=>{if(t<17.95)return{p:key([[15.9,[0,3.4,14]],[16.7,[.2,3.1,12.2]],[17.95,[.35,3.0,11.0]]],t),l:key([[15.9,[0,2.8,0]],[16.7,[.15,2.65,0]],[17.95,[.3,2.6,0]]],t)};
  if(t<19.55){const h=t>18.35?Math.exp(-7*(t-18.35))*.06*Math.sin((t-18.35)*55):0;return{p:key([[17.95,[-.3,3.1,9.2]],[19.55,[-.25,2.9,8.2]]],t).map((v,i)=>i==1?v+h:v),l:[-.25,2.45+h,1]}}
  return{p:key([[19.55,[0,3.1,12.2]],[20.6,[0,3.4,14.0]],[22,[0,3.4,13.5]]],t),l:key([[19.55,[0,2.7,0]],[20.6,[0,2.85,0]]],t)}},
 upd(t,d,T){pop(d.wg,t,T+.5);pop(d.pr,t,T+.6);pop(d.desk,t,T+.8);pop(d.lamp,t,T+.95);pop(d.tg,t,T+.95);
  d.rl.forEach(r=>r.rotation.z=r.userData*t*3);d.fw.rotation.z=-t*2.4;d.sh.forEach((s,i)=>{const u=((t*.9+i/4)%1);s.position.set(lerp(0,-.15,u)+.0,lerp(1.5,.35,u*u)+.35,.18+u*.5);s.rotation.set(-.5*u,0,.12*Math.sin(i*3+t));s.scale.setScalar(ss(0,.15,u)*(1-ss(.93,1,u))+.01)});
  const bt=18.35,u=clamp((t-bt+.55)/.55),fall=t<bt?lerp(2.6,0,u*u):.05*Math.exp(-8*(t-bt))*Math.abs(Math.sin((t-bt)*20));d.book.visible=t>bt-.55;d.book.position.set(-.55,1.46+fall,1.05);d.book.rotation.set(0,-.16+(1-u)*.5,-.04+(1-u)*.25);d.book.scale.setScalar(.92);
  put(dale,.62,.55,-.1,t,{smile:.9,grin:t>18.5,brow:.35,browIn:-.1,open:.92,lx:t>17.7&&t<19.5?-.6:t>20?0:-.1,ly:t>17.7&&t<18.4?.5:t<19.5&&t>18.4?-.5:0,tilt:.04,l:key([[16.8,[.4,1.7]],[17.6,[.5,2.0]],[18.0,[1.0,1.0]],[18.4,[.75,.7]],[19.8,[.75,.7]],[20.3,[1.9,.6]]],t),r:key([[16.8,[.3,.3]],[17.1,[1.7,.9]],[17.7,[1.6,.9]],[18.0,[.3,.3]],[20,[.3,.3]],[20.4,[1.9,.6]]],t)},{pop:T+.75,s:.98});
  d.st.forEach((G,k)=>G.it.forEach((c,i)=>{const t0=19.6+i*.085+k*.06,q=clamp((t-t0)/.2);c.visible=q>0;c.position.set(c.userData[0],c.userData[1]+(1-q)*(1-q)*2.5,c.userData[0]*.2);c.rotation.z=c.userData[2]+(1-q)*.3}));
  d.sign.position.y=6.55+drop(t,19.9);d.sign.rotation.z=sway(t,.012,1.7)}});

/* D: next chapter + subscribe, 22-29 */
const talk=t=>{for(const k of['a6','a7']){const l=L[k];if(l&&t>=l.t&&t<l.t+l.d){const i=(t-l.t)*24;return lerp(l.env[Math.floor(i)]||0,l.env[Math.floor(i)+1]||0,i%1)}}return 0};
const PRESS=25.75;
S({t0:22.0,light:['#ffeccc',2.6,1.6],
 back:page('#4a2a5c',x=>{x.fillStyle='rgba(255,190,150,.13)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,4.4);x.lineTo(20*Math.cos(q),4.4+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),4.4+20*Math.sin(q+.157));x.fill()}}),floor:page('#8a5a3c',planks('#94613f','#855234')),
 build(g,d){const str=(p,X)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.022,9),new THREE.MeshLambertMaterial({color:'#f1e2c2',side:2}));m.position.set(s*X,4.4,-.02);p.add(m)}};
  d.next=grp(card([-1.75,-1.05,2.05,0],x=>{poly(x,[[-1.75,0],[1.5,0],[2.05,-.525],[1.5,-1.05],[-1.75,-1.05]]);fill(x,'#2f8f86');poly(x,[[-1.67,-.08],[1.46,-.08],[1.93,-.525],[1.46,-.97],[-1.67,-.97]]);stroke(x,'#fff3d8',.03);text(x,'NEXT CHAPTER',-.12,-.535,.46,'Lilita One','#fff')},{ppu:300}));str(d.next,1.2);
  const btn=(c,s,f)=>card([-1.75,-.48,1.75,.48],x=>{rr(x,-1.75,-.48,3.5,.96,.2);fill(x,c);text(x,s,0,-.01,f,'Lilita One','#fff')},{ppu:300});
  d.b1=btn('#e02f2f','SUBSCRIBE',.62);d.b2=btn('#5c5661','SUBSCRIBED',.52);d.btn=grp(d.b1,d.b2);
  d.bell=card([-.36,-.75,.36,.1],x=>{ell(x,0,.02,.07);fill(x,'#d9a21f');blob(x,[[0,0],[.2,-.1],[.24,-.4],[.35,-.58],[-.35,-.58],[-.24,-.4],[-.2,-.1]],.4);fill(x,'#ffd84a');ell(x,0,-.64,.09);fill(x,'#d9a21f')});
  d.paw=card([-.3,-1.7,.34,.3],x=>{rr(x,-.24,-1.7,.5,1.3,.08);fill(x,'#e9b22c');rr(x,-.28,-.72,.58,.2,.05);fill(x,'#fff');blob(x,[[-.24,-.55],[-.28,-.2],[-.1,-.05],[-.09,.22],[.05,.26],[.1,.0],[.28,-.12],[.27,-.55]],.45);fill(x,'#8c4a1c')});
  d.con=[];const r=rng(31);for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.11,.07+r()*.06),new THREE.MeshLambertMaterial({color:['#e02f2f','#2f8f86','#fff','#ffd84a','#f7a8b4'][i%5],side:2}));m.castShadow=true;m.userData=[(r()-.5)*5,2+r()*3.5,r()*1.6,r()*6];d.con.push(m);g.add(m)}
  g.add(d.next,d.btn,d.bell,d.paw)},
 cam:t=>({p:key([[22,[0,3.3,14.6]],[23,[0,3.1,13.8]],[29,[0,3.1,13.0]]],t),l:[0,2.95,0]}),
 upd(t,d,T){d.next.position.set(-.12,6.15+drop(t,T+.7),.3);d.next.rotation.z=sway(t,.015,1.8);d.next.position.x+=t>23.3&&t<24.6?.09*Math.max(0,Math.sin((t-23.3)*9)):0;
  const b=back((t-24.75)/.45),pr=t>PRESS-.08&&t<PRESS+.1?.92:1,on=t>=PRESS;d.btn.visible=t>24.75;d.btn.position.set(-.1,4.42,.5);d.btn.scale.setScalar(Math.max(.01,b)*pr*(1+(on?.07*Math.exp(-6*(t-PRESS))*Math.sin((t-PRESS)*24):.015*Math.sin(t*7))));d.b1.visible=!on;d.b2.visible=on;
  const bl=back((t-PRESS-.25)/.35);d.bell.visible=t>PRESS+.25;d.bell.position.set(1.6,5.15,.85);d.bell.scale.setScalar(Math.max(.01,bl));d.bell.rotation.z=.5*Math.exp(-1.1*Math.max(0,t-PRESS-.35))*Math.sin((t-PRESS)*19);
  const q=ss(PRESS-.55,PRESS-.05,t)*(1-ss(PRESS+.3,PRESS+.8,t));d.paw.visible=q>.001;d.paw.position.set(lerp(2.6,.75,q),lerp(1.6,4.2,q),1.3);d.paw.rotation.z=.25;
  d.con.forEach(m=>{const[a,v,z,w]=m.userData,u=t-PRESS;m.position.set(a*Math.min(1,u*2.2),4.4+v*u-2*u*u,.7+z*Math.min(1,u*2));m.visible=u>0&&u<3.2&&m.position.y>.05;m.rotation.set(t*3+w,t*2+w,w)});
  put(wolf,-.95,0,.4,t,{talk:talk(t),lx:t>23.2&&t<24.5?.2:t>25.2&&t<26.6?.5:0,ly:t>23.2&&t<24.5?1:t>25.2&&t<26.6?.9:0,brow:.35,browIn:.1,open:.85,smile:.7,tilt:-.03,l:key([[22.9,[.12,.1]],[23.3,[2.3,.25]],[24.4,[2.3,.25]],[24.8,[.3,.5]]],t),r:key([[24.8,[.12,.1]],[25.2,[.7,1.7]],[26.4,[.7,1.7]],[27,[.3,1.0]]],t)},{pop:T+.75,s:.82});
  const j=t>PRESS+.2;put(lion,1.0,0,.1,t,{grin:t>PRESS+.1,smile:.8,brow:.5,browIn:-.1,open:.95,lx:t<24.6?-.6:0,ly:t>24.8&&t<26.6?1:0,tilt:.04,l:j?[1.9+.2*Math.sin(t*9),.6]:[.3,.6],r:j?[1.9+.2*Math.sin(t*9+1),.6]:[.3,.6],dy:j&&t<28?.08*Math.abs(Math.sin(t*8)):0},{pop:T+.85,s:.78});
  gl.forEach(q=>q.visible=false)}});

/* overlay */
const out=document.getElementById('o');out.width=W;out.height=H;const o=out.getContext('2d');
const vg=o.createRadialGradient(W/2,H*.45,H*.32,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(20,5,15,0)');vg.addColorStop(1,'rgba(20,5,15,.5)');
const TAG=[[0,3.7,'CHAPTER 1','WHY IMPRESSING PEOPLE BACKFIRES'],[16.75,18.0,'PUBLIC SPEAKING TEACHER','DALE CARNEGIE']];
function overlay(t,film){
 if(film>0){o.save();o.globalAlpha=film;o.globalCompositeOperation='multiply';o.fillStyle='rgba(255,226,178,.55)';o.fillRect(0,0,W,H);o.globalCompositeOperation='source-over';const r=rng(Math.floor(t*12)*7919+3);
  for(let i=0;i<3;i++)if(r()>.45){const x=r()*W;o.strokeStyle=`rgba(255,245,215,${.12+r()*.2})`;o.lineWidth=1+r()*1.6;o.beginPath();o.moveTo(x,0);o.lineTo(x+r()*14-7,H);o.stroke()}
  for(let i=0;i<16;i++){o.fillStyle=r()>.5?'rgba(40,20,10,.5)':'rgba(255,245,220,.55)';o.beginPath();o.ellipse(r()*W,r()*H,1+r()*4,1+r()*3,r()*3,0,7);o.fill()}
  o.fillStyle=`rgba(255,235,190,${r()*.05})`;o.fillRect(0,0,W,H);o.restore()}
 o.fillStyle=vg;o.fillRect(0,0,W,H);
 for(const[a,b,n,s]of TAG)if(t>=a&&t<b){const k=(a==0?1:back((t-a)/.4))*(1-ss(b-.25,b,t)),x0=-900*(1-k);o.save();o.translate(x0,a?1215:235);o.font='400 46px "Lilita One"';const w=Math.max(o.measureText(s).width,n.length*17);o.shadowColor='rgba(0,0,0,.45)';o.shadowBlur=18;o.shadowOffsetY=7;o.fillStyle=CREAM;o.beginPath();o.moveTo(-60,-62);o.lineTo(w+112,-62);o.lineTo(w+84,0);o.lineTo(w+112,62);o.lineTo(-60,62);o.fill();o.shadowColor='transparent';o.textAlign='left';o.textBaseline='middle';o.fillStyle='#b22f28';o.font='600 32px Fredoka';o.fillText(n,56,-30);o.fillStyle='#33203a';o.font='400 46px "Lilita One"';o.fillText(s,56,20);o.restore()}
 for(const[a,b,s]of TL.caps)if(t>=a&&t<b){const k=.9+.1*back((t-a)/.18);o.save();o.translate(W/2-20,1400);o.scale(k,k);o.font='700 74px Fredoka';let z=o.measureText(s).width;if(z>900)o.scale(900/z,900/z);o.textAlign='center';o.textBaseline='middle';o.lineJoin='round';o.shadowColor='rgba(0,0,0,.5)';o.shadowBlur=14;o.shadowOffsetY=6;o.strokeStyle='#22141f';o.lineWidth=20;o.strokeText(s,0,0);o.shadowColor='transparent';o.fillStyle='#fff7e2';o.fillText(s,0,0);o.restore()}
}
window.render=t=>{
 let i=sets.length-1;while(i>0&&t<sets[i].t0)i--;const cur=sets[i],FD=.8,u=i?clamp((t-cur.t0)/FD):1,fl=u<1;
 for(const h in holder)holder[h].visible=false;
 sets.forEach((s,k)=>s.g.visible=k==i||(fl&&k==i-1&&u<.3));
 wall.material.map=(fl?sets[i-1]:cur).back;floor.material.map=cur.floor;flip.visible=fl;
 if(fl){fUp.material.map=sets[i-1].floor;fDn.material.map=cur.back;const e=u*u*(3-2*u);flip.rotation.x=(1-e)*Math.PI/2}
 const lk=fl?ss(0,1,u):1,pl=i?sets[i-1].light:cur.light;key1.color.set(pl[0]).lerp(new THREE.Color(cur.light[0]),lk);key1.intensity=lerp(pl[1],cur.light[1],lk);hemi.intensity=lerp(pl[2],cur.light[2],lk);
 if(fl&&u<.3){const p=sets[i-1];p.upd(t,p,p.t0);const f=clamp(u/.3);p.g.scale.y=1-f*.97;for(const h in holder)holder[h].scale.y*=1-f*.97;cur.g.visible=false}else{cur.g.scale.y=1;cur.upd(t,cur,cur.t0)}
 let c=cur.cam(t);if(fl){const p=sets[i-1].cam(cur.t0),k=ss(0,.7,u);c={p:c.p.map((v,j)=>lerp(p.p[j],v,k)),l:c.l.map((v,j)=>lerp(p.l[j],v,k))}}
 cam.position.set(c.p[0]+Math.sin(t*.7)*.025,c.p[1]+Math.sin(t*.9+1)*.02,c.p[2]);cam.lookAt(...c.l);
 key1.target.position.set(c.l[0],2.2,0);key1.position.set(c.l[0]-5,10.5,11);
 ren.render(sc,cam);o.drawImage(ren.domElement,0,0);overlay(t,cur.film?(i&&!sets[i-1].film?lk:1):0)};
window.ready=true;
