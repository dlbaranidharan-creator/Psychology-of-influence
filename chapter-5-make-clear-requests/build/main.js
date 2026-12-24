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
const fox=makeChar('expert',2),wolf=makeChar('wolf',1),gold=makeChar('gold',4),lion=makeChar('lion',5),bun=makeChar('bun',5),bear=makeChar('bear',7),holder={};
for(const c of[fox,wolf,gold,lion,bun,bear]){const g=grp(c.root);holder[c.id]=g;sc.add(g);g.visible=false}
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
const desk=(c='#c98a50')=>card([-1.0,0,1.0,1.5],x=>{x.fillStyle='#e9eef2';x.fillRect(-.95,0,1.9,1.2);x.fillStyle='#cfd8df';x.fillRect(-.8,.15,.7,.85);x.fillRect(.1,.15,.7,.85);x.fillStyle=c;x.fillRect(-1.0,1.14,2.0,.12);rr(x,-.42,1.2,.84,.3,.03);fill(x,'#39566a')},{ppu:200});
const star=()=>{const c=card([-.3,-.3,.3,.3],x=>{x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?.055:.3;x.lineTo(r*Math.cos(a),r*Math.sin(a))}x.closePath();fill(x,'#fffbe0')},{edge:0,thick:false,grainA:0,shadow:false});c.material=new THREE.MeshBasicMaterial({map:c.material.map,alphaTest:.4});return c};
const grpI=x=>{person(x,-.17,-.02,.6,'#e8863c');person(x,.17,-.02,.6,'#7a4a9a');person(x,0,-.05,.75,'#24485a')};
const board=(n,w,tc,sz=.5)=>card([-1.95,-1.55,1.95,0],x=>{rr(x,-1.95,-1.55,3.9,1.55,.14);fill(x,'#fff3d8');rr(x,-.62,-.56,1.24,.42,.1);fill(x,'#33203a');text(x,n,0,-.36,.3,'Lilita One','#ffd34e');text(x,w,0,-1.03,sz,'Lilita One',tc)},{ppu:260});
const OFF=page('#cfe3ea',x=>{x.fillStyle='#c4dbe3';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);for(let i=-3;i<4;i++){const X=i*2.3;x.fillStyle='#9fd3ec';x.fillRect(X-.95,1.9,1.9,5.2);const r=rng(i+40);for(let k=0;k<4;k++){const h=.8+r()*2.6;x.fillStyle=['#7fb0c9','#6d9fba','#8bbcd2'][k%3];x.fillRect(X-.93+k*.47,1.9,.43,h);x.fillStyle='rgba(255,255,255,.5)';for(let a=0;a<h/.3-1;a++)for(const q of[.07,.24])x.fillRect(X-.93+k*.47+q,2.03+a*.3,.09,.13)}ell(x,X+.2,6.2,.45,.14);fill(x,'rgba(255,255,255,.75)');x.strokeStyle='#fff';x.lineWidth=.12;x.strokeRect(X-.95,1.9,1.9,5.2);x.fillStyle='#fff';x.fillRect(X-.03,1.9,.06,5.2)}x.fillStyle='#3f6478';x.fillRect(-8,0,16,1.1);x.fillStyle='#fff';x.fillRect(-8,1.1,16,.1)});
const OFL=page('#8ea6b2',x=>{x.fillStyle='#869eaa';for(let i=-8;i<8;i++)for(let j=0;j<13;j++)if((i+j)%2)x.fillRect(i,j,1,1)});
const plant=()=>card([-.5,0,.5,1.9],x=>{for(let i=-3;i<4;i++){const a=i*.32;x.beginPath();x.moveTo(0,.6);x.quadraticCurveTo(.5*Math.sin(a),1.2,1.0*Math.sin(a)*.5,.6+1.2*Math.cos(a*.8));stroke(x,i%2?'#3f8f5a':'#57ab70',.13)}poly(x,[[-.3,.65],[.3,.65],[.22,0],[-.22,0]]);fill(x,'#e8863c')});
const lerpA=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
const at0=k=>L[k].t;
const waterI=x=>{poly(x,[[-.16,.22],[.16,.22],[.11,-.22],[-.11,-.22]]);fill(x,'#e4f5fc');poly(x,[[-.145,.08],[.145,.08],[.105,-.2],[-.105,-.2]]);fill(x,'#4fb3e8');ell(x,0,.08,.145,.03);fill(x,'#9bdcf7')};
const filmI=x=>{rr(x,-.24,-.18,.48,.28,.03);fill(x,'#2b2730');poly(x,[[-.05,.03],[-.05,-.13],[.1,-.05]]);fill(x,'#ffd34e');x.save();x.translate(-.24,.11);x.rotate(.2);rr(x,0,0,.48,.09,.02);fill(x,'#2b2730');for(let i=0;i<4;i++){poly(x,[[.04+i*.12,0],[.09+i*.12,0],[.13+i*.12,.09],[.08+i*.12,.09]]);fill(x,'#fff')}x.restore()};
const mailI=x=>{rr(x,-.25,-.17,.5,.35,.03);fill(x,'#fff');stroke(x,'#c0601c',.03);x.beginPath();x.moveTo(-.24,.16);x.lineTo(0,-.03);x.lineTo(.24,.16);stroke(x,'#c0601c',.03)};
const callI=x=>{x.save();x.rotate(.7);x.beginPath();x.arc(0,-.12,.2,.25,Math.PI-.25);stroke(x,'#2f8f86',.1);rr(x,-.27,-.15,.16,.13,.04);fill(x,'#2f8f86');rr(x,.11,-.15,.16,.13,.04);fill(x,'#2f8f86');x.restore()};
const chatI=x=>{rr(x,-.24,-.1,.48,.3,.09);fill(x,'#2f8f86');poly(x,[[-.12,-.08],[.02,-.08],[-.14,-.23]]);fill(x,'#2f8f86');for(const g of[-1,0,1]){ell(x,g*.12,.05,.035);fill(x,'#fff')}};
const checkI=x=>{x.beginPath();x.moveTo(-.17,.02);x.lineTo(-.04,-.13);x.lineTo(.2,.18);stroke(x,'#2f8f5a',.09)};
Object.assign(IC,{water:waterI,film:filmI,mail:mailI,call:callI,chat:chatI,grp:grpI,check:checkI});
const disc=k=>card([-.52,-.52,.52,.52],x=>{ell(x,0,0,.5);fill(x,'#fff3d8');x.save();x.scale(1.35,1.35);IC[k](x);x.restore()},{ppu:260});
const weakB=(w=2.35)=>card([-w/2,-.5,w/2,.36],x=>{rr(x,-w/2,-.28,w,.64,.24);fill(x,'#dfe0e4');poly(x,[[-.5,-.26],[-.2,-.26],[-.5,-.5]]);fill(x,'#dfe0e4');text(x,'COULD YOU...?',0,.04,.32,'Lilita One','#868a96')},{ppu:240});
const strongB=s=>card([-1.45,-.78,1.45,.62],x=>{rr(x,-1.45,-.5,2.9,1.12,.2);fill(x,'#fffaf0');poly(x,[[-.8,-.46],[-.45,-.46],[-.8,-.78]]);fill(x,'#fffaf0');text(x,'PLEASE',0,.3,.46,'Lilita One','#2f8f5a');text(x,s,0,-.2,s.length>13?.31:.36,'Lilita One','#33203a')},{ppu:260});
const drops=g=>[0,1,2].map(()=>{const c=card([-.09,-.14,.09,.14],x=>{blob(x,[[0,.13],[.08,-.05],[0,-.12],[-.08,-.05]],.4);fill(x,'#8fd8ff')},{ppu:260,edge:.015});g.add(c);return c});
const sweat=(ds,t,on,X,Y,Z_)=>ds.forEach((s,i)=>{const u=(t*1.25+i/3)%1,q=i%2?1:-1;s.visible=!!on;s.position.set(X+q*(.62+.25*u),Y+.25*Math.sin(u*Math.PI)-u*.35,Z_);s.scale.setScalar(1.1*Math.sin(u*Math.PI)+.01)});
const lap=c=>card([-.42,0,.42,.6],x=>{rr(x,-.4,0,.8,.56,.05);fill(x,c);ell(x,0,.29,.08);fill(x,'rgba(255,255,255,.6)')},{ppu:240});
const room=(a,b,s)=>page(a,x=>{x.fillStyle=b;for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);x.fillStyle=s;x.fillRect(-8,0,16,1.3);x.fillStyle='rgba(255,255,255,.55)';x.fillRect(-8,1.3,16,.07)});
// boss desk: rabbit left, lion behind desk at right
const bossDesk=()=>card([-1.25,0,1.25,1.3],x=>{x.fillStyle='#7a4526';x.fillRect(-1.12,0,2.24,1.15);x.fillStyle='#64371d';x.fillRect(-1.0,.15,.9,.85);x.fillRect(.1,.15,.9,.85);x.fillStyle='#b9743f';rr(x,-1.25,1.1,2.5,.2,.06);x.fill();rr(x,-.45,.5,.9,.32,.04);fill(x,'#f0c14b');text(x,'BOSS',0,.655,.24,'Lilita One','#4a2716')},{ppu:260});
const papers=()=>card([-.36,0,.36,.3],x=>{for(let i=0;i<5;i++){x.fillStyle=i%2?'#fffaf0':'#e6ddc8';x.fillRect(-.33+(i%3)*.02,i*.055,.62,.05)}},{ppu:260});

