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
const star=()=>{const c=card([-.3,-.3,.3,.3],x=>{x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?.055:.3;x.lineTo(r*Math.cos(a),r*Math.sin(a))}x.closePath();fill(x,'#fffbe0')},{edge:0,thick:false,grainA:0,shadow:false});c.material=new THREE.MeshBasicMaterial({map:c.material.map,alphaTest:.4});return c};
const OFF=page('#cfe3ea',x=>{x.fillStyle='#c4dbe3';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);for(let i=-3;i<4;i++){const X=i*2.3;x.fillStyle='#9fd3ec';x.fillRect(X-.95,1.9,1.9,5.2);const r=rng(i+40);for(let k=0;k<4;k++){const h=.8+r()*2.6;x.fillStyle=['#7fb0c9','#6d9fba','#8bbcd2'][k%3];x.fillRect(X-.93+k*.47,1.9,.43,h);x.fillStyle='rgba(255,255,255,.5)';for(let a=0;a<h/.3-1;a++)for(const q of[.07,.24])x.fillRect(X-.93+k*.47+q,2.03+a*.3,.09,.13)}ell(x,X+.2,6.2,.45,.14);fill(x,'rgba(255,255,255,.75)');x.strokeStyle='#fff';x.lineWidth=.12;x.strokeRect(X-.95,1.9,1.9,5.2);x.fillStyle='#fff';x.fillRect(X-.03,1.9,.06,5.2)}x.fillStyle='#3f6478';x.fillRect(-8,0,16,1.1);x.fillStyle='#fff';x.fillRect(-8,1.1,16,.1)});
const OFL=page('#8ea6b2',x=>{x.fillStyle='#869eaa';for(let i=-8;i<8;i++)for(let j=0;j<13;j++)if((i+j)%2)x.fillRect(i,j,1,1)});
const nl=(...c)=>c.forEach(q=>q.legs.forEach(l=>l.rotation.z=0));
const burst=(s,c,w=2.0,z=.4,bg='#fff3d8')=>card([-w/2-.25,-.75,w/2+.25,.75],x=>{const n=18;x.beginPath();for(let i=0;i<n*2;i++){const a=i/n*Math.PI,k=i%2?1:.76;x.lineTo((w/2+.2)*k*Math.cos(a),.7*k*Math.sin(a))}x.closePath();fill(x,bg);text(x,s,0,-.02,z,'Lilita One',c)},{ppu:250});
const boardroom=hot=>page(hot?'#5a2531':'#3f7280',x=>{const g=x.createLinearGradient(0,0,0,11);if(hot){g.addColorStop(0,'#6d2a33');g.addColorStop(1,'#3a1626')}else{g.addColorStop(0,'#5c98a3');g.addColorStop(1,'#2f6172')}x.fillStyle=g;x.fillRect(-8,0,16,13);
 x.fillStyle=hot?'rgba(255,120,80,.06)':'rgba(255,255,255,.07)';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);x.fillStyle=hot?'#2a0f1c':'#234b5a';x.fillRect(-8,0,16,1.5);x.fillStyle=hot?'#c9583c':'#e6d6a8';x.fillRect(-8,1.5,16,.07);
 x.fillStyle=hot?'#e0603a':'#ffe9b8';x.fillRect(-2.2,3.3,4.4,2.9);const r=rng(17);for(let i=0;i<13;i++){const h=.5+r()*1.6;x.fillStyle=hot?(i%2?'#7a2a30':'#651f2b'):(i%2?'#8fb9b6':'#7aa9ab');x.fillRect(-2.2+i*.34,3.3,.34,h)}x.strokeStyle=hot?'#240c18':'#f3ead2';x.lineWidth=.14;x.strokeRect(-2.2,3.3,4.4,2.9);x.fillStyle=hot?'#240c18':'#f3ead2';for(const X of[-.75,.72])x.fillRect(X,3.3,.07,2.9)});
const HOT=boardroom(1),COOL=boardroom(0),FH=page('#3a1a24',planks('#40202a','#34161f')),FC=page('#6b5a4a',planks('#746251','#63523f'));
const confT=hot=>card([-2.4,0,2.4,1.32],x=>{x.fillStyle=hot?'#4a1f1c':'#7a4a2e';x.fillRect(-2.2,0,4.4,1.15);x.fillStyle=hot?'#3a1716':'#6b3f26';for(let i=0;i<5;i++)x.fillRect(-2.05+i*.86,.16,.7,.8);rr(x,-2.4,1.1,4.8,.21,.06);fill(x,hot?'#7a3026':'#b9743f')},{ppu:220});
const RAGE=(t,k=1,o={})=>({mouth:o.shut?undefined:k*(.35+.55*Math.abs(Math.sin(t*10))),open:1,wide:1.1,brow:-.15,browIn:.95*k,smile:-1*k,shake:.8*k,lean:.05*k*Math.sin(t*13),lx:-.8,turn:-.3,tilt:.07*k*Math.sin(t*9),ears:.25*k,l:[1.3+.35*Math.sin(t*8)*k,.9],r:[.55,2.3+.15*Math.sin(t*14)],...o});
const FEAR=(t,s,q)=>({open:1,wide:1.12,brow:.75,browIn:-.6,smile:-.5,shake:.7,lx:q,ly:.05,mouth:Math.sin(t*5+s)>.5?.2:undefined,l:[.4,2.3],r:[.4,2.3]});
const zig=()=>[0,1,2].map(()=>card([-.2,-.18,.2,.18],x=>{for(const[a,b,r]of[[-.08,0,.1],[.06,.04,.11],[.02,-.06,.09]]){ell(x,a,b,r);fill(x,'#f3e6e6')}},{ppu:200}));
const puff=(z,t,on,X,Y,Z_)=>z.forEach((s,i)=>{const u=(t*1.6+i/3)%1,q=i%2?1:-1;s.visible=!!on;s.position.set(X+q*(.6+.4*u),Y+.5*u,Z_);s.scale.setScalar(.5+.8*u*(1.2-u))});

