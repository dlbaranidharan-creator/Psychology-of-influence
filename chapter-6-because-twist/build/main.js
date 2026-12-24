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
const fox=makeChar('expert',2),wolf=makeChar('wolf',1),gold=makeChar('gold',4),lion=makeChar('lion',5),bun=makeChar('bun',5),bear=makeChar('bear',7),sci=makeChar('sci',3),owl=makeChar('owl',8),holder={};
for(const c of[fox,wolf,gold,lion,bun,bear,sci,owl]){const g=grp(c.root);holder[c.id]=g;sc.add(g);g.visible=false}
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
const desk=(c='#c98a50')=>card([-1.0,0,1.0,1.5],x=>{x.fillStyle='#e9eef2';x.fillRect(-.95,0,1.9,1.2);x.fillStyle='#cfd8df';x.fillRect(-.8,.15,.7,.85);x.fillRect(.1,.15,.7,.85);x.fillStyle=c;x.fillRect(-1.0,1.14,2.0,.12);rr(x,-.42,1.2,.84,.3,.03);fill(x,'#39566a')},{ppu:200});
const star=()=>{const c=card([-.3,-.3,.3,.3],x=>{x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?.055:.3;x.lineTo(r*Math.cos(a),r*Math.sin(a))}x.closePath();fill(x,'#fffbe0')},{edge:0,thick:false,grainA:0,shadow:false});c.material=new THREE.MeshBasicMaterial({map:c.material.map,alphaTest:.4});return c};
const plant=()=>card([-.5,0,.5,1.9],x=>{for(let i=-3;i<4;i++){const a=i*.32;x.beginPath();x.moveTo(0,.6);x.quadraticCurveTo(.5*Math.sin(a),1.2,1.0*Math.sin(a)*.5,.6+1.2*Math.cos(a*.8));stroke(x,i%2?'#3f8f5a':'#57ab70',.13)}poly(x,[[-.3,.65],[.3,.65],[.22,0],[-.22,0]]);fill(x,'#e8863c')});
const lap=c=>card([-.42,0,.42,.6],x=>{rr(x,-.4,0,.8,.56,.05);fill(x,c);ell(x,0,.29,.08);fill(x,'rgba(255,255,255,.6)')},{ppu:240});
const checkI=x=>{x.beginPath();x.moveTo(-.17,.02);x.lineTo(-.04,-.13);x.lineTo(.2,.18);stroke(x,'#2f8f5a',.09)};
IC.check=checkI;
const VR=cap('Viral posts claim'),SAY=cap('saying “please do this”'),MK=cap('makes 74% of people'),UN=cap('unable to say no.');
const heartI=x=>{x.beginPath();x.moveTo(0,-.2);x.bezierCurveTo(-.42,.04,-.24,.34,0,.13);x.bezierCurveTo(.24,.34,.42,.04,0,-.2);fill(x,'#ff4d6d')};
const post=(x,y,k)=>{ // one feed post, 1.9 wide, 1.75 tall, top at y
 const c=['#4f6bd8','#d86a4f','#3f9a86','#a45bd0','#d8a43f'][k%5];ell(x,-.75,y-.18,.11);fill(x,c);x.fillStyle='#5a6480';x.fillRect(-.57,y-.17,.75,.06);x.fillRect(-.57,y-.27,.45,.045);rr(x,-.88,y-1.4,1.76,1.02,.06);fill(x,c);x.save();x.translate(0,y-.89);x.scale(1.8,1.8);[heartI,IC.car,IC.cup,IC.gem,IC.house][k%5](x);x.restore();x.save();x.translate(-.74,y-1.55);x.scale(.35,.35);heartI(x);x.restore();x.fillStyle='#5a6480';x.fillRect(-.55,y-1.58,.5,.055)};
const screen=(x,w,h,scr,seed)=>{rr(x,-w/2,-h/2,w,h,.12);fill(x,'#141a30');x.save();x.clip();x.scale(w/2,w/2);const H_=h/w*2;for(let i=-1;i<5;i++){const n=Math.floor(scr)+i,y=H_/2-(i-(scr%1))*1.8;post(x,y,((n+seed)%5+5)%5)}x.restore()};
const phoneF=(w,h)=>card([-w/2-.1,-h/2-.16,w/2+.1,h/2+.16],x=>{rr(x,-w/2-.1,-h/2-.16,w+.2,h+.32,.2);fill(x,'#0c0f1a');rr(x,-w/2-.06,-h/2-.12,w+.12,h+.24,.17);stroke(x,'#4a5374',.025)},{ppu:220,edge:.02});
const DARK=page('#161c33',x=>{x.fillStyle='#131930';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);glow(x,0,4,4.2,'70,110,220',.35);x.fillStyle='#0d1122';x.fillRect(-8,0,16,1.2)});

