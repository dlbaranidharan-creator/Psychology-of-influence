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
const sci=makeChar('sci',3),bun=makeChar('bun',5),gold=makeChar('gold',4),lion=makeChar('lion',5),dale=makeChar('dale',6),fox=makeChar('expert',2),wolf=makeChar('wolf',1),holder={};
for(const c of[sci,bun,fox,wolf,gold,lion,dale]){const g=grp(c.root);holder[c.id]=g;sc.add(g);g.visible=false}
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
const watch=card([-.2,-.2,.2,.2],x=>{rr(x,-.2,-.09,.4,.18,.03);fill(x,'#d9a21f');ell(x,0,0,.175);fill(x,'#ffe27a');ell(x,0,0,.125);fill(x,'#fffdf2');x.beginPath();x.moveTo(0,.08);x.lineTo(0,0);x.lineTo(.06,-.02);stroke(x,'#2a1a12',.022)},{edge:.02,ppu:500});
fox.R.v.base.e.add(at(watch,0,-.46,.09));
const glint=card([-.3,-.3,.3,.3],x=>{x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?.055:.3;x.lineTo(r*Math.cos(a),r*Math.sin(a))}x.closePath();fill(x,'#fffbe0')},{edge:0,thick:false,grainA:0,shadow:false});glint.material=new THREE.MeshBasicMaterial({map:glint.material.map,alphaTest:.4});fox.R.v.base.e.add(at(glint,.1,-.36,.16));
const HALL=page('#17454c',x=>{x.fillStyle='#133b42';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);for(let i=-3;i<4;i++){const X=i*2.35;rr(x,X-.8,1.9,1.6,4.6,.1);fill(x,'#0f1c33');const r=rng(i+20);for(let k=0;k<4;k++){const h=.9+r()*2.4;x.fillStyle='#24405c';x.fillRect(X-.78+k*.39,1.9,.36,h);x.fillStyle='#ffd57a';for(let a=0;a<h/.28-1;a++)for(const q of[.06,.2])if(r()>.45)x.fillRect(X-.78+k*.39+q,2.02+a*.28,.08,.12)}rr(x,X-.8,1.9,1.6,4.6,.1);stroke(x,'#d9a94a',.1);x.beginPath();x.moveTo(X,1.9);x.lineTo(X,6.5);stroke(x,'#d9a94a',.05)}x.fillStyle='#4a2433';x.fillRect(-8,0,16,1.2);x.fillStyle='#d9a94a';x.fillRect(-8,1.2,16,.09);x.fillRect(-8,7.6,16,.12)});
const HFL=page('#7d4a34',x=>{for(let i=-9;i<9;i++)for(let j=0;j<14;j++){x.fillStyle=(i+j)%2?'#875239':'#73422d';x.fillRect(i,j,1,1);x.fillStyle='rgba(0,0,0,.12)';for(let k=1;k<4;k++)(i+j)%2?x.fillRect(i+k*.25,j,.02,1):x.fillRect(i,j+k*.25,1,.02)}});

/* A: networking event, 0-6.6 */
S({t0:-9,light:['#ffe6bd',2.7,1.5],back:HALL,floor:HFL,
 build(g,d){d.sg=at(grp(card([-1.9,-.95,1.9,0],x=>{rr(x,-1.9,-.95,3.8,.95,.12);fill(x,'#4a2433');rr(x,-1.82,-.87,3.64,.79,.08);stroke(x,'#d9a94a',.03);text(x,'NETWORKING NIGHT',0,-.49,.36,'Lilita One','#ffd98a')},{ppu:240})),0,6.0,-.6);rope(d.sg,1.5);
  d.car=at(grp(card([-1.75,.05,1.75,1.45],x=>{blob(x,[[-1.6,.35],[-1.62,.75],[-1.1,.88],[-.6,.9],[-.35,1.3],[.3,1.34],[.62,.92],[1.4,.8],[1.66,.55],[1.6,.33]],.35);fill(x,'#d5304a');poly(x,[[-.48,.92],[-.3,1.22],[.24,1.25],[.46,.92]]);fill(x,'#bfe3ee');x.beginPath();x.moveTo(-1.5,.62);x.lineTo(1.55,.6);stroke(x,'#ffd98a',.035);for(const X of[-1,1.0]){ell(x,X,.36,.31);fill(x,'#1c1716');ell(x,X,.36,.17);fill(x,'#e9e2d2')}ell(x,1.56,.62,.08);fill(x,'#fff3b8')},{ppu:200}),at(card([-2,0,2,.32],x=>{rr(x,-2,0,4,.32,.08);fill(x,'#d9a94a')},{ppu:150}),0,-.3,.05)),2.9,.32,-1.4);
  d.r=[[0,-1.55,-.5],[1,-.45,-1.1],[2,1.45,-.4],[7,.65,-1.2],[4,-3.3,-.3],[3,-2.45,.2],[6,2.5,.3],[5,3.45,-.2],[8,-4.4,-.4],[1,4.5,-.3]].map(([i,X,Z_])=>{const q=G_(i,X,Z_,.86);g.add(q);return q});
  d.f=[[5,-2.1,4.3],[0,.55,4.5],[7,2.9,4.2]].map(([i,X,Z_])=>{const q=G_(i,X,Z_,.7,1);g.add(q);return q});
  const bs=['car','CEO','cup','#1','gem','I WON','yacht','RICH','car','cup'];d.b=d.r.map((q,i)=>{const s=bs[i],b=IC[s]?ib(s,i%2):wb(s,BC[i%6],i%2);g.add(b);return b});g.add(d.sg,d.car)},
 cam:t=>{if(t<2.35)return{p:key([[0,[0,3.7,14.6]],[2.35,[0,3.5,13]]],t),l:[0,3.35,0]};const X=lerp(-2.7,2.5,clamp((t-2.35)/4.25));return{p:[X,3.0,lerp(10.6,9.9,clamp((t-2.35)/4.2))],l:[X+.15,2.75,0]}},
 upd(t,d){d.sg.rotation.z=sway(t,.012,1.5);const tr=t>=2.35;
  d.r.forEach((q,i)=>{const o=Math.sin(t*(8+i%4)+i*2)>-.15;q.flap(o);q.rotation.z=.07*Math.sin(t*3.2+i*1.7);const e=.05*Math.sin(t*7+i);q.scale.set(.86*(1-e*.6),.86*(1+e),.86);const u=((t*.55+i*.31)%1.1)/1.0;cyc(d.b[i],u,.92);d.b[i].position.set(q.position.x+(i%2?.2:-.2),3.75+.45*u+(i%3)*.16,q.position.z+.5);d.b[i].rotation.z=.08*Math.sin(t*5+i)});
  d.f.forEach((q,i)=>{q.visible=tr;q.rotation.z=.04*Math.sin(t*2.5+i)});
  const w=t<1.9||tr?1:0,st=Math.sin(t*10),X=tr?lerp(-2.75,2.45,clamp((t-2.35)/4.25)):lerp(-3.0,0,ss(-.3,1.9,t));fox.legs[0].rotation.z=w*st*.28;fox.legs[1].rotation.z=-w*st*.28;
  glint.visible=false;watch.visible=true;put(fox,X,0,2.1,t,{dy:w*.06*Math.abs(st),lean:w*st*.03,brow:.45+.2*Math.sin(t*2),wide:1.08,open:.95,smile:tr?.1:.6,grin:!tr,lx:tr?.9*Math.sin(t*2.6):.6,tilt:.03*Math.sin(t*2),l:[.25+st*.2*w,.3],r:[.25-st*.2*w,.3]},{s:tr?.74:.82})}});

