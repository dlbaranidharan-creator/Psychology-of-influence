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
const sci=makeChar('sci',3),bun=makeChar('bun',5),fox=makeChar('expert',2),wolf=makeChar('wolf',1),holder={};
for(const c of[sci,bun,fox,wolf]){const g=grp(c.root);holder[c.id]=g;sc.add(g);g.visible=false}
function put(c,x,y,z,t,p,o={}){const h=holder[c.id];h.visible=true;h.position.set(x,y,z);const s=o.s||1;h.scale.set(s,s,s);h.rotation.x=0;if(o.pop!=null)pop(h,t,o.pop,.6);c.pose(t,p)}
const sway=(t,a=.03,s=1.3,o=0)=>a*Math.sin(t*s+o);
const drop=(t,t0,d=.7)=>{const u=(t-t0)/d;if(u<0)return 9;return 9*Math.exp(-5.2*u)*Math.cos(u*7)*(u<2.2?1:0)};
const sets=[];const S=(def)=>{def.g=grp();def.build(def.g,def);def.g.visible=false;sc.add(def.g);sets.push(def)};
/* ---- glowing brains ---- */
const BR=[[-1,.02],[-.93,.42],[-.58,.72],[0,.84],[.55,.73],[.92,.38],[1,-.02],[.82,-.3],[.45,-.36],[.1,-.42],[-.3,-.38],[-.6,-.46],[-.86,-.3]];
const ND=(()=>{const r=rng(12),o=[];while(o.length<58){const a=r()*2-1,b=r()*1.3-.45;if((a/.9)**2+((b-.18)/.56)**2<1&&b>-.33&&!o.some(p=>Math.hypot(p[0]-a,p[1]-b)<.14))o.push([a,b])}return o})();
const ED=[];ND.forEach((a,i)=>ND.forEach((b,j)=>{if(j>i&&Math.hypot(a[0]-b[0],a[1]-b[1])<.3)ED.push([i,j])}));
const glow=(x,X,Y,r,c,a)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.35,`rgba(${c},${a*.45})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)};
const RW=[[[.2,-.32],[.0,-.16],[-.3,-.08],[-.52,.02],[-.74,.26]],[[-.3,-.08],[-.3,.2],[-.12,.5],[.2,.6]]];
function brain(x,t,act,o={}){
 x.save();ell(x,.66,-.42,.3,.2);fill(x,'#c9798c');rr(x,.12,-.72,.2,.42,.08);fill(x,'#c9798c');
 blob(x,BR,.5);fill(x,'#eea0b0');x.save();x.clip();
 for(const p of[[[-.8,.5],[-.5,.3],[-.62,.05],[-.3,.0]],[[-.4,.8],[-.25,.45],[0,.4],[-.05,.1]],[[.15,.85],[.1,.55],[.4,.4],[.3,.1]],[[.6,.7],[.52,.4],[.78,.25],[.62,-.02]],[[-.9,-.05],[-.5,-.2],[0,-.12],[.5,-.18],[.9,-.02]],[[-.3,.62],[-.5,.6],[-.6,.45]],[[.3,.72],[.45,.55],[.38,.5]]]){x.beginPath();x.moveTo(...p[0]);for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];x.quadraticCurveTo(a[0]+.08,(a[1]+b[1])/2,b[0],b[1])}stroke(x,'#c46f86',.045)}
 x.fillStyle=`rgba(34,14,62,${.8*act})`;x.fillRect(-1.2,-1,2.4,2);
 if(act>.01){x.globalCompositeOperation='lighter';const c=o.col||'90,210,255';
  for(const[i,j]of ED){const a=ND[i],b=ND[j],m=(a[0]+b[0])/2,w=Math.pow(Math.max(0,Math.sin((Math.hypot(m,b[1]))*6-t*7+i*.4)),2);x.beginPath();x.moveTo(...a);x.lineTo(...b);stroke(x,`rgba(${c},${act*(.18+.5*w)})`,.013+.012*w)}
  ND.forEach((a,i)=>{const w=Math.pow(Math.max(0,Math.sin(Math.hypot(...a)*6-t*7+i*.4)),2);glow(x,a[0],a[1],.09+.07*w,i%3?c:'255,150,220',act*(.25+.4*w))});
  const R=(o.rw??1)*act;if(R>0)for(const p of RW){x.beginPath();x.moveTo(...p[0]);for(let i=1;i<p.length;i++)x.lineTo(...p[i]);stroke(x,`rgba(255,150,40,${.35*R})`,.15);x.beginPath();x.moveTo(...p[0]);for(let i=1;i<p.length;i++)x.lineTo(...p[i]);stroke(x,`rgba(255,205,70,${.9*R})`,.045);
   for(let k=0;k<3;k++){const u=((t*.9+k/3)%1)*(p.length-1),i=Math.floor(u),q=u-i;glow(x,lerp(p[i][0],p[i+1][0],q),lerp(p[i][1],p[i+1][1],q),.17,'255,215,110',.75*R)}}
  if(R>0){glow(x,-.52,.02,.34+.05*Math.sin(t*9),'255,140,30',.6*R);glow(x,.2,-.32,.24,'255,140,30',.6*R)}}
 x.restore();blob(x,BR,.5);stroke(x,o.line||CREAM,.045);x.restore()}
const dyn=(w,h,ppu,draw,tr=1)=>{const c=cv(Math.round(w*ppu),Math.round(h*ppu)),x=c.getContext('2d'),T=tex(c),m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:T,transparent:!!tr,depthWrite:!tr}));m.paint=(...a)=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(ppu,0,0,-ppu,c.width/2,c.height/2);draw(x,...a);T.needsUpdate=true};return m};
const person=(x,X,Y,s,c)=>{x.save();x.translate(X,Y);x.scale(s,s);ell(x,0,.16,.13);fill(x,c);x.beginPath();x.arc(0,-.16,.22,0,Math.PI);x.closePath();fill(x,c);x.restore()};
const BUB=['ME!','I...','MY','ME ME','I AM!','ME!'],BC=['#b22f28','#24485a','#7a4a9a','#c0601c','#2f8f86','#d5304a'];
const bubble=(s,c,fl)=>card([-.55,-.42,.55,.36],x=>{rr(x,-.55,-.24,1.1,.6,.2);fill(x,'#fffaf0');poly(x,[[fl?.1:-.1,-.22],[fl?.34:-.34,-.22],[fl?.32:-.32,-.42]]);fill(x,'#fffaf0');text(x,s,0,.06,s.length>4?.27:.36,'Lilita One',c)},{ppu:220});
const bill=()=>card([-.3,-.15,.3,.15],x=>{x.fillStyle='#5fa068';x.fillRect(-.3,-.15,.6,.3);x.strokeStyle='#d9efcf';x.lineWidth=.018;x.strokeRect(-.27,-.12,.54,.24);ell(x,0,0,.09);fill(x,'#d9efcf');text(x,'$',0,-.005,.16,'Lilita One','#2f6b3a')},{ppu:300,edge:.015});

/* A: neuroscience lab, 0-12.4 */
S({t0:-9,light:['#f3f8ff',2.4,1.75],
 back:page('#a9c8d3',x=>{x.fillStyle='#9dbecb';for(let i=-8;i<8;i++)for(let j=0;j<13;j++)if((i+j)%2)x.fillRect(i,j,1,1);x.fillStyle='#39566a';x.fillRect(-8,0,16,1.1);x.fillStyle='#e9f3f6';x.fillRect(-8,1.1,16,.1)}),
 floor:page('#dfe8ea',x=>{x.fillStyle='#cfdcdf';for(let i=-8;i<8;i++)for(let j=0;j<13;j++)if((i+j)%2)x.fillRect(i,j,1,1)}),
 build(g,d){
  d.mon=at(card([-2.2,-1.4,2.2,1.4],x=>{rr(x,-2.2,-1.4,4.4,2.8,.14);fill(x,'#2b3743');rr(x,-2.06,-1.22,4.12,2.48,.06);fill(x,'#0c1626');ell(x,0,-1.31,.035);fill(x,'#6ee7a8')},{ppu:220}),0,4.95,-1.9);
  d.scr=dyn(4.1,2.46,300,(x,t)=>{x.fillStyle='#0b1730';x.fillRect(-2.05,-1.23,4.1,2.46);x.strokeStyle='rgba(90,170,220,.13)';x.lineWidth=.008;for(let i=-10;i<11;i++){x.beginPath();x.moveTo(i*.2,-1.3);x.lineTo(i*.2,1.3);x.moveTo(-2.1,i*.2);x.lineTo(2.1,i*.2);x.stroke()}
   if(t<7){const k=clamp((t-1.2)/5.1);x.save();x.translate(-.6,.12);const pts=[];for(let r=1;r<4;r++)for(let i=0;i<r*6;i++){const a=i/(r*6)*2*Math.PI+r*.5+t*.05;pts.push([.36*r*Math.cos(a)*1.1,.31*r*Math.sin(a),r])}
     pts.forEach(([X,Y,r],i)=>{const q=clamp(k*pts.length*1.05-i);if(q<=0)return;const a=r==1?[0,0]:pts.slice(0,i).filter(p=>p[2]==r-1).sort((a,b)=>Math.hypot(a[0]-X,a[1]-Y)-Math.hypot(b[0]-X,b[1]-Y))[0];x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(lerp(a[0],X,q),lerp(a[1],Y,q));stroke(x,'rgba(110,231,200,.6)',.014)});
     pts.forEach(([X,Y,r],i)=>{const q=back(k*pts.length*1.05-i);if(k*pts.length*1.05-i>0){x.globalCompositeOperation='lighter';glow(x,X,Y,.17,'80,220,190',.35);x.globalCompositeOperation='source-over';person(x,X,Y,.33*q,['#6ee7c8','#8fd0ff','#ffd98a'][r-1])}});
     x.globalCompositeOperation='lighter';glow(x,0,0,.42,'255,190,70',.8);x.globalCompositeOperation='source-over';person(x,0,0,.62,'#ffd34e');x.restore();
     text(x,'PEOPLE YOU INFLUENCE',-.6,-1.1,.15,'Lilita One','#9be8d8');
     for(let i=0;i<5;i++){const h=clamp(k*5.4-i)*(.35+i*.33);rr(x,.95+i*.2,-.88,.15,Math.max(.02,h),.03);fill(x,['#3f7fd0','#3fa0d0','#40c0b0','#a8d060','#ffd34e'][i])}text(x,'SUCCESS',1.42,-1.1,.15,'Lilita One','#ffe9a8')}
   else{const a=ss(7,8.2,t),hot=ss(10.8,11.4,t);x.save();x.translate(-.72,.18);x.scale(1.13,1.13);brain(x,t,a*.95,{rw:ss(8.6,9.8,t),line:'#7fc8ff'});if(hot>0){x.beginPath();x.arc(-.5,.05,.36+.03*Math.sin(t*10),0,7);stroke(x,`rgba(255,80,80,${hot})`,.035)}x.restore();
     for(let i=0;i<4;i++){const X=.98+(i%2)*.66,Y=.78-Math.floor(i/2)*.78;x.save();x.translate(X,Y);ell(x,0,0,.26,.33);fill(x,'#26406b');x.save();x.clip();x.globalCompositeOperation='lighter';const r=rng(i+4);for(let k=0;k<6;k++)glow(x,(r()-.5)*.4,(r()-.5)*.5,.1+.1*r()+.03*Math.sin(t*4+k+i),['255,70,60','255,190,50','60,220,140','80,140,255'][k%4],.85*a);x.restore();ell(x,0,0,.26,.33);stroke(x,'#7fc8ff',.018);x.beginPath();x.moveTo(0,.32);x.lineTo(0,-.32);stroke(x,'rgba(150,210,255,.5)',.012);x.restore()}
     x.beginPath();for(let i=0;i<=200;i++){const X=-1.95+i*.0195,u=X*7-t*6;const y=-1.0+.05*Math.sin(u*2.1)+.13*Math.pow(Math.max(0,Math.sin(u)),12)-.06*Math.pow(Math.max(0,Math.sin(u+.5)),14);i?x.lineTo(X,y):x.moveTo(X,y)}stroke(x,'#6ee7a8',.018)}},0);d.scr.position.set(0,4.97,-1.84);
  // MRI scanner with the rabbit's head in the bore
  d.mri=grp(card([-1.5,0,1.5,3],x=>{rr(x,-1.4,0,2.8,.5,.1);fill(x,'#9fb2be');rr(x,-1.5,.12,3,2.86,.7);fill(x,'#eef4f7');ell(x,0,1.62,1.12);fill(x,'#cddbe3');ell(x,0,1.62,.94);fill(x,'#7fa3b5');ell(x,0,1.62,.84);fill(x,'#17303f');for(const g of[-1,1]){rr(x,g*1.28-.1,.55,.2,.4,.04);fill(x,'#2f8f9f');ell(x,g*1.28,.68,.045);fill(x,'#ffd34e')}},{ppu:220}));
  d.ring=dyn(2.2,2.2,160,(x,t,a)=>{for(let i=0;i<26;i++){const q=i/26*2*Math.PI+t*2.4;x.globalAlpha=a*(i/26);ell(x,.89*Math.cos(q),.89*Math.sin(q),.045);fill(x,'#58e0ff')}x.globalAlpha=1});d.ring.position.set(0,1.62,.03);
  d.pat=at(card([-.6,-.5,.6,1.1],x=>{bustHead(x,'rabbit');x.beginPath();x.arc(0,.05,.5,.35,Math.PI-.35);stroke(x,'#39566a',.07);for(const g of[-1,1]){rr(x,g*.5-.08,-.12,.16,.3,.05);fill(x,'#39566a')}},{edge:.02}),0,1.42,.08);d.pat.scale.setScalar(.72);
  d.bed=at(card([-.95,0,.95,1.05],x=>{rr(x,-.24,0,.48,.8,.05);fill(x,'#8ea3b0');rr(x,-.92,.72,1.84,.3,.1);fill(x,'#2f8f9f');rr(x,-.8,.92,1.6,.12,.05);fill(x,'#fff')},{ppu:220}),0,0,.75);d.mri.add(d.ring,d.pat,d.bed);d.mri.position.set(1.2,0,-.9);
  d.cart=grp(card([-.55,0,.55,2.5],x=>{for(const g of[-1,1]){ell(x,g*.36,.08,.08);fill(x,'#2b3743')}rr(x,-.5,.15,1,.95,.06);fill(x,'#e9f1f4');for(let i=0;i<3;i++){rr(x,-.42,.25+i*.28,.84,.22,.03);fill(x,'#b9ccd6');rr(x,-.1,.34+i*.28,.2,.04,.02);fill(x,'#39566a')}rr(x,-.05,1.05,.1,.5,.02);fill(x,'#8ea3b0');rr(x,-.52,1.45,1.04,.95,.07);fill(x,'#2b3743')},{ppu:220}));
  d.cs=dyn(.88,.76,240,(x,t)=>{x.fillStyle='#0b1f1c';x.fillRect(-.5,-.5,1,1);for(let k=0;k<3;k++){x.beginPath();for(let i=0;i<=70;i++){const X=-.44+i*.0126,u=X*(16+k*6)-t*(8+k*2);const y=.24-k*.24+.05*Math.sin(u)*Math.sin(u*.37+k);i?x.lineTo(X,y):x.moveTo(X,y)}stroke(x,['#6ee7a8','#ffd34e','#ff8a8a'][k],.017)}},0);d.cs.position.set(0,1.92,.04);d.cart.add(d.cs);d.cart.position.set(-2.1,0,-1.1);
  g.add(d.mon,d.scr,d.mri,d.cart)},
 cam:t=>{if(t<2.7)return{p:key([[0,[0,3.7,15.6]],[2.7,[0,3.6,14]]],t),l:[0,3.35,0]};
  if(t<6.95)return{p:key([[2.7,[0,4.2,12.1]],[6.95,[-.1,4.3,10.9]]],t),l:[-.05,4.25,-1]};
  if(t<9.5)return{p:key([[6.95,[0,3.0,13]],[9.5,[-.05,2.9,12]]],t),l:[-.02,2.7,0]};
  return{p:key([[9.5,[-.2,4.9,9]],[12.4,[-.6,5.0,7.0]]],t),l:key([[9.5,[-.3,4.75,-1.9]],[12.4,[-.68,4.95,-1.9]]],t)}},
 upd(t,d){d.scr.paint(t);d.cs.paint(t);d.ring.paint(t,1);d.pat.rotation.z=sway(t,.03,1.4);
  put(sci,-1.12,0,.7,t,{smile:.5,open:.95,brow:.35+.4*ss(10.4,11,t),lx:t<7?.7:t<9.5?.9:.3,ly:t<7?1:t<8.4?-.1:t<9.5?.9:1,tilt:t<7?-.06:.03,mouth:t>10.8&&t<11.8?.3:undefined,
   r:key([[.4,[.4,1.6]],[1.2,[2.25,.25]],[2.0,[2.4,.15]],[6.7,[2.35,.2]],[7.2,[1.0,.8]],[8.4,[1.0,.8]],[8.9,[2.4,.2]]],t),l:[.35,1.9+.12*Math.sin(t*5)]},{s:.84})}});

/* B: the rabbit talks about himself, 12.4-17.5 */
S({t0:12.4,light:['#ffe9cc',2.6,1.6],
 back:page('#e58a5c',x=>{x.fillStyle='rgba(255,236,190,.17)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,4);x.lineTo(20*Math.cos(q),4+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),4+20*Math.sin(q+.157));x.fill()}x.fillStyle='#a44f3a';x.fillRect(-8,0,16,1.2);x.fillStyle='#f6d79a';x.fillRect(-8,1.2,16,.1)}),floor:page('#8a5a3c',planks('#94613f','#855234')),
 build(g,d){d.box=grp(card([-.85,0,.85,.75],x=>{x.fillStyle='#b9824c';x.fillRect(-.85,0,1.7,.75);x.fillStyle='#96653a';for(const y of[.23,.48])x.fillRect(-.85,y,1.7,.035);text(x,'ALL ABOUT ME',0,.36,.2,'Lilita One','#5b2f1a')}));d.box.position.z=.62;
  d.gs=[['bear','#3f5a7a',{tie:'#c8414c'},-1.5,-.5],['cat','#a83a5a',{dress:1},1.5,-.5],['otter','#4c6b4a',{hat:'fedora',tie:'#e6b84c'},-2.45,.1],['pig','#5b4a7a',{glasses:1},2.45,.1]].map(([s,c,o,X,Zz])=>{const q=guest(s,c,o);q.position.set(X,0,Zz);q.scale.setScalar(.8);g.add(q);return q});
  d.bk=[['mouse','#2f7d78',{},-1.35,2.5],['sheep','#8c4a3a',{},1.4,2.5]].map(([s,c,o,X,Zz])=>{const q=guest(s,c,o);q.turn.rotation.y=Math.PI;q.position.set(X,0,Zz);q.scale.setScalar(.62);g.add(q);return q});
  d.sg=grp(card([-1.8,-1.85,1.8,0],x=>{rr(x,-1.8,-1.85,3.6,1.85,.14);fill(x,'#fff3d8');text(x,'30\u201340%',0,-.46,.76,'Lilita One','#c0392b');text(x,'OF ALL SPEECH',0,-1.02,.33,'Lilita One','#33203a');for(let i=0;i<10;i++){const X=-1.42+i*.315;rr(x,X-.13,-1.6,.26,.22,.07);fill(x,i<3?'#c0392b':i==3?'#e58a7a':'#d3c6ae');poly(x,[[X-.06,-1.59],[X+.02,-1.59],[X-.07,-1.69]]);fill(x,i<3?'#c0392b':i==3?'#e58a7a':'#d3c6ae')}},{ppu:260}));for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.022,9),new THREE.MeshLambertMaterial({color:'#f1e2c2',side:2}));m.position.set(s*1.4,4.4,-.02);d.sg.add(m)}
  d.bb=[0,1,2,3,4,5,6,7].map(i=>{const b=bubble(BUB[i%6],BC[i%6],i%2);g.add(b);return b});
  d.br=dyn(2.9,2.3,330,(x,t,a)=>{x.globalCompositeOperation='source-over';glow(x,0,.05,1.12,'255,225,130',.75*a);x.scale(1.16,1.16);brain(x,t,a)});g.add(d.box,d.sg,d.br)},
 cam:t=>t<15.55?{p:key([[12.4,[0,3.6,14.4]],[15.55,[0,3.5,13.1]]],t),l:[0,3.45,0]}:{p:key([[15.55,[0,4.1,9.6]],[17.5,[0,4.25,8.5]]],t),l:key([[15.55,[0,3.75,.6]],[17.5,[0,3.95,.6]]],t)},
 upd(t,d,T){pop(d.box,t,T+.55);d.gs.forEach((q,i)=>{pop(q,t,T+.6+i*.05);q.rotation.z=sway(t,.03,2,i)-Math.sign(q.position.x)*-.04*ss(14.5,15.5,t)});d.bk.forEach((q,i)=>{pop(q,t,T+.7);q.rotation.z=sway(t,.03,1.7,i+4);q.visible=q.visible&&t<15.55});
  d.sg.position.set(0,7.25+drop(t,13.35),.2);d.sg.rotation.z=sway(t,.014,1.8);d.sg.visible=t<15.55;
  const cu=t>=15.55;d.bb.forEach((b,i)=>{const per=2,u=((t-13.1-i*.26)%per)/per,on=t>13.1+i*.26,s=i%2?1:-1;b.visible=on;b.position.set(s*(cu?lerp(.95,1.12,u):lerp(.85,1.75,u)),(cu?lerp(3.0,4.0,u):lerp(3.2,4.9,u)),1.25+i*.02);b.scale.setScalar(Math.max(.01,back(u/.15)*(1-ss(.85,1,u)))*(cu?.62:.85));b.rotation.z=s*-.1+.08*Math.sin(t*6+i)});
  const a=ss(15.6,16.2,t);d.br.visible=cu;if(cu){d.br.paint(t,a);d.br.position.set(0,4.95+.03*Math.sin(t*3),.2);d.br.scale.setScalar(.98*Math.max(.01,back((t-15.5)/.4))*(1+.015*Math.sin(t*12)))}
  const tk=t>13.1?.25+.6*Math.abs(Math.sin(t*9.3))*(.6+.4*Math.sin(t*3.1)):0,w=Math.sin(t*6);
  put(bun,0,.62,.5,t,{talk:tk,open:1,wide:1.08,brow:.7,browIn:.1,smile:1,lx:.7*Math.sin(t*1.7),ears:.1*Math.sin(t*6),dy:.05*Math.abs(Math.sin(t*7)),lean:.05*Math.sin(t*3.5),l:cu?[.5,2.1+.25*w]:[1.3+.4*w,.9-.3*w],r:cu?[.5,2.1-.25*w]:[1.3-.4*w,.9+.3*w]},{pop:T+.65,s:.86})}});

/* C: split screen, 17.5-23.75 */
const FOOD=Math.max(0,TL.caps.find(c=>c[2]=='as food')[0]+.25),CASH=TL.caps.find(c=>c[2]=='or money.')[0]+.2,LIT=[18.7,FOOD,CASH];
S({t0:17.5,light:['#fff0dc',2.5,1.7],
 back:page('#2f2a5c',x=>{x.fillStyle='rgba(255,255,255,.05)';for(let i=-9;i<9;i++)for(let j=0;j<14;j++){ell(x,i+(j%2)*.5,j,.13);x.fill()}}),floor:page('#4a3f80',x=>{x.fillStyle='#443a76';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13)}),
 build(g,d){const mk=(sp,c,o)=>[0,1].map(q=>card([-.75,-1.0,.75,1.0],x=>{x.save();x.beginPath();x.rect(-.75,-1,1.5,2);x.clip();bustBody(x,c,o);x.scale(1.12,1.12);bustHead(x,sp,{grin:!q,open:q,...o});x.restore()},{ppu:280}));
  const DEF=[['rabbit','#7a4a9a','#e58a5c'],['pig','#3f7fa0','#7fb069'],['badger','#7a3a2a','#e6b84c']];
  d.p=DEF.map(([sp,c,bg],i)=>{const P=grp(card([-2.02,-.79,2.02,.79],x=>{rr(x,-2.02,-.79,4.04,1.58,.12);fill(x,bg);x.fillStyle='rgba(255,255,255,.16)';for(let k=0;k<9;k++){poly(x,[[-1.1,-.1],[-1.1+3*Math.cos(k*.7),-.1+3*Math.sin(k*.7)],[-1.1+3*Math.cos(k*.7+.35),-.1+3*Math.sin(k*.7+.35)]]);x.save();x.clip();x.fillRect(-2.02,-.79,2.2,1.58);x.restore()}rr(x,.02,-.7,1.9,1.4,.1);fill(x,'#1d1638')},{ppu:260}));
   const G=grp(...mk(sp,c,{tie:1}));G.scale.setScalar(.78);G.position.set(-1.28,-.02,.12);P.add(G);P.who=G;P.br=dyn(1.86,1.36,330,(x,t,a)=>{glow(x,0,0,.9,'255,200,90',.55*a);x.scale(.8,.8);x.translate(0,-.03);brain(x,t,a)});P.br.position.set(.97,0,.06);P.add(P.br);P.position.set(0,6.72-i*1.68,0);g.add(P);return P});
  d.me=[0,1,2].map(i=>{const b=bubble(['ME!','I','MY'][i],BC[i],0);b.scale.setScalar(.5);d.p[0].add(b);return b});
  d.cake=card([-.36,-.28,.36,.42],x=>{poly(x,[[-.34,-.24],[.34,-.24],[.34,.14],[-.34,.02]]);fill(x,'#ffe2a8');poly(x,[[-.34,-.1],[.34,-.02],[.34,.05],[-.34,-.03]]);fill(x,'#e0627a');blob(x,[[-.36,.0],[-.3,.12],[.34,.24],[.36,.1]],.4);fill(x,'#fff');ell(x,.14,.29,.09);fill(x,'#d5304a')});d.cake.scale.setScalar(.8);d.p[1].add(d.cake);
  d.bl=[...Array(9)].map(()=>{const b=bill();b.scale.setScalar(.62);d.p[2].add(b);return b});
  d.ga=grp(card([-1.45,-.1,1.45,1.5],x=>{x.beginPath();x.arc(0,.1,1.36,0,Math.PI);x.closePath();fill(x,'#fff3d8');['#7fb6d6','#7fcf9a','#ffd34e','#f59a3c','#e5484d'].forEach((c,i)=>{x.beginPath();x.arc(0,.1,1.02,Math.PI-i*Math.PI/5,Math.PI-(i+1)*Math.PI/5,true);x.lineWidth=.32;x.strokeStyle=c;x.stroke()});rr(x,-1.4,-.1,2.8,.42,.08);fill(x,'#33203a');text(x,'DOPAMINE',0,.1,.32,'Lilita One','#ffd34e')},{ppu:260}));d.ga.position.set(0,.72,.9);d.ga.scale.setScalar(.8);
  d.nd=at(card([-.06,0,.06,.86],x=>{poly(x,[[-.05,0],[.05,0],[0,.85]]);fill(x,'#33203a')},{edge:.012}),0,.36,.06);d.ga.add(d.nd);g.add(d.ga)},
 cam:t=>({p:key([[17.5,[0,4.0,14.2]],[18.6,[0,3.95,13.1]],[23.75,[0,3.95,12.5]]],t),l:[0,3.92,0]}),
 upd(t,d,T){d.p.forEach((P,i)=>{const a=ss(LIT[i],LIT[i]+.35,t);pop(P,t,T+.55+i*.22,.5);P.br.paint(t,a);const hit=t-LIT[i];P.scale.setScalar(1+(hit>0?.05*Math.exp(-5*hit)*Math.cos(hit*14):0));
   const m=i==0?Math.sin(t*17)>0&&t>18.4:i==1?Math.sin(t*9)>0:false;P.who.children[0].visible=!m;P.who.children[1].visible=m;P.who.rotation.z=.06*Math.sin(t*(i==0?6:3.5)+i);P.who.position.y=-.02+.03*Math.abs(Math.sin(t*(i==2&&a>.5?9:5)+i))});
  d.me.forEach((b,i)=>{const u=((t-18.4)*.9+i/3)%1;b.visible=t>18.4;b.position.set(-.62+.18*u,-.3+u*.75,.22+i*.01);b.scale.setScalar(.5*Math.max(.01,back(u/.2)*(1-ss(.8,1,u))))});
  const e=Math.abs(Math.sin(t*4.5));d.cake.position.set(lerp(-.55,-.95,e),lerp(-.35,-.12,e),.3);d.cake.rotation.z=.3*e;
  d.bl.forEach((b,i)=>{const u=((t*.75+i*.37)%1);b.position.set(-1.75+((i*.41)%1.35),.68-u*1.25,.2+(i%3)*.05);b.rotation.set(t*2+i,.5*Math.sin(t*3+i),i+t);b.visible=t>CASH-.9;});
  pop(d.ga,t,T+.9);const v=.06+.3*ss(LIT[0],LIT[0]+.5,t)+.3*ss(LIT[1],LIT[1]+.4,t)+.3*ss(LIT[2],LIT[2]+.4,t);d.nd.rotation.z=Math.PI/2-v*Math.PI+.03*Math.sin(t*22)*v}});

/* Cb: paying to talk, 23.75-26.65 */
S({t0:23.75,cut:1,light:['#ffeccc',2.6,1.65],
 back:page('#7fc0b4',x=>{x.fillStyle='rgba(255,255,255,.2)';for(let i=-8;i<8;i++)x.fillRect(i,0,.5,13)}),floor:page('#d9b27c',planks('#dcb681','#cfa56e')),
 build(g,d){d.stall=at(card([-2.3,0,2.3,5.6],x=>{for(const X of[-2.2,2.0]){x.fillStyle='#8a5530';x.fillRect(X,0,.2,4.6)}for(let i=0;i<10;i++){x.beginPath();x.moveTo(-2.3+i*.46,4.3);x.arc(-2.07+i*.46,4.05,.23,Math.PI,0,false);x.lineTo(-1.84+i*.46,4.8);x.lineTo(-2.3+i*.46,4.8);x.closePath();fill(x,i%2?'#fff3d8':'#c0392b')}rr(x,-1.75,4.55,3.5,1.0,.12);fill(x,'#33203a');text(x,'I WILL LISTEN',0,5.17,.45,'Lilita One','#ffd34e');text(x,'PAY HERE',0,4.78,.24,'Lilita One','#fff3d8')},{ppu:220}),0,0,-.9);
  d.sh=guest('sheep','#3f5a7a',{tie:'#e6b84c',glasses:1});d.sh.scale.setScalar(.82);d.sh.position.set(1.0,.35,-.2);
  d.ct=at(card([-2.2,0,2.2,1.45],x=>{x.fillStyle='#a5683a';x.fillRect(-2.1,0,4.2,1.3);x.fillStyle='#8a5530';for(let i=0;i<7;i++)x.fillRect(-2.1+i*.62,0,.04,1.3);x.fillStyle='#c98a50';x.fillRect(-2.2,1.24,4.4,.21)},{ppu:220}),0,0,.7);
  d.st=[...Array(12)].map((_,i)=>{const b=bill();g.add(b);return b});
  d.jar=at(card([-.42,0,.42,1.0],x=>{rr(x,-.4,0,.8,.8,.14);fill(x,'#d5eef0');rr(x,-.34,.05,.68,.42,.08);fill(x,'#5fa068');rr(x,-.36,.78,.72,.12,.04);fill(x,'#8fb9c0');text(x,'$',0,.27,.36,'Lilita One','#e9f7dd')}),.95,1.45,.72);
  d.bb=[0,1,2,3].map(i=>{const b=bubble(BUB[i],BC[i],0);g.add(b);return b});g.add(d.stall,d.sh,d.ct,d.jar)},
 cam:t=>({p:key([[23.75,[0,3.5,12.4]],[26.65,[0,3.4,11.1]]],t),l:[0,3.1,0]}),
 upd(t,d){d.sh.rotation.z=sway(t,.02,1.5);d.st.forEach((b,i)=>{const t0=24.1+i*.2,u=clamp((t-t0)/.5);b.visible=u>0&&u<1;b.position.set(lerp(-.65,.95,u),2.0+1.5*Math.sin(u*Math.PI)*.75+.3*u,1.15);b.rotation.set(0,u*5,u*7);b.scale.setScalar(1.1)});
  d.jar.scale.setScalar(1+.06*Math.abs(Math.sin((t-24.1)*Math.PI/.2*.5))*(t>24.6?1:0));
  d.bb.forEach((b,i)=>{const u=((t-23.8)*.8+i/3)%1;b.visible=i<3;b.position.set(-1.72+.06*Math.sin(i*2),2.95+u*.95,.5+i*.02);b.scale.setScalar(.62*Math.max(.01,back(u/.18)*(1-ss(.82,1,u))));b.rotation.z=.07*Math.sin(t*6+i)});
  const f=((t-24.1)/.4)%1,th=t>24?Math.sin(f*Math.PI):0;put(bun,-1.0,.4,-.1,t,{talk:.3+.55*Math.abs(Math.sin(t*9.5)),open:1,wide:1.08,brow:.7,smile:1,lx:.8,ears:.1*Math.sin(t*7),dy:.05*Math.abs(Math.sin(t*7)),r:[1.0+.7*th,1.4-.8*th],l:[.6,1.8]},{s:.86})}});

/* D: ballroom, 26.65-34.2 */
const CUT=29.9;
S({t0:26.65,light:['#ffe3b4',2.7,1.55],
 back:page('#8c2f45',x=>{for(let i=-3;i<4;i++){const X=i*2.3;x.beginPath();x.moveTo(X-.85,1.6);x.lineTo(X-.85,5.6);x.arc(X,5.6,.85,Math.PI,0,true);x.lineTo(X+.85,1.6);x.closePath();fill(x,'#1f2f55');stroke(x,'#e6b84c',.14);const r=rng(i+9);for(let k=0;k<14;k++){ell(x,X-.7+r()*1.4,2+r()*3.9,.02+.02*r());fill(x,'#ffe9b0')}x.beginPath();x.moveTo(X,1.6);x.lineTo(X,6.4);stroke(x,'#e6b84c',.05);x.fillStyle='#f3e0bd';x.fillRect(X+1.0,0,.3,8);x.fillStyle='#e6b84c';x.fillRect(X+.92,7.8,.46,.25);x.fillRect(X+.92,0,.46,.3)}x.fillStyle='#5e1c30';x.fillRect(-8,0,16,.5);x.fillStyle='#e6b84c';x.fillRect(-8,8.3,16,.18);x.fillStyle='#a8405a';x.fillRect(-8,8.48,16,5)}),
 floor:page('#e9d3a6',x=>{for(let i=-9;i<9;i++)for(let j=0;j<14;j++)if((i+j)%2){x.fillStyle='#7a3a48';x.fillRect(i,j,1,1)}}),
 build(g,d){const pr=[['bear','#6b2f4a',{hat:'top',tie:'#e6b84c'}],['cat','#2f7d78',{dress:1,hat:'tiara'}],['pig','#394a78',{glasses:1,tie:'#c8414c'}],['badger','#7a4a2a',{hat:'top',band:'#2f8f86'}],['mouse','#b0476b',{dress:1}],['sheep','#4b3f6b',{tie:'#f3bf3c'}],['duck','#2c5a48',{hat:'top'}],['otter','#9a6a22',{dress:1,hat:'tiara'}],['dog','#35557a',{tie:'#d5304a'}],['rabbit','#a3552a',{dress:1}]].map(([s,c,o])=>guest(s,c,{...o,talk:1})),pb=BUB.slice(0,5).flatMap((s,i)=>[bubble(s,BC[i],0),bubble(s,BC[i],1)]);
  d.c=[];const r=rng(21);let n=0;for(let z=-1.6;z<6.1;z+=.95){const hw=.165*(22-z)+.2,m=Math.round(hw*2/1.12);for(let i=0;i<m;i++){const X=-hw+(i+.5)*2*hw/m+(r()-.5)*.25;if(z>1.3&&Math.abs(X)<(z>3?1.35:.95))continue;const q=pr[n%10].clone(true),b=pb[(n*3)%10].clone(true);n++;q.position.set(X,0,z+(r()-.5)*.2);q.scale.setScalar(.72+r()*.1);g.add(q,b);d.c.push({q,b,X,z,o:r()*6,f:7+r()*6})}}d.count=n;
  d.a=pr[0].clone(true);d.b=pr[1].clone(true);d.a.scale.setScalar(.9);d.b.scale.setScalar(.9);d.b1=bubble('ME!',BC[0],0);d.b2=bubble('NO, ME!',BC[4],1);d.b3=bubble('ME ME',BC[2],0);g.add(d.a,d.b,d.b1,d.b2,d.b3);
  d.ch=[-2.5,2.5].map(X=>{const c=grp(card([-1,-.75,1,.3],x=>{x.fillStyle='#e6b84c';x.fillRect(-.04,-.3,.08,.6);blob(x,[[-.95,-.15],[0,-.55],[.95,-.15],[.85,-.32],[0,-.72],[-.85,-.32]],.4);fill(x,'#e6b84c');for(let i=-2;i<3;i++){const Xx=i*.4,Y=-.2-.2*Math.cos(i*.6);rr(x,Xx-.045,Y,.09,.24,.02);fill(x,'#fff7e0');ell(x,Xx,Y+.34,.05,.09);fill(x,'#ffb52e')}}));const l=new THREE.Mesh(new THREE.PlaneGeometry(.03,5),new THREE.MeshLambertMaterial({color:'#d9a94a',side:2}));l.position.y=2.7;c.add(l);c.position.set(X,8.4,-1.4);g.add(c);return c});
  d.ego=grp(card([-1.75,-1.8,1.75,2.5],x=>{ell(x,0,0,1.65,1.55);const q=x.createRadialGradient(-.5,.6,.1,0,0,1.8);q.addColorStop(0,'#ff8a8a');q.addColorStop(.5,'#e5383d');q.addColorStop(1,'#9a1f2a');x.fillStyle=q;x.fill();poly(x,[[-.16,-1.76],[.16,-1.76],[0,-1.5]]);fill(x,'#9a1f2a');text(x,'ME',0,-.08,1.7,'Lilita One','#fff3d8');ell(x,-.75,.85,.32,.17,.6);fill(x,'rgba(255,255,255,.55)');poly(x,[[-.8,1.35],[-.95,2.25],[-.42,1.85],[0,2.45],[.42,1.85],[.95,2.25],[.8,1.35]]);fill(x,'#ffd34e');for(const X of[-.5,0,.5]){ell(x,X,1.58,.1);fill(x,'#2f8f86')}},{ppu:200}));const s=new THREE.Mesh(new THREE.PlaneGeometry(.03,7),new THREE.MeshLambertMaterial({color:'#fff3d8',side:2}));s.position.set(0,-5.2,-.03);d.ego.add(s);g.add(d.ego)},
 cam:t=>t<CUT?{p:key([[26.65,[0,3.6,13.6]],[27.5,[0,3.4,12.2]],[CUT,[0,3.3,11.2]]],t),l:[0,3.25,0]}:{p:key([[CUT,[0,3.0,9.4]],[30.7,[0,3.15,9.8]],[33.9,[0,7.3,22]],[35,[0,7.3,22]]],t),l:key([[CUT,[0,2.1,3]],[30.7,[0,2.15,3]],[33.9,[0,4.35,0]]],t)},
 upd(t,d,T){const w=t>=CUT;d.c.forEach((c,i)=>{const v=w||c.z<.9;pop(c.q,t,T+.5+(i%7)*.03,.5);if(w)c.q.rotation.x=0;c.q.visible=c.q.visible&&v;const o=Math.sin(t*c.f+c.o)>-.1,k=c.q.children[0].children;k[0].visible=!o;k[2].visible=o;
    c.q.rotation.z=.07*Math.sin(t*3+c.o);c.q.position.y=.07*Math.abs(Math.sin(t*5+c.o));const u=((t*.8+c.o)%1.25)/1.25;c.b.visible=v&&t>T+1&&u<.86;c.b.position.set(c.X+(i%2?.16:-.16),3.35+.35*u+(i%3)*.15,c.z+.35);c.b.scale.setScalar(.74*Math.max(.01,back(u/.16)*(1-ss(.72,.86,u))));c.b.rotation.z=.1*Math.sin(t*5+c.o)});
  for(const[q,s,o]of[[d.a,-1,0],[d.b,1,2]]){pop(q,t,T+.6);if(w)q.rotation.x=0;const turn=(s<0)==(t<28.1||t>28.95);q.position.set(s*(w?1.75:.88)-s*(turn&&!w?.16:0),.06*Math.abs(Math.sin(t*7+o)),2.0+(turn?.12:0));q.rotation.z=-s*(turn?.09:-.05)+.03*Math.sin(t*8+o);const m=turn&&Math.sin(t*17)>-.2,k=q.children[0].children;k[0].visible=!m;k[2].visible=m}
  const B=(b,t0,t1,X,Y,s,push=0)=>{const e=ss(t1,t1+.22,t);b.visible=t>t0&&t<t1+.25&&!w;b.position.set(X+push*e*1.4,Y+e*.25,2.5+(push?0:.1));b.rotation.z=push*-e*.7+.05*Math.sin(t*9);b.scale.setScalar(s*Math.max(.01,back((t-t0)/.25)))};
  B(d.b1,27.45,28.1,-.6,4.55,1.35,-1);B(d.b2,28.1,28.95,.45,4.6,1.55,1);B(d.b3,28.95,29.9,-.35,4.65,1.8);
  d.ch.forEach((c,i)=>c.rotation.z=sway(t,.03,1.3,i));
  const e=ss(31.2,33.6,t);d.ego.visible=e>0;d.ego.position.set(.05*Math.sin(t*2),lerp(3.6,7.55,e),-.7);d.ego.scale.setScalar(Math.max(.01,lerp(.1,1.12,e))*(1+.015*Math.sin(t*8)));d.ego.rotation.z=sway(t,.04,1.6);
  if(w)put(fox,0,0,3,t,{open:.62,brow:.2+.4*ss(30.5,30.8,t),browIn:.15,smile:.35,lx:t<30.3?-.9:t<30.9?.9:t<31.5?-.3:0,ly:0,tilt:.02+.04*ss(31.2,31.7,t),l:[.14,.12],r:[.14,.12]},{s:.84})}});

/* D: next chapter + subscribe, 22-29 */
const talk=t=>{for(const k of['a6','a7']){const l=L[k];if(l&&t>=l.t&&t<l.t+l.d){const i=(t-l.t)*24;return lerp(l.env[Math.floor(i)]||0,l.env[Math.floor(i)+1]||0,i%1)}}return 0};
const PRESS=25.75;
const Z=12.2;S({t0:22.0+Z,light:['#ffeccc',2.6,1.6],
 back:page('#4a2a5c',x=>{x.fillStyle='rgba(255,190,150,.13)';for(let i=0;i<20;i++){const q=i*Math.PI/10;x.beginPath();x.moveTo(0,4.4);x.lineTo(20*Math.cos(q),4.4+20*Math.sin(q));x.lineTo(20*Math.cos(q+.157),4.4+20*Math.sin(q+.157));x.fill()}}),floor:page('#8a5a3c',planks('#94613f','#855234')),
 build(g,d){const str=(p,X)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.022,9),new THREE.MeshLambertMaterial({color:'#f1e2c2',side:2}));m.position.set(s*X,4.4,-.02);p.add(m)}};
  d.next=grp(card([-1.75,-1.05,2.05,0],x=>{poly(x,[[-1.75,0],[1.5,0],[2.05,-.525],[1.5,-1.05],[-1.75,-1.05]]);fill(x,'#2f8f86');poly(x,[[-1.67,-.08],[1.46,-.08],[1.93,-.525],[1.46,-.97],[-1.67,-.97]]);stroke(x,'#fff3d8',.03);text(x,'NEXT CHAPTER',-.12,-.535,.46,'Lilita One','#fff')},{ppu:300}));str(d.next,1.2);
  const btn=(c,s,f)=>card([-1.75,-.48,1.75,.48],x=>{rr(x,-1.75,-.48,3.5,.96,.2);fill(x,c);text(x,s,0,-.01,f,'Lilita One','#fff')},{ppu:300});
  d.b1=btn('#e02f2f','SUBSCRIBE',.62);d.b2=btn('#5c5661','SUBSCRIBED',.52);d.btn=grp(d.b1,d.b2);
  d.bell=card([-.36,-.75,.36,.1],x=>{ell(x,0,.02,.07);fill(x,'#d9a21f');blob(x,[[0,0],[.2,-.1],[.24,-.4],[.35,-.58],[-.35,-.58],[-.24,-.4],[-.2,-.1]],.4);fill(x,'#ffd84a');ell(x,0,-.64,.09);fill(x,'#d9a21f')});
  d.paw=card([-.3,-1.7,.34,.3],x=>{rr(x,-.24,-1.7,.5,1.3,.08);fill(x,'#7a4a9a');rr(x,-.28,-.72,.58,.2,.05);fill(x,'#fff');blob(x,[[-.24,-.55],[-.28,-.2],[-.1,-.05],[-.09,.22],[.05,.26],[.1,.0],[.28,-.12],[.27,-.55]],.45);fill(x,'#fff6e6')});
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
const TAG=[[0,3.9,'CHAPTER 2','NEW YORK, 1936 & THE BRAIN-SCAN TRAP']];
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