/* A: the nervous rabbit, 0-10.8 */
const WK=cap('as weak questions.')+.35,CLR=cap('Make a clear,'),FAV=cap('Asking for favors.');
S({t0:-9,light:['#fff2dc',2.55,1.65],back:OFF,floor:OFL,
 build(g,d){d.dk=at(bossDesk(),.85,0,.75);d.pa=at(papers(),1.55,1.3,.8);g.add(d.dk,d.pa,at(plant(),-2.3,0,-1.1));d.sw=drops(g);
  d.um=[wb('UM...',BC[1],0,1.15),wb('ER...',BC[2],0,1.1)];g.add(...d.um);
  d.th=grp(card([-.95,-.72,.95,.62],x=>{for(const[a,b,r]of[[-.5,.05,.4],[0,.2,.42],[.5,.05,.4],[-.2,-.12,.38],[.25,-.12,.38]]){ell(x,a,b,r);fill(x,'#fffaf0')}ell(x,-.35,-.6,.09);fill(x,'#fffaf0');x.save();x.translate(-.42,.05);x.scale(1.15,1.15);grpI(x);x.restore();text(x,'?',.32,.05,.62,'Lilita One','#b22f28')},{ppu:260}));g.add(d.th);
  d.sg=grp(d.b1=board('STEP 3','WEAK QUESTIONS','#5c5661',.45),d.b2=board('STEP 3','CLEAR REQUESTS','#2f8f5a',.45),d.x=at(card([-1.7,-.07,1.7,.07],x=>{rr(x,-1.7,-.055,3.4,.11,.05);fill(x,'#d5304a')},{edge:.015}),0,-1.05,.06));rope(d.sg,1.5);g.add(d.sg)},
 cam:t=>t<FAV-.1?{p:key([[0,[0,3.6,13.4]],[FAV-.1,[0,3.4,12.0]]],t),l:[0,3.05,0]}:t<4.45?{p:key([[FAV-.1,[-.45,3.1,9.3]],[4.45,[-.45,3.05,8.7]]],t),l:[-.45,2.8,.6]}:{p:key([[4.45,[0,3.5,12.6]],[10.8,[0,3.45,12.1]]],t),l:[0,3.35,0]},
 upd(t,d){const x=key([[0,[-3.1]],[1.2,[-1.75]],[1.6,[-1.75]],[2.1,[-1.05]],[2.35,[-1.05]],[2.8,[-1.4]],[3.1,[-1.05]]],t)[0],wk=(t<1.2)||(t>1.6&&t<2.1)||(t>2.35&&t<3.1),st=Math.sin(t*13),cf=ss(CLR,CLR+.8,t);
  bun.legs[0].rotation.z=wk?st*.25:0;bun.legs[1].rotation.z=wk?-st*.25:0;const nv=1-cf;
  put(bun,x,0,1.0,t,{dy:wk?.05*Math.abs(st):0,shake:nv,open:lerp(1,.95,cf),wide:1+.1*nv,brow:lerp(.75,.45,cf),browIn:-.55*nv,smile:lerp(-.55,.9,cf),mouth:t>2.1&&t<4.4?.12+.12*Math.abs(Math.sin(t*7)):undefined,lx:nv>.5?(Math.sin(t*2.3)>.2?-.8:.9):.8,ly:-.35*nv,turn:.3,tilt:.05*nv*Math.sin(t*3),ears:.3*nv,l:lerpA([.45,2.2],[.25,.4],cf),r:lerpA([.45,2.2],[.7,1.5],cf)},{s:.78});
  sweat(d.sw,t,nv>.5&&t>.9,x,3.0,1.5);
  put(lion,.95,.4,.15,t,{open:lerp(.72,.9,cf),brow:lerp(.0,.4,cf),smile:lerp(.05,.8,cf),lx:t<2.2?.2:-.8,ly:t<2.2?-.9:-.1,turn:t<2.2?0:-.3,l:[.3,1.1],r:t<2.2?[.3,1.1+.15*Math.sin(t*5)]:[.3,1.1]},{s:.84});
  cyc(d.um[0],(t-2.15)/.95,.9);d.um[0].position.set(-.85,3.95,1.3);cyc(d.um[1],0,.9);
  d.th.visible=t>FAV&&t<4.45;d.th.position.set(-.25,4.12+.03*Math.sin(t*4),1.1);d.th.scale.setScalar(Math.max(.01,.66*back((t-FAV)/.3)));
  d.sg.visible=t>=4.45;d.sg.position.y=6.55+drop(t,4.5);const f=ss(CLR,CLR+.45,t);d.sg.rotation.z=sway(t,.012,1.6);d.sg.scale.x=Math.max(.02,Math.abs(Math.cos(f*Math.PI)));d.b1.visible=f<.5;d.b2.visible=f>=.5;d.x.visible=t>=WK&&f<.5;d.x.scale.x=Math.max(.01,ss(WK,WK+.3,t))}});