/* B: showing off fails, 6.6-14.9 */
const X1=cap('interesting,')+.15,X2=cap('genuinely interested.')+.1;
S({t0:6.6,cut:1,light:['#ffe6bd',2.7,1.5],back:HALL,floor:HFL,
 build(g,d){d.gs=[[2,1.35,.3],[1,-1.75,-.5],[0,.55,-1.0],[4,2.3,-.5]].map(([i,X,Z_],k)=>{const q=G_(i,X,Z_,.88);g.add(q);return q});
  d.ph=phone();d.ph.scale.setScalar(1.5);d.z=[0,1,2].map(i=>{const c=card([-.16,-.17,.16,.17],x=>text(x,'Z',0,0,.34,'Lilita One','#fff3d8'),{ppu:240,edge:.03,edgeCol:'#24485a'});g.add(c);return c});
  d.b=[wb('MY WATCH!',BC[0],0,1.7),wb("I'M THE BEST",BC[2],0,2.0),ib('cup',0)];g.add(d.ph,...d.b);
  const bd=(w,c,tc)=>card([-1.95,-1.55,1.95,0],x=>{rr(x,-1.95,-1.55,3.9,1.55,.14);fill(x,'#fff3d8');rr(x,-.62,-.56,1.24,.42,.1);fill(x,'#33203a');text(x,'STEP 1',0,-.36,.3,'Lilita One','#ffd34e');text(x,w,0,-1.03,.5,'Lilita One',tc)},{ppu:260});
  d.b1=bd('BE INTERESTING',0,'#5c5661');d.b2=bd('BE INTERESTED',0,'#1f8a5b');d.x=at(card([-1.75,-.07,1.75,.07],x=>{rr(x,-1.75,-.055,3.5,.11,.05);fill(x,'#d5304a')},{edge:.015}),0,-1.05,.06);d.sg=grp(d.b1,d.b2,d.x);rope(d.sg,1.5);g.add(d.sg);
  d.bulb=at(card([-.4,-.5,.4,.45],x=>{ell(x,0,.08,.3);fill(x,'#ffe27a');ell(x,-.08,.16,.09);fill(x,'#fffbe0');rr(x,-.13,-.4,.26,.22,.04);fill(x,'#8ea3b0')}),0,0,0);g.add(d.bulb)},
 cam:t=>t<9.5?{p:key([[6.6,[.15,3.0,11.4]],[9.5,[.2,2.9,10.3]]],t),l:[.12,2.75,0]}:{p:key([[9.5,[0,3.6,13.4]],[14.9,[0,3.4,12.8]]],t),l:[0,3.25,0]},
 upd(t,d){d.gs.forEach((q,i)=>{const t0=[99,7.6,8.3,8.9][i],k=back((t-t0)/.5);q.turn.rotation.y=Math.PI*(t<t0?0:k);q.rotation.z=.025*Math.sin(t*1.6+i)});
  d.ph.position.set(.98,1.72+.02*Math.sin(t*9),.75);d.ph.rotation.z=.12;
  d.z.forEach((z,i)=>{const u=((t*.45+i/3)%1);z.visible=t<9.5;z.position.set(1.75+u*.35,3.4+u*1.2,.6);z.scale.setScalar(.5+u*.9);z.rotation.z=-.2+.2*Math.sin(t*3+i)});
  [[6.75,7.75],[7.8,8.7],[8.7,9.5]].forEach(([a,b],i)=>{cyc(d.b[i],(t-a)/(b-a),.9);d.b[i].position.set(-.3,4.15+.1*i,1.7)});
  d.sg.visible=t>=9.5;d.sg.position.y=6.55+drop(t,9.55);d.sg.rotation.z=sway(t,.012,1.6);const f=t>=X2;d.b1.visible=!f;d.b2.visible=f;d.x.visible=t>=X1&&!f;d.x.scale.x=Math.max(.01,ss(X1,X1+.25,t));d.sg.scale.setScalar(1+(f?.09*Math.exp(-5*(t-X2))*Math.cos((t-X2)*16):0));
  const sad=ss(8.6,9.4,t),idea=ss(X2-.1,X2+.15,t),sh=t<8.7;d.bulb.visible=t>X2;d.bulb.position.set(-.1,4.45,1.5);d.bulb.scale.setScalar(Math.max(.01,.85*back((t-X2)/.35)));d.bulb.rotation.z=.06*Math.sin(t*7);
  const gu=(t-7.1)/.55,gu2=(t-8.0)/.55,G=gu>0&&gu<1?gu:gu2;glint.visible=G>0&&G<1;if(glint.visible){glint.scale.setScalar(1.7*Math.sin(G*Math.PI)+.01);glint.rotation.z=G*1.6}
  watch.visible=true;fox.legs.forEach(l=>l.rotation.z=0);const xx=t<9.5?-.6:-.1;put(fox,xx,0,1.2,t,{talk:t<8.7?.2+.5*Math.abs(Math.sin(t*9)):0,open:lerp(.8,1,sad),brow:.6-.2*sad+.2*idea,browIn:lerp(.3,-.7,sad)*(1-idea),smile:lerp(lerp(1,-.5,sad),1,idea),grin:idea>.5,lx:t<8.7?.6:t<9.5?-.7:0,ly:t>9.8&&t<X2?.9:idea?.7:0,tilt:.05-.12*sad*(1-idea),
   r:key([[6.6,[.75,2.35]],[8.6,[.8,2.3]],[9.2,[.15,.15]],[X2-.05,[.15,.15]],[X2+.3,[.9,2.2]]],t),l:key([[6.6,[.6,1.9]],[8.6,[.6,1.9]],[9.2,[.15,.15]],[10.2,[.55,2.35]],[X2,[.55,2.35]],[X2+.3,[.2,.2]]],t)},{s:.86})}});

