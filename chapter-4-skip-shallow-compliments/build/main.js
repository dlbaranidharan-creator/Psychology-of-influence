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
const fox=makeChar('expert',2),wolf=makeChar('wolf',1),gold=makeChar('gold',4),lion=makeChar('lion',5),bun=makeChar('bun',5),pea=makeChar('pea',7),owl=makeChar('owl',8),ele=makeChar('ele',9),holder={};
for(const c of[fox,wolf,gold,lion,bun,pea,owl,ele]){const g=grp(c.root);holder[c.id]=g;sc.add(g);g.visible=false}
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
const cards=(...a)=>grp(card(...a));
const desk=(c='#c98a50')=>card([-1.0,0,1.0,1.5],x=>{x.fillStyle='#e9eef2';x.fillRect(-.95,0,1.9,1.2);x.fillStyle='#cfd8df';x.fillRect(-.8,.15,.7,.85);x.fillRect(.1,.15,.7,.85);x.fillStyle=c;x.fillRect(-1.0,1.14,2.0,.12);rr(x,-.42,1.2,.84,.3,.03);fill(x,'#39566a')},{ppu:200});
const star=()=>{const c=card([-.3,-.3,.3,.3],x=>{x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?.055:.3;x.lineTo(r*Math.cos(a),r*Math.sin(a))}x.closePath();fill(x,'#fffbe0')},{edge:0,thick:false,grainA:0,shadow:false});c.material=new THREE.MeshBasicMaterial({map:c.material.map,alphaTest:.4});return c};
const brainI=x=>{for(const g of[-1,1]){blob(x,[[g*.02,.2],[g*.17,.2],[g*.25,.05],[g*.22,-.12],[g*.1,-.2],[g*.02,-.16]],.5);fill(x,'#f08fa5');x.beginPath();x.moveTo(g*.06,.1);x.quadraticCurveTo(g*.16,.08,g*.15,-.02);x.moveTo(g*.06,-.06);x.quadraticCurveTo(g*.12,-.06,g*.14,-.13);stroke(x,'#c4607a',.022)}};
const anchorI=x=>{ell(x,0,.17,.05);stroke(x,'#24485a',.035);x.beginPath();x.moveTo(0,.12);x.lineTo(0,-.2);x.moveTo(-.1,.05);x.lineTo(.1,.05);x.moveTo(-.2,-.05);x.quadraticCurveTo(-.17,-.2,0,-.2);x.quadraticCurveTo(.17,-.2,.2,-.05);stroke(x,'#24485a',.045)};
const earI=x=>{x.save();x.scale(.72,.72);x.translate(-.14,.05);IC.heart(x);x.translate(.3,-.06);IC.heart(x);x.restore()};
const bagI=x=>{x.beginPath();x.arc(0,.1,.08,0,Math.PI);stroke(x,'#5b3822',.035);rr(x,-.24,-.18,.48,.29,.04);fill(x,'#a5683a');x.fillStyle='#5b3822';x.fillRect(-.24,-.05,.48,.03)};
const mugI=x=>{x.beginPath();x.arc(.14,0,.09,0,7);stroke(x,'#2f8f86',.04);rr(x,-.17,-.17,.3,.34,.04);fill(x,'#2f8f86');for(const X of[-.09,.03]){x.beginPath();x.moveTo(X,.2);x.quadraticCurveTo(X+.04,.24,X,.29);stroke(x,'#8ea3b0',.02)}};
const grpI=x=>{person(x,-.17,-.02,.6,'#e8863c');person(x,.17,-.02,.6,'#7a4a9a');person(x,0,-.05,.75,'#24485a')};
Object.assign(IC,{brain:brainI,anchor:anchorI,ear:earI,bag:bagI,mug:mugI,grp:grpI});
const board=(n,w,tc,sz=.5)=>card([-1.95,-1.55,1.95,0],x=>{rr(x,-1.95,-1.55,3.9,1.55,.14);fill(x,'#fff3d8');rr(x,-.62,-.56,1.24,.42,.1);fill(x,'#33203a');text(x,n,0,-.36,.3,'Lilita One','#ffd34e');text(x,w,0,-1.03,sz,'Lilita One',tc)},{ppu:260});
const OFF=page('#cfe3ea',x=>{x.fillStyle='#c4dbe3';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);for(let i=-3;i<4;i++){const X=i*2.3;x.fillStyle='#9fd3ec';x.fillRect(X-.95,1.9,1.9,5.2);const r=rng(i+40);for(let k=0;k<4;k++){const h=.8+r()*2.6;x.fillStyle=['#7fb0c9','#6d9fba','#8bbcd2'][k%3];x.fillRect(X-.93+k*.47,1.9,.43,h);x.fillStyle='rgba(255,255,255,.5)';for(let a=0;a<h/.3-1;a++)for(const q of[.07,.24])x.fillRect(X-.93+k*.47+q,2.03+a*.3,.09,.13)}ell(x,X+.2,6.2,.45,.14);fill(x,'rgba(255,255,255,.75)');x.strokeStyle='#fff';x.lineWidth=.12;x.strokeRect(X-.95,1.9,1.9,5.2);x.fillStyle='#fff';x.fillRect(X-.03,1.9,.06,5.2)}x.fillStyle='#3f6478';x.fillRect(-8,0,16,1.1);x.fillStyle='#fff';x.fillRect(-8,1.1,16,.1)});
const OFL=page('#8ea6b2',x=>{x.fillStyle='#869eaa';for(let i=-8;i<8;i++)for(let j=0;j<13;j++)if((i+j)%2)x.fillRect(i,j,1,1)});
const plant=()=>card([-.5,0,.5,1.9],x=>{for(let i=-3;i<4;i++){const a=i*.32;x.beginPath();x.moveTo(0,.6);x.quadraticCurveTo(.5*Math.sin(a),1.2,1.0*Math.sin(a)*.5,.6+1.2*Math.cos(a*.8));stroke(x,i%2?'#3f8f5a':'#57ab70',.13)}poly(x,[[-.3,.65],[.3,.65],[.22,0],[-.22,0]]);fill(x,'#e8863c')});