/* A: the boardroom blows up, 0-14.35 */
const AN=cap('with anger,')+.15,FR=cap('frustration,'),SW=cap('or sharp words.')+.2,MV=cap('to match their volume');
const CUTS=[[3.35,'w1'],[4.3,'wolf'],[4.95,'ele'],[5.45,'fox'],[5.95,'wolfx'],[6.6,'bun'],[7.1,'owl'],[7.6,'w2'],[9.0,'w3']];
S({t0:-9,light:['#ff9a70',2.2,1.0],back:HOT,floor:FH,
 build(g,d){d.tb=confT(1);d.tb.position.z=1.15;g.add(d.tb);d.sg=grp(board('STEP 5','KINDNESS','#2f8f5a',.62));rope(d.sg,1.5);g.add(d.sg);d.bb=[burst('WRONG!','#c0281f',1.7,.42),burst('YOUR FAULT!','#c0281f',2.3,.36),burst('LISTEN TO ME!','#c0281f',2.5,.34)];g.add(...d.bb);d.z=zig();g.add(...d.z);
  d.w=[burst('ANGER','#fff',1.5,.36,'#c0281f'),burst('FRUSTRATION','#fff',2.3,.3,'#a8461f'),burst('SHARP WORDS','#fff',2.3,.3,'#7a2a55')];g.add(...d.w);
  d.eq=dyn(3.8,1.7,170,(x,t,m)=>{for(let i=0;i<7;i++){const v=.35+.65*Math.abs(Math.sin(t*(7+i*.7)+i*1.9)),h=1.3*v,h2=1.3*lerp(.12,.35+.65*Math.abs(Math.sin(t*(7.4+i*.6)+i*2.3)),m);x.fillStyle='#ff5a3c';rr(x,.32+i*.21,-.7,.15,h,.04);fill(x,'#ff5a3c');rr(x,-.47-i*.21,-.7,.15,h2,.04);fill(x,m>.5?'#ff8a3c':'#ffd98a')}});d.eq.position.set(0,4.55,-.4);g.add(d.eq);
  d.pp=[...Array(8)].map((_,i)=>{const c=card([-.18,-.23,.18,.23],x=>{x.fillStyle='#fffaf0';x.fillRect(-.18,-.23,.36,.46);x.fillStyle='#b9a0a0';for(let k=0;k<4;k++)x.fillRect(-.12,.12-k*.08,.24,.025)},{ppu:200,thick:false,edge:.01});c.material.side=2;g.add(c);return c});d.rl=new THREE.PointLight('#ff4a2a',5,9,1.2);d.rl.position.set(.6,3.6,2.6);g.add(d.rl)},
 cam:t=>{const sh=.035*Math.sin(t*47),c=(a,b,p,q,l)=>({p:key([[a,p],[b,q]],t).map((v,i)=>i<2?v+sh*(i?.6:1):v),l});let m='w0',a=0,b=3.35;CUTS.forEach(([q,n],i)=>{if(t>=q){m=n;a=q;b=(CUTS[i+1]||[14.4])[0]}});
  if(m=='w0')return c(0,3.35,[0,3.6,13.4],[0,3.4,11.9],[0,3.25,0]);if(m=='w1')return c(a,b,[.4,3.2,10.2],[.5,3.1,9.4],[.25,2.85,0]);if(m=='w2')return c(a,b,[0,3.2,11.2],[.1,3.1,9.8],[0,2.9,0]);if(m=='w3')return c(a,b,[0,3.5,12.4],[0,3.4,11.6],[0,3.2,0]);
  if(m=='wolfx')return c(a,b,[0,2.5,4.7],[0,2.5,3.9],[0,2.4,.5]);return c(a,b,[0,2.65,6.6],[0,2.6,6.0],[0,2.4,.4])},
 upd(t,d){let m='w0';CUTS.forEach(([q,n])=>{if(t>=q)m=n});const w=m[0]=='w'&&m.length==2;nl(fox,wolf,ele,bun,owl);
  d.tb.visible=w;d.sg.visible=t<3.35;d.sg.position.y=6.5+drop(t,.75);d.sg.rotation.z=sway(t,.012);d.rl.intensity=5+2.5*Math.sin(t*9);
  const ten=ss(MV,MV+1.5,t);
  if(w){const ln=m=='w2'?.25:0;put(fox,-1.0,0,.35,t,{open:lerp(.9,.75,ten),brow:lerp(.45,-.05,ten),browIn:lerp(-.25,.7,ten),smile:lerp(-.25,-.8,ten),shake:.55*ten,lx:.85,ly:.1,turn:.3,lean:.03,mouth:ten>.8?.12+.15*Math.abs(Math.sin(t*9)):undefined,l:lerpA([.2,.3],[.5,2.1],ten),r:lerpA([.25,.6],[.5,2.2],ten)},{s:.82});
   put(wolf,.98-ln,0,.45+ln,t,RAGE(t,1,{lean:.1+.04*Math.sin(t*12),dy:.05*Math.abs(Math.sin(t*9)),r:t<3.4?[1.0,1.0+.4*Math.sin(t*10)]:[.55,2.3]}),{s:.9});
   put(owl,0,.95,-1.0,t,FEAR(t,1,.6*Math.sin(t*3)),{s:.66});put(ele,-1.6,.95,-1.2,t,FEAR(t,2,.8),{s:.62});put(bun,1.7,.95,-1.2,t,FEAR(t,3,-.8),{s:.66})}
  else if(m=='wolf'||m=='wolfx')put(wolf,0,0,.3,t,RAGE(t,1,m=='wolfx'?{lx:0,turn:0,l:[.5,2.4],r:[.5,2.4]}:{lx:-.5}),{s:.86});
  else if(m=='fox')put(fox,0,0,.3,t,{open:.9,brow:.4,browIn:-.1,smile:-.25,lx:.7,turn:.25,l:[.2,.3],r:[.2,.3]},{s:.84});
  else{const c={ele,bun,owl}[m];put(c,0,0,.3,t,FEAR(t,1,m=='bun'?-.8:.8),{s:.82})}
  puff(d.z,t,w,1.0,3.35,.7);
  const bt=[[.35,1.5],[7.65,1.2],[3.5,.85]];d.bb.forEach((b,i)=>{const u=(t-bt[i][0])/bt[i][1];cyc(b,i==0&&t<1?0:u,.72);b.position.set(i==1?.5:.75,i==1?4.35:4.25,1.0);b.rotation.z=.05*Math.sin(t*22)});if(t<1.0)d.bb[0].visible=false;
  d.eq.visible=t>MV-.1;if(d.eq.visible)d.eq.paint(t,ten);const wt=[AN,FR,SW],wp=[[-.8,5.7],[.5,5.05],[-.35,4.4]];d.w.forEach((b,i)=>{const u=back((t-wt[i])/.22);b.visible=t>wt[i];b.scale.setScalar(Math.max(.01,u)*.82);b.position.set(wp[i][0],wp[i][1]-.15,.5+i*.05);b.rotation.z=[.08,-.07,.03][i]+.02*Math.sin(t*19+i)});
  d.pp.forEach((p,i)=>{const r=rng(i+7),u=((t*.5+r())%1);p.visible=w&&t>.5;p.position.set(r()*4-2,1.4+2.4*Math.sin(u*Math.PI),.8);p.rotation.set(Math.sin(t*3+i),Math.sin(t*2+i),t*1.5+i)})}});