/* B0: everyone hesitates, 10.8-13.4 */
S({t0:10.8,cut:1,light:['#dfe6ee',2.2,1.6],back:room('#8d9aa8','#8593a2','#5f6d7c'),floor:page('#6d7886',x=>{}),
 build(g,d){d.b=[wb('UM...',BC[1],0,1.15),wb('SORRY...',BC[2],1,1.5),wb('IF YOU CAN...',BC[4],0,2.1),wb('MAYBE...?',BC[0],1,1.6)];g.add(...d.b,at(card([-2.6,0,2.6,1.4],x=>{x.fillStyle='#4f5c6b';x.fillRect(-2.6,0,5.2,1.4);x.fillStyle='#9aa8b6';x.fillRect(-2.6,1.26,5.2,.14)},{ppu:200}),0,0,-.8));d.s1=drops(g);d.s2=drops(g)},
 cam:t=>({p:key([[10.8,[0,3.6,13.0]],[13.4,[0,3.5,12.2]]],t),l:[0,3.5,0]}),
 upd(t,d){const P=[[bear,-.9,1.35,-1.0,.8,1],[gold,.95,1.35,-1.0,.78,-1],[bun,-.78,0,1.1,.66,1],[fox,.8,0,1.1,.68,-1]];
  P.forEach(([c,X,Y,Z_,s,q],i)=>{c.legs.forEach(l=>l.rotation.z=0);put(c,X,Y,Z_,t,{shake:.7,smile:-.45,brow:.6,browIn:-.55,open:.92,lx:q*(Math.sin(t*2+i)>0?.8:-.7),ly:-.4,tilt:.05*Math.sin(t*2.4+i),mouth:Math.sin(t*6+i*1.7)>.4?.18:undefined,ears:.12,l:i%2?[.4,2.2]:[.2,.4],r:i%2?[.2,.4]:[.45,2.3]},{s})});
  const B=[[-1.0,4.95],[1.0,4.75],[-.7,5.75],[.85,5.55]];d.b.forEach((b,i)=>{cyc(b,(t-10.95-i*.38)/1.5,.78);b.position.set(B[i][0]+.02*Math.sin(t*23+i),B[i][1],.3);b.rotation.z=.05*Math.sin(t*9+i)});
  sweat(d.s1,t,1,-.78,2.45,1.7);sweat(d.s2,t,1,.95,4.1,-.3)}});