/* C: 1930s library, 14.9-26.9 */
const M2=cap('in 2 months'),Y2=cap('than in 2 years');
S({t0:14.9,light:['#ffd596',2.9,1.3],film:1,
 back:page('#7a4d30',x=>{x.fillStyle='#6d4329';for(let i=-8;i<8;i++)x.fillRect(i,0,.06,13);x.fillStyle='#4d2e1c';x.fillRect(-8,0,16,1.6);x.fillStyle='rgba(255,220,140,.36)';for(let i=0;i<3;i++){poly(x,[[-.6+i*.55,6.6],[-.15+i*.55,6.6],[2.4+i*1.1,0],[1.3+i*1.1,0]]);x.fill()}}),floor:page('#5b3822',planks('#61402a','#553420')),
 build(g,d){const shelf=(sd)=>card([-1.05,0,1.05,6.4],x=>{x.fillStyle='#4a2c1a';x.fillRect(-1.05,0,2.1,6.4);const r=rng(sd),C=['#8f2f2a','#2f5a4a','#33466b','#a5702a','#6b3a5a','#7a6a3a','#b9a06a'];for(let j=0;j<6;j++){x.fillStyle='#2f1b10';x.fillRect(-.93,.2+j*1.03,1.86,.9);let X=-.9;while(X<.78){const w=.1+r()*.1,h=.55+r()*.28;x.fillStyle=C[Math.floor(r()*7)];x.fillRect(X,.2+j*1.03,w,h);x.fillStyle='rgba(255,220,150,.55)';x.fillRect(X+.02,.32+j*1.03,w-.04,.035);x.fillRect(X+.02,.2+j*1.03+h-.12,w-.04,.025);X+=w+.012}}},{ppu:170});
  d.s=[grp(at(shelf(3),0,0,0)),grp(at(shelf(8),0,0,0))];d.s[0].position.set(-1.95,0,-1.7);d.s[1].position.set(2.05,0,-1.7);
  d.w=grp(at(card([-1.0,0,1.0,3.6],x=>{x.beginPath();x.moveTo(-1,0);x.lineTo(-1,2.6);x.arc(0,2.6,1,Math.PI,0,true);x.lineTo(1,0);x.closePath();const q=x.createLinearGradient(0,0,0,3.6);q.addColorStop(0,'#f7c873');q.addColorStop(1,'#fff3c4');x.fillStyle=q;x.fill();stroke(x,'#3f2414',.15);x.fillStyle='#3f2414';x.fillRect(-.04,0,.08,3.6);for(const y of[.9,1.8,2.6])x.fillRect(-1,y,2,.06)},{ppu:180}),0,3.0,0));d.w.position.z=-2.1;
  d.desk=grp(card([-2.6,0,2.6,1.4],x=>{x.fillStyle='#7a4526';x.fillRect(-2.5,0,5,1.25);x.fillStyle='#5e3218';for(const X of[-2.3,-.7,.9])x.fillRect(X,.18,1.42,.85);x.fillStyle='#d9a94a';for(const X of[-1.6,0,1.6]){ell(x,X,.62,.07);x.fill()}x.fillStyle='#a8683a';x.fillRect(-2.6,1.2,5.2,.2)},{ppu:220}));d.desk.position.z=.9;
  d.lamp=grp(card([-.5,0,.5,1.35],x=>{rr(x,-.26,0,.52,.1,.04);fill(x,'#d9a94a');x.fillStyle='#d9a94a';x.fillRect(-.03,.1,.06,.8);blob(x,[[-.48,.85],[-.36,1.22],[.36,1.22],[.48,.85]],.3);fill(x,'#2f7d58');ell(x,0,.85,.42,.05);fill(x,'#fff0b8')}));d.lamp.position.set(1.55,1.4,1.0);
  d.bk=grp(card([-.45,0,.45,.62],x=>{[['#8f2f2a',.9],['#33466b',.8],['#a5702a',.86]].forEach(([c,w],i)=>{rr(x,-w/2,i*.2,w,.19,.03);fill(x,c);x.fillStyle='#ffe2a0';x.fillRect(-w/2+.08,i*.2+.03,.03,.13)})}));d.bk.position.set(-1.65,1.4,1.0);
  d.nb=at(card([-.62,-.02,.62,.42],x=>{poly(x,[[-.6,0],[0,.05],[.6,0],[.5,.36],[0,.4],[-.5,.36]]);fill(x,'#fdf4dc');x.beginPath();x.moveTo(0,.05);x.lineTo(0,.4);stroke(x,'#b89a6a',.02);for(let i=0;i<4;i++)for(const g of[-1,1]){x.beginPath();x.moveTo(g*.08,.12+i*.065);x.lineTo(g*.46,.1+i*.065);stroke(x,'#a58a66',.012)}},{ppu:320}),0,1.4,1.15);
  d.pen=at(card([-.05,-.35,.22,.6],x=>{poly(x,[[-.02,-.33],[.03,-.05],[-.04,-.05]]);fill(x,'#2a1a12');blob(x,[[-.02,-.08],[.03,.25],[.18,.58],[.04,.45],[-.05,.15]],.4);fill(x,'#f6ead0')},{ppu:320}),0,-.62,.12,.5);dale.R.v.base.e.add(d.pen);
  d.big=grp();d.bc=card([-1.98,-1.5,1.98,1.5],x=>{rr(x,-1.98,-1.5,3.96,3,.12);fill(x,'#6b2f22');for(const g of[-1,1]){rr(x,g>0?.01:-1.87,-1.4,1.86,2.8,.05);fill(x,'#fdf4dc')}const q=x.createLinearGradient(-.3,0,.3,0);q.addColorStop(0,'rgba(120,80,40,0)');q.addColorStop(.5,'rgba(120,80,40,.45)');q.addColorStop(1,'rgba(120,80,40,0)');x.fillStyle=q;x.fillRect(-.3,-1.4,.6,2.8)},{ppu:240});
  d.ink=dyn(3.7,2.8,300,(x,t)=>{const a=clamp((t-M2)/.3),b=clamp((t-Y2)/.3);x.globalAlpha=a;text(x,'2 MONTHS',-.94,1.08,.36,'Lilita One','#1f8a5b');x.globalAlpha=clamp((t-M2-1)/.4);text(x,'interested in them',-.94,.76,.21,'IM Fell English','#4a2f1c');x.globalAlpha=b;text(x,'2 YEARS',.94,1.08,.36,'Lilita One','#c0392b');x.globalAlpha=clamp((t-Y2-1)/.4);text(x,'interested in me',.94,.76,.21,'IM Fell English','#4a2f1c');x.globalAlpha=1;
   const C=['#e8863c','#2f8f86','#7a4a9a','#c8414c','#3f7fd0','#d9a21f'];for(let i=0;i<20;i++){const k=back((t-M2-.5-i*.14)/.3);if(t>M2+.5+i*.14)person(x,-1.6+(i%5)*.33,.36-Math.floor(i/5)*.42,.62*k,C[i%6])}for(let i=0;i<2;i++){const t0=Y2+.7+i*.8,k=back((t-t0)/.3);if(t>t0)person(x,.77+i*.34,.36,.62*k,'#8a7a64')}});d.ink.position.z=.04;d.big.add(d.bc,d.ink);
  d.du=[...Array(26)].map((_,i)=>{const r=rng(i+50),m=new THREE.Mesh(new THREE.CircleGeometry(.018+.018*r(),8),new THREE.MeshBasicMaterial({color:'#ffedb0',transparent:true,opacity:.75}));m.userData=[r()*4-2,r()*6,r()*2.5-.8,r()*6];g.add(m);return m});
  g.add(...d.s,d.w,d.desk,d.lamp,d.bk,d.nb,d.big)},
 cam:t=>t<18.75?{p:key([[14.9,[0,3.6,14]],[15.9,[0,3.5,12.8]],[18.75,[.1,3.1,10.6]]],t),l:key([[14.9,[0,3.2,0]],[18.75,[0,2.85,0]]],t)}:{p:key([[18.75,[0,3.8,13.0]],[26.9,[0,3.8,12.4]]],t),l:[0,3.62,0]},
 upd(t,d,T){d.s.forEach((s,i)=>pop(s,t,T+.5+i*.08));pop(d.w,t,T+.45);pop(d.desk,t,T+.75);pop(d.lamp,t,T+.95);pop(d.bk,t,T+.95);d.nb.visible=t>T+1.05;d.w.visible=d.w.visible&&t<18.75;
  d.du.forEach(m=>{const[a,b,c,q]=m.userData;m.visible=t>T+1;m.position.set(a+.3*Math.sin(t*.5+q),(b+t*.12)%6.5,c)});
  const big=t>=18.75;d.big.visible=big;d.big.position.set(0,5.05+.03*Math.sin(t*1.5),1.1);d.big.scale.setScalar(Math.max(.01,back((t-18.75)/.5)));d.big.rotation.z=sway(t,.008,1.4);if(big)d.ink.paint(t);
  const wr=Math.sin(t*11)*.09;d.nb.position.z=1.15;put(dale,0,big?.02:.42,.2,t,{smile:.55+.3*ss(Y2,Y2+.4,t),open:big?.95:.62,ly:big?.9:-1,lx:big?(t<Y2?-.7:.7):.2,brow:.25,tilt:big?.03:-.05,dy:0,l:[.45,1.2],r:[.42+wr*.5,1.15+wr]},{pop:T+.7,s:big?.8:.92})}});