/* B: fishing for a reaction, 14.35-17.45 */
S({t0:14.35,cut:1,light:['#ffe2b8',2.4,1.4],back:page('#f0a868',x=>{const g=x.createLinearGradient(0,2,0,10);g.addColorStop(0,'#f6b878');g.addColorStop(1,'#d9705a');x.fillStyle=g;x.fillRect(-8,0,16,13);ell(x,-1.1,5.6,.75);fill(x,'#ffe9b0');x.fillStyle='#2f7f96';x.fillRect(-8,0,16,3.0);x.fillStyle='#4a9ab0';for(let j=0;j<5;j++)for(let i=0;i<12;i++)x.fillRect(-7+i*1.2+(j%2)*.6,.5+j*.5,.6,.06)}),floor:page('#2f7f96',x=>{}),
 build(g,d){d.dk=grp(card([-1.2,0,1.6,3.1],x=>{x.fillStyle='#6b3f26';for(const X of[-.8,.2,1.1])x.fillRect(X,0,.2,2.8);rr(x,-1.2,2.7,2.8,.32,.05);fill(x,'#a5683a');x.fillStyle='#8a5230';for(let i=0;i<6;i++)x.fillRect(-1.1+i*.46,2.72,.03,.28)},{ppu:200}));d.dk.position.set(1.3,0,-.5);
  d.rd=card([-1.9,-.05,.1,1.5],x=>{x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-1.0,1.0,-1.8,1.4);stroke(x,'#4a2716',.07)},{ppu:220,edge:.015});d.ln=new THREE.Mesh(new THREE.PlaneGeometry(.018,1),new THREE.MeshBasicMaterial({color:'#fff'}));d.bt=grp(card([-.72,-.62,.72,.62],x=>{x.beginPath();x.moveTo(0,.6);x.lineTo(0,.36);stroke(x,'#dfe6ee',.05);rr(x,-.66,-.42,1.32,.78,.14);fill(x,'#c0281f');text(x,'GET',0,.13,.3,'Lilita One','#ffe14d');text(x,'ANGRY!',0,-.17,.3,'Lilita One','#ffe14d')},{ppu:280}));g.add(d.dk,d.rd,d.ln,d.bt);
  d.wv=card([-3,-.6,3,.5],x=>{x.beginPath();x.moveTo(-3,-.6);for(let i=0;i<=60;i++)x.lineTo(-3+i*.1,.3+.1*Math.sin(i*.63));x.lineTo(3,-.6);fill(x,'#3a8ca3')},{ppu:160});d.wv.position.set(0,.75,1.3);g.add(d.wv)},
 cam:t=>({p:key([[14.35,[0,3.7,13.0]],[17.45,[0,3.5,12.1]]],t),l:[0,3.45,0]}),
 upd(t,d){const b=.12*Math.sin(t*3.4);nl(fox,wolf);put(wolf,1.15,3.0,-.2,t,{open:.7,brow:.1,browIn:.5,smile:.9,grin:1,lx:-.8,ly:-.6,turn:-.3,l:[.9,.7],r:[.4,1.6]},{s:.66});d.rd.position.set(.72,4.3,.3);d.rd.rotation.z=.05*Math.sin(t*3.4);
  const X=-.98,Y=3.95+b;d.bt.position.set(X+.05*Math.sin(t*2),Y,.6);d.bt.rotation.z=.08*Math.sin(t*2.6);d.ln.position.set(X,(5.72+Y+.55)/2,.55);d.ln.scale.y=5.72-Y-.55;d.wv.position.x=.15*Math.sin(t*1.6);
  put(fox,-1.0,-.1,.5,t,{open:lerp(.95,.62,ss(15.6,16.2,t)),brow:.4,browIn:.05,smile:lerp(-.15,.35,ss(16,16.6,t)),lx:.1,ly:lerp(.95,.2,ss(16.2,16.6,t)),tilt:.05,l:[.25,.4],r:[.25,.4]},{s:.8})}});

/* C: refuse to mirror, breathe, 17.45-25.2 */
const RU=cap('rude energy.'),DS=cap('Drop your shoulders.'),KV=cap('Keep your voice steady'),AW=cap('and answer with');
S({t0:17.45,cut:1,light:['#ffb48a',2.2,1.05],back:HOT,floor:FH,
 build(g,d){d.fr=card([-1.0,-.05,1.0,3.75],x=>{rr(x,-.98,0,1.96,3.7,.3);x.lineWidth=.01;fill(x,'rgba(255,120,90,.16)');rr(x,-.9,.08,1.8,3.54,.24);stroke(x,'#e6b84c',.17)},{ppu:220,edge:0,thick:false});d.fr.position.set(.98,0,1.15);d.ck=card([-.9,-1.2,.9,1.2],x=>{for(const p of[[[0,0],[.35,.5],[.2,.8],[.7,1.1]],[[0,0],[-.4,.4],[-.3,.75],[-.8,1.0]],[[0,0],[.45,-.2],[.4,-.6],[.8,-.9]],[[0,0],[-.3,-.5],[-.2,-.8],[-.6,-1.1]],[[0,0],[-.6,-.05],[-.85,.1]]]){x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));stroke(x,'#fff',.035)}},{ppu:240,edge:0,thick:false,shadow:false});d.ck.position.set(.98,2.1,1.2);g.add(d.fr,d.ck);
  d.gl=dyn(6,6,90,(x,k)=>{glow(x,0,0,2.9,'255,205,120',.75*k)});d.gl.position.set(0,3.0,-1.2);d.gl.material.blending=THREE.AdditiveBlending;g.add(d.gl);d.lt=new THREE.PointLight('#ffd08a',0,8,1.2);d.lt.position.set(-.3,3.4,2.6);g.add(d.lt);d.br=dyn(1.8,1.1,150,(x,u)=>{for(let i=0;i<8;i++){const q=clamp(u*1.5-i*.06);glow(x,-.6+1.2*q+.05*i,.18*Math.sin(i*2.1)*q-.1*q,.1+.18*q,'255,245,230',.35*Math.sin(q*Math.PI))}});g.add(d.br)},
 cam:t=>t<DS-.12?{p:key([[17.45,[0,3.4,13.4]],[DS,[0,3.3,12.7]]],t),l:[0,2.95,0]}:t<KV-.08?{p:key([[DS,[0,2.9,8.3]],[KV,[0,2.8,7.4]]],t),l:[0,2.45,.3]}:t<AW-.05?{p:key([[KV,[0,2.5,4.7]],[AW,[0,2.48,3.9]]],t),l:[0,2.36,.5]}:{p:key([[AW,[0,2.8,7.6]],[25.2,[0,2.85,8.6]]],t),l:[0,2.5,.3]},
 upd(t,d){const m=t<DS-.12,k=ss(DS+.3,DS+2.2,t),bi=ss(DS-.05,DS+.45,t)*(1-ss(DS+.55,DS+1.2,t)),ex=ss(DS+.55,DS+1.3,t);nl(fox,wolf);d.fr.visible=m;d.ck.visible=m&&t>RU+.1;d.ck.scale.setScalar(Math.max(.01,ss(RU+.1,RU+.22,t)));
  d.gl.visible=k>0;if(k>0)d.gl.paint(k);d.lt.intensity=7*k;
  if(m)put(wolf,.98,.05,.3,t,RAGE(t,1),{s:.8});
  const u=(t-DS-.6)/1.0;d.br.visible=u>0&&u<1;d.br.position.set(.55,1.98,1.4);if(d.br.visible)d.br.paint(u);
  put(fox,m?-1.0:0,0,.3,t,{open:m?.9:lerp(.9,.05,bi+0)*(1)+.0,brow:lerp(.3,.35,k),browIn:lerp(.1,-.05,k),smile:lerp(-.1,.5,k),lx:m?.8:.15*(1-k),turn:m?.3:0,mouth:t>DS+.6&&t<DS+1.3?.14:undefined,dy:.07*bi-.05*ex,l:lerpA([.42+.12*bi,.9],[.14,.12],ex),r:lerpA([.42+.12*bi,.9],t>AW?[.5,2.35]:[.14,.12],t>AW?ss(AW,AW+.4,t):ex),tilt:.02*Math.sin(t)},{s:.84})}});