/* vignettes: the same four favours, weak then clear */
const mon=()=>card([-.75,0,.75,1.1],x=>{x.fillStyle='#8ea3b0';x.fillRect(-.12,0,.24,.2);rr(x,-.35,0,.7,.07,.03);fill(x,'#8ea3b0');rr(x,-.75,.16,1.5,.94,.06);fill(x,'#2b2730');rr(x,-.68,.23,1.36,.8,.03);fill(x,'#45c0e0');for(const[X,w,c]of[[-.6,.4,'#ffd34e'],[-.15,.5,'#e5485d'],[.4,.22,'#7be0a0']]){x.fillStyle=c;x.fillRect(X,.3,w,.13)}poly(x,[[-.1,.58],[-.1,.92],[.2,.75]]);fill(x,'#fff')},{ppu:260});
const cooler=()=>card([-.45,0,.45,2.5],x=>{rr(x,-.36,0,.72,1.5,.06);fill(x,'#eef3f6');rr(x,-.22,.85,.44,.4,.04);fill(x,'#b9c9d3');x.fillStyle='#4fb3e8';x.fillRect(-.12,1.08,.08,.1);x.fillStyle='#e5485d';x.fillRect(.04,1.08,.08,.1);rr(x,-.32,1.55,.64,.85,.16);fill(x,'#8fd3f4');rr(x,-.32,1.55,.64,.5,.12);fill(x,'#4fb3e8')},{ppu:220});
const RC={bun:[['#b9a7c9','#af9cc0','#7d6a92'],['#f6cf8e','#f3c67c','#c0743c']],fox:[['#a5a9b8','#9b9fb0','#666b80'],['#f7b98a','#f4ae7a','#a85a38']],gold:[['#9fb2ac','#94a9a2','#647b74'],['#a9d9b4','#9cd0a8','#3f8f6a']],bear:[['#a3a2aa','#99989f','#66656e'],['#f3d27a','#efca68','#a8742c']]};
function V(t0,t1,c,gi,ic,strong,words,o={}){const RC_=RC[c.id=='expert'?'fox':c.id][strong?1:0],T0=o.say||t0+.15,ok=T0+(strong?1.15:9);
 S({t0,cut:1,light:strong?['#fff0c8',2.85,1.75]:['#dbe4f0',2.15,1.5],back:room(...RC_),floor:page(RC_[2],planks('rgba(255,255,255,.08)','rgba(0,0,0,.06)')),
 build(g,d){d.q=G_(gi,1.0,-.1,.82);g.add(d.q);if(ic=='water'){g.add(at(cooler(),2.05,0,-.9))}else{const k=at(desk(strong?'#e8863c':'#8a8f9c'),1.15,0,.6);k.scale.set(.85,.85,1);g.add(k)}
  if(ic=='film')g.add(at(mon(),1.2,1.06,.7));if(ic=='mail'||ic=='chat')g.add(at(lap('#c7d0d8'),1.2,1.06,.7));if(ic=='call')g.add(at(card([-.35,0,.35,.4],x=>{rr(x,-.32,0,.64,.24,.06);fill(x,'#c0392b');rr(x,-.35,.24,.7,.13,.06);fill(x,'#8e2a20');for(let i=0;i<3;i++){ell(x,-.12+i*.12,.12,.035);fill(x,'#fff3d8')}},{ppu:260}),1.2,1.06,.7));
  d.b=strong?strongB(words):weakB();d.i1=disc(ic);g.add(d.b,d.i1);if(o.ic2){d.i2=disc(o.ic2);g.add(d.i2)}
  d.sw=drops(g);d.r=strong?ib('check',1):wb('HMM?',BC[1],1,1.15);g.add(d.r);d.st=[0,1,2].map(()=>{const s=star();g.add(s);return s})},
 cam:t=>({p:key([[t0,[0,3.45,12.3]],[t1,[0,3.35,strong?11.2:11.7]]],t),l:[0,3.25,0]}),
 upd(t,d){const u=t-t0,sp=t>T0&&t<(o.end||t1-.25),m=sp?.15+.45*Math.abs(Math.sin(t*(strong?9:11))):0;c.legs.forEach(l=>l.rotation.z=0);
  const lean=ss(ok-.1,ok+.3,t);
  put(c,-.92,0,.7,t,strong?{talk:m*.8,open:.9,brow:.45,browIn:.05,smile:.95,lx:.8,ly:.05,turn:.35,tilt:-.03,l:[.2,.35],r:lerpA([.5,2.2],[1.05,.75],ss(T0+.1,T0+.5,t))}
   :{mouth:m*.45,shake:.6,open:.9,brow:.65,browIn:-.6,smile:-.5,lx:Math.sin(t*3.1)>.1?.8:-.7,ly:-.5,turn:.15,tilt:.07*Math.sin(t*3),lean:.03,ears:.15,dy:-.04,l:[.45,2.2],r:[.45,2.2+.12*Math.sin(t*9)]},{s:strong?.82:.77});
  sweat(d.sw,t,!strong,-.92,3.0,1.3);
  const k=back((t-T0)/.28);d.b.visible=t>T0;d.b.scale.setScalar(Math.max(.01,k)*(strong?1:.86+.02*Math.sin(t*15)));d.b.position.set(strong?-.12:-.5+.025*Math.sin(t*21),strong?4.5:4.15,1.0);d.b.rotation.z=strong?sway(t,.012):.05*Math.sin(t*7);
  const sw=o.sw&&t>=o.sw,ii=(D,on,t2)=>{D.visible=on&&t>t2;if(!D.visible)return;const q=back((t-t2)/.3);D.position.set(strong?.0:.55+.03*Math.sin(t*17),strong?5.62:5.2+.03*Math.sin(t*13),.8);D.rotation.z=strong?0:.12*Math.sin(t*6);D.scale.setScalar(Math.max(.01,q)*(strong?.85:.95))};ii(d.i1,!sw,T0+.35);if(d.i2)ii(d.i2,sw,o.sw);
  d.r.visible=t>(strong?ok:T0+.85);d.r.scale.setScalar(Math.max(.01,.8*back((t-(strong?ok:T0+.85))/.28)));d.r.position.set(strong?1.0:.98,strong?3.62:3.72,1.1);
  d.q.rotation.z=strong?.03*Math.sin(t*4):.06+.02*Math.sin(t*2);d.q.position.y=(ic=='film'?.5:0)+(strong&&t>ok?.09*Math.abs(Math.sin((t-ok)*8)):0);d.q.flap(strong&&t>ok&&Math.sin(t*14)>0);
  d.st.forEach((s,i)=>{const v=(t-T0-.35-i*.13)/.6;s.visible=!!strong&&v>0&&v<1;s.position.set([-1.45,1.35,.7][i],[5.0,4.9,5.9][i],1.6);s.scale.setScalar(Math.sin(clamp(v)*Math.PI)+.01);s.rotation.z=t*1.4})}})}