/* D1: broadcasting, 26.9-31.1 */
const NC=cap('nobody cares.')-.05;
S({t0:26.9,light:['#ffe6bd',2.7,1.5],back:HALL,floor:HFL,
 build(g,d){d.box=grp(card([-.85,0,.85,.7],x=>{x.fillStyle='#d9a94a';x.fillRect(-.85,0,1.7,.7);x.fillStyle='#b5811f';x.fillRect(-.85,.55,1.7,.05);text(x,'ME ME ME',0,.28,.26,'Lilita One','#5b2f1a')}));d.box.position.z=.0;
  d.bd=G_(3,0,-.1,.9);d.bd.position.y=.65;
  d.mg=card([-.2,-.42,1.15,.42],x=>{poly(x,[[-.1,.1],[.95,.4],[.95,-.4],[-.1,-.1]]);fill(x,'#e5484d');ell(x,.95,0,.13,.4);fill(x,'#fff3d8');rr(x,-.18,-.12,.14,.24,.04);fill(x,'#33203a');rr(x,.18,-.36,.1,.26,.03);fill(x,'#33203a')});
  d.wv=[0,1,2].map(i=>card([-.1,-.8,.35,.8],x=>{x.beginPath();x.arc(-.6,0,.75,-.75,.75);stroke(x,'#ffd34e',.09)},{edge:.02,thick:false}));
  d.li=card([-.55,-3.4,.55,.1],x=>{x.fillStyle='#fdf4dc';x.fillRect(-.5,-3.3,1,3.3);rr(x,-.55,-.06,1.1,.14,.05);fill(x,'#a8683a');text(x,'I CAN DO',0,-.26,.2,'Lilita One','#b22f28');for(let i=0;i<14;i++){x.fillStyle='#1f8a5b';x.fillRect(-.4,-.55-i*.19,.09,.09);x.fillStyle='#8a7a64';x.fillRect(-.24,-.53-i*.19,.4+((i*7)%4)*.07,.045)}},{ppu:220});
  d.gs=[[0,-1.7,.7],[1,1.65,.8],[6,-2.5,-.4],[4,2.5,-.5]].map(([i,X,Z_])=>{const q=G_(i,X,Z_,.84);g.add(q);return q});d.ph=[phone(),phone()];d.ph.forEach(p=>p.scale.setScalar(1.4));g.add(d.box,d.bd,d.mg,...d.wv,d.li,...d.ph)},
 cam:t=>({p:key([[26.9,[0,3.8,14.2]],[28,[0,3.6,13]],[31.1,[0,3.5,11.9]]],t),l:[0,3.3,0]}),
 upd(t,d,T){pop(d.box,t,T+.5);pop(d.bd,t,T+.6);d.bd.flap(Math.sin(t*15)>-.3);d.bd.rotation.z=.05*Math.sin(t*5);const on=t>T+.95;d.mg.visible=on;d.mg.position.set(.12,3.0+.03*Math.sin(t*12),.75);d.mg.rotation.z=.12+.06*Math.sin(t*6);d.mg.scale.setScalar(.95);
  d.wv.forEach((w,i)=>{const u=((t*1.6+i/3)%1);w.visible=on;w.position.set(1.15+u*.85,3.18+u*.12,.8);w.scale.setScalar(.35+u*.75);w.rotation.z=.12});
  const lk=ss(cap('or listing everything')-.1,cap('or listing everything')+.9,t);d.li.visible=lk>0;d.li.position.set(-.62,3.0,.85);d.li.scale.set(.85,Math.max(.03,lk*.85),1);d.li.rotation.z=sway(t,.03,2.2);
  d.gs.forEach((q,i)=>{pop(q,t,T+.65+i*.06);const t0=28.9+i*.35,k=i<2?0:back((t-t0)/.5);q.turn.rotation.y=Math.PI*(t<t0?0:k);q.rotation.z=.02*Math.sin(t*1.5+i)});d.ph.forEach((p,i)=>{p.visible=t>28.4;p.position.set((i?1.28:-1.32),1.62+.015*Math.sin(t*9+i),1.15);p.rotation.z=i?.1:-.1})}});