/* A: the office, 0-28.4 */
const FT=[['Your hair looks great!'],['Nice face!'],['Beautiful smile!'],['Lovely eyes!'],['Nice glasses!'],['Cool shoes!']].map(c=>cap(c[0])),LK=cap('look past the surface.'),AP=cap('on appearance.')+.2,BYE=23.0;
const FC=[[[0,3.5,8.4],[0,3.25,.9]],[[0,2.5,7.4],[0,2.3,.9]],[[0,2.2,5.6],[0,1.95,.9]],[[0,2.6,5.2],[0,2.25,.9]],[[.35,2.6,5.9],[.05,2.3,.9]],[[0,1.4,6.6],[0,.75,.9]]];
S({t0:-9,light:['#fff6e6',2.6,1.75],back:OFF,floor:OFL,
 build(g,d){d.gs=[[2,-1.6,-1.0],[1,1.6,-1.0],[0,-3.4,-1.3],[4,3.4,-1.3]].map(([i,X,Z_])=>{const q=G_(i,X,Z_,.84);g.add(q);return q});d.dk=[-1.6,1.6].map((X,i)=>{const q=at(desk(i?'#e8863c':'#c98a50'),X*1.12,0,-.35);g.add(q);return q});
  d.fr=[[7,-1.25,2.2],[8,1.3,2.2]].map(([i,X,Z_])=>{const q=G_(i,X,Z_,.62);g.add(q);return q});
  d.pop=[2,8,1,4,0,7].map((i,k)=>{const q=G_(i,0,0,.8);g.add(q);return q});
  g.add(at(plant(),-2.65,0,-.9),at(plant(),2.7,0,-.9));
  d.sg=grp(d.b1=board('STEP 2','PRAISE LOOKS','#5c5661',.52),d.x=at(card([-1.65,-.07,1.65,.07],x=>{rr(x,-1.65,-.055,3.3,.11,.05);fill(x,'#d5304a')},{edge:.015}),0,-1.05,.06));rope(d.sg,1.5);g.add(d.sg);
  d.ic=['bag','mug','grp'].map((k,i)=>{const c=card([-.52,-.52,.52,.52],x=>{ell(x,0,0,.5);fill(x,'#fff3d8');x.save();x.scale(1.35,1.35);IC[k](x);x.restore()},{ppu:260});g.add(c);return c});
  d.mg=grp(d.md=dyn(1.5,1.5,300,(x,t,a)=>{ell(x,0,0,.72);fill(x,'#241640');x.save();x.clip();x.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const q=i*.45+t*.7;glow(x,.55*Math.cos(q),.55*Math.sin(q*1.3),.14,i%2?'110,220,255':'255,170,220',.7)}glow(x,0,.02,.62,'255,200,90',.75);x.globalCompositeOperation='source-over';x.save();x.translate(0,.2);x.scale(1.15,1.15);brainI(x);x.restore();x.save();x.translate(0,-.24);const b=1.1*(1+.09*Math.sin(t*8));x.scale(b,b);IC.heart(x);x.restore();x.restore()}),card([-.85,-1.75,.85,.85],x=>{x.save();x.translate(0,0);rr(x,-.12,-1.7,.24,.95,.1);fill(x,'#a5683a');ell(x,0,0,.76);stroke(x,'#e6b84c',.13);x.restore()},{ppu:240}));d.md.position.z=.03;g.add(d.mg);
  d.bb=[wb('NICE HAIR!',BC[0],0,1.75),wb('WOW!',BC[2],1,1.2),wb('SO SHINY!',BC[4],0,1.6),wb('LOVE IT!',BC[3],1,1.45),wb('GORGEOUS!',BC[5],0,1.75),wb('SO CHIC!',BC[1],1,1.4)];g.add(...d.bb);
  d.st=[0,1,2,3].map(()=>{const s=star();g.add(s);return s});
  d.pt=[...Array(220)].map((_,i)=>{const r=rng(i+90),m=new THREE.Mesh(new THREE.PlaneGeometry(.05+.05*r(),.05+.05*r()),new THREE.MeshLambertMaterial({color:['#fffaf0','#ffd98a','#f7a8b4','#9be8d8','#c9b2ff'][i%5],side:2}));m.userData=[i%6,r()*1.4-.7,r()*.5-.2,r()*6,r(),r()];m.visible=false;g.add(m);return m});
  d.tm=grp(card([-.75,-.75,.75,1.0],x=>{rr(x,-.1,.7,.2,.24,.04);fill(x,'#8ea3b0');ell(x,0,0,.72);fill(x,'#d5304a');ell(x,0,0,.58);fill(x,'#fffaf0')},{ppu:260}),d.tf=dyn(1.2,1.2,220,(x,u,n)=>{x.beginPath();x.moveTo(0,0);x.arc(0,0,.54,Math.PI/2,Math.PI/2-u*2*Math.PI,true);x.closePath();fill(x,'#ffd9b0');text(x,String(n),0,-.02,.72,'Lilita One','#33203a')}));d.tf.position.z=.03;g.add(d.tm)},
 cam:t=>{if(t<3.45)return{p:key([[0,[0,3.7,14.6]],[3.45,[0,3.4,12.6]]],t),l:[0,3.2,0]};
  if(t<7.6)return{p:key([[3.45,[0,3.5,13.2]],[7.6,[0,3.4,12.4]]],t),l:[0,3.3,0]};
  if(t<12.95)return{p:key([[7.6,[0,3.4,11.8]],[LK-.1,[0,3.3,11.2]],[LK+.6,[0,2.9,9.0]],[12.95,[0,2.8,8.6]]],t),l:key([[7.6,[0,3.0,0]],[LK-.1,[0,2.95,0]],[LK+.6,[0,2.35,.6]]],t)};
  if(t<FT[0]-.05)return{p:key([[12.95,[0,3.2,12]],[15,[0,3.15,11.6]]],t),l:[0,2.8,0]};
  for(let i=5;i>=0;i--)if(t>=FT[i]-.05&&t<20.7){const[p,l]=FC[i],u=(t-FT[i])*.35;return{p:[p[0],p[1],p[2]-u],l}}
  if(t<BYE)return{p:key([[20.7,[0,3.2,11.9]],[BYE,[0,3.15,11.4]]],t),l:[0,2.85,0]};
  return{p:key([[BYE,[0,3.5,12.4]],[28.4,[0,3.6,13.4]]],t),l:[0,3.25,0]}},
 upd(t,d){const cu=t>=FT[0]-.05&&t<20.7,k=cu?FT.filter(f=>t>=f-.05).length-1:-1,bye=t>=BYE;
  d.sg.visible=t>=3.45&&t<7.6;d.sg.position.y=6.6+drop(t,3.5);d.sg.rotation.z=sway(t,.012,1.6);d.x.visible=t>=AP;d.x.scale.x=Math.max(.01,ss(AP,AP+.25,t));
  const wt=[cap('at work,'),cap('with friends,'),cap('or in any group,')];d.ic.forEach((c,i)=>{const q=back((t-wt[i])/.35);c.visible=t>wt[i]&&t<LK+.05;c.position.set((i-1)*1.12,5.05+.05*Math.sin(t*3+i),.8);c.scale.setScalar(Math.max(.01,q))});
  const m=ss(LK-.1,LK+.7,t);d.mg.visible=t>LK-.1&&t<12.95;if(d.mg.visible){d.md.paint(t,1);d.mg.position.set(lerp(3,.02,m),lerp(3.4,1.45,m)+.03*Math.sin(t*3),1.75);d.mg.rotation.z=lerp(-.5,.0,m)}
  // coworkers
  d.gs.forEach((q,i)=>{const fl=t>1.5&&!bye;q.flap(fl&&Math.sin(t*9+i*2)>0);const t0=BYE+.9+i*.18,b=t<t0?0:back((t-t0)/.45);q.turn.rotation.y=Math.PI*b*(i%2?1:-1);q.rotation.z=.03*Math.sin(t*2.6+i);q.position.y=bye&&b?.02*Math.abs(Math.sin(t*11+i)):.05*Math.abs(Math.sin(t*5+i));q.visible=!cu});
  d.fr.forEach((q,i)=>{const s=i?1:-1,on=ss(1.6,2.5,t);q.visible=t>1.6&&!cu&&!(t>=3.45&&t<12.95)&&t<25.2;const lv=ss(BYE+.6,BYE+2.0,t);q.position.x=s*(1.3+1.6*(1-on)+2.2*lv);q.position.y=.06*Math.abs(Math.sin(t*8));q.flap(!bye&&Math.sin(t*11+i*2)>-.1);q.rotation.z=.04*Math.sin(t*4+i);q.turn.rotation.y=0});
  d.dk.forEach(q=>q.visible=!cu);
  d.pop.forEach((q,i)=>{q.visible=cu&&i==k;if(q.visible){const s=i%2?-1:1,u=back((t-FT[i]+.05)/.25),sh=i==5;q.position.set(s*lerp(2.6,sh?1.15:[1.12,1.15,1.0,.98,1.05][i],u),sh?-.95:[.55,-.15,-.35,-.05,-.1][i],sh?.4:.2);q.rotation.z=s*(sh?.35:.12)+.03*Math.sin(t*12);q.flap(Math.sin(t*20)>-.2);q.scale.setScalar(.8*(1+.03*Math.sin(t*16)))}});
  // sparkles on each praised feature
  const SP_=[[[-.5,3.35],[.45,3.55],[0,3.75]],[[-.55,2.5],[.55,2.2],[.3,2.7]],[[-.35,1.85],[.38,1.95],[.1,1.7]],[[-.3,2.42],[.3,2.42],[.02,2.65]],[[-.5,2.5],[.55,2.55],[.2,2.15]],[[-.3,.2],[.4,.25],[0,.35]]];
  d.st.forEach((s,i)=>{let on=false;if(cu&&i<3){const u=((t-FT[k])*1.5-i*.18);if(u>0&&u<1){on=true;s.position.set(...SP_[k][i],1.9);s.scale.setScalar(.75*Math.sin(u*Math.PI)+.01)}}else if(t>1.9&&t<3.4&&i<4){const u=((t-1.9)*1.1-i*.2);if(u>0&&u<1){on=true;s.position.set([-1,1.0,.4,-.5][i],[3.4,3.1,3.9,2.0][i],1.9);s.scale.setScalar(Math.sin(u*Math.PI)+.01)}}s.visible=on;s.rotation.z=t*1.5});
  // compliment bubbles: float in, pile up, then dissolve
  const BP=[[-.88,3.85],[.95,4.0],[-.85,4.48],[.88,4.63],[-.83,5.1],[.88,5.25]],DS=i=>BYE+.55+i*.42;
  d.bb.forEach((b,i)=>{let v=0;const X=BP[i][0],Y=BP[i][1];if(t>1.9&&t<3.45&&i<3)v=back((t-1.9-i*.4)/.3)*(t>1.9+i*.4);else if(t>12.95&&t<FT[0]-.05)v=t>13.1+i*.28?back((t-13.1-i*.28)/.3):0;else if(t>=20.7)v=t<BYE?back((t-20.7-i*.06)/.3)*(t>20.7+i*.06):1-ss(DS(i),DS(i)+.45,t);b.visible=v>.01;b.scale.setScalar(Math.max(.01,v)*.8);b.position.set(X,Y-(t>20.7?.12*Math.min(2.3,t-20.7):0)+.04*Math.sin(t*3+i),1.2+i*.02);b.rotation.z=.05*Math.sin(t*3+i*2)});
  d.pt.forEach(p=>{const[i,a,b,q,r1,r2]=p.userData,u=(t-DS(i)-r1*.3)/(1.3+r2*.9);p.visible=u>0&&u<1;if(p.visible){p.position.set(BP[i][0]+a*(1+u*.5)+.25*Math.sin(t*2+q)*u,BP[i][1]-.26+b+u*u*1.5,1.25+(r2-.5)*.6);p.rotation.set(t*3+q,t*2+q,q);p.scale.setScalar(1-u)}});
  const c=clamp((t-BYE-.3)/5);d.tm.visible=t>BYE+.1;d.tm.position.set(0,2.95,.9);d.tm.scale.setScalar(Math.max(.01,1.0*back((t-BYE-.1)/.35)*(1+.05*Math.max(0,1-((c*5)%1)*5))));if(bye)d.tf.paint(1-c,Math.max(0,Math.ceil(5-c*5-1e-6)));
  // peacock
  const wk=t<1.7||(bye&&t<25.4),st=Math.sin(t*10),out=ss(BYE+.1,BYE+2.3,t),en=ss(-.2,1.7,t),fan=t<12.95||cu?back((t-1.75)/.6)*(t>1.75):1-ss(20.9,22.4,t)*.55,sad=ss(20.9,22.0,t);
  pea.legs[0].rotation.z=wk?st*.28:0;pea.legs[1].rotation.z=wk?-st*.28:0;pea.fan.scale.set(lerp(.16,1,fan),lerp(.75,1,fan),1);pea.fan.visible=!bye||true;pea.shades.visible=true;
  put(pea,bye?lerp(0,3.6,out):lerp(-3.2,0,en),0,.9,t,{dy:wk?.06*Math.abs(st):0,lean:wk?st*.03:0,smile:lerp(1,-.4,sad),brow:lerp(.6,.1,sad),browIn:lerp(.25,-.5,sad),open:lerp(k==3?1:.82,.55,sad),wide:k==3?1.15:1,lx:cu?(k%2?-.7:.7)*(k==3?0:1):t>LK&&t<13?0:.5*Math.sin(t*1.5),ly:t>LK&&t<12.95?-1:0,tilt:.05*Math.sin(t*2)-.04*sad,
   l:t<2.0?[.4,.4]:t>LK&&t<12.95?[.9,.3]:cu||t<12.95?[.55,1.9]:[.25,.3],r:t<2.0?[.4,.4]:t>LK&&t<12.95?[.9,.3]:t<20.7?[.6,2.1]:[.25,.3],talk:0},{s:.84})}});