/* A: the feed, 0-11.1 */
S({t0:-9,light:['#9db8ff',1.55,.95],back:DARK,floor:page('#10152a',x=>{}),
 build(g,d){d.ph=[[-1.35,5.35,-.6,.72,.16],[1.4,5.5,-.8,.68,-.14],[0,6.0,-1.2,.62,.04],[-1.75,3.0,-.9,.62,-.1],[1.8,3.2,-.7,.66,.12]].map(([X,Y,Z_,s,r],i)=>{const q=grp(phoneF(1.1,1.9));q.sc=dyn(1.1,1.9,120,(x,t)=>screen(x,1.1,1.9,(t*.55+i*.7)%50+((t*.55+i)%1>.7?.2:0),i));q.sc.position.z=.04;q.add(q.sc);q.position.set(X,Y,Z_);q.scale.setScalar(s*1.15);q.rotation.z=r;q.u=[X,Y,r];g.add(q);return q});
  d.big=grp(phoneF(2.05,3.25));d.bs=dyn(2.05,3.25,300,(x,t)=>{const land=ss(VR,VR+.9,t);if(land<1)screen(x,2.05,3.25,lerp(0,7,land),2);else{rr(x,-1.02,-1.62,2.05,3.25,.12);fill(x,'#fffaf0');ell(x,-.78,1.36,.13);fill(x,'#d5304a');text(x,'VIRAL TIPS',-.18,1.41,.17,'Lilita One','#33203a');x.fillStyle='#b8bccb';x.fillRect(-.57,1.24,.55,.05);
    const a=back((t-SAY)/.3);if(t>SAY){x.save();x.translate(0,.86);x.scale(Math.max(.01,a),Math.max(.01,a));text(x,'JUST SAY',0,.13,.2,'Lilita One','#8a8fa3');text(x,'“PLEASE DO THIS”',0,-.12,.235,'Lilita One','#24485a');x.restore()}
    if(t>MK){const q=back((t-MK-.15)/.35),p=1+.03*Math.sin(t*10);rr(x,-.92,-.72,1.84,1.24,.1);fill(x,'#d5304a');x.save();x.translate(0,-.1);x.scale(Math.max(.01,q)*p,Math.max(.01,q)*p);text(x,'74%',0,-.02,.84,'Lilita One','#ffe14d');x.restore()}
    if(t>UN)text(x,"CAN’T SAY NO!",0,-.95,.27,'Lilita One','#d5304a');
    x.save();x.translate(-.72,-1.33);x.scale(.6,.6);heartI(x);x.restore();const n=Math.floor(1200+Math.pow(Math.max(0,t-MK),2.1)*46000);text(x,n>999?(n/1000).toFixed(n<1e5?1:0)+'K':n,-.25,-1.34,.21,'Lilita One','#33203a');rr(x,.42,-1.44,.42,.2,.1);fill(x,'#4f6bd8');text(x,'SHARE',.63,-1.34,.105,'Lilita One','#fff')}});d.bs.position.z=.05;d.big.add(d.bs);g.add(d.big);
  d.hs=[...Array(14)].map((_,i)=>{const c=card([-.28,-.24,.28,.28],heartI,{ppu:200});g.add(c);return c});d.glo=new THREE.PointLight('#a9c4ff',4,8,1.4);d.glo.position.set(0,3.0,2.4);g.add(d.glo);
  d.wp=phoneF(.42,.7);d.wp.scale.setScalar(.95);g.add(d.wp)},
 cam:t=>t<4.35?{p:key([[0,[0,3.9,14.2]],[4.35,[0,3.5,11.6]]],t),l:key([[0,[0,3.5,0]],[4.35,[0,3.2,0]]],t)}:{p:key([[4.35,[0,3.7,12.0]],[MK,[0,3.75,11.6]],[MK+.35,[0,4.1,9.6]],[11.1,[0,4.15,8.9]]],t),l:key([[4.35,[0,3.45,0]],[MK,[0,3.5,0]],[MK+.35,[0,3.95,.4]],[11.1,[0,4.0,.4]]],t)},
 upd(t,d){const b=t>=4.35;d.ph.forEach((q,i)=>{const o=b?1.9:1;q.position.set(q.u[0]*(b?1.25:1)+(b&&i==2?-2.6:0),q.u[1]+.08*Math.sin(t*1.3+i*2),-.8-(b?.8:0));q.rotation.z=q.u[2]+.03*Math.sin(t+i);q.sc.paint(t)});
  d.big.visible=b;if(b){d.bs.paint(t);d.big.position.set(0,lerp(8.5,4.72,back((t-4.35)/.5)),.7);const k=t>MK&&t<MK+.6?.025*Math.sin(t*55)*(1-(t-MK)/.6):0;d.big.rotation.z=k+.01*Math.sin(t*1.4)}
  d.hs.forEach((h,i)=>{const u=((t-(b?MK:.4))*.55+i/14)%1,on=b?t>MK+u*1.8:t>.4+u*1.8;h.visible=on;const s=i%2?1:-1;h.position.set(s*(b?1.35+.35*Math.sin(i*3):.5+.9*((i*.37)%1)),lerp(b?2.6:2.7,b?7:6.6,u),b?1.0:.3);h.scale.setScalar(.8*Math.sin(u*Math.PI)+.01);h.rotation.z=.3*Math.sin(t*2+i)});
  d.glo.intensity=4+1.2*Math.sin(t*7)*Math.sin(t*3.1);
  put(wolf,0,b?-.35:0,.2,t,{open:b&&t>MK?1:.8,wide:b&&t>MK?1.12:1,brow:b&&t>MK?.7:.15,smile:b&&t>MK?.7:.2,mouth:b&&t>MK+.1&&t<MK+1.6?.35:undefined,ly:b?.9:-.9,lx:b?0:.15,tilt:.03*Math.sin(t*1.2),l:[.25,.4],r:[.55+(b?0:.03*Math.sin(t*9)),1.95+(b?0:.12*Math.sin(t*9))]},{s:.84});d.wp.visible=!b;d.wp.position.set(.36,1.72,1.25);d.wp.rotation.z=.12+.02*Math.sin(t*9)}});

/* B: the fox doubts it, 11.1-13.1 */
S({t0:11.1,cut:1,light:['#ffd9b0',1.9,.95],back:page('#241a33',x=>{x.fillStyle='#20172e';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);glow(x,0,3.4,3.2,'190,110,90',.4)}),floor:page('#191226',x=>{}),
 build(g,d){d.p=grp(phoneF(.95,1.5),at(card([-.47,-.75,.47,.75],x=>{rr(x,-.47,-.75,.94,1.5,.08);fill(x,'#d5304a');text(x,'74%',0,.05,.46,'Lilita One','#ffe14d')},{ppu:300,edge:0,thick:false}),0,0,.05));g.add(d.p)},
 cam:t=>{const k=ss(11.75,12.2,t);return{p:[lerp(0,.0,k),lerp(3.0,2.42,k),lerp(10.2,4.9,k)-.25*Math.max(0,t-12.2)],l:[0,lerp(2.6,2.3,k),.4]}},
 upd(t,d){const k=ss(11.75,12.2,t);d.p.position.set(lerp(.82,1.25,k),lerp(2.0,1.55,k),1.0);d.p.rotation.z=-.12;
  put(fox,-.1,0,.2,t,{open:lerp(.95,.55,k),brow:lerp(.4,-.05,k),browIn:lerp(0,.5,k),smile:-.35,lx:lerp(.7,k>0&&t>12.7?0:.7,k),ly:lerp(-.3,0,k),tilt:.06+.03*k,l:[.25,.4],r:[.75,1.75]},{s:.86})}});