V(13.4,15.5,bun,6,'water',0,'',{say:13.55,end:15.4});
V(15.5,17.45,fox,3,'film',0,'',{say:15.65,end:17.35});
V(17.45,19.55,gold,4,'mail',0,'',{say:17.6,end:19.4});
V(19.55,22.55,bear,5,'call',0,'',{say:19.7,end:22.3,ic2:'grp',sw:cap('or talk to them for me?')});

/* C: maybe later, 22.55-27.2 */
const INV=cap('and invites');
S({t0:22.55,cut:1,light:['#e3e6ee',2.2,1.5],back:room('#8794a6','#7f8c9f','#566377'),floor:page('#66718a',x=>{}),
 build(g,d){g.add(at(bossDesk(),.85,0,.75));d.w=weakB(2.5);d.sw=drops(g);g.add(d.w);
  d.n=[['MAYBE LATER','#ffe27a'],['TOMORROW?','#ffb3c1'],["WE'LL SEE",'#b5ead7'],['SOMEDAY','#c7ceff'],['LATER...','#ffd6a5']].map(([s,c],i)=>{const q=card([-.72,-.55,.72,.55],x=>{x.fillStyle=c;x.fillRect(-.72,-.55,1.44,1.1);x.fillStyle='rgba(0,0,0,.08)';x.fillRect(-.72,.33,1.44,.22);const w=s.split(' ');w.length>1?w.forEach((v,k)=>text(x,v,0,.12-k*.38,.36,'Lilita One','#4a3b52')):text(x,s,0,-.08,s.length>8?.215:.3,'Lilita One','#4a3b52')},{ppu:260});g.add(q);return q});
  d.pt=[...Array(60)].map((_,i)=>{const r=rng(i+9),m=new THREE.Mesh(new THREE.PlaneGeometry(.07,.07),new THREE.MeshLambertMaterial({color:['#dfe0e4','#aeb3c0','#c8ccd6'][i%3],side:2}));m.userData=[r()*2.4-1.2,r()*.6-.3,r()*6,r()];g.add(m);return m})},
 cam:t=>({p:key([[22.55,[0,3.55,12.6]],[27.4,[0,3.45,11.7]]],t),l:[0,3.35,0]}),
 upd(t,d){const dr=ss(INV,INV+1.2,t),yw=ss(INV,INV+.4,t)*(1-ss(INV+1.5,INV+1.9,t));
  put(bun,-1.0,0,1.0,t,{shake:.6*(1-dr),mouth:t<24?.25*Math.abs(Math.sin(t*9)):undefined,open:lerp(.95,.6,dr),brow:lerp(.7,.2,dr),browIn:-.6,smile:-.6-.3*dr,lx:.8,ly:lerp(.1,-.8,dr),turn:.25,tilt:.08*dr,ears:.15+.45*dr,dy:-.05*dr,l:lerpA([.45,2.2],[.1,.1],dr),r:lerpA([.45,2.2],[.1,.1],dr)},{s:.78});
  sweat(d.sw,t,t<INV,-1.0,3.0,1.5);
  put(lion,.95,.4,.15,t,{open:lerp(.62,.25,yw),brow:.1+.3*yw,smile:0,mouth:yw*.75,lx:-.3,ly:.3,tilt:.06+.05*yw,l:[.3,1.1],r:lerpA([.4,2.1],[.6,2.5],yw)},{s:.84});
  const D=INV-.35,v=back((t-22.9)/.3)*(1-ss(D,D+.4,t));d.w.visible=t>22.9&&v>.01;d.w.scale.setScalar(Math.max(.01,v)*.92);d.w.position.set(-.45+.025*Math.sin(t*21),4.35,1.0);d.w.rotation.z=.05*Math.sin(t*7);
  d.pt.forEach(p=>{const[a,b,q,r]=p.userData,u=(t-D-.1-r*.25)/(.9+r*.6);p.visible=u>0&&u<1;p.position.set(-.45+a+.3*u*Math.sin(q),4.35+b-u*u*1.2,1.05);p.rotation.set(t*3+q,t*2,q);p.scale.setScalar(Math.max(.01,1-u))});
  const NP=[[0,4.98],[-.78,5.98],[.78,5.92],[-1.05,4.02],[1.0,4.12]];d.n.forEach((q,i)=>{const t0=cap('a \u201cmaybe later.\u201d')-.05+i*.22,u=(t-t0)/.22;q.visible=u>0;const s=u<1?lerp(2.2,1,clamp(u)):1;q.scale.setScalar(s*(i?.76:1.12));q.position.set(...NP[i],i?.8+.03*i:.75);q.rotation.z=[.05,-.12,.1,.09,-.08][i]+.01*Math.sin(t*2+i)})}});