/* B: the crisis meeting, 28.4-39.7 */
const CH=['A person\'s character,','their intelligence,','their emotional intelligence,','or their emotional stability'].map(cap);
S({t0:28.4,light:['#ffe9cf',2.5,1.55],
 back:page('#3a4660',x=>{x.fillStyle='#354058';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);x.fillStyle='#222c40';x.fillRect(-8,0,16,1.3);x.fillStyle='#8fa3c4';x.fillRect(-8,1.3,16,.08);for(const X of[-4.4,4.4]){x.fillStyle='#1b2436';x.fillRect(X-1,1.9,2,5);x.strokeStyle='#8fa3c4';x.lineWidth=.1;x.strokeRect(X-1,1.9,2,5)}}),floor:page('#5b4a52',x=>{x.fillStyle='#55454d';for(let i=-8;i<8;i++)for(let j=0;j<13;j++)if((i+j)%2)x.fillRect(i,j,1,1)}),
 build(g,d){d.ct=grp(card([-1.95,-1.3,1.95,1.3],x=>{rr(x,-1.95,-1.3,3.9,2.6,.1);fill(x,'#e9eef2');rr(x,-1.82,-1.17,3.64,2.34,.05);fill(x,'#101a2c')},{ppu:220}),d.cd=dyn(3.6,2.3,260,(x,t)=>{x.strokeStyle='rgba(120,170,220,.2)';x.lineWidth=.01;for(let i=-8;i<9;i++){x.beginPath();x.moveTo(i*.22,-1.1);x.lineTo(i*.22,1.1);x.moveTo(-1.8,i*.22);x.lineTo(1.8,i*.22);x.stroke()}const P=[[-1.6,.55],[-1.2,.7],[-.85,.35],[-.5,.5],[-.15,-.1],[.2,.05],[.55,-.55],[.95,-.45],[1.45,-.95]],u=clamp((t-29)/1.6)*8;x.beginPath();x.moveTo(...P[0]);let e=P[0];for(let i=1;i<9;i++){const q=clamp(u-i+1);if(q<=0)break;e=[lerp(P[i-1][0],P[i][0],q),lerp(P[i-1][1],P[i][1],q)];x.lineTo(...e)}stroke(x,'#ff5a5a',.07);glow(x,e[0],e[1],.25,'255,90,90',.9);if(Math.sin(t*9)>0&&t>29.6){poly(x,[[1.0,.35],[1.62,.35],[1.31,.92]]);fill(x,'#ffd34e');text(x,'!',1.31,.56,.42,'Lilita One','#33203a')}}));d.cd.position.z=.03;d.ct.position.set(0,5.15,-1.9);
  d.tb=grp(card([-2.35,0,2.35,1.35],x=>{x.fillStyle='#7a4526';x.fillRect(-2.2,0,4.4,1.2);x.fillStyle='#64371d';for(let i=0;i<5;i++)x.fillRect(-2.05+i*.86,.18,.7,.8);x.fillStyle='#b9743f';rr(x,-2.35,1.14,4.7,.21,.06);x.fill()},{ppu:220}));d.tb.position.z=1.1;
  d.gs=[[2,-1.35,-.45],[6,1.4,-.45],[4,-2.35,.1],[5,2.35,.1]].map(([i,X,Z_])=>{const q=G_(i,X,Z_,.8);g.add(q);return q});
  d.sw=d.gs.map(()=>{const c=card([-.09,-.14,.09,.14],x=>{blob(x,[[0,.13],[.08,-.05],[0,-.12],[-.08,-.05]],.4);fill(x,'#8fd8ff')},{ppu:260,edge:.015});g.add(c);return c});
  d.pp=[...Array(12)].map((_,i)=>{const c=card([-.2,-.26,.2,.26],x=>{x.fillStyle='#fffaf0';x.fillRect(-.2,-.26,.4,.52);x.fillStyle=i%3?'#8ea3b0':'#d5304a';for(let k=0;k<5;k++)x.fillRect(-.14,.16-k*.08,.28-(k%2)*.08,.025)},{ppu:200,thick:false,edge:.01});c.material.side=2;g.add(c);return c});
  d.al=[wb('OH NO!',BC[0],0,1.3),wb('HELP!',BC[5],1,1.2)];g.add(...d.al);
  d.cup=at(card([-.2,0,.28,.38],x=>{x.beginPath();x.arc(.16,.19,.1,0,7);stroke(x,'#fff',.05);rr(x,-.18,0,.34,.36,.05);fill(x,'#fff')},{ppu:300}),.72,1.35,1.2);g.add(d.cup);
  d.rw=[['heart','CHARACTER','#c0392b'],['brain','INTELLIGENCE','#7a4a9a'],['ear','EMOTIONAL INTELLIGENCE','#2f8f86'],['anchor','CALM UNDER PRESSURE','#24485a']].map(([ic,s,c],i)=>{const q=grp(card([-1.85,-.36,1.85,.36],x=>{rr(x,-1.85,-.36,3.7,.72,.16);fill(x,'#fff3d8');rr(x,-1.79,-.3,.72,.6,.12);fill(x,'#ffe2a0');x.save();x.translate(-1.43,0);x.scale(1.05,1.05);IC[ic](x);x.restore();text(x,s,.42,-.01,s.length>19?.235:s.length>15?.27:.36,'Lilita One',c)},{ppu:260}));g.add(q);return q});
  g.add(d.ct,d.tb)},
 cam:t=>t<32.35?{p:key([[28.4,[0,3.8,14.3]],[29.4,[0,3.7,13.3]],[32.35,[0,3.6,12.5]]],t),l:[0,3.4,0]}:{p:key([[32.35,[0,3.7,12.9]],[39.7,[0,3.6,11.8]]],t),l:[0,3.45,0]},
 upd(t,d,T){const calm=ss(35.6,37.6,t),pan=1-calm,two=t>=32.35;pop(d.ct,t,T+.5);if(!two)d.cd.paint(t);d.ct.visible=d.ct.visible&&!two;pop(d.tb,t,T+.7);d.cup.visible=t>T+1;
  d.gs.forEach((q,i)=>{pop(q,t,T+.6+i*.05);if(t>T+1.3)q.rotation.x=0;q.rotation.z=pan*.07*Math.sin(t*19+i*2)+.02*Math.sin(t*2+i);q.position.y=(two?.2:.5)+pan*.05*Math.abs(Math.sin(t*13+i));q.flap(pan>.4&&Math.sin(t*9+i*1.6)>-.35);const s=d.sw[i],u=((t*1.3+i*.3)%1);s.visible=t>T+1.2&&pan>.3;s.position.set(q.position.x+(i%2?.42:-.42),2.75-u*.55,q.position.z+.3);s.scale.setScalar(1.1*Math.sin(Math.min(1,u*1.2)*Math.PI)+.01)});
  d.pp.forEach((p,i)=>{const r=rng(i+7),a=r()*4.4-2.2,b=r(),u=((t*.42+b)%1);p.visible=t>T+1&&pan>.05&&(!two||i%2==0);p.position.set(a+.4*Math.sin(t*2+i),lerp(1.4,4.2,Math.sin(u*Math.PI)),.55+(i%3)*.12);p.rotation.set(Math.sin(t*3+i)*.6,Math.sin(t*2.3+i)*.8,t*1.4+i);p.scale.setScalar(Math.min(1,pan*1.5)+.01)});
  d.al.forEach((b,i)=>{const u=((t-29.7+i*.7)%1.4)/1.3;cyc(b,t>29.7+i*.5&&!two?u:0,.85);b.position.set(i?1.35:-1.3,3.55,1.0)});
  d.rw.forEach((q,i)=>{const u=back((t-CH[i])/.4);q.visible=t>CH[i];q.position.set(lerp(-4,0,Math.min(1,u)),6.2-i*.8,.4);q.rotation.z=sway(t,.008,1.4,i);q.scale.setScalar(.92)});
  put(ele,0,two?.3:.75,.25,t,{smile:.55+.3*calm,open:.78,brow:.25,browIn:0,lx:.5*Math.sin(t*.9),tilt:.02*Math.sin(t),ears:.05*Math.sin(t*1.5),l:key([[29.5,[.3,1.0]],[30.2,[.95,1.1]],[32,[.9,1.2]],[33,[.35,1.1]],[35.4,[.35,1.1]],[36,[1.05,.8]],[38.2,[1.05,.8]],[39,[.35,1.1]]],t),r:key([[31,[.35,1.1]],[35.4,[.35,1.1]],[36,[1.05,.8]],[38.2,[1.05,.8]],[39,[.35,1.1]]],t)},{pop:T+.75,s:.84});ele.trunk.rotation.z=.05*Math.sin(t*1.3);
  put(fox,two?-1.12:-1.2,0,1.75,t,{open:.92,brow:.35+.3*ss(33,34,t),lx:.9,ly:.25,turn:.45,smile:.2+.5*calm,tilt:-.05,l:[.2,.3],r:[.55,2.35]},{pop:T+.85,s:two?.6:.62})}});