/* C: the lab, 13.1-25.05 */
const NT=cap('Not true.'),MU=cap('Completely made up.'),PR_=cap('Peer-reviewed studies'),Y4=cap('in 2004 and 2021'),TS=cap('tested the word “please” alone'),ZR=cap('and found zero');
const paperC=(y,c)=>card([-.78,-1.02,.78,1.02],x=>{x.fillStyle='#fffdf6';x.fillRect(-.78,-1.02,1.56,2.04);x.fillStyle=c;x.fillRect(-.78,.62,1.56,.4);text(x,'PEER-REVIEWED',0,.82,.17,'Lilita One','#fff');text(x,y,0,.28,.52,'Lilita One','#33203a');x.fillStyle='#b9bfcc';for(let i=0;i<5;i++)x.fillRect(-.6,-.1-i*.13,1.2-(i%3)*.22,.05);x.strokeStyle='#8a90a0';x.lineWidth=.03;x.beginPath();x.moveTo(-.55,-.88);x.lineTo(.55,-.88);x.stroke()},{ppu:300});
S({t0:13.1,light:['#eaf6ff',2.35,1.5],back:page('#5f8ea0',x=>{x.fillStyle='#598798';for(let i=-8;i<8;i++)for(let j=0;j<13;j++)if((i+j)%2)x.fillRect(i,j,1,1);x.fillStyle='#355767';x.fillRect(-8,0,16,1.4);x.fillStyle='#d7e8ee';x.fillRect(-8,1.4,16,.09);for(const X of[-1.75,1.75]){x.fillStyle='#355767';x.fillRect(X-.75,3.1,1.5,.1);['#e5485d','#ffd34e','#7be0a0','#c9a2ff'].forEach((c,i)=>{const a=X-.52+i*.35;poly(x,[[a-.05,3.6],[a+.05,3.6],[a+.05,3.45],[a+.14,3.2],[a-.14,3.2],[a-.05,3.45]]);fill(x,'#eaf6fb');poly(x,[[a-.07,3.36],[a+.07,3.36],[a+.14,3.2],[a-.14,3.2]]);fill(x,c)})}}),floor:page('#7fa6b4',x=>{x.fillStyle='#779eac';for(let i=-8;i<8;i++)for(let j=0;j<13;j++)if((i+j)%2)x.fillRect(i,j,1,1)}),
 build(g,d){d.my=grp(card([-1.75,-1.75,1.75,0],x=>{rr(x,-1.75,-1.75,3.5,1.75,.12);fill(x,'#d5304a');rr(x,-1.66,-1.66,3.32,1.57,.08);stroke(x,'#ffb3bf',.03);text(x,'74%',0,-.9,1.25,'Lilita One','#ffe14d')},{ppu:260}));
  d.x1=at(card([-1.7,-.1,1.7,.1],x=>{rr(x,-1.7,-.085,3.4,.17,.07);fill(x,'#1b1626')},{edge:.02}),0,-.88,.06);d.x1.rotation.z=.36;d.x2=at(card([-1.7,-.1,1.7,.1],x=>{rr(x,-1.7,-.085,3.4,.17,.07);fill(x,'#1b1626')},{edge:.02}),0,-.88,.08);d.x2.rotation.z=-.36;
  d.sp=card([-1.35,-.42,1.35,.42],x=>{rr(x,-1.35,-.42,2.7,.84,.1);fill(x,'#fffaf0');rr(x,-1.25,-.32,2.5,.64,.06);stroke(x,'#d5304a',.06);text(x,'MADE UP',0,-.01,.5,'Lilita One','#d5304a')},{ppu:280});d.sp.position.set(0,-1.5,.16);d.my.add(d.x1,d.x2,d.sp);rope(d.my,1.3);g.add(d.my);
  d.p1=paperC('2004','#2f8f86');d.p2=paperC('2021','#7a4a9a');g.add(d.p1,d.p2);
  d.mon=grp(card([-1.85,-1.3,1.85,1.3],x=>{rr(x,-1.85,-1.3,3.7,2.6,.12);fill(x,'#e9eef2');rr(x,-1.72,-1.17,3.44,2.34,.06);fill(x,'#0f1c2c')},{ppu:220}),d.ch=dyn(3.4,2.3,280,(x,t)=>{x.strokeStyle='rgba(120,190,220,.18)';x.lineWidth=.012;for(let i=-7;i<8;i++){x.beginPath();x.moveTo(i*.24,-1.1);x.lineTo(i*.24,1.1);x.moveTo(-1.7,i*.24);x.lineTo(1.7,i*.24);x.stroke()}text(x,'SAYING ONLY “PLEASE”',0,.88,.24,'Lilita One','#bfe6f2');
    const k=ss(TS+.3,TS+1.0,t);if(k>0){x.save();x.globalAlpha=.55*k*(1-ss(ZR+.4,ZR+.8,t));x.setLineDash([.09,.07]);x.beginPath();x.moveTo(-1.5,-.45);x.lineTo(-.2,-.45);x.quadraticCurveTo(.05,-.45,.2,.5);x.quadraticCurveTo(.35,-.45,.6,-.45);x.lineTo(1.5,-.45);stroke(x,'#ff7d8d',.035);x.setLineDash([]);text(x,'MYTH',.55,.45,.2,'Lilita One','#ff7d8d');x.restore()}
    const u=ss(ZR-.5,ZR+1.0,t);if(u>0){x.beginPath();x.moveTo(-1.5,-.45);for(let i=1;i<=60;i++){const q=i/60;if(q>u)break;x.lineTo(-1.5+3*q,-.45+.025*Math.sin(q*40)+.015*Math.sin(q*91))}stroke(x,'#7be0a0',.06);glow(x,-1.5+3*u,-.45,.2,'123,224,160',.8)}
    if(t>ZR+.55){const q=back((t-ZR-.55)/.3);x.save();x.translate(0,.2);x.scale(Math.max(.01,q),Math.max(.01,q));text(x,'NO MAGIC SPIKE',0,0,.4,'Lilita One','#ffe14d');x.restore()}}));d.ch.position.z=.03;g.add(d.mon);
  g.add(at(desk('#cfe0e6'),-1.05,0,.9),at(desk('#cfe0e6'),1.05,0,.9),at(lap('#c7d0d8'),1.25,1.26,.95));d.pp=at(paperC('','#2f8f86'),0,0,0);d.pp.scale.setScalar(.33);d.pq=paperC('','#7a4a9a');d.pq.scale.setScalar(.33);g.add(d.pp,d.pq)},
 cam:t=>({p:key([[13.1,[0,3.7,13.4]],[14.2,[0,3.6,12.4]],[16,[0,3.6,11.9]],[TS,[0,3.6,12.5]],[25.05,[0,3.55,11.4]]],t),l:[0,3.4,0]}),
 upd(t,d,T){const up=ss(PR_-.3,PR_+.2,t);d.my.visible=up<1;d.my.position.set(0,6.35+drop(t,T+.35)+up*4,.1);d.x1.visible=t>NT+.25;d.x1.scale.x=Math.max(.01,ss(NT+.25,NT+.42,t));d.x2.visible=t>NT+.45;d.x2.scale.x=Math.max(.01,ss(NT+.45,NT+.62,t));const st=(t-MU-.15)/.16;d.sp.visible=st>0;d.sp.scale.setScalar(st<1?lerp(2.6,1,clamp(st)):1);d.sp.rotation.z=-.1;d.my.rotation.z=(st>=1?.04*Math.exp(-4*(t-MU-.31))*Math.sin((t-MU)*30):0)+sway(t,.01);
  const pin=i=>back((t-Y4-.05-i*.55)/.45),out=ss(TS-.15,TS+.3,t);[d.p1,d.p2].forEach((p,i)=>{p.visible=t>Y4+i*.55&&out<1;p.position.set((i?.92:-.92)*lerp(2.6,1,clamp(pin(i)))*(1+out*2),5.05+.04*Math.sin(t*2+i),.3);p.rotation.z=(i?-.06:.06)+out*(i?-.4:.4)});
  d.mon.visible=t>TS;d.mon.position.set(0,lerp(9,5.15,clamp(back((t-TS)/.45))),-.2);d.mon.scale.setScalar(.92);if(d.mon.visible)d.ch.paint(t);
  const rd=t<TS;d.pp.position.set(-.28,1.75+.03*Math.sin(t*3),1.35);d.pp.rotation.z=.1;d.pq.position.set(.3,1.75+.03*Math.sin(t*3+1),1.35);d.pq.rotation.z=-.1;for(const p of[d.pp,d.pq])p.visible=t>T+1.0;
  put(sci,-1.0,.25,.3,t,{open:.9,brow:t>ZR?.6:.3,browIn:.1,smile:t>ZR?.6:.1,lx:rd?.8:.4,ly:rd?-.5:.9,tilt:-.04+.04*Math.sin(t*1.6),mouth:Math.sin(t*5)>.55?.2:undefined,l:[.3,.9],r:[.55,1.5]},{pop:T+.7,s:.8});
  put(owl,1.0,.25,.3,t,{open:.95,brow:.4,smile:.4,lx:rd?-.8:-.3,ly:rd?-.5:.9,tilt:.05*Math.sin(t*1.9),talk:Math.sin(t*3.3)>.6?.35:0,l:[.55,1.5],r:[.3,.9]},{pop:T+.8,s:.8})}});