/* D2: the fox sits with the retriever, 31.1-37.3 */
S({t0:31.1,cut:1,light:['#ffdca6',2.7,1.5],
 back:page('#a4553c',x=>{x.fillStyle='#994c35';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);x.fillStyle='#5e2f22';x.fillRect(-8,0,16,1.5);x.fillStyle='#e6b84c';x.fillRect(-8,1.5,16,.08);glow(x,.0,4.6,4,'255,214,130',.55);for(const[X,Y,c]of[[-2.1,4.7,'#2f6b5e'],[2.1,4.9,'#33466b']]){x.fillStyle='#d9a94a';x.fillRect(X-.6,Y-.7,1.2,1.4);x.fillStyle=c;x.fillRect(X-.5,Y-.6,1,1.2);x.fillStyle='rgba(255,240,200,.7)';ell(x,X,Y-.05,.24);x.fill()}}),floor:HFL,
 build(g,d){d.tb=at(card([-1.75,0,1.75,1.42],x=>{x.fillStyle='#6b3a22';x.fillRect(-.12,0,.24,1.2);rr(x,-.7,0,1.4,.14,.05);fill(x,'#6b3a22');blob(x,[[-1.6,1.3],[-1.55,.55],[-1.1,.72],[-.6,.5],[0,.7],[.6,.5],[1.1,.72],[1.55,.55],[1.6,1.3]],.35);fill(x,'#fff3d8');rr(x,-1.75,1.24,3.5,.17,.07);fill(x,'#fffaf0');x.strokeStyle='#d5554a';x.lineWidth=.03;x.beginPath();x.moveTo(-1.6,1.1);x.lineTo(1.6,1.1);x.stroke()},{ppu:240}),0,0,1.25);
  const mug=c=>card([-.2,0,.28,.38],x=>{x.beginPath();x.arc(.16,.19,.1,0,7);stroke(x,c,.05);rr(x,-.18,0,.34,.36,.05);fill(x,c)},{ppu:300});d.m=[at(mug('#2f8f86'),-.35,1.42,1.3),at(mug('#d5554a'),.4,1.42,1.3)];
  d.cd=at(card([-.1,0,.1,.55],x=>{rr(x,-.06,0,.12,.34,.02);fill(x,'#fff7e0');blob(x,[[-.05,.36],[0,.54],[.05,.36],[0,.33]]);fill(x,'#ffb52e')},{ppu:320}),0,1.42,1.28);
  d.b=['house','ball','guitar','heart'].map(k=>{const b=ib(k,1);g.add(b);return b});
  d.th=dyn(1.7,1.0,300,(x,t,a)=>{for(let k=0;k<3;k++){x.beginPath();for(let i=0;i<=30;i++){const u=i/30,X=-.75+1.5*u,Y=Math.sin(u*Math.PI)*.34+Math.sin(u*9-t*4+k*2.1)*.07*Math.sin(u*Math.PI);i?x.lineTo(X,Y):x.moveTo(X,Y)}stroke(x,`rgba(255,226,130,${a*.6})`,.05-k*.012)}for(let k=0;k<5;k++){const u=(t*.35+k/5)%1;glow(x,-.75+1.5*u,Math.sin(u*Math.PI)*.34,.13,'255,240,170',a)}});g.add(d.tb,...d.m,d.cd,d.th)},
 cam:t=>t<33.75?{p:key([[31.1,[0,3.4,12.9]],[33.75,[0,3.2,11.4]]],t),l:[0,2.95,0]}:{p:key([[33.75,[.18,3.1,10.0]],[37.3,[-.12,3.0,8.9]]],t),l:key([[33.75,[.12,2.85,.5]],[37.3,[-.08,2.85,.5]]],t)},
 upd(t,d){const w=ss(31.2,32.7,t),wk=t<32.6?1:0,st=Math.sin(t*10),jo=ss(32.7,34.2,t),nod=t>33.9?Math.max(0,Math.sin((t-33.9)*4.6)):0;watch.visible=false;glint.visible=false;fox.legs.forEach((l,i)=>l.rotation.z=wk*st*(i?-.28:.28));
  put(fox,lerp(-3.4,-.84,w),lerp(0,-.12,ss(32.4,32.8,t)),.45,t,{dy:wk*.05*Math.abs(st)-nod*.07,lean:.03*w,tilt:-.07*jo-nod*.05,turn:.45*w,open:.86,wide:1,brow:.25+.25*nod,browIn:-.12,smile:.75,lx:1,ly:-.05,l:[.2,.35],r:key([[31,[.3,.4]],[32.6,[.3,.4]],[33.1,[.45,1.5]],[34.2,[.5,2.0]]],t)},{s:.84});
  put(gold,.88,-.1,.45,t,{talk:t>33.1?(.2+.5*Math.abs(Math.sin(t*7.5)))*(.6+.4*Math.sin(t*2.3)):0,tilt:lerp(-.16,.06,jo),turn:-.45*jo,open:lerp(.62,.95,jo),brow:lerp(.1,.55,jo),browIn:lerp(-.8,-.1,jo),smile:lerp(-.55,1,jo),lx:lerp(.1,-1,ss(31.9,32.5,t)),ly:lerp(-1,0,ss(31.9,32.5,t)),ears:.05*Math.sin(t*3)*jo,tail:jo*.25*Math.sin(t*11),dy:jo*.03*Math.abs(Math.sin(t*5)),r:[.35,lerp(.7,1.7+.35*Math.sin(t*4),jo)],l:[.25,.5]},{s:.84});
  d.b.forEach((b,i)=>{const a=33.0+i*1.05;cyc(b,(t-a)/1.15,t<33.75?.95:.72);const cu=t>=33.75;b.position.set(cu?.35:.55,(cu?4.05:4.25)+.18*clamp((t-a)/1.15),.9)});
  const c=ss(34.2,35.6,t);d.th.visible=c>0;if(c>0)d.th.paint(t,c);d.th.position.set(.02,2.98,.95)}});