/* C: genuine praise, 39.7-47.5 */
const GOLDP=page('#d99a52',x=>{const q=x.createLinearGradient(0,0,0,11);q.addColorStop(0,'#b56a3a');q.addColorStop(.5,'#efb25e');q.addColorStop(1,'#ffd98a');x.fillStyle=q;x.fillRect(-8,0,16,13);for(let i=-2;i<3;i++){const X=i*2.5;x.fillStyle='#fff0bd';x.fillRect(X-.95,1.7,1.9,5.4);const r=rng(i+60);for(let k=0;k<4;k++){const h=.8+r()*2;x.fillStyle='#f0bd72';x.fillRect(X-.93+k*.47,1.7,.43,h)}ell(x,X+.3,5.3,.4);fill(x,'#fffbe6');x.strokeStyle='#8a4e2a';x.lineWidth=.13;x.strokeRect(X-.95,1.7,1.9,5.4);x.fillStyle='#8a4e2a';x.fillRect(X-.03,1.7,.06,5.4)}x.fillStyle='#7a4022';x.fillRect(-8,0,16,1.1);x.fillStyle='rgba(255,240,180,.22)';for(let i=0;i<5;i++){poly(x,[[2+i*.8,12],[2.5+i*.8,12],[-3+i*1.4,0],[-4+i*1.4,0]]);x.fill()}});
S({t0:39.7,cut:1,light:['#ffcf7d',3.0,1.4],back:GOLDP,floor:page('#a8683c',planks('#b0703f','#9c5f35')),
 build(g,d){d.du=[...Array(46)].map((_,i)=>{const r=rng(i+50),m=new THREE.Mesh(new THREE.CircleGeometry(.012+.022*r(),8),new THREE.MeshBasicMaterial({color:'#fff0b8',transparent:true,opacity:.85}));m.userData=[r()*4.4-2.2,r()*6,r()*3-.8,r()*6];g.add(m);return m});d.b=ib('brain',0);d.h=ib('heart',1);g.add(d.b,d.h,at(plant(),2.35,0,-1.2))},
 cam:t=>t<43?{p:key([[39.7,[0,3.3,12.0]],[43,[0,3.1,10.4]]],t),l:[0,2.85,0]}:t<44.75?{p:key([[43,[-.95,2.5,6.6]],[44.75,[-.85,2.45,6.0]]],t),l:[-.72,2.2,.6]}:{p:key([[44.75,[.95,2.55,6.7]],[47.5,[.85,2.5,5.7]]],t),l:[.78,2.2,.5]},
 upd(t,d){d.du.forEach(m=>{const[a,b,c,q]=m.userData;m.position.set(a+.3*Math.sin(t*.5+q),(b+t*.18)%6.2,c)});
  const w=ss(39.7,41.0,t),wk=t<40.9?1:0,st=Math.sin(t*10),f=say(t,'f1','f2'),su=ss(40.9,41.3,t)*(1-ss(45.0,45.9,t)),ap=ss(45.0,46.2,t);fox.legs.forEach((l,i)=>l.rotation.z=wk*st*(i?-.28:.28));
  put(fox,lerp(-3.2,-.86,w),0,.65,t,{talk:f,dy:wk*.05*Math.abs(st),open:.9,brow:.4,browIn:-.05,smile:.8,lx:1,ly:.1,turn:.35,tilt:-.03+.03*Math.sin(t*2.4),l:[.2,.3],r:key([[41,[.25,.3]],[41.5,[.9,1.2]],[42.8,[.8,1.4]],[43.4,[.5,2.35]],[47,[.5,2.35]]],t)},{s:.82});
  put(ele,.95,0,.4,t,{lx:-1,ly:-.05,turn:-.3,open:lerp(lerp(.82,1,su),.74,ap),wide:1+.12*su,brow:lerp(lerp(.2,.95,su),.45,ap),browIn:lerp(-.1,-.35,ap),smile:lerp(lerp(.2,-.05,su),1.25,ap),mouth:su>.6&&t<45?.2:undefined,tilt:.06*ap,ears:.12*su-.06*ap+.03*Math.sin(t*2),l:[.25,.4],r:key([[45,[.25,.4]],[46,[.45,2.3]]],t)},{s:.82});ele.trunk.rotation.z=.12*su+.18*ap+.05*Math.sin(t*2);
  cyc(d.b,t<43?0:t<44.75?(t-43.5)/1.35:0,.0001);d.b.visible=false;cyc(d.h,(t-45.9)/1.7,.5);d.h.position.set(.35,2.98+.1*ss(45.9,47.5,t),.9)}});