/* D: what actually worked, 25.05-26.75 */
S({t0:25.05,cut:1,light:['#ffe2b0',1.9,.7],back:page('#1f1a2e',x=>{x.fillStyle='rgba(255,226,160,.12)';poly(x,[[-.5,12],[.5,12],[2.7,0],[-2.7,0]]);x.fill();glow(x,0,2.6,2.8,'255,205,130',.4)}),floor:page('#17131f',x=>{glow(x,0,2.6,2.6,'255,215,150',.5)}),
 build(g,d){d.m=grp(card([-.8,-1.7,.8,.8],x=>{rr(x,-.1,-1.65,.2,.95,.09);fill(x,'#a5683a');ell(x,0,0,.72);fill(x,'rgba(190,230,255,.38)');ell(x,0,0,.72);stroke(x,'#e6b84c',.12)},{ppu:240,edge:0,thick:false}));g.add(d.m);d.q=[0,1,2].map(i=>{const c=card([-.4,-.5,.4,.5],x=>text(x,'?',0,0,.95,'Lilita One',['#ffd34e','#e8863c','#ffd34e'][i]),{ppu:220});g.add(c);return c})},
 cam:t=>({p:key([[25.05,[0,3.2,10.8]],[26.8,[0,3.0,9.2]]],t),l:[0,2.75,0]}),
 upd(t,d){d.m.position.set(lerp(1.7,.42,ss(25.1,25.9,t)),2.15+.05*Math.sin(t*3),1.5);d.m.rotation.z=.35-.2*ss(25.1,25.9,t);d.q.forEach((q,i)=>{const u=back((t-25.35-i*.2)/.3);q.visible=t>25.35+i*.2;q.scale.setScalar(Math.max(.01,u*[.8,1.1,.8][i]));q.position.set((i-1)*1.05,4.25+(i==1?.35:0)+.06*Math.sin(t*4+i),.2);q.rotation.z=.12*Math.sin(t*3+i)});
  put(fox,-.1,0,.3,t,{open:.95,brow:.6,browIn:.1,smile:.3,lx:.35,ly:.1,tilt:.08,l:[.45,2.2],r:[.65,1.5]},{s:.86})}});