/* D: the answer, 25.2-34.3 */
const BA=cap('or baits you,'),F1=L.f1.t,F2=L.f2.t,K8=L.k8.t;
S({t0:25.2,cut:1,light:['#ffab82',2.25,1.1],back:HOT,floor:FH,
 build(g,d){d.tb=confT(1);d.tb.position.z=1.15;g.add(d.tb);d.b=[burst('YOU MESSED UP!','#c0281f',2.6,.32),burst('SO? SO?!','#c0281f',2.0,.38)];g.add(...d.b);d.q=[wb('?',BC[1],1,.8),wb('...HUH?',BC[1],0,1.5)];g.add(...d.q);d.lt=new THREE.PointLight('#ffd08a',4,6,1.3);d.lt.position.set(-1.1,3.3,2.3);g.add(d.lt)},
 cam:t=>t<F1-.12?{p:key([[25.2,[0,3.4,11.9]],[F1,[0,3.25,10.9]]],t),l:[0,3.05,0]}:t<K8-.12?{p:key([[F1,[-.95,2.7,6.6]],[K8,[-.9,2.65,6.0]]],t),l:[-.85,2.35,.4]}:t<F2-.12?{p:key([[K8,[1.0,2.75,7.0]],[F2,[.98,2.7,6.5]]],t),l:[.95,2.5,.4]}:{p:key([[F2,[-1.1,2.65,6.2]],[34.3,[-.95,2.6,5.4]]],t),l:[-.92,2.35,.4]},
 upd(t,d){const k=ss(F1+.6,K8+.5,t);nl(fox,wolf,ele,bun,owl);const f=say(t,'f1','f2');
  put(fox,-1.0,0,.35,t,{talk:f*.8,open:.88,brow:.4,browIn:-.12,smile:.55,lx:.8,ly:.05,turn:.32,tilt:-.03,l:[.14,.15],r:t>F1-.1?[.5,2.3]:[.14,.15]},{s:.82});
  put(wolf,1.0,0,.4,t,RAGE(t,1-k,{lx:-.8,open:1,brow:lerp(-.15,.7,k),smile:lerp(-1,-.2,k),l:lerpA([1.2,1.0],[.4,.9],k),r:lerpA([.55,2.3],[.35,1.2],k),shut:k>.75}),{s:.88});
  put(owl,0,.95,-1.0,t,{...FEAR(t,1,.6),shake:.5*(1-k)},{s:.66});put(ele,-1.6,.95,-1.2,t,{...FEAR(t,2,.8),shake:.5*(1-k)},{s:.62});put(bun,1.7,.95,-1.2,t,{...FEAR(t,3,-.8),shake:.5*(1-k)},{s:.66});
  cyc(d.b[0],(t-25.5)/1.4,.76);d.b[0].position.set(.55,4.3,1);d.b[0].rotation.z=.04*Math.sin(t*22);cyc(d.b[1],(t-BA-.1)/1.5,.76);d.b[1].position.set(.75,4.35,1);d.b[1].rotation.z=.04*Math.sin(t*22+1);
  cyc(d.q[0],(t-K8+.05)/1.3,.8);d.q[0].position.set(.45,3.5,1.1);d.q[1].visible=false}});

/* E: off guard; the room changes temperature, 34.3-42.6 */
const BF=cap('They braced for a fight,'),FL=cap("flips the entire room's");
const thermo=()=>{const q=grp(card([-.46,-1.45,.46,1.35],x=>{rr(x,-.27,-1.1,.54,2.4,.27);fill(x,'#fffaf0');ell(x,0,-1.02,.42);fill(x,'#fffaf0');rr(x,-.13,-.95,.26,2.1,.13);fill(x,'#d9d4c8');x.fillStyle='#33203a';for(let i=0;i<7;i++)x.fillRect(.14,-.4+i*.24,.1,.025)},{ppu:260}));q.m=dyn(.9,2.8,200,(x,v,c)=>{rr(x,-.1,-1.0,.2,.3+1.75*v,.1);fill(x,c);ell(x,0,-1.0,.32);fill(x,c);ell(x,-.1,-.9,.08);fill(x,'rgba(255,255,255,.5)')});q.m.position.z=.05;q.add(q.m);return q};
const tempCol=v=>{const a=[60,150,190],b=[215,45,35];return`rgb(${a.map((c,i)=>Math.round(lerp(c,b[i],v))).join(',')})`};
function roomE(t0,hot){S({t0,cut:hot,light:hot?['#ffab82',2.25,1.15]:['#eaf6ee',2.6,1.65],back:hot?HOT:COOL,floor:hot?FH:FC,
 build(g,d){d.tb=confT(hot);d.tb.position.z=1.15;g.add(d.tb);d.th=thermo();g.add(d.th);d.q=[wb('?',BC[1],1,.8),wb('?!',BC[2],0,.85),wb('OH...',BC[4],1,1.2)];g.add(...d.q)},
 cam:t=>hot?(t<BF-.1?{p:key([[t0,[.3,3.1,9.6]],[BF,[.25,3.05,8.9]]],t),l:[.2,2.75,0]}:{p:key([[BF,[0,3.6,12.6]],[41,[0,3.5,11.8]]],t),l:[0,3.4,0]}):{p:key([[t0,[0,3.7,13.2]],[42.6,[0,3.5,11.8]]],t),l:[0,3.35,0]},
 upd(t,d,T){nl(fox,wolf,ele,bun,owl);const pp=hot?{}:{pop:T+.7},g_=hot&&t>BF-.1&&t<FL?1:0,v=hot?.92+.05*Math.sin(t*12):lerp(.9,.18,ss(T+.7,T+1.9,t));d.th.visible=t>BF-.05&&(hot||t>T+.35);d.th.position.set(0,5.3+(hot?drop(t,BF):0),-.2);if(d.th.visible)d.th.m.paint(v,tempCol(v));if(!hot)pop(d.tb,t,T+.6);
  const c=hot?0:ss(T+.8,T+1.8,t);
  put(fox,-1.0,0,.35,t,{open:.88,brow:.4,smile:.6+.3*c,lx:.75,turn:.3,tilt:-.03,l:[.14,.15],r:[.2,.4]},{s:.82,...pp});
  put(wolf,1.0,0,.4,t,g_?{open:.95,brow:.1,browIn:.55,smile:-.5,lx:-.8,turn:-.3,tilt:.05*Math.sin(t*5),dy:.05*Math.abs(Math.sin(t*6)),l:[.6,2.35],r:[.6,2.35]}:{open:lerp(1,.8,c),wide:1.08,brow:.75,browIn:lerp(-.2,-.4,c),smile:lerp(-.15,.25,c),lx:lerp(-.6,-.5,c),ly:-.2*c,tilt:lerp(.13,.06,c),ears:-.1,mouth:hot&&t<BF-.8?.18:undefined,l:hot?[.35,.9]:[.2,.3],r:hot?[.5,2.4]:[.35,2.4*c+.3]},{s:.88,...pp});
  const W=(k,q)=>({open:1,wide:lerp(1.12,1,c),brow:.7,browIn:-.1,smile:lerp(-.1,.8,c),lx:q,mouth:hot&&t<BF?.25:undefined,l:[.3,.6],r:[.3,.6]});const pq=hot?{}:{pop:T+.85};
  put(owl,0,.95,-1.0,t,W(1,hot?.5*Math.sin(t*3):-.4),{s:.66,...pq});put(ele,-1.6,.95,-1.2,t,W(2,.7),{s:.62,...pq});put(bun,1.7,.95,-1.2,t,W(3,-.7),{s:.66,...pq});
  d.q.forEach((q,i)=>{const s=[t0+.35,t0+.9,99][i];cyc(q,hot?(t-s)/1.6:0,.8);q.position.set([.62,-.12,1][i],[4.0,3.95,4][i],[1,0,1][i])});if(!hot){cyc(d.q[2],(t-T-1.6)/1.5,.8);d.q[2].position.set(.85,3.95,1)}}})}