/* D1: the owl explains, 47.5-50.1 */
S({t0:47.5,cut:1,light:['#fff0d2',2.6,1.6],back:page('#e6c98f',x=>{x.fillStyle='#e0c186';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);x.fillStyle='#8a5a34';x.fillRect(-8,0,16,1.3)}),floor:page('#8a5a3c',planks('#94613f','#855234')),
 build(g,d){d.bd=at(card([-1.95,-1.35,1.95,1.35],x=>{rr(x,-1.95,-1.35,3.9,2.7,.08);fill(x,'#a5713f');rr(x,-1.8,-1.2,3.6,2.4,.04);fill(x,'#23574a')},{ppu:220}),0,4.7,-1.9);
  d.ch=dyn(3.5,2.3,280,(x,t)=>{const k=ss(48.0,48.7,t),W_='rgba(255,255,255,.92)';x.globalAlpha=1-k;x.beginPath();for(let i=0;i<=160;i++){const a=i*.19;const X=.95*Math.sin(a*1.3)*Math.cos(a*.31),Y=.75*Math.sin(a*.9+1);i?x.lineTo(X,Y):x.moveTo(X,Y)}stroke(x,W_,.03);text(x,'?',1.35,.5,.6,'Lilita One',W_);text(x,'?',-1.4,-.4,.6,'Lilita One',W_);x.globalAlpha=k;for(let i=0;i<3;i++){const q=back((t-48.4-i*.3)/.3)*(t>48.4+i*.3);x.save();x.translate(-1.15+i*1.15,.05);x.scale(Math.max(.01,q),Math.max(.01,q));ell(x,0,0,.36);stroke(x,['#ffd34e','#9be8d8','#ffb0c0'][i],.05);text(x,String(i+1),0,-.02,.42,'Lilita One',W_);x.restore();if(i<2&&t>48.6+i*.3){const X=-.7+i*1.15;x.beginPath();x.moveTo(X,.05);x.lineTo(X+.24,.05);x.moveTo(X+.14,.14);x.lineTo(X+.24,.05);x.lineTo(X+.14,-.04);stroke(x,W_,.035)}}x.globalAlpha=1});d.ch.position.set(0,4.72,-1.84);
  d.gs=[[4,1.5,2.3],[8,.5,2.7]].map(([i,X,Z_])=>{const q=G_(i,X,Z_,.56,1);g.add(q);return q});g.add(d.bd,d.ch)},
 cam:t=>({p:key([[47.5,[0,3.5,12.4]],[50.1,[0,3.4,11.5]]],t),l:[0,3.25,0]}),
 upd(t,d){d.ch.paint(t);d.gs.forEach((q,i)=>q.rotation.z=.04*Math.sin(t*3+i));fox.legs.forEach(l=>l.rotation.z=0);
  put(owl,.75,0,.1,t,{talk:t<48||t>49.7?.3+.4*Math.abs(Math.sin(t*9)):0,smile:.8,open:.95,brow:.45,lx:-.3,tilt:.06*Math.sin(t*2),l:[2.1+.12*Math.sin(t*4),.35],r:[.5,1.9]},{s:.84});
  put(fox,-1.05,0,1.0,t,{talk:say(t,'f3'),open:.92,brow:.5,smile:1,lx:.8,ly:.2,turn:.35,tilt:-.04,l:[.2,.3],r:[.6,2.0+.1*Math.sin(t*5)]},{s:.78})}});