/* E/F: New York, 1978 */
const SEV=a=>page(a[0],x=>{x.fillStyle=a[1];for(let i=-8;i<8;i++)for(let j=0;j<7;j++){ell(x,i*1.3+(j%2)*.65,2.2+j*1.3,.42);fill(x,a[1]);ell(x,i*1.3+(j%2)*.65,2.2+j*1.3,.24);fill(x,a[2])}x.fillStyle='#6b3f22';x.fillRect(-8,0,16,1.6);x.fillStyle='#c98a3c';x.fillRect(-8,1.6,16,.1)});
const S_A=SEV(['#d9a84e','#cf9a3f','#e0b660']),S_B=SEV(['#a9a591','#a09c88','#b3af9c']),S_C=SEV(['#eeb552','#e5a640','#f7c56c']),S_F=page('#8a5a34',planks('#92613a','#81522e'));
const copier=()=>card([-1.15,0,1.15,2.0],x=>{rr(x,-1.05,0,2.1,1.25,.05);fill(x,'#d8ccb0');x.fillStyle='#b7a988';x.fillRect(-.95,.12,.9,.5);x.fillRect(.05,.12,.9,.5);x.fillStyle='#8a7d60';x.fillRect(-.62,.4,.24,.05);x.fillRect(.38,.4,.24,.05);rr(x,-1.15,1.2,2.3,.36,.05);fill(x,'#efe6cf');x.fillStyle='#5b5140';x.fillRect(-.95,1.3,.75,.16);['#d5304a','#f0a63a','#2f8f86'].forEach((c,i)=>{ell(x,.15+i*.22,1.38,.07);fill(x,c)});x.fillStyle='#8a7d60';x.fillRect(.78,1.3,.24,.16);rr(x,-1.0,1.6,1.7,.2,.05);fill(x,'#6b6352');x.fillStyle='#c5f5d8';x.fillRect(-.98,1.555,1.66,.05)},{ppu:240});
const nyWin=()=>card([-1.75,-1.2,1.75,1.2],x=>{x.fillStyle='#8fc6d8';x.fillRect(-1.75,-1.2,3.5,2.4);const r=rng(78);for(let i=0;i<13;i++){const X=-1.75+i*.27,h=.5+r()*1.0;x.fillStyle=['#5f7f92','#4f6d80','#6d8da0'][i%3];x.fillRect(X,-1.2,.27,h);x.fillStyle='#ffe9a8';for(let k=0;k<h/.2-1;k++)x.fillRect(X+.06+(k%2)*.09,-1.1+k*.2,.06,.08)}x.fillStyle='#43606f';x.fillRect(.18,-1.2,.34,1.5);x.fillRect(.25,.3,.2,.28);poly(x,[[.27,.58],[.43,.58],[.35,1.02]]);fill(x,'#43606f');x.strokeStyle='#fff3d8';x.lineWidth=.1;x.strokeRect(-1.7,-1.15,3.4,2.3);x.fillStyle='#fff3d8';x.fillRect(-.6,-1.2,.06,2.4);x.fillRect(.62,-1.2,.06,2.4)},{ppu:240});
const stackP=()=>card([-.3,-.36,.3,.36],x=>{for(let i=0;i<5;i++){x.fillStyle=i%2?'#fffaf0':'#e6ddc8';x.fillRect(-.28+i*.02,-.34+i*.02,.48,.6)}x.fillStyle='#9aa0ae';for(let i=0;i<4;i++)x.fillRect(-.12,.18-i*.1,.3,.03)},{ppu:260});
const scan=(d,t,on)=>{d.sl.visible=on;d.sl.position.x=1.0-.15+.62*Math.sin(t*2.6);d.sl.material.opacity=.75};
const mkScan=g=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.36,.16),new THREE.MeshBasicMaterial({color:'#caffdf',transparent:true,opacity:.8}));m.position.set(1,1.58,.62);g.add(m);return m};
const HP=.5;
S({t0:26.75,film:1,light:['#ffe0a8',2.6,1.5],back:S_A,floor:S_F,
 build(g,d){d.w=nyWin();d.w.position.set(0,4.7,-2.0);d.c=copier();d.c.position.set(1.0,0,.55);d.sl=mkScan(g);d.sg=grp(card([-1.6,-.72,1.6,0],x=>{rr(x,-1.6,-.72,3.2,.72,.1);fill(x,'#33203a');text(x,'NEW YORK, 1978',0,-.37,.38,'Lilita One','#ffd34e')},{ppu:260}));rope(d.sg,1.2);d.pl=at(plant(),-2.3,0,-1);d.st=stackP();g.add(d.w,d.c,d.sg,d.pl,d.st);d.pg=[0,1,2].map(()=>{const c=stackP();c.scale.setScalar(.7);g.add(c);return c})},
 cam:t=>({p:key([[26.75,[0,3.8,13.8]],[27.9,[0,3.6,12.9]],[31.8,[.05,3.5,12.0]]],t),l:key([[26.75,[0,3.4,0]],[31.8,[.05,3.25,0]]],t)}),
 upd(t,d,T){pop(d.w,t,T+.5);pop(d.c,t,T+.65);if(t>T+1.4){d.w.rotation.x=0;d.c.rotation.x=0}d.sg.position.set(0,6.5+drop(t,T+.8),.2);d.sg.rotation.z=sway(t,.012);scan(d,t,t>T+1.4);
  d.pg.forEach((p,i)=>{const u=((t*.8+i/3)%1);p.visible=t>T+1.4;p.position.set(2.05+.1*Math.sin(i),1.35-u*.9,.7);p.rotation.z=u*.8;p.scale.setScalar(.6*(1-u*.5))});
  put(bear,1.0,.3,.1,t,{open:.8,ly:-.7,lx:-.1,smile:.2,brow:.2,l:[.5,1.2],r:[.5,1.2+.1*Math.sin(t*6)]},{pop:T+.75,s:.8});
  const w=ss(28.6,31.0,t),wk=w>0&&w<1,st=Math.sin(t*9);gold.legs[0].rotation.z=wk?st*.28:0;gold.legs[1].rotation.z=wk?-st*.28:0;const X=lerp(-3.2,-1.0,w);put(gold,X,0,.9,t,{dy:wk?.05*Math.abs(st):0,open:.95,brow:.35,smile:.5,lx:.8,turn:.35,l:[.2,.35],r:[.35,1.6]},{s:.8});d.st.position.set(X+.42,1.42+(wk?.05*Math.abs(st):0),1.55);d.st.rotation.z=.08}});