/* E: the social circle, 37.3-46.5 */
const PB=cap('If they are,')-.05,AQ=cap('and ask real questions.');
S({t0:37.3,light:['#ffdfae',2.8,1.6],
 back:page('#e8a35c',x=>{const q=x.createLinearGradient(0,0,0,12);q.addColorStop(0,'#f7cf8a');q.addColorStop(.45,'#ee9f62');q.addColorStop(1,'#a9566a');x.fillStyle=q;x.fillRect(-8,0,16,13);ell(x,1.6,4.6,1.2);fill(x,'#fff0c0');x.fillStyle='#4f7a56';for(let i=-8;i<9;i++){ell(x,i,1.0+.3*Math.sin(i*2),.9,.9);x.fill()}for(const y of[7.0,8.3]){x.beginPath();x.moveTo(-8,y+.5);for(let i=-4;i<4;i++)x.quadraticCurveTo(i*2+1,y-.6,i*2+2,y+.5);stroke(x,'#5a2f3a',.03);for(let i=-16;i<16;i++){const u=((i%4)+4)%4/4,X=i*.5,Y=y+.5-1.1*2*u*(1-u);glow(x,X,Y-.08,.32,'255,240,160',.8);ell(x,X,Y-.08,.08);fill(x,'#fff6cc')}}}),floor:page('#7fa05a',x=>{const r=rng(4);for(let i=0;i<700;i++){x.fillStyle=r()>.5?'#8bad64':'#739350';x.fillRect(r()*16-8,r()*13,.05,.2)}}),
 build(g,d){d.gs=[[0,-4.0,-1.2,-2.05,-.3,0],[1,4.1,-1.0,2.1,-.3,0],[7,-1.6,-1.9,-1.15,-1.3,0],[2,1.9,-1.9,1.2,-1.3,0],[4,-4.4,2.6,-2.1,1.5,0],[6,4.4,2.4,2.15,1.5,0],[8,-3.4,5.0,-1.35,3.5,1],[5,3.6,5.0,1.4,3.5,1]].map(a=>{const q=G_(a[0],a[1],a[2],a[5]?.66:.8,!a[5]);g.add(q);return[q,...a.slice(1)]});
  d.q=[wb('?',BC[1],0,.8),wb('?',BC[4],1,.8),wb('?',BC[2],0,.8)];d.h=[...Array(12)].map(()=>{const c=card([-.32,-.24,.32,.3],x=>IC.heart(x),{ppu:200});g.add(c);return c});g.add(...d.q)},
 cam:t=>({p:key([[37.3,[0,3.3,12.6]],[38.3,[.05,3.1,10.9]],[PB,[0,3.05,10.2]],[45.6,[0,5.6,16.6]],[46.5,[0,5.6,16.8]]],t),l:key([[37.3,[0,2.8,.5]],[PB,[0,2.75,.8]],[45.6,[0,3.2,0]]],t)}),
 upd(t,d,T){watch.visible=false;d.gs.forEach(([q,x0,z0,x1,z1,b],i)=>{const a=40.6+i*.42,k=ss(a,a+1.3,t),tr=back((t-a)/.5);pop(q,t,T+.6+i*.04);if(t>T+1.3)q.rotation.x=0;q.position.set(lerp(x0,x1,k),k>0&&k<1?.09*Math.abs(Math.sin(t*10)):.03*k*Math.abs(Math.sin(t*4+i)),lerp(z0,z1,k));if(!b)q.turn.rotation.y=Math.PI*(1-(t<a?0:tr));else q.turn.rotation.y=Math.PI*(t<a?0:tr);q.rotation.z=.04*Math.sin(t*2+i);q.flap(k==1&&Math.sin(t*6+i*2.2)>.45)});
  const r=say(t,'r1'),f=say(t,'f1'),mv=ss(cap('worth your time, move on.'),cap('worth your time, move on.')+.3,t)*(1-ss(PB,PB+.3,t)),wo=ss(PB,PB+.5,t);
  put(fox,-.8,0,1.3,t,{talk:f,open:.88,brow:.35+.3*wo,browIn:.05,smile:.7,lx:t<45.4?1:0,ly:0,turn:.4,tilt:-.03,r:key([[39.9,[.2,.2]],[40.3,[.6,1.9]],[42.2,[.7,1.5]],[PB,[.6,1.9]],[PB+.5,[1.2,.7]],[AQ,[1.2,.7]],[AQ+.3,[.6,2.1]],[45.6,[.3,.4]]],t),l:[.2+.9*mv,.2+.5*mv]},{pop:T+.65,s:.84});
  put(bun,.85,0,1.3,t,{talk:r,open:1,wide:1.05,brow:t<40?.7:.4,browIn:t<40?-.4:0,smile:t<40?.1:t>43?1:.4,grin:t>44.6,lx:-1,turn:-.4,tilt:t<40?.1:.03+.03*Math.sin(t*3),ears:t<40?.15:.04*Math.sin(t*5),dy:t>44.6?.06*Math.abs(Math.sin(t*7)):0,l:key([[37.9,[.3,.4]],[38.4,[.7,1.9]],[40,[.6,1.7]],[40.6,[.2,.3]]],t),r:key([[37.9,[.3,.4]],[38.4,[.7,1.4]],[40,[.6,1.2]],[40.6,[.2,.3]]],t)},{pop:T+.7,s:.8});
  put(gold,.02,0,-.35,t,{smile:1,grin:t>41,open:.95,lx:t<40?.7:-.6,tail:.2*Math.sin(t*10),brow:.4},{pop:T+.75,s:.82});
  d.q.forEach((q,i)=>{cyc(q,(t-AQ-.1-i*.3)/1.7,1);q.position.set([-1.0,1.05,.1][i],[4.3,4.3,4.85][i]+.1*Math.sin(t*3+i),1.4)});
  d.h.forEach((h,i)=>{const u=((t-44.6)*.55-i*.07);h.visible=u>0&&u<1;h.position.set(-2.2+((i*.77)%4.4),3.0+u*2.8,.6+(i%3)*.4);h.scale.setScalar(.55*Math.sin(Math.min(1,u*1.05)*Math.PI)+.01);h.rotation.z=.3*Math.sin(t*3+i)})}});