/* D2: the lion stays calm, 50.1-53.5 */
S({t0:50.1,cut:1,light:['#ffe3c0',2.6,1.5],back:page('#7a2f3f',x=>{x.fillStyle='#722a3a';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);x.fillStyle='#46182a';x.fillRect(-8,0,16,1.5);x.fillStyle='#d9a94a';x.fillRect(-8,1.5,16,.08);for(const X of[-1.6,1.6]){x.fillStyle='#d9a94a';x.fillRect(X-.8,3.9,1.6,2);x.fillStyle='#2f4a5a';x.fillRect(X-.68,4.02,1.36,1.76);person(x,X,4.75,2.4,'#8fb3c8')}}),floor:page('#5b3a34',planks('#613f38','#55352f')),
 build(g,d){d.tb=grp(card([-2.35,0,2.35,1.3],x=>{x.fillStyle='#6b3a22';x.fillRect(-2.2,0,4.4,1.15);x.fillStyle='#8a5030';rr(x,-2.35,1.1,4.7,.2,.06);x.fill()},{ppu:220}));d.tb.position.z=1.0;d.dc=at(card([-.4,0,.4,.1],x=>{x.fillStyle='#fffaf0';x.fillRect(-.4,0,.8,.09)}),0,1.3,1.05);
  d.gs=[[0,.95,.2],[3,1.75,-.2]].map(([i,X,Z_])=>{const q=G_(i,X,Z_,.8);g.add(q);return q});d.sm=[0,1,2,3].map(()=>{const c=card([-.22,-.18,.22,.18],x=>{for(const[a,b,r]of[[-.1,0,.1],[.06,.05,.12],[.02,-.07,.1]]){ell(x,a,b,r);fill(x,'#f0e6e6')}},{ppu:220});g.add(c);return c});
  d.b=[wb('NO!',BC[0],1,1),wb('NEVER!',BC[5],1,1.4)];g.add(d.tb,d.dc,...d.b)},
 cam:t=>({p:key([[50.1,[0,3.4,12.0]],[53.5,[-.1,3.3,11.0]]],t),l:[0,3.05,0]}),
 upd(t,d){const an=1-ss(51.9,52.8,t);d.gs.forEach((q,i)=>{q.rotation.z=.06*an*Math.sin(t*17+i)+.08*an;q.position.y=.45+.09*an*Math.abs(Math.sin(t*9+i*1.3));q.flap(an>.3&&Math.sin(t*15+i*2)>-.3)});d.sm.forEach((s,i)=>{const u=((t*1.3+i/4)%1);s.visible=an>.2;s.position.set((i%2?.95:1.75)+(i<2?-.45:.45)*(1+u*.4),3.1+u*.8,.6);s.scale.setScalar(.5+u*.7)});
  d.b.forEach((b,i)=>{cyc(b,(t-50.25-i*.85)/.95,.95);b.position.set(i?1.0:.8,4.35+.1*i,1.2)});lion.legs.forEach(l=>l.rotation.z=0);
  put(lion,-.45,.5,.2,t,{smile:.6,open:.7,brow:.15,browIn:0,lx:.8,tilt:.02*Math.sin(t),l:[.3,1.2],r:key([[50.3,[.3,1.2]],[51.2,[.9,1.1]],[52.6,[.9,1.1]]],t)},{s:.8});
  put(fox,-1.12,0,1.7,t,{talk:say(t,'f4'),open:.92,brow:.5,smile:.9,lx:.7,ly:.2,turn:.3,tilt:-.03,l:[.2,.3],r:[.5,1.9]},{s:.62})}});