const R60=cap('got 60% compliance.')+.2,R93=cap('to 93 and 94%.')+.1,BEC=cap('“because”');
function chart(g,d){d.bd=grp(card([-1.85,-1.5,1.85,1.5],x=>{rr(x,-1.85,-1.5,3.7,3.0,.12);fill(x,'#fff3d8');rr(x,-1.76,-1.41,3.52,2.82,.08);stroke(x,'#e0c890',.03)},{ppu:240}),d.bc=dyn(3.6,2.9,300,(x,t)=>{text(x,'HOW MANY SAID YES?',0,1.2,.27,'Lilita One','#33203a');text(x,'SMALL FAVOR: 5 PAGES',0,.95,.15,'Lilita One','#8a7a68');x.fillStyle='#33203a';x.fillRect(-1.6,-.93,3.2,.035);
  [[60,R60,'#9a9fae','NO REASON',''],[93,R93,'#f0a63a','“BECAUSE I HAVE','TO MAKE COPIES”'],[94,R93+.75,'#2f8f5a','“BECAUSE','I’M IN A RUSH”']].forEach(([v,t0,c,a,b],i)=>{const X=-1.1+i*1.1,sh=i==0||t>36;if(!sh)return;const k=clamp((t-t0)/.55),e=1-Math.pow(1-k,3),h=1.42*v/100*e;x.fillStyle='rgba(60,30,50,.08)';x.fillRect(X-.34,-.9,.68,1.42);x.fillStyle=c;x.fillRect(X-.34,-.9,.68,h);if(k>0)text(x,Math.round(v*e)+'%',X,-.9+h-(h>.4?.2:-.16),.33,'Lilita One',h>.4?'#fff':c);text(x,a,X,-1.06,b?.115:.15,'Lilita One','#33203a');if(b)text(x,b,X,-1.21,.115,'Lilita One','#33203a')})}));d.bc.position.z=.03;d.bd.position.set(0,5.25,-1.0);g.add(d.bd)}
const ask=(rows,w,c)=>card([-w/2,-.62,w/2,.5],x=>{rr(x,-w/2,-.4,w,.9,.18);fill(x,'#fffaf0');poly(x,[[-.6,-.37],[-.28,-.37],[-.6,-.62]]);fill(x,'#fffaf0');rows.forEach(([s,z,k],i)=>text(x,s,0,rows.length>1?.24-i*.36:.05,z,'Lilita One',k))},{ppu:280});
function pair(t0,t1,ok){S({t0,cut:1,light:ok?['#ffedbe',2.8,1.7]:['#e6e2d6',2.15,1.45],back:ok?S_C:S_B,floor:S_F,
 build(g,d){chart(g,d);d.c=copier();d.c.position.set(1.0,0,.55);d.sl=mkScan(g);d.st=stackP();g.add(d.c,d.st);d.b1=ask([['MAY I USE',.24,'#33203a'],['THE COPIER?',.24,'#33203a']],1.75);d.b2=ask([['BECAUSE',.38,'#c0601c'],["I’M IN A RUSH",.24,'#33203a']],2.0);d.r=ok?ib('check',1):wb('UMM...',BC[1],1,1.15);g.add(d.b1,d.b2,d.r);d.s=[0,1,2].map(()=>{const s=star();g.add(s);return s})},
 cam:t=>({p:key([[t0,[0,3.6,12.9]],[t1,[0,3.55,12.0]]],t),l:[0,3.4,0]}),
 upd(t,d){d.bc.paint(t);const rt=ok?BEC+.8:R60-.1,a=ss(rt,rt+.9,t);scan(d,t,ok?a<.3:1);gold.legs.forEach(l=>l.rotation.z=0);bear.legs.forEach(l=>l.rotation.z=0);
  const sp=t>t0+.3&&t<(ok?BEC+1.8:t0+1.6);put(gold,lerp(-1.0,-.55,ok?a:0),0,.9,t,{mouth:sp?.15+.3*Math.abs(Math.sin(t*9)):undefined,open:.95,brow:ok?.5:.35,browIn:ok?0:-.3,smile:ok?1:lerp(.4,-.2,a),lx:.8,turn:.3,tail:ok?.2*Math.sin(t*11)*a:0,l:[.2,.35],r:[.35,1.6]},{s:.78});d.st.position.set(lerp(-1.0,-.55,ok?a:0)+.41,1.38,1.55);
  put(bear,ok?lerp(1.0,1.28,a):1.0,lerp(.3,.3,a),.1,t,{open:ok?.92:.75,brow:ok?.5:.3,browIn:ok?0:-.15,smile:ok?lerp(.2,1.1,a):-.15,lx:-.8,turn:-.3,tilt:ok?-.03:.07,l:ok?lerpA([.5,1.2],[1.0,.6],a):lerpA([.5,1.2],[.6,2.2],a),r:ok?[.4,1.2]:lerpA([.5,1.2],[.6,2.2],a)},{s:.78});
  const s1=t0+.25,e1=ok?BEC-.05:99,k1=back((t-s1)/.28)*(1-ss(e1,e1+.15,t));d.b1.visible=t>s1&&k1>.01;d.b1.scale.setScalar(Math.max(.01,k1*.95));d.b1.position.set(-.85,3.35,1.1);
  const k2=back((t-BEC)/.3);d.b2.visible=!!ok&&t>BEC;d.b2.scale.setScalar(Math.max(.01,k2)*(1+.12*Math.exp(-5*Math.max(0,t-BEC))));d.b2.position.set(-.72,3.38,1.15);
  d.r.visible=t>rt+.1;d.r.scale.setScalar(Math.max(.01,.72*back((t-rt-.1)/.28)));d.r.position.set(1.1,3.38,1.0);
  d.s.forEach((s,i)=>{const v=(t-BEC-.05-i*.12)/.6;s.visible=!!ok&&v>0&&v<1;s.position.set([-1.75,.3,-.3][i],[3.7,3.65,3.0][i],1.6);s.scale.setScalar(Math.sin(clamp(v)*Math.PI)+.01)})}})}
pair(31.8,36.0,0);pair(36.0,43.2,1);