/* F: research room, 46.5-51 */
S({t0:46.5,light:['#eaf3ff',2.4,1.55],
 back:page('#35566f',x=>{x.fillStyle='#304f67';for(let i=-8;i<8;i++)for(let j=0;j<13;j++)if((i+j)%2)x.fillRect(i,j,1,1);x.fillStyle='#22384b';x.fillRect(-8,0,16,1.1);x.fillStyle='#8fb3c8';x.fillRect(-8,1.1,16,.07)}),floor:page('#8fa6b4',x=>{x.fillStyle='#879eac';for(let i=-8;i<8;i++)for(let j=0;j<13;j++)if((i+j)%2)x.fillRect(i,j,1,1)}),
 build(g,d){d.wn=grp(card([-1.5,0,1.5,2.7],x=>{rr(x,-1.5,0,3,2.7,.1);fill(x,'#dbe8ee');rr(x,-1.36,.14,2.72,2.42,.05);const q=x.createLinearGradient(0,0,3,0);q.addColorStop(0,'#9fd0dc');q.addColorStop(1,'#cfeaf0');x.fillStyle=q;x.fill();x.fillStyle='#7aa3b5';x.fillRect(-1.1,1.5,.7,.5);x.fillRect(.6,1.3,.5,.8)},{ppu:200}));d.wn.position.set(0,4.05,-2.2);
  d.sl=at(card([-1.65,-.55,1.65,.3],x=>{rr(x,-1.65,-.55,3.3,.85,.08);fill(x,'#dbe8ee');x.fillStyle='#b9ccd6';x.fillRect(-1.5,-.4,3,.06)},{ppu:220}),0,4.1,-1.5);
  d.lb=at(card([-1.35,-.2,1.35,.2],x=>{rr(x,-1.35,-.2,2.7,.4,.08);fill(x,'#22384b');text(x,'CONVERSATION LAB',0,-.005,.25,'Lilita One','#cfeaf0')},{ppu:240}),0,6.6,-1.9);
  d.cb=at(card([-.32,-.4,.32,.42],x=>{rr(x,-.3,-.4,.6,.78,.04);fill(x,'#a8683a');x.fillStyle='#fffaf0';x.fillRect(-.25,-.34,.5,.64);rr(x,-.1,.3,.2,.12,.03);fill(x,'#8ea3b0');x.fillStyle='#1f8a5b';for(let i=0;i<4;i++)x.fillRect(-.18,.16-i*.12,.32-(i%2)*.08,.035)},{ppu:260}),.62,5.0,-1.42);
  const ch=c=>card([-.75,0,.75,1.9],x=>{for(const X of[-.6,.48]){x.fillStyle='#22384b';x.fillRect(X,0,.12,.7)}rr(x,-.7,.55,1.4,1.3,.2);fill(x,c)});d.c=[at(ch('#e8863c'),-1.08,0,-.1),at(ch('#2f8f86'),1.08,0,-.1)];
  d.q=[wb('WHY?',BC[0],0,1.2),wb('THEN WHAT?',BC[1],0,1.85),wb('TELL ME MORE',BC[2],0,2.1)];d.a=['yacht','guitar','heart'].map(k=>ib(k,1));
  d.th=dyn(2.6,1.7,280,(x,t,a)=>{const n=1+Math.floor(a*6);for(let k=0;k<n;k++){const s=(k%2?-1:1)*(.1+.08*k);x.beginPath();for(let i=0;i<=40;i++){const u=i/40,X=-1.1+2.2*u,Y=Math.sin(u*Math.PI)*.12+Math.sin(u*Math.PI*2+k+t*1.5)*s*Math.sin(u*Math.PI);i?x.lineTo(X,Y):x.moveTo(X,Y)}const c=['255,211,78','110,231,200','255,150,170'][k%3];stroke(x,`rgba(${c},.28)`,.1);x.stroke();stroke(x,`rgba(${c},.95)`,.028)}for(let k=0;k<4+n;k++){const u=(t*.45+k/(4+n))%1;glow(x,-1.1+2.2*u,Math.sin(u*Math.PI)*.12+Math.sin(u*Math.PI*2+k%n+t*1.5)*((k%n)%2?-1:1)*(.1+.08*(k%n))*Math.sin(u*Math.PI),.14,'255,250,210',.9)}for(const g_ of[-1,1])glow(x,g_*1.1,0,.2+.1*a,'255,226,130',.9)});
  g.add(d.wn,d.sl,d.lb,d.cb,...d.c,...d.q,...d.a,d.th)},
 cam:t=>({p:key([[46.5,[0,3.6,14]],[47.4,[0,3.5,13.2]],[51,[0,3.4,12.1]]],t),l:[0,3.3,0]}),
 upd(t,d,T){pop(d.wn,t,T+.45);d.sl.visible=d.lb.visible=d.cb.visible=t>T+.75;d.c.forEach((c,i)=>pop(c,t,T+.55+i*.06));d.cb.rotation.z=sway(t,.04,3);const e=ss(47.6,50.2,t);
  put(sci,-.15,3.62,-1.95,t,{smile:.6+.4*e,open:.95,brow:.3+.4*e,lx:.8*Math.sin(t*1.6),ly:-.9,l:[.2,.2],r:[.5,1.4]},{s:.6,pop:T+.7});
  d.q.forEach((q,i)=>{const a=47.35+i*1.15;cyc(q,(t-a)/1.1,[.9,.85,.78][i]);q.position.set([-1.05,-.88,-.8][i],3.75,1.5)});d.a.forEach((q,i)=>{const a=47.9+i*1.05;cyc(q,(t-a)/1.0,.8+.14*i);q.position.set(1.15,3.95+.15*i,1.45)});
  lion.legs.forEach(l=>l.rotation.z=0);put(lion,-1.08,.0,.45,t,{talk:[47.4,48.55,49.7].some(a=>t>a&&t<a+.55)?.3+.4*Math.abs(Math.sin(t*10)):0,smile:.7,open:.92,brow:.45,browIn:-.1,lx:1,turn:.35,tilt:-.05,lean:.03,l:[.2,.4],r:[.45,1.9]},{pop:T+.65,s:.76});
  const w=Math.sin(t*8);put(bun,1.1,0,.45,t,{talk:t>47.9?(.25+.6*Math.abs(Math.sin(t*9)))*lerp(.5,1,e):0,smile:lerp(-.1,1,e),open:lerp(.65,1,e),wide:1+.1*e,brow:lerp(.1,.8,e),lx:-1,turn:-.35,ears:lerp(-.25,.1*w,e),dy:e*.13*Math.abs(Math.sin(t*7)),l:[lerp(.2,1.4+.4*w,e),lerp(.3,.9,e)],r:[lerp(.2,1.4-.4*w,e),lerp(.3,.9,e)]},{pop:T+.7,s:.8});
  d.th.visible=t>47.4;d.th.position.set(0,1.38,1.3);if(t>47.4)d.th.paint(t,ss(47.4,50.4,t))}});