/* D: lead with please, 27.2-32.3 */
const OPW=cap('the opening word.'),LEAD=cap('Lead with \u201cplease,\u201d'),TASK=cap('and state the task clearly.');
S({t0:27.2,light:['#fff0cd',2.8,1.75],back:OFF,floor:OFL,
 build(g,d){g.add(at(bossDesk(),.85,0,.75),at(plant(),-2.3,0,-1.1));
  const tile=(s,bg,c,w,h=.95,z=.6)=>card([-w/2,-h/2,w/2,h/2],x=>{rr(x,-w/2,-h/2,w,h,.14);fill(x,bg);text(x,s,0,-.02,z,'Lilita One',c)},{ppu:280});
  d.a=tile('COULD YOU','#c9ccd4','#7b8090',3.1);d.p=tile('PLEASE','#2f8f5a','#fff',3.1,.95,.72);d.k=tile('+ THE CLEAR TASK','#fff3d8','#33203a',3.3,.8,.38);d.t=grp(d.a,d.p);g.add(d.t,d.k);d.st=[0,1,2,3].map(()=>{const s=star();g.add(s);return s})},
 cam:t=>({p:key([[27.2,[0,3.6,13.2]],[28.4,[0,3.5,12.5]],[32.3,[0,3.45,11.9]]],t),l:[0,3.35,0]}),
 upd(t,d,T){const w=ss(27.9,29.0,t),wk=w>0&&w<1,st=Math.sin(t*10),f=ss(OPW,OPW+.5,t),cl=ss(LEAD-.2,LEAD+.3,t);
  bun.legs[0].rotation.z=wk?st*.3:0;bun.legs[1].rotation.z=wk?-st*.3:0;
  put(bun,lerp(-3.0,-.98,w),0,1.0,t,{dy:wk?.05*Math.abs(st):0,open:.95,brow:.4,browIn:.05,smile:1,talk:t>LEAD&&t<31.9?.15+.4*Math.abs(Math.sin(t*8)):0,lx:.7,ly:.05,turn:.3,tilt:-.03,ears:-.05,l:[.2,.35],r:lerpA([.2,.35],[.8,1.5+.15*Math.sin(t*3)],cl)},{s:.82});
  put(lion,.95,.4,.15,t,{open:.8+.15*cl,brow:.1+.4*cl,smile:.2+.6*cl,lx:-.8,ly:-.05,turn:-.3,tilt:-.03*cl,l:[.3,1.1],r:[.3,1.1]},{s:.84});
  d.t.position.set(0,5.75+drop(t,T+.75),.5);d.t.scale.y=Math.max(.02,Math.abs(Math.cos(f*Math.PI)));d.a.visible=f<.5;d.p.visible=f>=.5;const pu=1+.12*Math.exp(-5*Math.max(0,t-LEAD))*(t>LEAD);d.t.scale.x=pu;
  d.k.visible=t>TASK;d.k.position.set(lerp(3.5,0,clamp(back((t-TASK)/.4))),4.75,.55);
  d.st.forEach((s,i)=>{const v=(t-LEAD-i*.12)/.7;s.visible=v>0&&v<1;s.position.set([-1.5,1.5,-.7,.9][i],[6.15,5.4,5.25,6.3][i],1.3);s.scale.setScalar(Math.sin(clamp(v)*Math.PI)+.01);s.rotation.z=t})}});
V(32.3,34.85,fox,3,'film',1,'EDIT THIS VIDEO',{say:32.5,end:34.6});
V(34.85,37.25,gold,4,'chat',1,'SEND THAT TEXT',{say:35.0,end:37.1});
V(37.25,39.55,bear,5,'grp',1,'TALK TO THEM',{say:37.4,end:39.3});

/* D2: the lion says yes, 39.55-41.6 */
S({t0:39.55,cut:1,light:['#ffdf9c',3.0,1.55],back:OFF,floor:OFL,
 build(g,d){d.b=wb('OF COURSE!',BC[4],1,1.8);g.add(d.b)},
 cam:t=>t<40.45?{p:key([[39.55,[-.85,2.6,6.7]],[40.45,[-.8,2.55,6.3]]],t),l:[-.72,2.35,.5]}:{p:key([[40.45,[.75,2.9,8.2]],[41.7,[.65,2.85,7.6]]],t),l:[.55,2.7,.3]},
 upd(t,d){const y=ss(40.5,40.8,t);bun.legs.forEach(l=>l.rotation.z=0);lion.legs.forEach(l=>l.rotation.z=0);
  put(bun,-.86,0,.6,t,{open:.95,brow:.45,smile:1.1,lx:.8,turn:.3,tilt:-.03+.04*Math.sin(t*4),l:[.2,.35],r:[.5,2.2]},{s:.82});
  put(lion,.95,.15,.2,t,{open:.92,brow:.5,smile:1.1,grin:y>.5,lx:-.8,turn:-.3,dy:-.07*y*Math.max(0,Math.sin((t-40.5)*9)),tilt:-.04,l:[.3,.5],r:lerpA([.3,.5],[.6,2.4],y)},{s:.84});
  d.b.visible=t>40.6;d.b.scale.setScalar(Math.max(.01,.8*back((t-40.6)/.3)));d.b.position.set(.62,4.12,1.0)}});