/* G: because is the lever, 43.2-48.7 */
const LV=cap("That's the real lever."),RS=cap('with a clear reason.');
S({t0:43.2,cut:1,light:['#ffd590',2.3,1.05],back:page('#3a2348',x=>{x.fillStyle='rgba(255,205,110,.10)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,5.1);x.lineTo(20*Math.cos(q),5.1+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),5.1+20*Math.sin(q+.157));x.fill()}}),floor:page('#5b3a4e',planks('#63405a','#53344a')),
 build(g,d){d.gl=dyn(6,5,100,(x,k,t)=>{glow(x,0,0,2.6,'255,205,90',.8*k);glow(x,0,0,1.4,'255,240,180',.5*k)});d.gl.material.blending=THREE.AdditiveBlending;d.gl.position.set(0,5.0,-.9);g.add(d.gl);
  d.pl=card([-1.05,-.36,1.05,.36],x=>{rr(x,-1.05,-.36,2.1,.72,.12);fill(x,'#2f8f5a');text(x,'PLEASE',0,-.01,.5,'Lilita One','#fff')},{ppu:280});d.pl.position.set(0,6.1,.3);d.pn=card([-.22,-.22,.22,.22],x=>{ell(x,0,0,.21);fill(x,'#fff3d8');text(x,'+',0,.01,.36,'Lilita One','#33203a')},{ppu:280});d.pn.position.set(0,5.58,.45);
  d.bc=grp(card([-1.8,-.6,1.8,.6],x=>{rr(x,-1.8,-.6,3.6,1.2,.16);fill(x,'#b5381f');rr(x,-1.62,-.42,3.24,.84,.1);fill(x,'#7a1f16');text(x,'BECAUSE',0,-.015,.72,'Lilita One','#ffe14d')},{ppu:280}));d.bc.position.set(0,4.92,.3);d.bu=[];for(let i=0;i<30;i++){const u=i/30*9.2,p=u<3.4?[-1.7+u,.51]:u<4.42?[1.7,.51-(u-3.4)]:u<7.82?[1.7-(u-4.42),-.51]:[-1.7,-.51+(u-7.82)*.74];const m=new THREE.Mesh(new THREE.CircleGeometry(.055,14),new THREE.MeshBasicMaterial({color:'#6b4a3a'}));m.position.set(p[0],p[1],.07);d.bc.add(m);d.bu.push(m)}g.add(d.pl,d.pn,d.bc);
  d.bl=at(card([-.4,-.5,.4,.45],x=>{ell(x,0,.08,.3);fill(x,'#ffe27a');ell(x,-.08,.16,.09);fill(x,'#fffbe0');rr(x,-.13,-.4,.26,.22,.04);fill(x,'#8ea3b0')}),.85,3.35,.9);g.add(d.bl);
  d.bx=at(card([-.62,0,.62,1.25],x=>{rr(x,-.62,0,1.24,1.2,.08);fill(x,'#5f6d7c');rr(x,-.5,.12,1.0,.94,.05);fill(x,'#465260');rr(x,-.09,.5,.18,.6,.05);fill(x,'#20262f');text(x,'REASON',0,.28,.22,'Lilita One','#ffd34e')},{ppu:260}),1.02,.32,.9);d.lv=grp(card([-.17,-.1,.17,1.35],x=>{rr(x,-.055,0,.11,1.1,.04);fill(x,'#d7dde4');ell(x,0,1.18,.16);fill(x,'#d5304a')},{ppu:280}));d.lv.position.set(1.02,1.17,1.0);g.add(d.bx,d.lv);
  d.cf=[...Array(40)].map((_,i)=>{const r=rng(i+20),m=new THREE.Mesh(new THREE.PlaneGeometry(.09,.09),new THREE.MeshBasicMaterial({color:['#ffe14d','#fff3d8','#f0a63a'][i%3],side:2}));m.userData=[r()*2-1,r(),r()*6];g.add(m);return m})},
 cam:t=>t<44.75?{p:key([[43.2,[0,2.9,6.4]],[44.75,[0,2.85,5.8]]],t),l:[0,2.55,.4]}:{p:key([[44.75,[0,3.6,12.7]],[46.3,[0,3.55,12.0]],[48.7,[0,3.6,11.3]]],t),l:key([[44.75,[0,3.4,0]],[48.7,[0,3.45,0]]],t)},
 upd(t,d){const cu=t<44.75,pl=ss(LV+.25,LV+.55,t),on=pl>=1;d.bl.visible=t>43.75&&cu;d.bl.position.set(.62,3.3,.9);d.bl.scale.setScalar(Math.max(.01,.62*back((t-43.75)/.3)));
  d.bx.visible=d.lv.visible=!cu;d.lv.rotation.z=lerp(.55,-.5,pl);d.pl.visible=d.bc.visible=!cu;d.pn.visible=t>RS-.1&&!cu;d.pl.position.y=cu?9:6.1;const b=back((t-44.9)/.35);d.bc.visible=t>44.9;d.bc.scale.setScalar(Math.max(.01,b)*(on?.95+.02*Math.sin(t*9):.92));
  d.gl.visible=!cu;d.gl.paint(on?1:.25,t);d.bu.forEach((m,i)=>m.material.color.set(on?((i+Math.floor(t*9))%3?'#fff3a8':'#ff9d3c'):'#6b4a3a'));
  d.cf.forEach(m=>{const[a,v,q]=m.userData,u=t-LV-.55;m.visible=u>0&&u<2;m.position.set(a*2.1*Math.min(1,u*2),5.0+(1.5+v)*u-1.9*u*u,1.0);m.rotation.set(t*4+q,t*3,q)});
  put(fox,cu?0:-.55,0,.4,t,{open:cu?lerp(.6,1,ss(43.4,43.8,t)):.95,wide:cu?1.05:1,brow:lerp(.1,.6,ss(43.4,43.8,t)),smile:lerp(.1,1.1,ss(43.5,44.1,t)),grin:on,lx:cu?.3:lerp(.3,.7,ss(46,46.3,t)),ly:cu?.4:t<46?.9:on?.8:-.1,tilt:.04,l:on?[1.9+.12*Math.sin(t*9),.6]:[.25,.4],r:cu?[.5,2.3]:lerpA([1.15,.75],[.85,.2],pl),dy:on?.05*Math.abs(Math.sin(t*8)):0},{s:.84})}});

/* D: next chapter + subscribe, 22-29 */
const talk=t=>{for(const k of['a6','a7']){const l=L[k];if(l&&t>=l.t&&t<l.t+l.d){const i=(t-l.t)*24;return lerp(l.env[Math.floor(i)]||0,l.env[Math.floor(i)+1]||0,i%1)}}return 0};
const PRESS=25.75;
const Z=26.7;S({t0:22.0+Z,light:['#ffeccc',2.6,1.6],
 back:page('#4a2a5c',x=>{x.fillStyle='rgba(255,190,150,.13)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,4.4);x.lineTo(20*Math.cos(q),4.4+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),4.4+20*Math.sin(q+.157));x.fill()}}),floor:page('#8a5a3c',planks('#94613f','#855234')),
 build(g,d){const str=(p,X)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.022,9),new THREE.MeshLambertMaterial({color:'#f1e2c2',side:2}));m.position.set(s*X,4.4,-.02);p.add(m)}};
  d.next=grp(card([-1.75,-1.05,2.05,0],x=>{poly(x,[[-1.75,0],[1.5,0],[2.05,-.525],[1.5,-1.05],[-1.75,-1.05]]);fill(x,'#2f8f86');poly(x,[[-1.67,-.08],[1.46,-.08],[1.93,-.525],[1.46,-.97],[-1.67,-.97]]);stroke(x,'#fff3d8',.03);text(x,'NEXT CHAPTER',-.12,-.535,.46,'Lilita One','#fff')},{ppu:300}));str(d.next,1.2);
  const btn=(c,s,f)=>card([-1.75,-.48,1.75,.48],x=>{rr(x,-1.75,-.48,3.5,.96,.2);fill(x,c);text(x,s,0,-.01,f,'Lilita One','#fff')},{ppu:300});
  d.b1=btn('#e02f2f','SUBSCRIBE',.62);d.b2=btn('#5c5661','SUBSCRIBED',.52);d.btn=grp(d.b1,d.b2);
  d.bell=card([-.36,-.75,.36,.1],x=>{ell(x,0,.02,.07);fill(x,'#d9a21f');blob(x,[[0,0],[.2,-.1],[.24,-.4],[.35,-.58],[-.35,-.58],[-.24,-.4],[-.2,-.1]],.4);fill(x,'#ffd84a');ell(x,0,-.64,.09);fill(x,'#d9a21f')});
  d.paw=card([-.3,-1.7,.34,.3],x=>{rr(x,-.24,-1.7,.5,1.3,.08);fill(x,'#f2e3c4');rr(x,-.28,-.72,.58,.2,.05);fill(x,'#fff');blob(x,[[-.24,-.55],[-.28,-.2],[-.1,-.05],[-.09,.22],[.05,.26],[.1,.0],[.28,-.12],[.27,-.55]],.45);fill(x,'#4a2418')});
  d.con=[];const r=rng(31);for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.11,.07+r()*.06),new THREE.MeshLambertMaterial({color:['#e02f2f','#2f8f86','#fff','#ffd84a','#f7a8b4'][i%5],side:2}));m.castShadow=true;m.userData=[(r()-.5)*5,2+r()*3.5,r()*1.6,r()*6];d.con.push(m);g.add(m)}
  g.add(d.next,d.btn,d.bell,d.paw)},
 cam:q=>{const t=q-Z;return({p:key([[22,[0,3.3,14.6]],[23,[0,3.1,13.8]],[29,[0,3.1,13.0]]],t),l:[0,2.95,0]})},
 upd(t,d,T){const rt=t;t-=Z;T-=Z;d.next.position.set(-.12,6.15+drop(t,T+.7),.3);d.next.rotation.z=sway(t,.015,1.8);d.next.position.x+=t>23.3&&t<24.6?.09*Math.max(0,Math.sin((t-23.3)*9)):0;
  const b=back((t-24.75)/.45),pr=t>PRESS-.08&&t<PRESS+.1?.92:1,on=t>=PRESS;d.btn.visible=t>24.75;d.btn.position.set(-.1,4.42,.5);d.btn.scale.setScalar(Math.max(.01,b)*pr*(1+(on?.07*Math.exp(-6*(t-PRESS))*Math.sin((t-PRESS)*24):.015*Math.sin(t*7))));d.b1.visible=!on;d.b2.visible=on;
  const bl=back((t-PRESS-.25)/.35);d.bell.visible=t>PRESS+.25;d.bell.position.set(1.6,5.15,.85);d.bell.scale.setScalar(Math.max(.01,bl));d.bell.rotation.z=.5*Math.exp(-1.1*Math.max(0,t-PRESS-.35))*Math.sin((t-PRESS)*19);
  const q=ss(PRESS-.55,PRESS-.05,t)*(1-ss(PRESS+.3,PRESS+.8,t));d.paw.visible=q>.001;d.paw.position.set(lerp(2.6,.75,q),lerp(1.6,4.2,q),1.3);d.paw.rotation.z=.25;
  d.con.forEach(m=>{const[a,v,z,w]=m.userData,u=t-PRESS;m.position.set(a*Math.min(1,u*2.2),4.4+v*u-2*u*u,.7+z*Math.min(1,u*2));m.visible=u>0&&u<3.2&&m.position.y>.05;m.rotation.set(t*3+w,t*2+w,w)});
  put(wolf,-.95,0,.4,t,{talk:talk(rt),lx:t>23.2&&t<24.5?.2:t>25.2&&t<26.6?.5:0,ly:t>23.2&&t<24.5?1:t>25.2&&t<26.6?.9:0,brow:.35,browIn:.1,open:.85,smile:.7,tilt:-.03,l:key([[22.9,[.12,.1]],[23.3,[2.3,.25]],[24.4,[2.3,.25]],[24.8,[.3,.5]]],t),r:key([[24.8,[.12,.1]],[25.2,[.7,1.7]],[26.4,[.7,1.7]],[27,[.3,1.0]]],t)},{pop:T+.75,s:.82});
  const j=t>PRESS+.2;put(fox,1.0,0,.1,t,{grin:t>PRESS+.1,smile:.8,brow:.5,browIn:-.1,open:.95,lx:t<24.6?-.6:0,ly:t>24.8&&t<26.6?1:0,tilt:.04,l:j?[1.9+.2*Math.sin(t*9),.6]:[.3,.6],r:j?[1.9+.2*Math.sin(t*9+1),.6]:[.3,.6],dy:j&&t<28?.08*Math.abs(Math.sin(t*8)):0},{pop:T+.85,s:.78});
}});

/* overlay */
const out=document.getElementById('o');out.width=W;out.height=H;const o=out.getContext('2d');
const vg=o.createRadialGradient(W/2,H*.45,H*.32,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(20,5,15,0)');vg.addColorStop(1,'rgba(20,5,15,.5)');
const TAG=[[0,3.4,'CHAPTER 6','THE 74% MYTH'],[28.3,31.6,'THE EXPERIMENT','WHO GETS THE COPIER?']];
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