/* D3: the retriever helps, 53.5-55.5 */
S({t0:53.5,cut:1,light:['#fff3e0',2.6,1.75],back:OFF,floor:OFL,
 build(g,d){const box=(c)=>card([-.62,0,.62,.52],x=>{x.fillStyle=c;x.fillRect(-.62,0,1.24,.52);x.fillStyle='rgba(255,255,255,.4)';x.fillRect(-.1,0,.2,.52);x.fillStyle='rgba(60,30,10,.25)';x.fillRect(-.62,.48,1.24,.04)},{ppu:220});d.bx=['#c98a50','#b9743f','#d9a062','#c07c44','#cf9358'].map((c,i)=>{const b=box(c);g.add(b);return b});d.ms=G_(4,.95,.0,.84);d.h=[0,1,2,3,4].map(()=>{const c=card([-.32,-.24,.32,.3],x=>IC.heart(x),{ppu:200});g.add(c);return c});g.add(d.ms,at(plant(),2.5,0,-1))},
 cam:t=>({p:key([[53.5,[0,3.3,12.2]],[55.5,[0,3.2,11.4]]],t),l:[0,3.0,0]}),
 upd(t,d){const k=ss(54.0,54.6,t),wb_=(1-k)*.09*Math.sin(t*10);d.ms.rotation.z=wb_*.5;d.ms.flap(k<.5&&Math.sin(t*12)>-.2);d.ms.position.y=k*.05*Math.abs(Math.sin(t*7));
  d.bx.forEach((b,i)=>{const mv=i>=2,n=mv?i-2:i;const x0=.95+wb_*(i+1)*.9,y0=.95+i*.52;b.position.set(mv?lerp(x0,-.9,k):x0,mv?lerp(y0,.42+n*.5,k)+Math.sin(k*Math.PI)*.5:y0,.75+i*.01);b.rotation.z=(1-k)*wb_*(i+1)*.35});
  put(gold,-.9,0,.0,t,{smile:1,grin:k>.5,open:.95,brow:.5,lx:.9,turn:.25,tail:.25*Math.sin(t*12),dy:.05*Math.abs(Math.sin(t*6)),l:[.35,1.0],r:key([[53.6,[.35,1.0]],[54.0,[1.5,.4]],[54.6,[.35,1.0]]],t)},{s:.86});
  d.h.forEach((h,i)=>{const u=(t-54.6-i*.12)/1.0;h.visible=u>0&&u<1;h.position.set(-.6+i*.32,3.5+u*1.7,.9);h.scale.setScalar(.7*Math.sin(clamp(u)*Math.PI)+.01)})}});

/* D4: a thoughtful decision, 55.5-57.7 */
S({t0:55.5,cut:1,light:['#ffe0ae',2.7,1.5],back:page('#3f6a5a',x=>{x.fillStyle='#3a6354';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13);x.fillStyle='#23423a';x.fillRect(-8,0,16,1.4);x.fillStyle='#e6b84c';x.fillRect(-8,1.4,16,.08);glow(x,0,4.8,3.4,'255,226,150',.5)}),floor:page('#7a4d30',planks('#82543a','#734a2e')),
 build(g,d){d.tb=grp(card([-1.7,0,1.7,1.4],x=>{x.fillStyle='#6b3a22';x.fillRect(-1.5,0,.22,1.2);x.fillRect(1.28,0,.22,1.2);rr(x,-1.7,1.05,3.4,.35,.06);fill(x,'#8a5030');for(let i=0;i<12;i++){x.fillStyle=i%2?'#fff3d8':'#4a2c1a';x.fillRect(-1.2+i*.2,1.2,.2,.17)}},{ppu:240}));d.tb.position.z=1.1;
  const pc=(c,k)=>card([-.18,0,.18,.7],x=>{rr(x,-.17,0,.34,.1,.03);fill(x,c);poly(x,[[-.11,.1],[.11,.1],[.06,.42],[-.06,.42]]);fill(x,c);if(k){poly(x,[[-.13,.42],[-.15,.66],[-.05,.56],[0,.69],[.05,.56],[.15,.66],[.13,.42]]);fill(x,c)}else{ell(x,0,.48,.1);fill(x,c)}},{ppu:320});
  d.pc=[at(pc('#3a2a22',1),-.75,1.4,1.12),at(pc('#3a2a22',0),-.35,1.4,1.14),at(pc('#f0d9a8',0),.95,1.4,1.12),pc('#f0c14b',1)];d.st=star();d.bl=at(card([-.4,-.5,.4,.45],x=>{ell(x,0,.08,.3);fill(x,'#ffe27a');ell(x,-.08,.16,.09);fill(x,'#fffbe0');rr(x,-.13,-.4,.26,.22,.04);fill(x,'#8ea3b0')}),0,0,0);g.add(d.tb,...d.pc,d.st,d.bl)},
 cam:t=>({p:key([[55.5,[0,3.3,11.4]],[57.7,[0,3.1,10.3]]],t),l:[0,2.85,0]}),
 upd(t,d){const k=ss(56.0,56.5,t);d.pc[3].position.set(lerp(.6,.08,k),1.4+.7*Math.sin(k*Math.PI),1.18);const u=(t-56.5)/.6;d.st.visible=u>0&&u<1;d.st.position.set(.1,2.05,1.4);d.st.scale.setScalar(1.3*Math.sin(clamp(u)*Math.PI)+.01);d.bl.visible=t>56.55;d.bl.position.set(.95,4.55,.8);d.bl.scale.setScalar(Math.max(.01,.85*back((t-56.55)/.3)));
  const cl=t>56.7?Math.sin(t*15)*.13:0;put(bun,.95,0,.3,t,{smile:lerp(.3,1,k),open:lerp(.7,1,k),brow:.4,lx:lerp(-.4,-1,k),ly:lerp(-1,0,k),turn:-.25,l:key([[55.6,[.5,2.2]],[56.0,[.9,.6]],[56.5,[.9,.6]],[56.9,[.3,.6]]],t),r:[.3,.6],ears:.04*Math.sin(t*4)},{s:.8});
  put(fox,-.9,0,.4,t,{smile:1,grin:k>.8,open:.92,brow:lerp(.3,.65,k),lx:lerp(.5,1,k),ly:lerp(-.8,0,k),turn:.3,dy:-.05*k*Math.max(0,Math.sin(t*6)),tilt:-.04,l:[.45,1.9+cl],r:[.45,1.9+cl]},{s:.82})}});