/* E: fog into a beam, 41.6-49.3 */
const REM=cap('while removing'),OZ=cap('every ounce of vagueness'),WHAT=cap('about what actually'),DONE=cap('needs to get done.');
const MO=[-.55,2.42],TG=[.14,4.62];
S({t0:41.6,light:['#cfd6ff',1.9,1.25],back:page('#262a52',x=>{x.fillStyle='#222648';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);const r=rng(12);for(let i=0;i<70;i++){ell(x,r()*12-6,2+r()*9,.02+.02*r());fill(x,'rgba(255,255,255,.5)')}}),floor:page('#343966',x=>{}),
 build(g,d){d.bd=grp(card([-1.5,-1.05,1.5,1.05],x=>{rr(x,-1.5,-1.05,3,2.1,.12);fill(x,'#fff3d8');rr(x,-1.4,-.95,2.8,1.9,.08);stroke(x,'#e0c890',.03);text(x,'THE TASK',0,.66,.38,'Lilita One','#33203a');['film','chat','grp'].forEach((k,i)=>{const X=-.88+i*.88;ell(x,X,.02,.36);fill(x,'#ffe2a0');x.save();x.translate(X,.02);x.scale(1.05,1.05);IC[k](x);x.restore();rr(x,X-.17,-.8,.34,.34,.05);stroke(x,'#33203a',.035)})},{ppu:280}));
  d.dim=new THREE.Mesh(new THREE.PlaneGeometry(3.05,2.15),new THREE.MeshBasicMaterial({color:'#1a1d3c',transparent:true,opacity:.7,depthWrite:false}));d.dim.position.z=.05;d.ck=[0,1,2].map(i=>{const c=card([-.24,-.2,.28,.26],x=>checkI(x),{ppu:300,edge:.02});c.position.set(-.88+i*.88,-.61,.09);d.bd.add(c);return c});d.bd.add(d.dim);d.bd.position.set(.25,5.55,-.6);rope(d.bd,1.1);g.add(d.bd);
  d.fx=dyn(4.6,7,170,(x,t,f)=>{x.globalCompositeOperation='lighter';const mx=MO[0],my=MO[1]-3.5,tx=TG[0],ty=TG[1]-3.5,dx=tx-mx,dy=ty-my,ln=Math.hypot(dx,dy),nx=-dy/ln,ny=dx/ln;
   const fog=1-f;for(let i=0;i<90;i++){const r=rng(i+3),a=r()*Math.PI*1.1-.35,sp=.7+r()*2.4,ph=r(),u=(t*.24+ph)%1,q=r()*6;const X0=mx+Math.cos(a)*sp*u*1.5+.25*Math.sin(t*1.3+q),Y0=my+Math.sin(a)*sp*u*1.4+.2*Math.cos(t*1.1+q);const w=(ph-.5)*.3*(1-u*.6),X1=mx+dx*u+nx*w,Y1=my+dy*u+ny*w,k=ss(0,1,clamp(f*1.6-r()*.6));glow(x,lerp(X0,X1,k),lerp(Y0,Y1,k),lerp(.24+.2*r(),.11,k),k>.5?'255,215,120':'165,172,205',Math.sin(u*Math.PI)*lerp(.26,.5,k))}
   if(f>.35){const b=ss(.35,1,f),reach=ss(.35,.9,f),pl=.9+.1*Math.sin(t*9);for(const[w0,w1,al]of[[.07,.6,.2],[.04,.3,.32],[.015,.09,.7]]){const ex=mx+dx*reach,ey=my+dy*reach,g=x.createLinearGradient(mx,my,ex,ey);g.addColorStop(0,`rgba(255,244,200,${al*b*pl})`);g.addColorStop(1,`rgba(255,205,95,${al*b*.75*pl})`);poly(x,[[mx+nx*w0,my+ny*w0],[ex+nx*w1,ey+ny*w1],[ex-nx*w1,ey-ny*w1],[mx-nx*w0,my-ny*w0]]);x.fillStyle=g;x.fill()}glow(x,mx,my,.26,'255,235,170',.75*b);if(reach>.9)glow(x,tx,ty,.9,'255,215,120',.35*b)}x.globalCompositeOperation='source-over'});d.fx.position.set(0,3.5,1.55);d.fx.material.blending=THREE.AdditiveBlending;g.add(d.fx);d.lt=new THREE.PointLight('#ffd98a',0,9,1.2);d.lt.position.set(-.1,3.8,2.6);g.add(d.lt)},
 cam:t=>({p:key([[41.6,[0,3.8,13.6]],[42.8,[0,3.7,12.8]],[49.3,[0,3.65,11.9]]],t),l:[0,3.5,0]}),
 upd(t,d,T){const f=ss(REM+.1,WHAT-.1,t),lit=ss(WHAT-.4,WHAT+.1,t),bow=ss(42.3,42.7,t)*(1-ss(43.5,44.0,t));d.fx.visible=t>T+.85;if(d.fx.visible)d.fx.paint(t,f);d.lt.intensity=4*f;pop(d.bd,t,T+.6);if(t>T+1.4)d.bd.rotation.x=0;d.dim.material.opacity=.7*(1-lit);d.bd.scale.setScalar(1+.05*Math.exp(-5*Math.max(0,t-WHAT))*(t>WHAT));
  d.ck.forEach((c,i)=>{const u=back((t-DONE-i*.28)/.25);c.visible=t>DONE+i*.28;c.scale.setScalar(Math.max(.01,1.05*u))});bun.legs.forEach(l=>l.rotation.z=0);lion.legs.forEach(l=>l.rotation.z=0);
  put(bun,-1.05,0,.7,t,{talk:t>44?.2+.35*Math.abs(Math.sin(t*8)):0,open:lerp(.95,.3,bow),brow:.4,smile:.9,lx:.6,ly:.6*f,turn:.25,tilt:.1*bow-.03,dy:-.12*bow,ears:.25*bow,l:[.2,.4],r:key([[42.3,[.5,2.3]],[44.0,[.5,2.3]],[45,[.8,1.6]]],t)},{pop:T+.7,s:.78});
  put(lion,1.05,0,.3,t,{open:.92,brow:.5,smile:.4+.6*f,grin:t>DONE+.2,lx:lerp(-.8,-.3,f),ly:lerp(0,.9,f),turn:-.2,l:[.3,.5],r:t>DONE+.3?[1.9+.15*Math.sin(t*9),.6]:[.3,.5]},{pop:T+.8,s:.78})}});