/* D: next chapter + subscribe, 22-29 */
const talk=t=>{for(const k of['a6','a7']){const l=L[k];if(l&&t>=l.t&&t<l.t+l.d){const i=(t-l.t)*24;return lerp(l.env[Math.floor(i)]||0,l.env[Math.floor(i)+1]||0,i%1)}}return 0};
const PRESS=25.75;
const Z=29.0;S({t0:22.0+Z,light:['#ffeccc',2.6,1.6],
 back:page('#4a2a5c',x=>{x.fillStyle='rgba(255,190,150,.13)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,4.4);x.lineTo(20*Math.cos(q),4.4+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),4.4+20*Math.sin(q+.157));x.fill()}}),floor:page('#8a5a3c',planks('#94613f','#855234')),
 build(g,d){const str=(p,X)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.022,9),new THREE.MeshLambertMaterial({color:'#f1e2c2',side:2}));m.position.set(s*X,4.4,-.02);p.add(m)}};
  d.next=grp(card([-1.75,-1.05,2.05,0],x=>{poly(x,[[-1.75,0],[1.5,0],[2.05,-.525],[1.5,-1.05],[-1.75,-1.05]]);fill(x,'#2f8f86');poly(x,[[-1.67,-.08],[1.46,-.08],[1.93,-.525],[1.46,-.97],[-1.67,-.97]]);stroke(x,'#fff3d8',.03);text(x,'NEXT CHAPTER',-.12,-.535,.46,'Lilita One','#fff')},{ppu:300}));str(d.next,1.2);
  const btn=(c,s,f)=>card([-1.75,-.48,1.75,.48],x=>{rr(x,-1.75,-.48,3.5,.96,.2);fill(x,c);text(x,s,0,-.01,f,'Lilita One','#fff')},{ppu:300});
  d.b1=btn('#e02f2f','SUBSCRIBE',.62);d.b2=btn('#5c5661','SUBSCRIBED',.52);d.btn=grp(d.b1,d.b2);
  d.bell=card([-.36,-.75,.36,.1],x=>{ell(x,0,.02,.07);fill(x,'#d9a21f');blob(x,[[0,0],[.2,-.1],[.24,-.4],[.35,-.58],[-.35,-.58],[-.24,-.4],[-.2,-.1]],.4);fill(x,'#ffd84a');ell(x,0,-.64,.09);fill(x,'#d9a21f')});
  d.paw=card([-.3,-1.7,.34,.3],x=>{rr(x,-.24,-1.7,.5,1.3,.08);fill(x,'#3f8f6a');rr(x,-.28,-.72,.58,.2,.05);fill(x,'#fff');blob(x,[[-.24,-.55],[-.28,-.2],[-.1,-.05],[-.09,.22],[.05,.26],[.1,.0],[.28,-.12],[.27,-.55]],.45);fill(x,'#a86a28')});
  d.con=[];const r=rng(31);for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.11,.07+r()*.06),new THREE.MeshLambertMaterial({color:['#e02f2f','#2f8f86','#fff','#ffd84a','#f7a8b4'][i%5],side:2}));m.castShadow=true;m.userData=[(r()-.5)*5,2+r()*3.5,r()*1.6,r()*6];d.con.push(m);g.add(m)}
  g.add(d.next,d.btn,d.bell,d.paw)},
 cam:q=>{const t=q-Z;return({p:key([[22,[0,3.3,14.6]],[23,[0,3.1,13.8]],[29,[0,3.1,13.0]]],t),l:[0,2.95,0]})},
 upd(t,d,T){const rt=t;t-=Z;T-=Z;d.next.position.set(-.12,6.15+drop(t,T+.7),.3);d.next.rotation.z=sway(t,.015,1.8);d.next.position.x+=t>23.3&&t<24.6?.09*Math.max(0,Math.sin((t-23.3)*9)):0;
  const b=back((t-24.75)/.45),pr=t>PRESS-.08&&t<PRESS+.1?.92:1,on=t>=PRESS;d.btn.visible=t>24.75;d.btn.position.set(-.1,4.42,.5);d.btn.scale.setScalar(Math.max(.01,b)*pr*(1+(on?.07*Math.exp(-6*(t-PRESS))*Math.sin((t-PRESS)*24):.015*Math.sin(t*7))));d.b1.visible=!on;d.b2.visible=on;
  const bl=back((t-PRESS-.25)/.35);d.bell.visible=t>PRESS+.25;d.bell.position.set(1.6,5.15,.85);d.bell.scale.setScalar(Math.max(.01,bl));d.bell.rotation.z=.5*Math.exp(-1.1*Math.max(0,t-PRESS-.35))*Math.sin((t-PRESS)*19);
  const q=ss(PRESS-.55,PRESS-.05,t)*(1-ss(PRESS+.3,PRESS+.8,t));d.paw.visible=q>.001;d.paw.position.set(lerp(2.6,.75,q),lerp(1.6,4.2,q),1.3);d.paw.rotation.z=.25;
  d.con.forEach(m=>{const[a,v,z,w]=m.userData,u=t-PRESS;m.position.set(a*Math.min(1,u*2.2),4.4+v*u-2*u*u,.7+z*Math.min(1,u*2));m.visible=u>0&&u<3.2&&m.position.y>.05;m.rotation.set(t*3+w,t*2+w,w)});
  put(wolf,-.95,0,.4,t,{talk:talk(rt),lx:t>23.2&&t<24.5?.2:t>25.2&&t<26.6?.5:0,ly:t>23.2&&t<24.5?1:t>25.2&&t<26.6?.9:0,brow:.35,browIn:.1,open:.85,smile:.7,tilt:-.03,l:key([[22.9,[.12,.1]],[23.3,[2.3,.25]],[24.4,[2.3,.25]],[24.8,[.3,.5]]],t),r:key([[24.8,[.12,.1]],[25.2,[.7,1.7]],[26.4,[.7,1.7]],[27,[.3,1.0]]],t)},{pop:T+.75,s:.82});
  const j=t>PRESS+.2;put(gold,1.0,0,.1,t,{grin:t>PRESS+.1,smile:.8,brow:.5,browIn:-.1,open:.95,lx:t<24.6?-.6:0,ly:t>24.8&&t<26.6?1:0,tilt:.04,l:j?[1.9+.2*Math.sin(t*9),.6]:[.3,.6],r:j?[1.9+.2*Math.sin(t*9+1),.6]:[.3,.6],dy:j&&t<28?.08*Math.abs(Math.sin(t*8)):0},{pop:T+.85,s:.78});
}});

/* overlay */
const out=document.getElementById('o');out.width=W;out.height=H;const o=out.getContext('2d');
const vg=o.createRadialGradient(W/2,H*.45,H*.32,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(20,5,15,0)');vg.addColorStop(1,'rgba(20,5,15,.5)');
const TAG=[[0,3.6,'CHAPTER 3','HABIT 1: BE GENUINELY INTERESTED'],[16.2,18.6,'PUBLIC SPEAKING TEACHER','DALE CARNEGIE']];
function overlay(t,film){
 if(film>0){o.save();o.globalAlpha=film;o.globalCompositeOperation='multiply';o.fillStyle='rgba(255,226,178,.55)';o.fillRect(0,0,W,H);o.globalCompositeOperation='source-over';const r=rng(Math.floor(t*12)*7919+3);
  for(let i=0;i<3;i++)if(r()>.45){const x=r()*W;o.strokeStyle=`rgba(255,245,215,${.12+r()*.2})`;o.lineWidth=1+r()*1.6;o.beginPath();o.moveTo(x,0);o.lineTo(x+r()*14-7,H);o.stroke()}
  for(let i=0;i<16;i++){o.fillStyle=r()>.5?'rgba(40,20,10,.5)':'rgba(255,245,220,.55)';o.beginPath();o.ellipse(r()*W,r()*H,1+r()*4,1+r()*3,r()*3,0,7);o.fill()}
  o.fillStyle=`rgba(255,235,190,${r()*.05})`;o.fillRect(0,0,W,H);o.restore()}
 o.fillStyle=vg;o.fillRect(0,0,W,H);
 for(const[a,b,n,s]of TAG)if(t>=a&&t<b){const k=(a==0?1:back((t-a)/.4))*(1-ss(b-.25,b,t)),x0=-900*(1-k);o.save();o.translate(x0,a?1215:235);o.font='400 46px "Lilita One"';const w=Math.max(o.measureText(s).width,n.length*17);o.shadowColor='rgba(0,0,0,.45)';o.shadowBlur=18;o.shadowOffsetY=7;o.fillStyle=CREAM;o.beginPath();o.moveTo(-60,-62);o.lineTo(w+112,-62);o.lineTo(w+84,0);o.lineTo(w+112,62);o.lineTo(-60,62);o.fill();o.shadowColor='transparent';o.textAlign='left';o.textBaseline='middle';o.fillStyle='#b22f28';o.font='600 32px Fredoka';o.fillText(n,56,-30);o.fillStyle='#33203a';o.font='400 46px "Lilita One"';o.fillText(s,56,20);o.restore()}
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