/* D: next chapter + subscribe, 22-29 */
const talk=t=>{for(const k of['a6','a7']){const l=L[k];if(l&&t>=l.t&&t<l.t+l.d){const i=(t-l.t)*24;return lerp(l.env[Math.floor(i)]||0,l.env[Math.floor(i)+1]||0,i%1)}}return 0};
const PRESS=25.75;
const Z=35.7;S({t0:22.0+Z,light:['#ffeccc',2.6,1.6],
 back:page('#4a2a5c',x=>{x.fillStyle='rgba(255,190,150,.13)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,4.4);x.lineTo(20*Math.cos(q),4.4+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),4.4+20*Math.sin(q+.157));x.fill()}}),floor:page('#8a5a3c',planks('#94613f','#855234')),
 build(g,d){const str=(p,X)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.022,9),new THREE.MeshLambertMaterial({color:'#f1e2c2',side:2}));m.position.set(s*X,4.4,-.02);p.add(m)}};
  d.next=grp(card([-1.75,-1.05,2.05,0],x=>{poly(x,[[-1.75,0],[1.5,0],[2.05,-.525],[1.5,-1.05],[-1.75,-1.05]]);fill(x,'#2f8f86');poly(x,[[-1.67,-.08],[1.46,-.08],[1.93,-.525],[1.46,-.97],[-1.67,-.97]]);stroke(x,'#fff3d8',.03);text(x,'NEXT CHAPTER',-.12,-.535,.46,'Lilita One','#fff')},{ppu:300}));str(d.next,1.2);
  const btn=(c,s,f)=>card([-1.75,-.48,1.75,.48],x=>{rr(x,-1.75,-.48,3.5,.96,.2);fill(x,c);text(x,s,0,-.01,f,'Lilita One','#fff')},{ppu:300});
  d.b1=btn('#e02f2f','SUBSCRIBE',.62);d.b2=btn('#5c5661','SUBSCRIBED',.52);d.btn=grp(d.b1,d.b2);
  d.bell=card([-.36,-.75,.36,.1],x=>{ell(x,0,.02,.07);fill(x,'#d9a21f');blob(x,[[0,0],[.2,-.1],[.24,-.4],[.35,-.58],[-.35,-.58],[-.24,-.4],[-.2,-.1]],.4);fill(x,'#ffd84a');ell(x,0,-.64,.09);fill(x,'#d9a21f')});
  d.paw=card([-.3,-1.7,.34,.3],x=>{rr(x,-.24,-1.7,.5,1.3,.08);fill(x,'#33466f');rr(x,-.28,-.72,.58,.2,.05);fill(x,'#fff');blob(x,[[-.24,-.55],[-.28,-.2],[-.1,-.05],[-.09,.22],[.05,.26],[.1,.0],[.28,-.12],[.27,-.55]],.45);fill(x,'#8f9db0')});
  d.con=[];const r=rng(31);for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.11,.07+r()*.06),new THREE.MeshLambertMaterial({color:['#e02f2f','#2f8f86','#fff','#ffd84a','#f7a8b4'][i%5],side:2}));m.castShadow=true;m.userData=[(r()-.5)*5,2+r()*3.5,r()*1.6,r()*6];d.con.push(m);g.add(m)}
  g.add(d.next,d.btn,d.bell,d.paw)},
 cam:q=>{const t=q-Z;return({p:key([[22,[0,3.3,14.6]],[23,[0,3.1,13.8]],[29,[0,3.1,13.0]]],t),l:[0,2.95,0]})},
 upd(t,d,T){const rt=t;t-=Z;T-=Z;d.next.position.set(-.12,6.15+drop(t,T+.7),.3);d.next.rotation.z=sway(t,.015,1.8);d.next.position.x+=t>23.3&&t<24.6?.09*Math.max(0,Math.sin((t-23.3)*9)):0;
  const b=back((t-24.75)/.45),pr=t>PRESS-.08&&t<PRESS+.1?.92:1,on=t>=PRESS;d.btn.visible=t>24.75;d.btn.position.set(-.1,4.42,.5);d.btn.scale.setScalar(Math.max(.01,b)*pr*(1+(on?.07*Math.exp(-6*(t-PRESS))*Math.sin((t-PRESS)*24):.015*Math.sin(t*7))));d.b1.visible=!on;d.b2.visible=on;
  const bl=back((t-PRESS-.25)/.35);d.bell.visible=t>PRESS+.25;d.bell.position.set(1.6,5.15,.85);d.bell.scale.setScalar(Math.max(.01,bl));d.bell.rotation.z=.5*Math.exp(-1.1*Math.max(0,t-PRESS-.35))*Math.sin((t-PRESS)*19);
  const q=ss(PRESS-.55,PRESS-.05,t)*(1-ss(PRESS+.3,PRESS+.8,t));d.paw.visible=q>.001;d.paw.position.set(lerp(2.6,.75,q),lerp(1.6,4.2,q),1.3);d.paw.rotation.z=.25;
  d.con.forEach(m=>{const[a,v,z,w]=m.userData,u=t-PRESS;m.position.set(a*Math.min(1,u*2.2),4.4+v*u-2*u*u,.7+z*Math.min(1,u*2));m.visible=u>0&&u<3.2&&m.position.y>.05;m.rotation.set(t*3+w,t*2+w,w)});
  put(wolf,-.95,0,.4,t,{talk:talk(rt),lx:t>23.2&&t<24.5?.2:t>25.2&&t<26.6?.5:0,ly:t>23.2&&t<24.5?1:t>25.2&&t<26.6?.9:0,brow:.35,browIn:.1,open:.85,smile:.7,tilt:-.03,l:key([[22.9,[.12,.1]],[23.3,[2.3,.25]],[24.4,[2.3,.25]],[24.8,[.3,.5]]],t),r:key([[24.8,[.12,.1]],[25.2,[.7,1.7]],[26.4,[.7,1.7]],[27,[.3,1.0]]],t)},{pop:T+.75,s:.82});
  const j=t>PRESS+.2;put(ele,1.0,0,.1,t,{grin:t>PRESS+.1,smile:.8,brow:.5,browIn:-.1,open:.95,lx:t<24.6?-.6:0,ly:t>24.8&&t<26.6?1:0,tilt:.04,l:j?[1.9+.2*Math.sin(t*9),.6]:[.3,.6],r:j?[1.9+.2*Math.sin(t*9+1),.6]:[.3,.6],dy:j&&t<28?.08*Math.abs(Math.sin(t*8)):0},{pop:T+.85,s:.78});
}});

/* overlay */
const out=document.getElementById('o');out.width=W;out.height=H;const o=out.getContext('2d');
const vg=o.createRadialGradient(W/2,H*.45,H*.32,W/2,H*.5,H*.72);vg.addColorStop(0,'rgba(20,5,15,0)');vg.addColorStop(1,'rgba(20,5,15,.5)');
const TAG=[[0,3.5,'CHAPTER 4','HABIT 2: SKIP SHALLOW COMPLIMENTS'],[47.6,50.1,'NOTICE THEIR','CLEAR THINKING',235],[50.2,53.5,'NOTICE THEIR','CALM',235],[53.6,55.5,'NOTICE THEIR','KINDNESS',235],[55.6,57.6,'NOTICE THEIR','GOOD JUDGEMENT',235]];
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