/* D: next chapter + subscribe, 22-29 */
const talk=t=>{for(const k of['a6','a7']){const l=L[k];if(l&&t>=l.t&&t<l.t+l.d){const i=(t-l.t)*24;return lerp(l.env[Math.floor(i)]||0,l.env[Math.floor(i)+1]||0,i%1)}}return 0};
const PRESS=25.75;
const Z=27.3;S({t0:22.0+Z,light:['#ffeccc',2.6,1.6],
 back:page('#4a2a5c',x=>{x.fillStyle='rgba(255,190,150,.13)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,4.4);x.lineTo(20*Math.cos(q),4.4+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),4.4+20*Math.sin(q+.157));x.fill()}}),floor:page('#8a5a3c',planks('#94613f','#855234')),
 build(g,d){const str=(p,X)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.022,9),new THREE.MeshLambertMaterial({color:'#f1e2c2',side:2}));m.position.set(s*X,4.4,-.02);p.add(m)}};
  d.next=grp(card([-1.75,-1.05,2.05,0],x=>{poly(x,[[-1.75,0],[1.5,0],[2.05,-.525],[1.5,-1.05],[-1.75,-1.05]]);fill(x,'#2f8f86');poly(x,[[-1.67,-.08],[1.46,-.08],[1.93,-.525],[1.46,-.97],[-1.67,-.97]]);stroke(x,'#fff3d8',.03);text(x,'NEXT CHAPTER',-.12,-.535,.46,'Lilita One','#fff')},{ppu:300}));str(d.next,1.2);
  const btn=(c,s,f)=>card([-1.75,-.48,1.75,.48],x=>{rr(x,-1.75,-.48,3.5,.96,.2);fill(x,c);text(x,s,0,-.01,f,'Lilita One','#fff')},{ppu:300});
  d.b1=btn('#e02f2f','SUBSCRIBE',.62);d.b2=btn('#5c5661','SUBSCRIBED',.52);d.btn=grp(d.b1,d.b2);
  d.bell=card([-.36,-.75,.36,.1],x=>{ell(x,0,.02,.07);fill(x,'#d9a21f');blob(x,[[0,0],[.2,-.1],[.24,-.4],[.35,-.58],[-.35,-.58],[-.24,-.4],[-.2,-.1]],.4);fill(x,'#ffd84a');ell(x,0,-.64,.09);fill(x,'#d9a21f')});
  d.paw=card([-.3,-1.7,.34,.3],x=>{rr(x,-.24,-1.7,.5,1.3,.08);fill(x,'#7a4a9a');rr(x,-.28,-.72,.58,.2,.05);fill(x,'#fff');blob(x,[[-.24,-.55],[-.28,-.2],[-.1,-.05],[-.09,.22],[.05,.26],[.1,.0],[.28,-.12],[.27,-.55]],.45);fill(x,'#f3e3cb')});
  d.con=[];const r=rng(31);for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.11,.07+r()*.06),new THREE.MeshLambertMaterial({color:['#e02f2f','#2f8f86','#fff','#ffd84a','#f7a8b4'][i%5],side:2}));m.castShadow=true;m.userData=[(r()-.5)*5,2+r()*3.5,r()*1.6,r()*6];d.con.push(m);g.add(m)}
  g.add(d.next,d.btn,d.bell,d.paw)},
 cam:q=>{const t=q-Z;return({p:key([[22,[0,3.3,14.6]],[23,[0,3.1,13.8]],[29,[0,3.1,13.0]]],t),l:[0,2.95,0]})},
 upd(t,d,T){const rt=t;t-=Z;T-=Z;d.next.position.set(-.12,6.15+drop(t,T+.7),.3);d.next.rotation.z=sway(t,.015,1.8);d.next.position.x+=t>23.3&&t<24.6?.09*Math.max(0,Math.sin((t-23.3)*9)):0;
  const b=back((t-24.75)/.45),pr=t>PRESS-.08&&t<PRESS+.1?.92:1,on=t>=PRESS;d.btn.visible=t>24.75;d.btn.position.set(-.1,4.42,.5);d.btn.scale.setScalar(Math.max(.01,b)*pr*(1+(on?.07*Math.exp(-6*(t-PRESS))*Math.sin((t-PRESS)*24):.015*Math.sin(t*7))));d.b1.visible=!on;d.b2.visible=on;
  const bl=back((t-PRESS-.25)/.35);d.bell.visible=t>PRESS+.25;d.bell.position.set(1.6,5.15,.85);d.bell.scale.setScalar(Math.max(.01,bl));d.bell.rotation.z=.5*Math.exp(-1.1*Math.max(0,t-PRESS-.35))*Math.sin((t-PRESS)*19);
  const q=ss(PRESS-.55,PRESS-.05,t)*(1-ss(PRESS+.3,PRESS+.8,t));d.paw.visible=q>.001;d.paw.position.set(lerp(2.6,.75,q),lerp(1.6,4.2,q),1.3);d.paw.rotation.z=.25;
  d.con.forEach(m=>{const[a,v,z,w]=m.userData,u=t-PRESS;m.position.set(a*Math.min(1,u*2.2),4.4+v*u-2*u*u,.7+z*Math.min(1,u*2));m.visible=u>0&&u<3.2&&m.position.y>.05;m.rotation.set(t*3+w,t*2+w,w)});
  put(wolf,-.95,0,.4,t,{talk:talk(rt),lx:t>23.2&&t<24.5?.2:t>25.2&&t<26.6?.5:0,ly:t>23.2&&t<24.5?1:t>25.2&&t<26.6?.9:0,brow:.35,browIn:.1,open:.85,smile:.7,tilt:-.03,l:key([[22.9,[.12,.1]],[23.3,[2.3,.25]],[24.4,[2.3,.25]],[24.8,[.3,.5]]],t),r:key([[24.8,[.12,.1]],[25.2,[.7,1.7]],[26.4,[.7,1.7]],[27,[.3,1.0]]],t)},{pop:T+.75,s:.82});
  const j=t>PRESS+.2;put(bun,1.0,0,.1,t,{grin:t>PRESS+.1,smile:.8,brow:.5,browIn:-.1,open:.95,lx:t<24.6?-.6:0,ly:t>24.8&&t<26.6?1:0,tilt:.04,l:j?[1.9+.2*Math.sin(t*9),.6]:[.3,.6],r:j?[1.9+.2*Math.sin(t*9+1),.6]:[.3,.6],dy:j&&t<28?.08*Math.abs(Math.sin(t*8)):0},{pop:T+.85,s:.78});
}});

/* overlay */
const out=document.getElementById('o');out.width=W;out.height=H;const o=out.getContext('2d');
const vg=o.createRadialGradient(W/2,H*.45,H*.32,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(20,5,15,0)');vg.addColorStop(1,'rgba(20,5,15,.5)');
const TAG=[[0,3.2,'CHAPTER 5','HABIT 3: MAKE CLEAR REQUESTS']];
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