roomE(34.3,1);roomE(FL-.15,0);

/* F: two seconds, 42.6-45.85 */
const TS=cap('in 2 seconds.'),TP=cap('their temper');
S({t0:42.6,cut:1,light:['#ffcfa0',2.6,1.35],back:page('#c0392b',x=>{x.fillStyle='rgba(255,190,80,.28)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,3);x.lineTo(20*Math.cos(q),3+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),3+20*Math.sin(q+.157));x.fill()}}),floor:page('#7a2320',x=>{}),
 build(g,d){d.w=grp(card([-.95,-.95,.95,1.3],x=>{rr(x,-.14,.86,.28,.3,.05);fill(x,'#8ea3b0');ell(x,0,0,.92);fill(x,'#33203a');ell(x,0,0,.76);fill(x,'#fffaf0')},{ppu:260}),d.f=dyn(1.6,1.6,240,(x,u,n)=>{x.beginPath();x.moveTo(0,0);x.arc(0,0,.72,Math.PI/2,Math.PI/2-u*2*Math.PI,true);x.closePath();fill(x,'#ffb59a');text(x,n,0,-.03,.8,'Lilita One','#33203a')}));d.f.position.z=.04;g.add(d.w);d.z=zig();g.add(...d.z);d.b=burst('BOOM!','#c0281f',2.0,.5,'#ffe14d');g.add(d.b)},
 cam:t=>{const s=t>TS+.55?.05*Math.exp(-3*(t-TS-.55))*Math.sin(t*50):0;return{p:key([[42.6,[s,3.4,11.8]],[45.85,[s,3.3,10.6]]],t),l:[s,3.2,0]}},
 upd(t,d){nl(wolf);const k=ss(43.6,TS+.5,t),bm=t>TS+.55;const el=clamp((t-43.6)/(TS+.55-43.6))*2;d.w.position.set(0,5.25,.2);d.w.scale.setScalar(1+.05*Math.max(0,Math.sin(t*12))*k);d.f.paint(el/2,String(Math.min(2,Math.floor(el+.02))));
  put(wolf,0,0,.3,t,RAGE(t,bm?1:k*.9,{lx:0,turn:0,shut:!bm,smile:bm?-1:lerp(.3,-1,k),brow:lerp(.3,-.15,k),l:bm?[1.9+.15*Math.sin(t*12),.6]:lerpA([.2,.2],[.45,2.3],k),r:bm?[1.9+.15*Math.sin(t*12+1),.6]:lerpA([.2,.2],[.45,2.3],k)}),{s:.88});puff(d.z,t*1.4,k>.4,0,3.15,.7);
  d.b.visible=bm;d.b.scale.setScalar(Math.max(.01,.95*back((t-TS-.55)/.2)));d.b.position.set(.68,3.95,1);d.b.rotation.z=-.12}});

/* G: calm inside the storm, 45.85-50.x */
const IN=cap('instead of handing');
S({t0:45.85,cut:1,light:['#a9b8e0',1.5,.75],back:page('#2c3654',x=>{const g=x.createLinearGradient(0,0,0,11);g.addColorStop(0,'#46557a');g.addColorStop(1,'#171d33');x.fillStyle=g;x.fillRect(-8,0,16,13);x.strokeStyle='rgba(170,190,230,.10)';for(let i=0;i<26;i++){x.lineWidth=.05+.02*(i%4);x.beginPath();x.ellipse(0,3.0,1.2+i*.2,.8+i*.17,.2,i*.7,i*.7+3.6);x.stroke()}}),floor:page('#262f49',x=>{glow(x,0,2.8,2.4,'255,215,140',.55)}),
 build(g,d){d.gl=dyn(6,7,90,(x,t)=>{glow(x,0,-.5,2.75+.07*Math.sin(t*1.6),'255,170,50',.95);glow(x,0,-.5,1.9,'255,205,110',.6);x.beginPath();x.ellipse(0,-.55,1.55,2.35,0,0,7);x.strokeStyle='rgba(255,215,120,.2)';x.lineWidth=.12;x.stroke()});d.gl.position.set(0,2.8,-.7);d.gl.material.blending=THREE.AdditiveBlending;d.rn=dyn(5.4,7.6,110,(x,t)=>{x.lineWidth=.02;for(let i=0;i<120;i++){const r=rng(i+2),X=r()*7-3.0,u=(t*1.5+r())%1,Y=3.8-u*7.6,X1=X-u*1.6;if(Math.hypot(X1/1.35,(Y+.75)/2.0)<1)continue;x.strokeStyle='rgba(190,210,245,.42)';x.beginPath();x.moveTo(X1,Y);x.lineTo(X1-.09,Y-.38);x.stroke()}});d.rn.position.set(0,3.3,1.9);
  d.lf=[...Array(26)].map((_,i)=>{const m=card([-.13,-.09,.13,.09],x=>{if(i%3){blob(x,[[-.12,0],[0,.08],[.12,0],[0,-.08]],.4);fill(x,['#6d7a99','#8a94ad','#55617f'][i%3])}else{x.fillStyle='#dfe4ee';x.fillRect(-.1,-.07,.2,.14)}},{ppu:160,thick:false,edge:.008});g.add(m);return m});d.wd=['RUDE!','ANGER','BLAME','INSULT'].map((s,i)=>{const c=burst(s,'#e6ebf7',1.6,.32,'#46506e');g.add(c);return c});d.lt=new THREE.PointLight('#ffcf80',15,6,1.1);d.lt.position.set(0,3.4,2.3);d.fl=new THREE.PointLight('#dfe9ff',0,14,1);d.fl.position.set(0,6,2);g.add(d.gl,d.rn,d.lt,d.fl)},
 cam:t=>({p:key([[45.85,[0,3.6,13.0]],[IN,[0,3.2,10.6]]],t),l:key([[45.85,[0,3.25,0]],[IN,[0,2.85,0]]],t)}),
 upd(t,d){nl(fox);d.gl.paint(t);d.rn.paint(t);const f=Math.max(0,Math.sin(t*2.3+1)-.96)*25+Math.max(0,Math.sin(t*3.7)-.97)*25;d.fl.intensity=16*f;
  d.lf.forEach((m,i)=>{const r=rng(i+4),a=t*(1.5+r()*.9)+r()*7,R=1.5+r()*.8;m.position.set(R*Math.cos(a),2.0+r()*3.4+.4*Math.sin(a*.7),Math.abs(R*Math.cos(a))<1.25?Math.min(-.2,R*.7*Math.sin(a)):R*.7*Math.sin(a));m.rotation.set(a*2,a*1.4,a)});
  d.wd.forEach((c,i)=>{const a=t*1.15+i*Math.PI/2;c.position.set(1.65*Math.cos(a),[4.9,4.4,5.4,4.7][i],1.3*Math.sin(a)-.2);c.scale.setScalar(.55);c.rotation.z=.1*Math.sin(t*5+i)});
  put(fox,0,0,.3,t,{open:lerp(.12,.86,ss(47.6,48.1,t)),brow:.38,browIn:-.05,smile:.65,l:[.14,.12],r:[.14,.12],dy:.02*Math.sin(t*1.8)},{s:.84})}});

/* H: the steering wheel, IN-53.3 */
const SO=cap('to someone else.');
S({t0:IN-.1,cut:1,light:['#ffe2b0',2.5,1.4],back:page('#7db4c9',x=>{const g=x.createLinearGradient(0,2,0,10);g.addColorStop(0,'#cfe6df');g.addColorStop(1,'#6aa6c2');x.fillStyle=g;x.fillRect(-8,0,16,13);x.fillStyle='#6d9a5c';x.fillRect(-8,0,16,3.0);poly(x,[[-3.2,0],[3.2,0],[.25,3.0],[-.25,3.0]]);fill(x,'#5b5f6a');for(let i=0;i<5;i++){const y=.3+i*.55,w=.13*(1-y/3.2);poly(x,[[-w,y],[w,y],[w*.8,y+.28],[-w*.8,y+.28]]);fill(x,'#ffe9a8')}}),floor:page('#5b5f6a',x=>{}),
 build(g,d){d.ds=card([-2.4,0,2.4,1.25],x=>{rr(x,-2.4,-.2,4.8,1.4,.3);fill(x,'#33466f');rr(x,-2.4,.95,4.8,.24,.1);fill(x,'#24345a')},{ppu:200});d.ds.position.set(0,0,1.0);d.sw=grp(card([-.98,-.98,.98,.98],x=>{ell(x,0,0,.84);stroke(x,'#231e29',.2);x.beginPath();for(const a of[.5,2.64,4.71]){x.moveTo(0,0);x.lineTo(.78*Math.cos(a),.78*Math.sin(a))}stroke(x,'#3a3344',.15);ell(x,0,0,.3);fill(x,'#d5304a');x.save();x.scale(.85,.85);IC.heart(x);x.restore()},{ppu:260}));g.add(d.ds,d.sw);d.lb=card([-1.35,-.34,1.35,.34],x=>{rr(x,-1.35,-.34,2.7,.68,.14);fill(x,'#fff3d8');text(x,'MY EMOTIONS',0,-.01,.36,'Lilita One','#c0392b')},{ppu:280});g.add(d.lb);d.b=wb('NOPE.',BC[4],0,1.3);g.add(d.b);d.fr=card([-2.3,0,2.3,6.3],x=>{x.beginPath();x.moveTo(-2.15,0);x.lineTo(-1.95,5.6);x.quadraticCurveTo(0,6.3,1.95,5.6);x.lineTo(2.15,0);stroke(x,'#33466f',.24)},{ppu:180});d.fr.position.set(0,.3,-1.5);g.add(d.fr)},
 cam:t=>({p:key([[IN-.1,[0,3.4,12.7]],[53.3,[0,3.3,11.9]]],t),l:[0,2.95,0]}),
 upd(t,d){nl(fox,wolf);const r=ss(IN+.2,IN+1.0,t)*(1-ss(SO+.15,SO+.5,t)),no=ss(SO+.15,SO+.5,t);d.sw.scale.setScalar(.84);d.sw.position.set(-.62,1.22,1.35);d.sw.rotation.z=.16*Math.sin(t*2.2)+.12*r*Math.sin(t*14);d.lb.position.set(-.05,5.3+.04*Math.sin(t*2),.2);d.lb.rotation.z=sway(t,.02);
  put(fox,-.75,.1,.3,t,{open:.88,brow:.4,browIn:.1*no,smile:.7,lx:lerp(.1,.8,Math.max(r,no)),turn:.2*Math.max(r,no),tilt:-.02,l:[.35,1.1],r:[.35,1.1]},{s:.82});
  put(wolf,lerp(1.4,1.12,r)+.12*no,.1,.2,t,{open:.9,brow:lerp(.1,.6,no),browIn:.6*(1-no),smile:lerp(.7,-.3,no),grin:r>.4,lx:-.8,ly:-.5,turn:-.3,l:lerpA([.3,.8],[1.15,.55+.1*Math.sin(t*9)],r),r:[.25,.5]},{s:.82});cyc(d.b,(t-SO-.3)/2.2,.85);d.b.position.set(-.55,3.92,1)}});

/* I: kindness is strength, 53.3-56.25 */
const KW=cap('kindness with weakness.');
const eqn=(a,b,c)=>card([-1.85,-.38,1.85,.38],x=>{rr(x,-1.85,-.38,3.7,.76,.15);fill(x,'#fff3d8');x.font='400 100px "Lilita One"';text(x,a,-1.06,-.01,.27,'Lilita One',c);x.beginPath();x.moveTo(-.2,.08);x.lineTo(.12,.08);x.moveTo(-.2,-.08);x.lineTo(.12,-.08);x.moveTo(.06,.2);x.lineTo(-.14,-.2);stroke(x,'#d5304a',.055);text(x,b,.98,-.01,.26,'Lilita One','#5c5661')},{ppu:280});
S({t0:53.3,cut:1,light:['#ffe6b5',2.7,1.5],back:page('#2f7f78',x=>{x.fillStyle='rgba(255,230,160,.12)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,3.4);x.lineTo(20*Math.cos(q),3.4+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),3.4+20*Math.sin(q+.157));x.fill()}}),floor:page('#23605c',planks('#286863','#205853')),
 build(g,d){d.e=[eqn('KINDNESS','SUBMISSION','#2f8f5a'),eqn('CALMNESS','WEAKNESS','#24485a')];g.add(...d.e);d.bb=card([-1.9,-.62,1.9,.62],x=>{x.fillStyle='#c5ced8';x.fillRect(-1.7,-.05,3.4,.1);for(const s of[-1,1]){x.save();x.translate(s*1.3,-.0);x.scale(2.1,2.1);IC.heart(x);x.restore();x.fillStyle='#8ea3b0';x.fillRect(s*1.7-.06,-.12,.12,.24)}},{ppu:240});g.add(d.bb);d.st=[0,1,2].map(()=>{const s=star();g.add(s);return s})},
 cam:t=>({p:key([[53.3,[0,3.6,12.6]],[56.25,[0,3.5,11.8]]],t),l:[0,3.35,0]}),
 upd(t,d){nl(fox);const k=back((t-54.3)/.5),u=clamp(k);d.bb.position.set(0,lerp(1.35,3.72,k),1.0);d.bb.rotation.z=.02*Math.sin(t*6);d.e.forEach((q,i)=>{const t0=[53.9,KW+.35][i];q.visible=t>t0;q.position.set(lerp(-4,0,clamp(back((t-t0)/.35))),[6.2,5.3][i],.3);q.scale.setScalar(.95)});
  put(fox,0,0,.4,t,{open:.92,brow:.45,smile:.95,grin:u>.8,dy:-.05*(1-u),l:lerpA([.5,.3],[2.35,.35],u),r:lerpA([.5,.3],[2.35,.35],u)},{s:.8});d.st.forEach((s,i)=>{const v=(t-54.75-i*.13)/.7;s.visible=v>0&&v<1;s.position.set([-1.5,1.45,0][i],[4.2,4.1,4.35][i],1.5);s.scale.setScalar(Math.sin(clamp(v)*Math.PI)+.01)})}});

/* J: the boundary, 56.25-63.9 */
const DR=cap('or accept disrespect.'),RK=cap('rock-solid boundaries.');
S({t0:56.25,cut:1,light:['#fff2d8',2.6,1.65],back:OFF,floor:OFL,
 build(g,d){g.add(at(plant(),-2.4,0,-1.1));d.fs=card([-.6,0,.6,1.15],x=>{for(let i=0;i<8;i++){x.fillStyle=['#e8c98a','#d9b36a','#fffaf0'][i%3];rr(x,-.55+(i%3)*.04,i*.14,1.0,.13,.02);x.fill();x.fillStyle='rgba(80,50,20,.25)';x.fillRect(-.5,i*.14,.9,.015)}},{ppu:240});g.add(d.fs);d.b1=grp(burst('WORK ALL WEEKEND!','#c0281f',3.0,.3));d.b2=wb('NO, THANK YOU.',BC[4],0,2.4);d.b3=wb('...FAIR.',BC[3],1,1.5);g.add(d.b1,d.b2,d.b3);
  d.wl=[];const r=rng(8);for(let j=0;j<5;j++)for(let i=0;i<2;i++){const w=.44,c=card([-.24,0,.24,.42],x=>{blob(x,[[-.22,.02],[-.23,.36],[-.05,.41],[.2,.38],[.23,.1],[.18,.01]],.35);fill(x,['#8a93a3','#7a8494','#9aa3b2'][(i+j)%3]);x.beginPath();x.moveTo(-.1,.3);x.lineTo(0,.2);x.lineTo(-.04,.1);stroke(x,'rgba(40,45,60,.35)',.015)},{ppu:260});c.userData=[(i-.5)*w+(j%2)*.08,j*.4,(j*2+i)*.07];g.add(c);d.wl.push(c)}
  d.lb=card([-1.3,-.3,1.3,.3],x=>{rr(x,-1.3,-.3,2.6,.6,.12);fill(x,'#33203a');text(x,'MY BOUNDARY',0,-.01,.33,'Lilita One','#ffd34e')},{ppu:280});g.add(d.lb)},
 cam:t=>({p:t<60.05?key([[56.25,[0,3.5,12.2]],[60.05,[0,3.35,11.2]]],t):key([[60.05,[0,3.3,11.4]],[63.9,[0,3.2,10.4]]],t),l:[0,3.05,0]}),
 upd(t,d){nl(fox,lion);const no=ss(DR-.35,DR,t),cl=ss(RK+.5,RK+1.4,t),X=.98;d.fs.scale.setScalar(.72);d.fs.position.set(lerp(.55,X-.02,no),1.0,1.25);d.fs.rotation.z=.03*Math.sin(t*7)*(1-no);
  put(lion,X,0,.3,t,{mouth:t<57.9?.2+.4*Math.abs(Math.sin(t*9)):undefined,open:lerp(.95,.85,cl),brow:lerp(-.05,.5,cl),browIn:lerp(.7,-.1,cl),smile:lerp(-.7,.45,cl),lx:-.8,turn:-.3,tilt:.04*Math.sin(t*2)+.04*cl,l:[.75,1.0],r:[.45,1.4]},{s:.86});
  put(fox,-1.0,0,.45,t,{open:.9,brow:.42,browIn:-.05,smile:.6,mouth:t>DR&&t<DR+1.0?.15+.25*Math.abs(Math.sin(t*8)):undefined,lx:.8,turn:.3,tilt:-.03,l:[.14,.15],r:lerpA([.2,.3],[1.05,1.55],no)},{s:.82});
  cyc(d.b1,(t-56.5)/2.0,.66);d.b1.position.set(.42,4.4,1);cyc(d.b2,(t-DR+.1)/2.0,.86);d.b2.position.set(-.38,3.98,1.1);cyc(d.b3,(t-RK-.9)/2.6,.8);d.b3.position.set(.72,4.1,1);
  d.wl.forEach(c=>{const[a,y,dl]=c.userData,u=(t-RK+.15-dl)/.28;c.visible=u>0;c.position.set(a-.04,y+(1-clamp(u))*2.4,1.75);c.rotation.z=0});d.lb.visible=t>RK+.55;d.lb.position.set(0,5.35,.4);d.lb.scale.setScalar(Math.max(.01,back((t-RK-.55)/.3)))}});

/* K: drop the rope and walk away, 63.9-70.6 */
const DN=cap('deny them'),DG=cap('to drag you into');
S({t0:63.9,cut:1,light:['#ffb890',2.35,1.15],back:HOT,floor:FH,
 build(g,d){d.rp=dyn(4.4,2.2,190,(x,x0,y0,x1,y1,sg)=>{const P=u=>[lerp(x0,x1,u),lerp(y0,y1,u)-sg*4*u*(1-u)];x.beginPath();for(let i=0;i<=40;i++){const p=P(i/40);i?x.lineTo(...p):x.moveTo(...p)}stroke(x,'#5b3822',.15);x.beginPath();for(let i=0;i<=40;i++){const p=P(i/40);i?x.lineTo(...p):x.moveTo(...p)}stroke(x,'#d9b36a',.1);for(let i=1;i<40;i+=1){const[a,b]=P(i/40);x.beginPath();x.moveTo(a-.02,b-.04);x.lineTo(a+.02,b+.04);stroke(x,'#a5803f',.018)}});d.rp.position.set(0,1.55,1.4);g.add(d.rp);d.tg=card([-1.05,-.32,1.05,.32],x=>{rr(x,-1.05,-.32,2.1,.64,.12);fill(x,'#c0281f');text(x,'PETTY FIGHT',0,-.01,.32,'Lilita One','#ffe14d')},{ppu:280});g.add(d.tg);d.z=zig();g.add(...d.z);d.b=burst('COME ON!','#c0281f',2.0,.4);g.add(d.b)},
 cam:t=>({p:key([[63.9,[0,3.4,11.9]],[DN+1.2,[0,3.25,11.0]]],t),l:[0,3.0,0]}),
 upd(t,d){const p=ss(DG-.2,DG+.2,t)*(1-ss(DN,DN+.05,t)),fl=ss(DN+.1,DN+.5,t);wolf.legs[0].rotation.z=.25;wolf.legs[1].rotation.z=-.1;nl(fox);const tw=.06*p*Math.sin(t*9);
  put(wolf,1.0+tw+.12*fl,-.0,.4,t,fl>0?{open:1,wide:1.12,brow:.8,browIn:-.2,smile:-.4,mouth:.4*(1-ss(DN+.8,DN+1.1,t)),lx:-.6,lean:-.32*Math.sin(clamp((t-DN-.1)/.9)*Math.PI)-.04,l:[1.7,.5],r:[1.7,.5]}:RAGE(t,1,{shut:1,lean:-.12-.03*Math.sin(t*9),l:[1.0,.7],r:[.8,1.2]}),{s:.86});if(fl>0)wolf.root.rotation.z=0;
  put(fox,-1.0+tw*.3,0,.45,t,{open:.88,brow:.42,smile:.5+.3*fl,lx:.75*(1-fl),turn:.3*(1-fl),l:[.14,.15],r:lerpA([.95,.75],[.9,.9],fl)},{s:.82});
  const y1=.05;d.rp.paint(lerp(-.42,-.3,fl),lerp(.02,-1.3,fl),lerp(.52,.75,fl)+tw,lerp(.05,-.4,fl),lerp(.16-.1*p,.25,fl));d.tg.position.set(.05+tw,2.2-.0,1.6);d.tg.position.y=lerp(5.35,.55,fl*fl);d.tg.rotation.z=.05*Math.sin(t*9)*p+.1*fl;d.tg.scale.setScalar(lerp(1.15,.8,fl));puff(d.z,t,!fl,1.0,3.25,.8);cyc(d.b,(t-64.4)/2.2,.78);d.b.position.set(.75,4.2,1);d.b.rotation.z=.04*Math.sin(t*20)}});
S({t0:DN+1.2,cut:1,light:['#ffd99a',2.8,1.5],back:page('#c98a55',x=>{const g=x.createLinearGradient(0,0,0,11);g.addColorStop(0,'#b5703f');g.addColorStop(1,'#efbf7a');x.fillStyle=g;x.fillRect(-8,0,16,13);x.fillStyle='rgba(255,240,190,.2)';for(let i=0;i<5;i++){poly(x,[[-3+i*1.5,12],[-2.3+i*1.5,12],[-4+i*1.8,0],[-5+i*1.8,0]]);x.fill()}x.fillStyle='#6b3a22';x.fillRect(-8,0,16,1.5);rr(x,.35,.0,2.3,4.7,.05);fill(x,'#5b2a22');x.fillStyle='#7a2a30';x.fillRect(.55,0,1.9,4.5);glow(x,1.5,2.4,1.6,'255,90,60',.4);x.fillStyle='#e6b84c';x.fillRect(.95,4.85,1.1,.3)}),floor:page('#a8683c',x=>{poly(x,[[-2.6,0],[1.0,0],[.6,12],[-1.6,12]]);fill(x,'#b5383f')}),
 build(g,d){d.gl=dyn(6,7,80,x=>glow(x,0,0,2.8,'255,225,150',.55));d.gl.position.set(-.5,3,-.6);d.gl.material.blending=THREE.AdditiveBlending;d.gl.paint();g.add(d.gl);d.c=grp(card([-1.85,-.72,1.85,.72],x=>{rr(x,-1.85,-.72,3.7,1.44,.16);fill(x,'#fff3d8');text(x,'SELF-CONTROL',0,.28,.5,'Lilita One','#2f8f5a');text(x,'IS REAL STRENGTH',0,-.3,.38,'Lilita One','#33203a')},{ppu:280}));g.add(d.c)},
 cam:t=>({p:key([[DN+1.2,[0,3.3,12.6]],[70.8,[0,3.35,11.6]]],t),l:[0,3.2,0]}),
 upd(t,d,T){const w=(t-T)/(70.8-T),st=Math.sin(t*8.5);fox.legs[0].rotation.z=st*.22;fox.legs[1].rotation.z=-st*.22;nl(wolf);put(fox,lerp(.1,-.55,w),0,lerp(.2,1.7,w),t,{dy:.05*Math.abs(st),lean:.02*st,open:.9,brow:.42,smile:.9,tilt:.02*st,l:[.2+.12*st,.35],r:[.2-.12*st,.35]},{s:.84});
  put(wolf,1.42,.15,-1.6,t,{open:1,wide:1.08,brow:.75,browIn:-.2,smile:-.25,lx:-.8,tilt:.12,l:[.3,.5],r:[.5,2.4]},{s:.62});d.c.position.set(0,5.55+drop(t,L.l7.t+4.75),.3);d.c.rotation.z=sway(t,.01)}});

/* D: next chapter + subscribe, 22-29 */
const talk=t=>{for(const k of['a6','a7']){const l=L[k];if(l&&t>=l.t&&t<l.t+l.d){const i=(t-l.t)*24;return lerp(l.env[Math.floor(i)]||0,l.env[Math.floor(i)+1]||0,i%1)}}return 0};
const PRESS=25.75;
const Z=48.6;S({t0:22.0+Z,light:['#ffeccc',2.6,1.6],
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
const TAG=[[0,3.3,'CHAPTER 8','HABIT 5: KILL THEM WITH KINDNESS',1640]];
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
