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
const fox=makeChar('expert',2),wolf=makeChar('wolf',1),gold=makeChar('gold',4),lion=makeChar('lion',5),bun=makeChar('bun',5),bear=makeChar('bear',7),sci=makeChar('sci',3),owl=makeChar('owl',8),ele=makeChar('ele',9),holder={};
for(const c of[fox,wolf,gold,lion,bun,bear,sci,owl,ele]){const g=grp(c.root);holder[c.id]=g;sc.add(g);g.visible=false}
function put(c,x,y,z,t,p,o={}){const h=holder[c.id];h.visible=true;h.position.set(x,y,z);const s=o.s||1;h.scale.set(s,s,s);h.rotation.x=0;if(o.pop!=null)pop(h,t,o.pop,.6);c.pose(t,p)}
const sway=(t,a=.03,s=1.3,o=0)=>a*Math.sin(t*s+o);
const drop=(t,t0,d=.7)=>{const u=(t-t0)/d;if(u<0)return 9;return 9*Math.exp(-5.2*u)*Math.cos(u*7)*(u<2.2?1:0)};
const sets=[];const S=(def)=>{def.g=grp();def.build(def.g,def);def.g.visible=false;sc.add(def.g);sets.push(def)};
const glow=(x,X,Y,r,c,a)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.35,`rgba(${c},${a*.45})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)};
const dyn=(w,h,ppu,draw,tr=1)=>{const c=cv(Math.round(w*ppu),Math.round(h*ppu)),x=c.getContext('2d'),T=tex(c),m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:T,transparent:!!tr,depthWrite:!tr}));m.paint=(...a)=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(ppu,0,0,-ppu,c.width/2,c.height/2);draw(x,...a);T.needsUpdate=true};return m};
const person=(x,X,Y,s,c)=>{x.save();x.translate(X,Y);x.scale(s,s);ell(x,0,.16,.13);fill(x,c);x.beginPath();x.arc(0,-.16,.22,0,Math.PI);x.closePath();fill(x,c);x.restore()};
const BUB=['ME!','I...','MY','ME ME','I AM!','ME!'],BC=['#b22f28','#24485a','#7a4a9a','#c0601c','#2f8f86','#d5304a'];
const bubble=(s,c,fl)=>card([-.55,-.42,.55,.36],x=>{rr(x,-.55,-.24,1.1,.6,.2);fill(x,'#fffaf0');poly(x,[[fl?.1:-.1,-.22],[fl?.34:-.34,-.22],[fl?.32:-.32,-.42]]);fill(x,'#fffaf0');text(x,s,0,.06,s.length>4?.27:.36,'Lilita One',c)},{ppu:220});
const bill=()=>card([-.3,-.15,.3,.15],x=>{x.fillStyle='#5fa068';x.fillRect(-.3,-.15,.6,.3);x.strokeStyle='#d9efcf';x.lineWidth=.018;x.strokeRect(-.27,-.12,.54,.24);ell(x,0,0,.09);fill(x,'#d9efcf');text(x,'$',0,-.005,.16,'Lilita One','#2f6b3a')},{ppu:300,edge:.015});

/* ---- shared ---- */
const cap=s=>TL.caps.find(c=>c[2]==s)[0];
const say=(t,...ids)=>{for(const k of ids){const l=L[k];if(t>=l.t&&t<l.t+l.d){const i=(t-l.t)*24;return lerp(l.env[Math.floor(i)]||0,l.env[Math.floor(i)+1]||0,i%1)}}return 0};
const PR=[['bear','#6b2f4a',{hat:'top',tie:'#e6b84c'}],['cat','#2f7d78',{dress:1,hat:'tiara'}],['pig','#394a78',{glasses:1,tie:'#c8414c'}],['badger','#8a4a2a',{tie:'#e6b84c'}],['mouse','#b0476b',{dress:1}],['sheep','#4b3f6b',{tie:'#f3bf3c'}],['duck','#2c5a48',{hat:'top'}],['otter','#9a6a22',{dress:1}],['rabbit','#35557a',{tie:'#d5304a'}]].map(([s,c,o])=>guest(s,c,{...o,talk:1}));
const G_=(i,X,Z_,s=.85,back=0)=>{const q=PR[i].clone(true);q.turn=q.children[0];q.position.set(X,0,Z_);q.scale.setScalar(s);q.turn.rotation.y=back?Math.PI:0;q.flap=on=>{q.turn.children[0].visible=!on;q.turn.children[2].visible=!!on};q.flap(0);return q};
const IC={
 car:x=>{blob(x,[[-.4,-.08],[-.38,.06],[-.18,.1],[-.06,.2],[.12,.2],[.2,.08],[.4,.04],[.42,-.08]],.35);fill(x,'#d5304a');for(const g of[-.24,.25]){ell(x,g,-.09,.09);fill(x,'#231a1a');ell(x,g,-.09,.04);fill(x,'#ddd')}},
 cup:x=>{poly(x,[[-.18,.22],[.18,.22],[.1,-.04],[-.1,-.04]]);fill(x,'#f0b52a');for(const g of[-1,1]){x.beginPath();x.arc(g*.18,.12,.08,0,7);stroke(x,'#f0b52a',.035)}x.fillStyle='#d9961c';x.fillRect(-.03,-.14,.06,.12);x.fillRect(-.13,-.2,.26,.07)},
 gem:x=>{poly(x,[[-.24,.08],[-.13,.21],[.13,.21],[.24,.08],[0,-.2]]);fill(x,'#4fc3e8');poly(x,[[-.24,.08],[-.08,.08],[0,-.2]]);fill(x,'#2f9fc8');poly(x,[[.08,.08],[-.08,.08],[-.02,.21],[.02,.21]]);fill(x,'#a8e6f7')},
 yacht:x=>{poly(x,[[-.36,-.06],[.38,-.06],[.26,-.2],[-.26,-.2]]);fill(x,'#24485a');poly(x,[[0,.26],[0,-.03],[.26,-.03]]);fill(x,'#e8863c');poly(x,[[-.04,.2],[-.04,-.03],[-.24,-.03]]);fill(x,'#f3bf3c')},
 heart:x=>{x.beginPath();x.moveTo(0,-.2);x.bezierCurveTo(-.42,.04,-.24,.34,0,.13);x.bezierCurveTo(.24,.34,.42,.04,0,-.2);fill(x,'#e5485d')},
 ball:x=>{ell(x,0,.02,.2);fill(x,'#e5485d');x.beginPath();x.moveTo(-.18,.1);x.quadraticCurveTo(0,-.02,.18,.1);stroke(x,'#fff',.045)},
 house:x=>{x.fillStyle='#f3bf3c';x.fillRect(-.18,-.2,.36,.24);poly(x,[[-.27,.02],[0,.27],[.27,.02]]);fill(x,'#c0392b');x.fillStyle='#7a4526';x.fillRect(-.05,-.2,.1,.15)},
 guitar:x=>{x.save();x.rotate(-.7);ell(x,-.12,0,.13,.15);fill(x,'#c0702c');ell(x,.05,0,.1,.12);fill(x,'#c0702c');ell(x,-.04,0,.05);fill(x,'#4b2a14');x.fillStyle='#5b3822';x.fillRect(.08,-.025,.3,.05);x.fillRect(.36,-.045,.08,.09);x.restore()}};
const ib=(ic,fl)=>card([-.58,-.46,.58,.4],x=>{rr(x,-.58,-.27,1.16,.67,.2);fill(x,'#fffaf0');poly(x,[[fl?.1:-.1,-.25],[fl?.34:-.34,-.25],[fl?.32:-.32,-.46]]);fill(x,'#fffaf0');x.save();x.translate(0,.06);IC[ic](x);x.restore()},{ppu:240});
const wb=(s,c,fl,w=1.1)=>card([-w/2,-.42,w/2,.36],x=>{rr(x,-w/2,-.24,w,.6,.2);fill(x,'#fffaf0');poly(x,[[fl?.1:-.1,-.22],[fl?.34:-.34,-.22],[fl?.32:-.32,-.42]]);fill(x,'#fffaf0');text(x,s,0,.06,.32,'Lilita One',c)},{ppu:240});
const cyc=(b,u,s)=>{b.visible=u>0&&u<1;b.scale.setScalar(s*Math.max(.01,back(u/.16)*(1-ss(.82,1,u))))};
const phone=()=>card([-.13,-.22,.13,.22],x=>{rr(x,-.13,-.22,.26,.44,.04);fill(x,'#1c2028');rr(x,-.105,-.18,.21,.36,.02);fill(x,'#9be8ff');x.fillStyle='#3f7fd0';for(let i=0;i<4;i++)x.fillRect(-.08,.11-i*.08,.16-(i%2)*.05,.03)},{ppu:300,edge:.02});
const rope=(p,X)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.022,9),new THREE.MeshLambertMaterial({color:'#f1e2c2',side:2}));m.position.set(s*X,4.4,-.02);p.add(m)}};
const lerpA=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
const plant=()=>card([-.5,0,.5,1.9],x=>{for(let i=-3;i<4;i++){const a=i*.32;x.beginPath();x.moveTo(0,.6);x.quadraticCurveTo(.5*Math.sin(a),1.2,1.0*Math.sin(a)*.5,.6+1.2*Math.cos(a*.8));stroke(x,i%2?'#3f8f5a':'#57ab70',.13)}poly(x,[[-.3,.65],[.3,.65],[.22,0],[-.22,0]]);fill(x,'#e8863c')});
const board=(n,w,tc,sz=.5)=>card([-1.95,-1.55,1.95,0],x=>{rr(x,-1.95,-1.55,3.9,1.55,.14);fill(x,'#fff3d8');rr(x,-.62,-.56,1.24,.42,.1);fill(x,'#33203a');text(x,n,0,-.36,.3,'Lilita One','#ffd34e');text(x,w,0,-1.03,sz,'Lilita One',tc)},{ppu:260});
const mugI2=x=>{x.beginPath();x.arc(.14,0,.09,0,7);stroke(x,'#c0601c',.04);rr(x,-.17,-.17,.3,.34,.04);fill(x,'#c0601c');for(const X of[-.09,.03]){x.beginPath();x.moveTo(X,.2);x.quadraticCurveTo(X+.04,.24,X,.29);stroke(x,'#b9a08a',.02)}};IC.mug=mugI2;
const mug=c=>card([-.17,0,.25,.3],x=>{x.beginPath();x.arc(.13,.15,.08,0,7);stroke(x,c,.045);rr(x,-.15,0,.27,.28,.04);fill(x,c)},{ppu:300});
const steam=()=>dyn(.5,.9,140,(x,t)=>{for(let i=0;i<9;i++){const u=(t*.28+i/9)%1;glow(x,.09*Math.sin(u*7+i),-.4+u*.8,.07+.09*u,'255,240,220',.20*Math.sin(u*Math.PI))}});
const roundT=c=>card([-1.5,0,1.5,1.35],x=>{x.fillStyle='#5b3822';x.fillRect(-.09,.1,.18,1.1);rr(x,-.5,0,1.0,.12,.05);fill(x,'#5b3822');rr(x,-1.5,1.14,3.0,.2,.1);fill(x,c||'#a5683a')},{ppu:240});
const chairB=()=>card([-.62,0,.62,2.2],x=>{rr(x,-.6,1.0,1.2,1.15,.2);fill(x,'#7a4526');rr(x,-.46,1.14,.92,.86,.14);fill(x,'#b5533c');x.fillStyle='#5b3822';x.fillRect(-.5,0,.12,1.1);x.fillRect(.38,0,.12,1.1)},{ppu:200});
// soft golden thread between two points; k = how formed, br = broken amount
const threadP=()=>{const m=dyn(4,2.4,170,(x,t,x0,y0,x1,y1,h,k,br=0)=>{x.globalCompositeOperation='lighter';const P=u=>[lerp(x0,x1,u),lerp(y0,y1,u)+h*4*u*(1-u)+.018*Math.sin(u*9+t*2)-br*1.6*Math.pow(.5-Math.abs(u-.5),1)*(2.2)];
  for(let i=0;i<=70;i++){const u=i/70,d=Math.abs(u-.5)*2;if(d<1-k)continue;if(br>0&&d<br*.5)continue;const[X,Y]=P(u);glow(x,X,Y,.085,'255,200,95',.26*(1-br*.7))}
  if(k>=1&&!br)for(let i=0;i<3;i++){const u=(t*.22+i/3)%1,[X,Y]=P(u);glow(x,X,Y,.12,'255,240,190',.55*Math.sin(u*Math.PI))}x.globalCompositeOperation='source-over'});m.material.blending=THREE.AdditiveBlending;return m};

/* A: the cafe, 0-29.2 */
const WT=[0,.1,.4,1.04,1.42,1.76,2.16].map(v=>L.n2.t+v+.02),PS=L.n5.t,EY=cap('Make eye contact'),VA=cap('and validate'),F1=L.f1.t,V7=L.n7.t,BR=cap("don't brush past it.");
S({t0:-9,light:['#ffcf86',2.7,1.35],
 back:page('#c98a55',x=>{const q=x.createLinearGradient(0,0,0,12);q.addColorStop(0,'#a5633a');q.addColorStop(1,'#d9a064');x.fillStyle=q;x.fillRect(-8,0,16,13);x.fillStyle='#7a4526';x.fillRect(-8,0,16,1.8);x.fillStyle='#5b3320';x.fillRect(-8,1.8,16,.1);
  const g=x.createLinearGradient(0,2.3,0,6.4);g.addColorStop(0,'#ffe3a0');g.addColorStop(1,'#f5a35c');x.fillStyle=g;x.fillRect(-2.5,2.3,5,4.2);glow(x,.5,3.9,2.3,'255,246,200',.9);ell(x,.5,3.9,.62);fill(x,'#fff6d8');const r=rng(5);for(let i=0;i<11;i++){const h=.5+r()*1.1;x.fillStyle=i%2?'#d98d55':'#c97d4b';x.fillRect(-2.5+i*.455,2.3,.455,h)}
  x.strokeStyle='#5b3320';x.lineWidth=.16;x.strokeRect(-2.5,2.3,5,4.2);x.fillStyle='#5b3320';x.fillRect(-.05,2.3,.1,4.2);x.fillRect(-2.5,4.9,5,.09);x.fillStyle='rgba(255,236,170,.13)';for(let i=0;i<4;i++){poly(x,[[-1.6+i*1.1,6.4],[-1.0+i*1.1,6.4],[-3.4+i*1.4,0],[-4.6+i*1.4,0]]);x.fill()}}),floor:page('#8a5434',planks('#925a38','#80492c')),
 build(g,d){g.add(at(chairB(),-1.05,0,-.25),at(chairB(),1.05,0,-.25),at(plant(),-2.6,0,-1.2));d.tb=roundT();d.tb.position.set(0,0,.95);d.m1=at(mug('#2f8f86'),-.62,1.34,1.0);d.m2=at(mug('#e8d3ae'),.62,1.34,1.0);d.s1=steam();d.s2=steam();d.s1.position.set(-.64,2.05,1.02);d.s2.position.set(.6,2.05,1.02);g.add(d.tb,d.m1,d.m2,d.s1,d.s2);
  d.ph=phone();d.ph.scale.setScalar(1.35);g.add(d.ph);
  d.sg=grp(board('STEP 4','SIX WORDS','#2f8f5a',.6));rope(d.sg,1.5);g.add(d.sg);
  d.tl=[['I',.62,-1.05,6.12],['REALLY',1.75,.32,6.12],['APPRECIATE',2.75,0,5.42],['YOU',1.12,-.98,4.72],['SHARING',1.95,.68,4.72],['THIS',1.25,-.75,4.02],['with me.',1.35,.72,4.02]].map(([s,w,X,Y],i)=>{const so=i==6,q=grp(card([-w/2,-.3,w/2,.3],x=>{rr(x,-w/2,-.29,w,.58,.12);fill(x,so?'#e9cfa6':'#fff6df');text(x,s,0,-.015,so?.3:.42,so?'IM Fell English':'Lilita One',so?'#7a5a3c':['#b22f28','#24485a','#7a4a9a','#c0601c','#2f8f86','#d5304a'][i])},{ppu:280}));if(!so){const b=card([-.17,-.17,.17,.17],x=>{ell(x,0,0,.16);fill(x,'#33203a');text(x,String(i+1),0,-.005,.22,'Lilita One','#ffd34e')},{ppu:320,edge:.02});b.position.set(-w/2+.03,.27,.08);q.add(b)}q.position.set(X,Y,.4);g.add(q);return q});
  d.po=[['rabbit','CLOSE FRIEND','#f3b3bb'],['mouse','CO-WORKER','#a9cfe0'],['otter','STRANGER','#cfc6e6']].map(([sp,s,c],i)=>{const q=card([-.55,-1.35,.55,.05],x=>{x.fillStyle='#fffdf6';x.fillRect(-.53,-1.33,1.06,1.33);x.fillStyle=c;x.fillRect(-.45,-1.02,.9,.94);x.save();x.beginPath();x.rect(-.45,-1.02,.9,.94);x.clip();x.translate(0,-.58);x.scale(.62,.62);bustBody(x,['#7a4a9a','#b0476b','#9a6a22'][i],{});bustHead(x,sp,{});x.restore();text(x,s,0,-1.17,.145,'Lilita One','#33203a')},{ppu:320});g.add(q);return q});
  d.b1=wb('...',BC[1],1,.95);d.b2=ib('mug',1);d.b3=ib('heart',1);g.add(d.b1,d.b2,d.b3);
  d.pz=card([-.62,-.62,.62,.62],x=>{ell(x,0,0,.6);fill(x,'#33203a');for(const s of[-1,1]){rr(x,s*.17-.09,-.28,.18,.56,.04);fill(x,'#ffd34e')}},{ppu:280});g.add(d.pz);
  d.th=threadP();d.th.position.set(0,3.08,1.1);g.add(d.th);d.lt=new THREE.PointLight('#ffc56b',0,8,1.3);d.lt.position.set(0,3.4,2.4);g.add(d.lt)},
 cam:t=>{const c=(a,b,p,q,l,m)=>({p:key([[a,p],[b,q]],t),l:key([[a,l],[b,m||l]],t)});
  if(t<4.55)return c(0,4.55,[0,3.6,13.6],[0,3.45,12.2],[0,3.35,0]);if(t<8.35)return c(4.55,8.35,[0,3.55,12.6],[0,3.5,11.9],[0,3.4,0]);
  if(t<EY-.08)return c(8.35,EY,[0,3.5,12.3],[0,3.35,11.4],[0,3.25,0],[0,3.15,0]);
  if(t<VA-.02)return c(EY,VA,[-.98,2.5,5.3],[-.98,2.45,4.5],[-.98,2.36,.5]);
  if(t<L.n6.t-.1)return c(VA,L.n6.t,[.98,2.55,6.4],[.95,2.5,5.7],[.95,2.32,.5]);
  if(t<F1-.12)return c(L.n6.t,F1,[0,3.0,10.2],[0,2.95,9.6],[0,2.75,.3]);
  if(t<V7-.12)return c(F1,V7,[-.8,2.6,6.5],[-.8,2.55,5.8],[-.8,2.32,.5]);
  if(t<V7+1.25)return c(V7,V7+1.25,[.92,2.6,6.4],[.9,2.55,5.9],[.88,2.35,.5]);
  return c(V7+1.25,29.2,[0,3.1,10.4],[0,3.05,9.8],[0,2.85,.3])},
 upd(t,d){const at_=ss(PS-.05,PS+.5,t),soft=ss(V7-.1,V7+1.1,t),half=ss(EY,EY+1.5,t)*.35,w=Math.max(soft,half);
  d.s1.paint(t);d.s2.paint(t+3);
  d.sg.visible=t<4.9;d.sg.position.y=6.45+drop(t,.5)+ss(4.4,4.85,t)*4;d.sg.rotation.z=sway(t,.01);
  const off=ss(8.15,8.5,t);d.tl.forEach((q,i)=>{const u=back((t-WT[i])/.24)*(1-off);q.visible=t>WT[i]&&off<1;q.scale.setScalar(Math.max(.01,u)*(i<6?1:.95));q.rotation.z=.012*Math.sin(t*1.7+i)});
  const pt=[cap("Whether it's a close friend,")+.35,cap('a co-worker,'),cap('or a stranger')],up=ss(PS-.25,PS+.15,t);d.po.forEach((q,i)=>{q.visible=t>pt[i]&&up<1;q.position.set((i-1)*1.16,6.3+drop(t,pt[i])+up*3,.1);q.rotation.z=[.05,-.03,.05][i]+sway(t,.035,1.6,i)});
  const nod=t>EY&&t<V7+9?.035*Math.max(0,Math.sin((t-EY)*4.2)):0;
  cyc(d.b1,t<4.5?((t-1.2)/2.6):0,.8);d.b1.position.set(1.0,3.72,.9);cyc(d.b2,(t-cap('completely ordinary,')+.25)/1.75,.85);d.b2.position.set(.98,3.8,.9);cyc(d.b3,(t-V7-1.5)/1.9,.0001);d.b3.visible=false;
  const pz=back((t-PS+.12)/.2)*(1-ss(EY-.18,EY-.08,t));d.pz.visible=t>PS-.12&&pz>.01;d.pz.scale.setScalar(Math.max(.01,pz));d.pz.position.set(0,4.75,.8);
  d.ph.position.set(lerp(-.55,-.28,at_),lerp(1.93,1.37,at_)+.25*Math.sin(at_*Math.PI),lerp(1.15,1.2,at_));d.ph.rotation.set(-1.25*at_,0,lerp(.12,-.5,at_));
  const gl=t<PS?(Math.sin(t*1.1)>.75?1:0):0,look=Math.max(at_,gl),tk=say(t,'f1');
  put(fox,-.98,.05,.15,t,{talk:tk*.75,open:lerp(.72,.92,at_)-.1*ss(EY+.6,EY+1.2,t)*(1-ss(VA,VA+.4,t)),brow:lerp(.1,.45,at_),browIn:-.32*at_,smile:lerp(.05,.45,at_)+.2*soft,lx:lerp(.25,.75,look),ly:lerp(-.9,.02,look),turn:.28*look,tilt:-.05*at_+nod,dy:-nod*.6,l:[.25,.5],r:lerpA([.35,1.95+(t<PS?.08*Math.sin(t*8):0)],t>F1-.2&&t<V7?[.5,2.35]:[.35,1.1],at_)},{s:.82});
  const tg=t>8.9&&t<14?.16*Math.max(0,Math.sin(t*7)):t>18.6&&t<20.6?0:0;
  put(gold,.98,.05,.15,t,{mouth:t<4.4&&t>1.4?.14*Math.max(0,Math.sin(t*6)):tg||undefined,open:lerp(.62,.92,w),brow:lerp(.55,.45,soft),browIn:lerp(-.75,-.15,soft),smile:lerp(-.5,.95,soft)+(t>EY?.15*(1-soft):0),lx:lerp(-.15,-.75,Math.max(w,t>VA?.7:0)),ly:lerp(-.8,0,t>VA?1:w),turn:-.25*Math.max(w,t>VA?.6:0),tilt:lerp(.08,-.03,soft),dy:-.04*(1-soft),ears:-.12*(1-soft),tail:.18*soft*Math.sin(t*7),l:lerpA([.35,1.9],[.35,1.1],soft),r:lerpA([.3,1.2],[.25,.6],soft)},{s:.82});
  const k=ss(V7+1.2,V7+2.2,t);d.th.visible=k>.02;if(d.th.visible)d.th.paint(t,-.72,-.12,.72,-.12,.32,k);d.lt.intensity=5*soft}});

/* D: montage, 29.2-34.6 */
function duo(t0,t1,A,B,o){S({t0,cut:1,light:o.light,back:o.back,floor:o.floor,
 build(g,d){o.build(g,d);d.th=threadP();d.th.position.set(0,o.ty||3.45,1.2);g.add(d.th)},
 cam:t=>({p:key([[t0,[0,3.3,11.6]],[t1,[0,3.2,10.7]]],t),l:[0,o.ly||2.95,0]}),
 upd(t,d){const k=ss(t0+.35,t0+1.1,t);A(t,k);B(t,k);d.th.paint(t,...o.p,k);o.upd&&o.upd(t,d,k)}})}
const nl=c=>c.legs.forEach(l=>l.rotation.z=0);
const beard=()=>card([-.32,-.6,.32,.1],x=>{blob(x,[[-.28,.04],[-.24,-.28],[0,-.56],[.24,-.28],[.28,.04],[0,-.06]],.5);fill(x,'#f4f0e6')});owl.H.add(at(beard(),0,-.42,.09));
duo(29.2,31.0,(t,k)=>{nl(bear);put(bear,-.95,.05,.2,t,{talk:.15+.3*Math.max(0,Math.sin(t*8)),open:.9,brow:.45,browIn:-.25,smile:.7,lx:.75,turn:.3,l:[.25,.5],r:[.6,1.7+.1*Math.sin(t*4)]},{s:.82})},(t,k)=>{nl(lion);put(lion,.98,.05,.2,t,{open:.88,brow:.45,browIn:-.15,smile:.9,lx:-.75,turn:-.3,tilt:-.04+.03*Math.sin(t*4),l:[.4,1.4],r:[.25,.5]},{s:.8})},
 {light:['#ffc27a',2.7,1.35],p:[-.7,-.05,.62,.1,.32],ty:3.2,back:page('#f3a765',x=>{const g=x.createLinearGradient(0,0,0,11);g.addColorStop(0,'#ffd99a');g.addColorStop(.5,'#f7a868');g.addColorStop(1,'#d9705a');x.fillStyle=g;x.fillRect(-8,0,16,13);glow(x,-.6,3.6,2.6,'255,244,200',.9);ell(x,-.6,3.6,.8);fill(x,'#fff2c8');x.beginPath();x.moveTo(-8,0);x.lineTo(-8,2.4);x.quadraticCurveTo(-3,3.6,0,2.3);x.quadraticCurveTo(4,1.4,8,2.8);x.lineTo(8,0);fill(x,'#8a9a55');x.beginPath();x.moveTo(-8,0);x.lineTo(-8,1.5);x.quadraticCurveTo(0,2.4,8,1.4);x.lineTo(8,0);fill(x,'#6d8045')}),floor:page('#7d9150',x=>{}),
  build(g,d){const tr=card([-1.3,0,1.3,6.6],x=>{x.fillStyle='#6b3f26';x.fillRect(-.16,0,.32,3.6);for(const[a,b,r]of[[0,5,1.1],[-.6,4.4,.7],[.6,4.4,.75],[0,4.1,.8]]){ell(x,a,b,r);fill(x,'#a8903f')}},{ppu:120});g.add(at(tr,2.35,0,-1.4));const b=card([-1.95,0,1.95,1.3],x=>{x.fillStyle='#5b3822';for(const X of[-1.6,1.45])x.fillRect(X,0,.15,1.1);for(const Y of[.45,.75,1.08]){rr(x,-1.95,Y,3.9,.2,.05);fill(x,Y>1?'#b9743f':'#9c5f35')}},{ppu:200});g.add(at(b,0,0,.95),at(mug('#d5304a'),-.35,1.27,1.0),at(mug('#24485a'),.35,1.27,1.0))}});
duo(31.0,32.8,(t,k)=>{nl(ele);put(ele,-.95,.05,.2,t,{open:.85,brow:.4,browIn:-.3,smile:.5,lx:.7,ly:-.05,turn:.25,tilt:.03*Math.sin(t*3),ears:.04*Math.sin(t*2),l:[.25,.5],r:[.95,.95]},{s:.76});ele.trunk.rotation.z=.05*Math.sin(t*1.5)},(t,k)=>{nl(sci);put(sci,1.0,.05,.2,t,{mouth:.22*Math.max(0,Math.sin(t*7)),open:lerp(.6,.9,k),brow:.55,browIn:lerp(-.75,-.25,k),smile:lerp(-.5,.4,k),lx:-.6,ly:lerp(-.7,0,k),turn:-.2*k,tilt:lerp(.1,0,k),l:lerpA([.45,2.2],[.35,1.1],k),r:[.3,1.1]},{s:.8})},
 {light:['#ffd9a8',2.3,1.2],p:[-.62,-.1,.72,-.05,.3],ty:3.15,back:page('#4a5a78',x=>{x.fillStyle='#445370';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);x.fillStyle='#2c3850';x.fillRect(-8,0,16,1.5);x.fillStyle='#e8a86a';x.fillRect(-1.7,3.2,3.4,2.9);const r=rng(9);for(let i=0;i<9;i++){x.fillStyle=i%2?'#6d5a78':'#5c4c6c';const h=.6+r()*1.3;x.fillRect(-1.7+i*.378,3.2,.378,h);x.fillStyle='#ffe3a0';x.fillRect(-1.6+i*.378,3.35,.08,.1);x.fillRect(-1.48+i*.378,3.55,.08,.1)}x.strokeStyle='#dfe6ee';x.lineWidth=.12;x.strokeRect(-1.7,3.2,3.4,2.9);x.fillStyle='#dfe6ee';x.fillRect(-.04,3.2,.08,2.9)}),floor:page('#59607a',x=>{}),
  build(g,d){const k=at(roundT('#8a9ab5'),0,0,.95);const st=card([-.36,0,.36,.26],x=>{for(let i=0;i<4;i++){x.fillStyle=i%2?'#fffaf0':'#d9dfe8';x.fillRect(-.33+(i%2)*.03,i*.055,.62,.05)}},{ppu:260});g.add(k,at(st,.1,1.34,1.0),at(mug('#e8863c'),-.62,1.34,1.02))}});
duo(32.8,34.6,(t,k)=>{nl(owl);put(owl,-.72,.1,.2,t,{talk:.1+.3*Math.max(0,Math.sin(t*6)),open:.72,brow:.4,smile:.8,lx:.65,ly:-.45,turn:.25,tilt:-.04,l:[.3,.9],r:[.75,1.5+.12*Math.sin(t*3)]},{s:.88})},(t,k)=>{nl(bun);put(bun,1.05,0,.75,t,{open:1,wide:1.08,brow:.6,smile:.95,lx:-.7,ly:.55,turn:-.25,tilt:.07,ears:.03*Math.sin(t*3),l:[.35,1.6],r:[.35,1.6]},{s:.56})},
 {light:['#ffbf78',2.5,1.05],p:[-.25,.15,.98,-.75,.3],ty:3.05,ly:2.8,back:page('#6b3f2a',x=>{x.fillStyle='#4a2a1c';x.fillRect(-8,0,16,13);const r=rng(21),C_=['#b5533c','#c98a3c','#3f7a6a','#5b6f9a','#8a5a8a','#d9b36a'];for(let j=0;j<6;j++){x.fillStyle='#7a4a2e';x.fillRect(-8,1.7+j*1.35,16,.12);let X=-3.4;while(X<3.4){const w=.13+r()*.16,h=.75+r()*.35;x.fillStyle=C_[Math.floor(r()*6)];x.fillRect(X,1.82+j*1.35,w,h);X+=w+.02}}x.fillStyle='#3a2015';x.fillRect(-8,0,16,1.6)}),floor:page('#7a3f34',x=>{ell(x,0,3,4.2,2.6);fill(x,'#a5563f');ell(x,0,3,3.4,2.0);fill(x,'#c98a5a')}),
  build(g,d){d.lp=grp(card([-.45,0,.45,3.6],x=>{x.fillStyle='#8a6a2e';x.fillRect(-.04,0,.08,2.7);rr(x,-.3,0,.6,.1,.04);fill(x,'#8a6a2e');poly(x,[[-.24,3.5],[.24,3.5],[.44,2.7],[-.44,2.7]]);fill(x,'#ffe2a0')},{ppu:200}));d.lp.position.set(1.95,0,-.8);const cn=card([-.12,0,.2,1.5],x=>{x.beginPath();x.moveTo(0,.02);x.lineTo(0,1.25);x.quadraticCurveTo(0,1.45,.14,1.4);stroke(x,'#6b3f22',.08)},{ppu:240});g.add(d.lp,at(cn,-1.42,.0,.8));d.l=new THREE.PointLight('#ffc070',5,7,1.4);d.l.position.set(1.7,3.2,1);g.add(d.l)}});

/* E: until conflict hits, 34.6-37.2 */
const CF=L.n9.t+.62;
S({t0:34.6,cut:1,light:['#a9bbe0',1.5,.8],back:page('#33405c',x=>{const g=x.createLinearGradient(0,0,0,11);g.addColorStop(0,'#4a5a78');g.addColorStop(1,'#1c2438');x.fillStyle=g;x.fillRect(-8,0,16,13);for(const[X,Y,r]of[[-2.4,6.2,1],[-1.2,6.6,1.2],[.2,6.3,1.1],[1.6,6.6,1.2],[2.8,6.1,1]]){ell(x,X,Y,r,r*.6);fill(x,'#262f47')}x.beginPath();x.moveTo(-8,0);x.lineTo(-8,1.9);x.quadraticCurveTo(0,2.7,8,1.8);x.lineTo(8,0);fill(x,'#2c3a3c')}),floor:page('#303f3c',x=>{}),
 build(g,d){d.bo=card([-.5,-1.6,.5,1.5],x=>{poly(x,[[.1,1.5],[-.35,-.05],[-.02,-.02],[-.2,-1.5],[.38,.25],[.06,.22],[.35,1.5]]);fill(x,'#ffe9a0')},{ppu:200});d.bo.position.set(0,5.4,-1.2);d.th=threadP();d.th.position.set(0,3.05,1.2);d.rn=dyn(5,7.5,110,(x,t)=>{x.strokeStyle='rgba(190,210,240,.33)';x.lineWidth=.018;x.beginPath();for(let i=0;i<70;i++){const r=rng(i+2),X=r()*5-2.5,u=(t*1.7+r())%1,Y=3.75-u*7.5;x.moveTo(X,Y);x.lineTo(X-.06,Y-.34)}x.stroke()});d.rn.position.set(0,3.4,2.0);d.fl=new THREE.PointLight('#dfe9ff',0,14,1);d.fl.position.set(0,5,3);g.add(d.bo,d.th,d.rn,d.fl)},
 cam:t=>{const s=t>CF?.05*Math.exp(-5*(t-CF))*Math.sin(t*60):0;return{p:key([[34.6,[s,3.4,11.0]],[37.3,[s,3.4,12.2]]],t),l:[s,3.15,0]}},
 upd(t,d){const b=ss(CF,CF+.5,t),f=t>CF?Math.exp(-6*(t-CF))+(t>CF+.22?.6*Math.exp(-9*(t-CF-.22)):0):0;d.rn.paint(t);d.bo.visible=t>CF&&t<CF+.38;d.fl.intensity=26*f;d.th.paint(t,-.62,.05,.62,.05,.22,1,b);d.th.visible=t<CF+1.1;
  nl(bear);nl(lion);put(bear,lerp(-.85,-1.12,b),0,.3,t,{open:lerp(.85,.6,b),brow:lerp(.35,-.1,b),browIn:.75*b,smile:lerp(.2,-.75,b),lx:lerp(.7,-.85,b),turn:lerp(.25,-.4,b),tilt:.05*b,l:lerpA([.25,.5],[.35,1.9],b),r:lerpA([.25,.5],[.35,1.9],b)},{s:.82});
  put(lion,lerp(.85,1.12,b),0,.3,t,{open:lerp(.85,.6,b),brow:lerp(.35,-.1,b),browIn:.75*b,smile:lerp(.2,-.75,b),lx:lerp(-.7,.85,b),turn:lerp(-.25,.4,b),tilt:-.05*b,l:lerpA([.25,.5],[.35,1.9],b),r:lerpA([.25,.5],[.35,1.9],b)},{s:.8})}});

/* D: next chapter + subscribe, 22-29 */
const talk=t=>{for(const k of['a6','a7']){const l=L[k];if(l&&t>=l.t&&t<l.t+l.d){const i=(t-l.t)*24;return lerp(l.env[Math.floor(i)]||0,l.env[Math.floor(i)+1]||0,i%1)}}return 0};
const PRESS=25.75;
const Z=15.2;S({t0:22.0+Z,light:['#ffeccc',2.6,1.6],
 back:page('#4a2a5c',x=>{x.fillStyle='rgba(255,190,150,.13)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,4.4);x.lineTo(20*Math.cos(q),4.4+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),4.4+20*Math.sin(q+.157));x.fill()}}),floor:page('#8a5a3c',planks('#94613f','#855234')),
 build(g,d){const str=(p,X)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.022,9),new THREE.MeshLambertMaterial({color:'#f1e2c2',side:2}));m.position.set(s*X,4.4,-.02);p.add(m)}};
  d.next=grp(card([-1.75,-1.05,2.05,0],x=>{poly(x,[[-1.75,0],[1.5,0],[2.05,-.525],[1.5,-1.05],[-1.75,-1.05]]);fill(x,'#2f8f86');poly(x,[[-1.67,-.08],[1.46,-.08],[1.93,-.525],[1.46,-.97],[-1.67,-.97]]);stroke(x,'#fff3d8',.03);text(x,'NEXT CHAPTER',-.12,-.535,.46,'Lilita One','#fff')},{ppu:300}));str(d.next,1.2);
  const btn=(c,s,f)=>card([-1.75,-.48,1.75,.48],x=>{rr(x,-1.75,-.48,3.5,.96,.2);fill(x,c);text(x,s,0,-.01,f,'Lilita One','#fff')},{ppu:300});
  d.b1=btn('#e02f2f','SUBSCRIBE',.62);d.b2=btn('#5c5661','SUBSCRIBED',.52);d.btn=grp(d.b1,d.b2);
  d.bell=card([-.36,-.75,.36,.1],x=>{ell(x,0,.02,.07);fill(x,'#d9a21f');blob(x,[[0,0],[.2,-.1],[.24,-.4],[.35,-.58],[-.35,-.58],[-.24,-.4],[-.2,-.1]],.4);fill(x,'#ffd84a');ell(x,0,-.64,.09);fill(x,'#d9a21f')});
  d.paw=card([-.3,-1.7,.34,.3],x=>{rr(x,-.24,-1.7,.5,1.3,.08);fill(x,'#efe3c8');rr(x,-.28,-.72,.58,.2,.05);fill(x,'#fff');blob(x,[[-.24,-.55],[-.28,-.2],[-.1,-.05],[-.09,.22],[.05,.26],[.1,.0],[.28,-.12],[.27,-.55]],.45);fill(x,'#8a6039')});
  d.con=[];const r=rng(31);for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.11,.07+r()*.06),new THREE.MeshLambertMaterial({color:['#e02f2f','#2f8f86','#fff','#ffd84a','#f7a8b4'][i%5],side:2}));m.castShadow=true;m.userData=[(r()-.5)*5,2+r()*3.5,r()*1.6,r()*6];d.con.push(m);g.add(m)}
  g.add(d.next,d.btn,d.bell,d.paw)},
 cam:q=>{const t=q-Z;return({p:key([[22,[0,3.3,14.6]],[23,[0,3.1,13.8]],[29,[0,3.1,13.0]]],t),l:[0,2.95,0]})},
 upd(t,d,T){const rt=t;t-=Z;T-=Z;d.next.position.set(-.12,6.15+drop(t,T+.7),.3);d.next.rotation.z=sway(t,.015,1.8);d.next.position.x+=t>23.3&&t<24.6?.09*Math.max(0,Math.sin((t-23.3)*9)):0;
  const b=back((t-24.75)/.45),pr=t>PRESS-.08&&t<PRESS+.1?.92:1,on=t>=PRESS;d.btn.visible=t>24.75;d.btn.position.set(-.1,4.42,.5);d.btn.scale.setScalar(Math.max(.01,b)*pr*(1+(on?.07*Math.exp(-6*(t-PRESS))*Math.sin((t-PRESS)*24):.015*Math.sin(t*7))));d.b1.visible=!on;d.b2.visible=on;
  const bl=back((t-PRESS-.25)/.35);d.bell.visible=t>PRESS+.25;d.bell.position.set(1.6,5.15,.85);d.bell.scale.setScalar(Math.max(.01,bl));d.bell.rotation.z=.5*Math.exp(-1.1*Math.max(0,t-PRESS-.35))*Math.sin((t-PRESS)*19);
  const q=ss(PRESS-.55,PRESS-.05,t)*(1-ss(PRESS+.3,PRESS+.8,t));d.paw.visible=q>.001;d.paw.position.set(lerp(2.6,.75,q),lerp(1.6,4.2,q),1.3);d.paw.rotation.z=.25;
  d.con.forEach(m=>{const[a,v,z,w]=m.userData,u=t-PRESS;m.position.set(a*Math.min(1,u*2.2),4.4+v*u-2*u*u,.7+z*Math.min(1,u*2));m.visible=u>0&&u<3.2&&m.position.y>.05;m.rotation.set(t*3+w,t*2+w,w)});
  put(wolf,-.95,0,.4,t,{talk:talk(rt),lx:t>23.2&&t<24.5?.2:t>25.2&&t<26.6?.5:0,ly:t>23.2&&t<24.5?1:t>25.2&&t<26.6?.9:0,brow:.35,browIn:.1,open:.85,smile:.7,tilt:-.03,l:key([[22.9,[.12,.1]],[23.3,[2.3,.25]],[24.4,[2.3,.25]],[24.8,[.3,.5]]],t),r:key([[24.8,[.12,.1]],[25.2,[.7,1.7]],[26.4,[.7,1.7]],[27,[.3,1.0]]],t)},{pop:T+.75,s:.82});
  const j=t>PRESS+.2;put(owl,1.0,0,.1,t,{grin:t>PRESS+.1,smile:.8,brow:.5,browIn:-.1,open:.95,lx:t<24.6?-.6:0,ly:t>24.8&&t<26.6?1:0,tilt:.04,l:j?[1.9+.2*Math.sin(t*9),.6]:[.3,.6],r:j?[1.9+.2*Math.sin(t*9+1),.6]:[.3,.6],dy:j&&t<28?.08*Math.abs(Math.sin(t*8)):0},{pop:T+.85,s:.78});
}});

/* overlay */
const out=document.getElementById('o');out.width=W;out.height=H;const o=out.getContext('2d');
const vg=o.createRadialGradient(W/2,H*.45,H*.32,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(20,5,15,0)');vg.addColorStop(1,'rgba(20,5,15,.5)');
const TAG=[[0,3.3,'CHAPTER 7','HABIT 4: SIX WORDS THAT OPEN PEOPLE UP',1640]];
function overlay(t,film){
 if(film>0){o.save();o.globalAlpha=film;o.globalCompositeOperation='multiply';o.fillStyle='rgba(255,226,178,.55)';o.fillRect(0,0,W,H);o.globalCompositeOperation='source-over';const r=rng(Math.floor(t*12)*7919+3);
  for(let i=0;i<3;i++)if(r()>.45){const x=r()*W;o.strokeStyle=`rgba(255,245,215,${.12+r()*.2})`;o.lineWidth=1+r()*1.6;o.beginPath();o.moveTo(x,0);o.lineTo(x+r()*14-7,H);o.stroke()}
  for(let i=0;i<16;i++){o.fillStyle=r()>.5?'rgba(40,20,10,.5)':'rgba(255,245,220,.55)';o.beginPath();o.ellipse(r()*W,r()*H,1+r()*4,1+r()*3,r()*3,0,7);o.fill()}
  o.fillStyle=`rgba(255,235,190,${r()*.05})`;o.fillRect(0,0,W,H);o.restore()}
 o.fillStyle=vg;o.fillRect(0,0,W,H);
 for(const[a,b,n,s,ty]of TAG)if(t>=a&&t<b){const k=(a==0?1:back((t-a)/.4))*(1-ss(b-.25,b,t)),x0=-900*(1-k);o.save();o.translate(x0,ty||(a?1215:235));o.font='400 46px "Lilita One"';const w=Math.max(o.measureText(s).width,n.length*17);o.shadowColor='rgba(0,0,0,.45)';o.shadowBlur=18;o.shadowOffsetY=7;o.fillStyle=CREAM;o.beginPath();o.moveTo(-60,-62);o.lineTo(w+112,-62);o.lineTo(w+84,0);o.lineTo(w+112,62);o.lineTo(-60,62);o.fill();o.shadowColor='transparent';o.textAlign='left';o.textBaseline='middle';o.fillStyle='#b22f28';o.font='600 32px Fredoka';o.fillText(n,56,-30);o.fillStyle='#33203a';o.font='400 46px "Lilita One"';o.fillText(s,56,20);o.restore()}
 for(const[a,b,s,who]of TL.caps)if(t>=a&&t<b){const k=.9+.1*back((t-a)/.18);o.save();o.translate(W/2-20,1400);o.scale(k,k);o.font='700 74px Fredoka';let z=o.measureText(s).width;if(z>900)o.scale(900/z,900/z);o.textAlign='center';o.textBaseline='middle';o.lineJoin='round';o.shadowColor='rgba(0,0,0,.5)';o.shadowBlur=14;o.shadowOffsetY=6;o.strokeStyle='#22141f';o.lineWidth=20;o.strokeText(s,0,0);o.shadowColor='transparent';o.fillStyle={r:'#e3c4ff',f:'#ffc27a'}[who]||'#fff7e2';o.fillText(s,0,0);o.restore()}
}
window.render=t=>{
 let i=sets.length-1;while(i>0&&t<sets[i].t0)i--;const cur=sets[i],FD=.8,u=i?clamp((t-cur.t0)/FD):1,fl=u<1&&!cur.cut;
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
