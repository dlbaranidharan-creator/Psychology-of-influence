import {THREE,clamp,lerp,ss,key,rng,card,blob,poly,mir,ell,rr,text,fill,stroke,grp,at,brad,cv,tex} from './lib.js';
const SP={
 wolf:{fur:'#7f8794',dark:'#545c69',mask:'#e3e4e2',nose:'#24232b',iris:'#e0a32c',inner:'#c9b8b4',legs:'#3a322f',shoe:'#231d1c'},
 groom:{fur:'#f0812c',dark:'#a94a14',mask:'#fff0da',nose:'#3a221c',iris:'#6b3f1d',inner:'#ffd9b8',legs:'#33457c',shoe:'#1c2036'},
 expert:{fur:'#bf4a26',dark:'#5d2015',mask:'#fbe3c4',nose:'#2b1613',iris:'#3f9a55',inner:'#eebd98',legs:'#17161c',shoe:'#0d0c10'},
 lion:{fur:'#e8ab45',dark:'#8c4a1c',mask:'#fdeac2',nose:'#5a2a22',iris:'#7a5a1c',inner:'#f3cf94',legs:'#c98f1f',shoe:'#2a1a12',lid:'#cf8f30'},
 bear:{fur:'#7a4a30',dark:'#4a2c1c',mask:'#e3bd94',nose:'#2a1812',iris:'#7a5a2a',inner:'#d9a884',legs:'#3a4660',shoe:'#241b16',lid:'#653b25'},
 dale:{fur:'#a87850',dark:'#5e4230',mask:'#f0d9b8',nose:'#33211b',iris:'#4a6a86',inner:'#d9b48c',legs:'#4a4238',shoe:'#241b16',lid:'#8f6340'},
 sci:{fur:'#98a2b3',dark:'#4c5566',mask:'#eceff3',nose:'#2a2a33',iris:'#3f8f7a',inner:'#e9c3c8',legs:'#39475a',shoe:'#20262f',lid:'#7d8798'},
 pea:{fur:'#1f6fc4',dark:'#123f7a',mask:'#fff',nose:'#e8b23c',iris:'#1f9a8a',inner:'#fff',legs:'#f3ead8',shoe:'#e0325c',lid:'#1a5aa3',beak:'#f0c04a',paw:'#1f6fc4'},
 owl:{fur:'#a5774a',dark:'#5e3f26',mask:'#f3dfba',nose:'#e8a23c',iris:'#d98a1c',inner:'#f3dfba',legs:'#4a4238',shoe:'#2a1f18',lid:'#8a6039',beak:'#f0a63a',paw:'#8a6039'},
 ele:{fur:'#8f9db0',dark:'#66748a',mask:'#a5b2c3',nose:'#8f9db0',iris:'#5a4030',inner:'#d9a9b0',legs:'#2f3f63',shoe:'#1a1f2c',lid:'#7c8a9e',paw:'#8f9db0'},
 gold:{fur:'#e6ab55',dark:'#a86a28',mask:'#fdeac4',nose:'#2a1c18',iris:'#6b4020',inner:'#d59540',legs:'#4a5a78',shoe:'#2a2320',lid:'#cc9040'},
 bun:{fur:'#e9d3b4',dark:'#8a6a4a',mask:'#fff6e6',nose:'#e07f8c',iris:'#7a4a9a',inner:'#f3b3bb',legs:'#4a2f63',shoe:'#231a2c',lid:'#d3b68f',paw:'#fff6e6'},
 pen:{fur:'#2b3040',dark:'#1a1d29',mask:'#fdfbf4',nose:'#f0a63a',iris:'#3a6ea8',inner:'#fff',legs:'#f0a63a',shoe:'#e08a1f',lid:'#3d4356',beak:'#f5a92e',paw:'#2b3040'},
 bull:{fur:'#6b3f3a',dark:'#3d211f',mask:'#d9a68e',nose:'#2a1414',iris:'#8a5a1c',inner:'#d99a8a',legs:'#2f3f63',shoe:'#1a1f2c',lid:'#573029'},
 daisy:{fur:'#fbf7f3',dark:'#dccfd0',mask:'#ffffff',nose:'#ee8f9c',iris:'#4b7fc4',inner:'#f7bcc4',legs:'#fff',shoe:'#fff'}};
const headH={
 bird:[[0,.6],[.36,.55],[.6,.3],[.66,-.05],[.54,-.4],[.26,-.6],[0,-.64]],
 plain:[[0,.62],[.4,.58],[.7,.32],[.76,-.05],[.62,-.4],[.34,-.6],[0,-.64]],
 fox:[[0,.56],[.28,.56],[.56,.4],[.7,.1],[.92,-.2],[.66,-.27],[.38,-.5],[.14,-.64],[0,-.66]],
 wolf:[[0,.6],[.3,.58],[.6,.42],[.74,.16],[.98,-.02],[.78,-.12],[.92,-.32],[.64,-.34],[.4,-.55],[.16,-.68],[0,-.7]],
 round:[[0,.6],[.36,.57],[.66,.34],[.78,-.02],[.7,-.36],[.42,-.6],[.14,-.68],[0,-.69]],
 rab:[[0,.52],[.34,.5],[.62,.28],[.72,-.05],[.6,-.38],[.3,-.58],[0,-.62]]};
function head(id){const s=SP[id],k=s.beak?'bird':id=='ele'?'plain':id=='wolf'?'wolf':id=='daisy'||id=='bun'?'rab':id=='lion'||id=='dale'||id=='bear'||id=='sci'||id=='gold'||id=='bull'?'round':'fox';
 return card([-1,-.75,1,.72],x=>{
  blob(x,mir(headH[k]));fill(x,s.fur);x.save();x.clip();
  if(id=='owl'){for(const g of[-1,1]){ell(x,g*.29,.1,.33,.36);fill(x,s.mask)}blob(x,mir([[0,-.2],[.3,-.3],[.4,-.7],[0,-.75]]));fill(x,s.mask)}
  if(id=='pen'){for(const g of[-1,1]){ell(x,g*.27,.08,.31,.36,g*.15);fill(x,s.mask)}blob(x,mir([[0,.02],[.3,-.05],[.5,-.3],[.3,-.7],[0,-.75]]));fill(x,s.mask)}
  if(id=='pea'){for(const g of[-1,1]){ell(x,g*.3,.12,.27,.23,g*.15);fill(x,'#eaf6fb')}ell(x,0,.5,.3,.2);fill(x,'#2f9ad0')}
  if(id=='ele'){ell(x,0,.42,.42,.2);fill(x,'rgba(255,255,255,.13)')}
  if(!['rab','bird','plain'].includes(k)){blob(x,mir([[0,.0],[.14,.1],[.3,-.06],[.62,-.02],[1.05,-.16],[.8,-.5],[.4,-.75],[0,-.8]]));fill(x,s.mask);
   blob(x,mir([[0,.8],[.13,.7],[.1,.3],[0,.12]]));x.globalAlpha=.5;fill(x,s.dark);x.globalAlpha=1;
   if(k=='wolf'){for(const g of[-1,1]){poly(x,[[g*1,.1],[g*.72,.02],[g*1,-.08]]);fill(x,s.dark);blob(x,[[g*.12,.34],[g*.34,.42],[g*.56,.3],[g*.34,.3]]);fill(x,'#c9cbcd')}}
  }else{for(const g of[-1,1]){const q=x.createRadialGradient(g*.44,-.18,0,g*.44,-.18,.2);q.addColorStop(0,'rgba(250,150,165,.75)');q.addColorStop(1,'rgba(250,150,165,0)');x.fillStyle=q;x.fillRect(-1,-1,2,2)}}
  x.restore();
  if(id=='expert'){blob(x,[[-.42,.4],[-.3,.62],[.05,.71],[.4,.58],[.5,.36],[.2,.5],[-.1,.5]]);fill(x,s.dark);x.beginPath();x.moveTo(-.2,.6);x.quadraticCurveTo(.1,.66,.36,.5);stroke(x,'#94442c',.025)}
  if(id=='groom'){blob(x,[[-.16,.5],[-.12,.7],[.02,.62],[.12,.72],[.2,.52],[.02,.46]]);fill(x,'#ffa24d')}
 })}
function ear(id){const s=SP[id];if(id=='pea'||id=='pen')return grp();if(id=='bull')return card([-.45,-.2,.45,.75],x=>{blob(x,[[-.1,-.1],[-.4,.02],[-.42,.16],[0,.14]],.5);fill(x,s.fur);blob(x,[[-.12,0],[.02,.35],[.16,.66],[.26,.3],[.14,0]],.5);fill(x,'#f3e6c8')});if(id=='owl')return card([-.2,-.12,.2,.42],x=>{poly(x,[[-.17,-.1],[-.05,.4],[.17,-.1]]);fill(x,s.dark)});if(id=='ele')return card([-1.02,-.72,.12,.62],x=>{blob(x,[[.06,.32],[-.45,.58],[-.92,.36],[-.98,-.2],[-.66,-.64],[-.22,-.5],[.06,-.2]],.45);fill(x,s.fur);blob(x,[[-.1,.2],[-.45,.4],[-.78,.24],[-.82,-.16],[-.58,-.46],[-.25,-.34]],.45);fill(x,s.inner)});if(id=='gold')return card([-.3,-.85,.3,.16],x=>{blob(x,[[-.14,.12],[.14,.12],[.25,-.3],[.15,-.74],[-.08,-.8],[-.25,-.35]],.5);fill(x,'#c98436');x.beginPath();x.moveTo(-.02,-.1);x.quadraticCurveTo(.06,-.4,0,-.66);stroke(x,'#a86a28',.035)});if(id=='sci')return card([-.42,-.3,.42,.55],x=>{const p=[];for(let i=0;i<20;i++){const a=i*Math.PI/10,k=i%2?.4:.35;p.push([k*Math.cos(a),.12+k*Math.sin(a)])}blob(x,p,.4);fill(x,s.fur);ell(x,0,.1,.24);fill(x,s.inner)});if(id=='daisy'||id=='bun')return card([-.24,-.1,.24,1.35],x=>{blob(x,[[0,-.1],[.17,.1],[.23,.7],[.12,1.25],[0,1.34],[-.12,1.25],[-.23,.7],[-.17,.1]]);fill(x,s.fur);blob(x,[[0,.12],[.09,.25],[.13,.7],[.05,1.12],[-.05,1.12],[-.13,.7],[-.09,.25]]);fill(x,s.inner)});
 if(id=='lion'||id=='dale'||id=='bear')return card([-.3,-.15,.3,.42],x=>{ell(x,0,.12,.27);fill(x,s.fur);ell(x,0,.1,.16);fill(x,s.inner)});
 return card([-.36,-.15,.36,.82],x=>{blob(x,[[-.34,-.12],[-.26,.35],[0,.8],[.27,.35],[.34,-.12]],.35);fill(x,s.fur);x.save();x.clip();x.fillStyle=s.dark;x.beginPath();x.moveTo(-1,.42);x.lineTo(-.1,.5);x.lineTo(0,.4);x.lineTo(.1,.5);x.lineTo(1,.42);x.lineTo(1,2);x.lineTo(-1,2);x.fill();x.restore();blob(x,[[-.17,-.06],[-.12,.2],[0,.42],[.13,.2],[.18,-.06]],.35);fill(x,s.inner)})}
const TOR=[[0,1.42],[.26,1.42],[.56,1.26],[.66,.9],[.63,.4],[.68,0],[0,-.04]];
const lapel=(x,c,sh,tie)=>{poly(x,[[-.24,1.42],[.24,1.42],[0,.62]]);fill(x,sh);if(tie=='bow'){poly(x,[[0,1.2],[.2,1.31],[.2,1.09]]);fill(x,c.t);poly(x,[[0,1.2],[-.2,1.31],[-.2,1.09]]);fill(x,c.t);ell(x,0,1.2,.05);fill(x,c.t2)}else if(tie){poly(x,[[-.07,1.34],[.07,1.34],[.04,1.22],[.09,.86],[0,.72],[-.09,.86],[-.04,1.22]]);fill(x,c.t)}
 for(const g of[-1,1]){poly(x,[[g*.24,1.44],[g*.44,1.36],[g*.36,1.02],[0,.58]]);fill(x,c.l);stroke(x,c.e,.015)}};
const btn=(x,X,Y,c='#d9b25a')=>{ell(x,X,Y,.04);fill(x,c);ell(x,X,Y,.015);fill(x,'rgba(0,0,0,.4)')};
let noTabs=0;const OUT={
 pen:x=>{blob(x,mir(TOR.map(([a,b])=>[a*1.1,b])),.4);fill(x,'#2b3040');blob(x,mir([[0,1.3],[.3,1.2],[.5,.7],[.42,.12],[0,.0]]),.4);fill(x,'#fdfbf4');rr(x,-.5,1.14,1.0,.2,.1);fill(x,'#d5304a');rr(x,.14,.72,.2,.5,.05);fill(x,'#d5304a');x.fillStyle='#fff';x.fillRect(.14,.8,.2,.06)},
 bull:x=>{blob(x,mir(TOR.map(([a,b])=>[a*1.1,b])),.4);fill(x,'#24688a');poly(x,[[-.24,1.42],[.24,1.42],[0,1.0]]);fill(x,'#d9a68e');poly(x,[[.1,.95],[-.22,.55],[-.02,.55],[-.1,.2],[.24,.65],[.04,.65]]);fill(x,'#ffd34e')},
 pea:x=>{blob(x,mir(TOR),.4);const g=x.createLinearGradient(-.7,1.4,.7,0);g.addColorStop(0,'#ff5f93');g.addColorStop(1,'#c21f63');x.fillStyle=g;x.fill();lapel(x,{l:'#2a1636',e:'#f0c14b',t:'#f0c14b',t2:'#b5811f'},'#fff','bow');btn(x,.05,.42,'#f0c14b');btn(x,.05,.18,'#f0c14b');poly(x,[[.32,.96],[.36,1.14],[.44,1.02],[.52,1.12],[.55,.95]]);fill(x,'#7be0d0')},
 owl:x=>{blob(x,mir(TOR),.4);fill(x,'#efe3c8');blob(x,mir([[0,.75],[.26,1.4],[.5,1.3],[.6,.8],[.62,.02],[0,-.02]]),.3);fill(x,'#2f6b5e');poly(x,[[-.2,1.42],[.2,1.42],[0,.8]]);fill(x,'#fff7e6');for(const g of[-1,1]){poly(x,[[0,1.2],[g*.2,1.31],[g*.2,1.09]]);fill(x,'#c0392b')}btn(x,.04,.5);btn(x,.04,.28)},
 ele:x=>{blob(x,mir(TOR.map(([a,b])=>[a*1.12,b])),.4);fill(x,'#33466f');lapel(x,{l:'#43588a',e:'#22304f',t:'#e0a43a'},'#fff','tie');btn(x,.05,.42,'#d9e0ee');btn(x,.05,.18,'#d9e0ee');x.fillStyle='#fff';x.fillRect(.36,.98,.22,.06)},
 gold:x=>{blob(x,mir(TOR),.4);fill(x,'#3f8f6a');lapel(x,{l:'#56a980',e:'#2a6448',t:'#e6b84c'},'#fff7e6',0);poly(x,[[-.2,1.42],[.2,1.42],[0,1.02]]);fill(x,'#d5554a');for(let i=0;i<7;i++){x.beginPath();x.moveTo(-.6+i*.2,0);x.lineTo(-.6+i*.2,.12);stroke(x,'#2a6448',.02)}btn(x,.05,.42,'#fff3d8');btn(x,.05,.2,'#fff3d8')},
 sci:x=>{noTabs=1;COAT.doctor.b(x);noTabs=0},
 bun:x=>{blob(x,mir(TOR),.4);fill(x,'#7a4a9a');lapel(x,{l:'#8f5bb3',e:'#4a2f63',t:'#f3bf3c',t2:'#b5811f'},'#fff','bow');btn(x,.05,.4,'#f3bf3c');btn(x,.05,.16,'#f3bf3c');0},
 lion:x=>{blob(x,mir(TOR.map(([a,b])=>[a*1.08,b])),.4);const g=x.createLinearGradient(-.7,1.4,.7,0);g.addColorStop(0,'#ffe27a');g.addColorStop(.35,'#e9b22c');g.addColorStop(.55,'#ffe894');g.addColorStop(1,'#c98f1f');x.fillStyle=g;x.fill();lapel(x,{l:'#f7cf55',e:'#a06d12',t:'#1d1a1c'},'#2a1d2c',0);for(let i=0;i<9;i++){const u=i/8*Math.PI;ell(x,.24*Math.cos(u),1.24-.34*Math.sin(u),.04);fill(x,'#ffd84a');stroke(x,'#a06d12',.012)}ell(x,0,.84,.1);fill(x,'#ffd84a');stroke(x,'#a06d12',.02);text(x,'L',0,.835,.14,'Lilita One','#8a5a0c');btn(x,.05,.4,'#fff3b0');btn(x,.05,.16,'#fff3b0');poly(x,[[.32,.98],[.38,1.12],[.45,1.0],[.52,1.1],[.55,.96]]);fill(x,'#d5304a')},
 bear:x=>{blob(x,mir(TOR.map(([a,b])=>[a*1.06,b])),.4);fill(x,'#b8452f');x.save();x.clip();x.fillStyle='rgba(40,10,10,.35)';for(let i=-4;i<5;i++)x.fillRect(i*.26-.05,-1,.1,3);for(let i=-4;i<8;i++)x.fillRect(-1.2,i*.26-.05,2.4,.1);x.restore();poly(x,[[-.2,1.42],[.2,1.42],[0,1.05]]);fill(x,'#fff3d8');btn(x,0,.75,'#fff3d8');btn(x,0,.45,'#fff3d8');btn(x,0,.15,'#fff3d8')},
 dale:x=>{blob(x,mir(TOR),.4);fill(x,'#5b5348');lapel(x,{l:'#6d6457',e:'#3b352d',t:'#8b2f35'},'#f7f0e2','tie');poly(x,[[-.13,.74],[0,.58],[.13,.74],[.1,.5],[-.1,.5]]);fill(x,'#7b7264');btn(x,.05,.4,'#2f2a24');btn(x,.05,.16,'#2f2a24');x.fillStyle='#f7f0e2';x.fillRect(.32,.96,.22,.06)},
 wolf:x=>{blob(x,mir(TOR),.4);fill(x,'#54362a');lapel(x,{l:'#6b4735',e:'#3b241b',t:'#7d2f35'},'#efe6d8','tie');btn(x,.05,.45);btn(x,.05,.2);rr(x,-.5,.14,.28,.05,.02);fill(x,'#3b241b');rr(x,.24,.14,.28,.05,.02);fill(x,'#3b241b')},
 groom:x=>{blob(x,mir(TOR.map(([a,b])=>[a*1.08,b])),.4);fill(x,'#3d5597');lapel(x,{l:'#2c3f78',e:'#1e2c58',t:'#c8414c',t2:'#8d2630'},'#fff','bow');btn(x,.05,.4,'#e9e2cf');ell(x,.42,1.03,.09);fill(x,'#fff');ell(x,.42,1.03,.04);fill(x,'#f3bf3c');poly(x,[[.4,.95],[.36,.82],[.46,.93]]);fill(x,'#4c8f4c')},
 sales:x=>{blob(x,mir(TOR),.4);const g=x.createLinearGradient(-.7,1.4,.7,0);g.addColorStop(0,'#33313c');g.addColorStop(1,'#17161c');x.fillStyle=g;x.fill();lapel(x,{l:'#24232c',e:'#5a5868',t:'#0b0a0e'},'#ffffff','tie');btn(x,.05,.42,'#8b8998');btn(x,.05,.18,'#8b8998');poly(x,[[.32,.96],[.36,1.1],[.44,1.02],[.5,1.1],[.55,.96]]);fill(x,'#fff');rr(x,-.52,.16,.28,.05,.02);fill(x,'#0f0e13');rr(x,.24,.16,.28,.05,.02);fill(x,'#0f0e13')},
 daisy:x=>{blob(x,mir([[0,1.3],[.2,1.32],[.36,1.2],[.34,.85],[.44,.4],[.85,-.55],[1.0,-.95],[0,-1.0]]),.45);fill(x,'#fffaf5');x.save();x.clip();for(let i=0;i<5;i++){x.beginPath();const y=-.75+i*.26;for(let k=-8;k<9;k++){x.arc(k*.18,y,.09,Math.PI,0,false)}stroke(x,'#ecd9d2',.018)}x.fillStyle='#f0b9bf';x.fillRect(-1,.5,2,.1);x.restore();ell(x,0,.55,.09);fill(x,'#e58f9b')}};
const COAT={
 doctor:{b:x=>{blob(x,mir([[0,1.44],[.28,1.46],[.62,1.3],[.76,.9],[.76,.2],[.84,-.42],[0,-.46]]),.4);fill(x,'#fcfdff');poly(x,[[-.2,1.46],[.2,1.46],[0,.86]]);fill(x,'#a9d3e6');for(const g of[-1,1]){poly(x,[[g*.22,1.47],[g*.42,1.4],[g*.36,1.08],[0,.76]]);fill(x,'#eef3f8');stroke(x,'#b8c6d6',.016)}
   x.beginPath();x.moveTo(0,.76);x.lineTo(0,-.46);stroke(x,'#b8c6d6',.018);for(const y of[.5,.2,-.1])btn(x,.08,y,'#b9c4d2');for(const g of[-.62,.3]){rr(x,g,-.1,.34,.3,.03);stroke(x,'#b8c6d6',.018)}rr(x,.3,.62,.26,.2,.02);stroke(x,'#b8c6d6',.018);rr(x,.36,.76,.035,.16,.01);fill(x,'#d2433f');rr(x,.43,.76,.035,.14,.01);fill(x,'#3366aa');
   x.beginPath();x.moveTo(-.3,1.4);x.bezierCurveTo(-.36,.9,-.2,.6,0,.62);x.bezierCurveTo(.2,.6,.36,.9,.3,1.4);stroke(x,'#33404f',.05);x.beginPath();x.moveTo(0,.62);x.lineTo(-.02,.38);stroke(x,'#33404f',.05);ell(x,-.02,.32,.1);fill(x,'#c6ced8');ell(x,-.02,.32,.06);fill(x,'#7f8b99');tabs(x,'#fcfdff')},arm:'#fcfdff',cuff:'#dfe7ef'},
 prof:{b:x=>{blob(x,mir([[0,1.44],[.3,1.46],[.66,1.28],[.82,.8],[.86,.1],[1.0,-.62],[0,-.7]]),.4);fill(x,'#2d2440');poly(x,[[-.2,1.46],[.2,1.46],[0,1.0]]);fill(x,'#fff');for(const g of[-1,1]){poly(x,[[g*.2,1.47],[g*.42,1.42],[g*.3,.3],[g*.18,-.68],[g*.02,-.68],[g*.03,.9]]);fill(x,'#a3293d');x.beginPath();x.moveTo(g*.4,1.4);x.lineTo(g*.29,.3);x.lineTo(g*.18,-.66);stroke(x,'#e6b84c',.03);x.beginPath();x.moveTo(g*.6,.9);x.quadraticCurveTo(g*.52,.2,g*.62,-.6);stroke(x,'#1d162b',.03)}ell(x,0,.72,.11);fill(x,'#e6b84c');ell(x,0,.72,.06);fill(x,'#b5811f');tabs(x,'#2d2440')},arm:'#2d2440',cuff:'#a3293d'},
 captain:{b:x=>{blob(x,mir([[0,1.44],[.28,1.46],[.64,1.3],[.74,.9],[.7,.3],[.76,-.18],[0,-.22]]),.4);fill(x,'#1d3260');poly(x,[[-.2,1.46],[.2,1.46],[0,.9]]);fill(x,'#fff');poly(x,[[-.06,1.38],[.06,1.38],[.07,1.05],[0,.92],[-.07,1.05]]);fill(x,'#14203f');for(const g of[-1,1]){poly(x,[[g*.22,1.47],[g*.42,1.4],[g*.38,1.02],[0,.78]]);fill(x,'#2a4580');for(const y of[.6,.32,.04])btn(x,g*.2,y,'#f0c14b');rr(x,g>0?.42:-.7,1.24,.28,.09,.03);fill(x,'#f0c14b')}ell(x,.46,.86,.08);fill(x,'#f0c14b');tabs(x,'#1d3260')},arm:'#1d3260',cuff:'#f0c14b'}};
function tabs(x,c){if(noTabs)return;for(const g of[-1,1]){x.save();x.translate(g*.44,1.42);x.rotate(-g*.35);rr(x,-.09,-.06,.18,.24,.03);fill(x,c);x.beginPath();x.moveTo(-.09,.03);x.lineTo(.09,.03);x.setLineDash([.03,.03]);stroke(x,'#9a9a9a',.012);x.setLineDash([]);x.restore()}}
const HAT={
 doctor:()=>card([-.62,-.12,.62,.32],x=>{rr(x,-.6,-.07,1.2,.12,.05);fill(x,'#39475a');ell(x,0,.08,.2);fill(x,'#dfe8f0');ell(x,0,.08,.13);fill(x,'#a8bccd');ell(x,0,.08,.04);fill(x,'#39475a')}),
 prof:()=>card([-.95,-.2,.95,.42],x=>{blob(x,[[-.5,-.16],[-.52,.1],[.52,.1],[.5,-.16],[0,-.2]],.3);fill(x,'#1f1830');poly(x,[[-.93,.12],[0,.4],[.93,.12],[0,-.12]]);fill(x,'#33284b');x.beginPath();x.moveTo(0,.14);x.quadraticCurveTo(.5,.18,.7,.0);x.lineTo(.72,-.12);stroke(x,'#e6b84c',.035);rr(x,.66,-.2,.12,.12,.02);fill(x,'#e6b84c')}),
 captain:()=>card([-.75,-.2,.75,.5],x=>{blob(x,[[-.72,.2],[-.4,.42],[0,.48],[.4,.42],[.72,.2],[.5,.04],[-.5,.04]],.4);fill(x,'#fdfdf8');rr(x,-.52,-.08,1.04,.16,.03);fill(x,'#1d3260');blob(x,[[-.5,-.07],[0,-.02],[.5,-.07],[.3,-.18],[0,-.2],[-.3,-.18]],.4);fill(x,'#111827');ell(x,0,.14,.1);fill(x,'#f0c14b');text(x,'⚓',0,.135,.15,'DejaVu Sans','#1d3260')})};
const arm=(c,len=.62)=>card([-.17,-len-.05,.17,.14],x=>{rr(x,-.16,-len-.04,.32,len+.17,.15);fill(x,c)});
const fore=(c,cuff,paw)=>card([-.19,-.74,.19,.12],x=>{ell(x,0,-.6,.155,.14);fill(x,paw);x.beginPath();x.moveTo(-.05,-.7);x.lineTo(-.05,-.62);x.moveTo(.05,-.7);x.lineTo(.05,-.62);stroke(x,'rgba(0,0,0,.35)',.018);rr(x,-.145,-.52,.29,.63,.13);fill(x,c);rr(x,-.165,-.53,.33,.12,.04);fill(x,cuff)});
const leg=(c,s)=>card([-.22,-.95,.26,.1],x=>{rr(x,-.18,-.85,.36,.95,.08);fill(x,c);blob(x,[[-.19,-.94],[-.2,-.78],[.05,-.74],[.25,-.86],[.24,-.94]],.4);fill(x,s)});
const tail=id=>{const s=SP[id];if(id=='lion')return card([-.1,-.2,1.3,1.3],x=>{x.beginPath();x.moveTo(0,0);x.bezierCurveTo(.7,-.2,1.0,.2,.95,.8);stroke(x,s.fur,.14);blob(x,[[.95,.7],[1.14,.9],[1.0,1.28],[.8,.95]]);fill(x,s.dark)});return id=='daisy'?null:card([-.1,-.3,1.35,1.2],x=>{blob(x,[[0,0],[.35,-.24],[.85,-.12],[1.2,.35],[1.28,1.0],[1.12,1.16],[.85,.75],[.5,.38],[.12,.24]],.5);fill(x,s.fur);x.save();x.clip();x.beginPath();x.moveTo(.6,.72);x.lineTo(.9,.6);x.lineTo(1.0,.72);x.lineTo(1.15,.56);x.lineTo(1.5,.62);x.lineTo(1.5,2);x.lineTo(.6,2);fill(x,id=='wolf'?s.dark:s.mask);x.restore()})};
/* face painter */
function face(x,id,p){const s=SP[id];x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,640,512);x.setTransform(320,0,0,-320,320,256);
 const {open=1,lx=0,ly=0,brow=0,browIn=0,mouth=0,smile=.4,wide=1}=p,ex=id=='daisy'?.31:.3,ey=.13,R=(id=='groom'?.17:id=='wolf'?.135:.15);
 for(const g of[-1,1]){x.save();x.translate(g*ex,ey);const o=Math.max(.04,open),ry=R*1.12*wide;
  if(o<.12){x.beginPath();x.moveTo(-R,.0);x.quadraticCurveTo(0,-.07,R,.0);stroke(x,'#2a1d1d',.035)}else{
  ell(x,0,0,R,ry);x.save();x.clip();x.fillStyle='#fffdf6';x.fillRect(-1,-1,2,2);
  ell(x,lx*.06-g*.012,ly*.06,R*.6);fill(x,s.iris);ell(x,lx*.065-g*.012,ly*.065,R*.34);fill(x,'#17110f');ell(x,lx*.06+.035,ly*.06+.05,R*.16);fill(x,'#fff');
  x.fillStyle=id=='wolf'?'#69717e':id=='expert'?'#8f3319':s.lid||(id=='daisy'?'#ecdfe0':'#d4691b');const top=ry-(1-o)*2*ry;x.beginPath();x.moveTo(-1,top+g*browIn*-.03);x.lineTo(1,top+g*browIn*.03);x.lineTo(1,1);x.lineTo(-1,1);x.fill();x.restore();
  ell(x,0,0,R,ry);stroke(x,'#2a1d1d',.022);
  if(id=='daisy'){x.beginPath();x.moveTo(g*R*.8,ry*.5);x.lineTo(g*R*1.45,ry*.95);x.moveTo(g*R,ry*.15);x.lineTo(g*R*1.6,ry*.4);stroke(x,'#2a1d1d',.028)}}
  x.beginPath();const by=ry+.07+brow*.09;x.moveTo(-g*R*.85,by-browIn*.09);x.quadraticCurveTo(0,by+.05,g*R*1.1,by-.02+browIn*.05);stroke(x,id=='wolf'?'#3a404b':id=='daisy'?'#a99':s.dark,id=='wolf'?.065:.05);x.restore()}
 if(s.beak){const m=mouth>.12?mouth:0,c=p.grin?1:smile;x.save();x.translate(0,-.2);if(m){poly(x,[[-.13,-.02],[.13,-.02],[0,-.17-m*.2]]);fill(x,'#4b1420');poly(x,[[-.09,-.09-m*.12],[.09,-.09-m*.12],[0,-.2-m*.2]]);fill(x,'#d08a2a')}blob(x,[[-.17,.0],[0,.11],[.17,.0],[0,-.2]],.3);fill(x,s.beak);stroke(x,'#7a4a14',.018);for(const g of[-1,1]){x.beginPath();x.moveTo(g*.17,-.02);x.quadraticCurveTo(g*.25,-.05,g*.3,-.05+.11*c);stroke(x,'#2a1518',.026)}x.restore();return}
 // mouth
 const my=-.37,w=(.17+.05*smile)*(id=='ele'?1.6:1);x.save();
 if(mouth>.12){const h=.05+mouth*.15,W=w*(1-.25*mouth)+.02;const mp=()=>{x.beginPath();x.moveTo(-W,my+.04*smile);x.quadraticCurveTo(0,my-.03,W,my+.04*smile);x.bezierCurveTo(W*.9,my-h*1.25,-W*.9,my-h*1.25,-W,my+.04*smile)};mp();fill(x,'#4b1420');x.save();x.clip();ell(x,0,my-h*.95,W*.6,h*.42);fill(x,'#e8697a');x.fillStyle='#fff';x.fillRect(-W*.7,my-.035,W*1.4,.05);if(id=='expert'){x.fillStyle='#f5b92e';x.fillRect(W*.2,my-.035,.055,.05)}x.restore();mp();stroke(x,'#2a1518',.022)}
 else if(p.grin){x.beginPath();x.moveTo(-w*1.25,my+.07);x.quadraticCurveTo(0,my-.02,w*1.25,my+.07);x.quadraticCurveTo(0,my-.23,-w*1.25,my+.07);fill(x,'#fff');x.save();x.clip();if(id=='expert'){x.fillStyle='#f5b92e';x.fillRect(.05,my-.2,.06,.3)}for(let i=-4;i<5;i++){x.beginPath();x.moveTo(i*.058,my-.2);x.lineTo(i*.058,my+.1);stroke(x,'#c9bfb2',.01)}x.restore();x.beginPath();x.moveTo(-w*1.25,my+.07);x.quadraticCurveTo(0,my-.02,w*1.25,my+.07);x.quadraticCurveTo(0,my-.23,-w*1.25,my+.07);stroke(x,'#2a1518',.022)}
 else{x.beginPath();x.moveTo(-w,my+.09*smile);x.quadraticCurveTo(-w*.4,my-.07*smile,0,my+.01);x.quadraticCurveTo(w*.4,my-.07*smile,w,my+.09*smile);stroke(x,'#2a1518',.03)}
 x.beginPath();x.moveTo(0,-.24);x.lineTo(0,my+.02);stroke(x,'#2a1518',.02);
 if(id=='expert')for(const g of[-1,1]){blob(x,[[0,-.285],[g*.14,-.25],[g*.32,-.3],[g*.42,-.2],[g*.3,-.345],[g*.12,-.335]],.5);fill(x,'#2f120c')}
 x.restore()}
export function makeChar(id,seed=1){
 const s=SP[id],root=grp(),body=grp(),r=rng(seed*97);root.add(body);const C={id,root,body,coats:{},hats:{}};
 const cloth={wolf:['#54362a','#3b241b'],groom:['#3d5597','#fff'],pen:['#2b3040','#d5304a'],bull:['#24688a','#ffd34e'],expert:['#23222a','#ffffff'],daisy:['#fbf7f3','#f0b9bf'],lion:['#e9b22c','#fff'],dale:['#5b5348','#f7f0e2'],bear:['#b8452f','#fff3d8'],sci:['#fcfdff','#dfe7ef'],bun:['#7a4a9a','#fff'],gold:['#3f8f6a','#fff7e6'],pea:['#d93a78','#f0c14b'],owl:['#efe3c8','#2f6b5e'],ele:['#33466f','#fff']}[id];
 if(id!='daisy'){C.legs=[at(leg(s.legs,s.shoe),-.3,.95,0),at(leg(s.legs,s.shoe),.3,.95,.01)];root.add(...C.legs);if(!['dale','bear','sci','bun','pea','owl','ele','pen','bull'].includes(id))C.tail=at(tail(id),.35,1.05,-.12);if(C.tail)body.add(C.tail)}
 const bodyY=id=='daisy'?1.0:.85;
 const tor=at(card([-1.05,-1.05,1.05,1.5],OUT[id=='expert'?'sales':id]),0,0,.05);const B=grp(tor);at(B,0,bodyY,0);body.add(B);C.B=B;
 const mkArm=g=>{const sh=at(grp(),g*(id=='daisy'?.36:.6),1.2,.12),v={};const mk=(n,c,cu)=>{const u=at(arm(c),0,0,0),e=at(grp(at(fore(c,cu,s.fur=='#fbf7f3'?'#fff':(s.paw||s.dark)),0,0,.03),at(brad(),0,0,.05)),0,-.56,0);const G=grp(u,e);G.visible=false;sh.add(G);v[n]={G,e}};
   mk('base',...cloth);if(id=='expert')for(const k in COAT)mk(k,COAT[k].arm,COAT[k].cuff);sh.add(at(brad(),0,0,.06));B.add(sh);return{sh,v,g}};
 C.L=mkArm(-1);C.R=mkArm(1);
 if(id=='expert')C.L.v.base.e.add(at(card([-.15,-.13,.15,.13],x=>{x.fillStyle='#3d4048';x.fillRect(-.15,-.055,.3,.11);rr(x,-.11,-.12,.22,.24,.04);fill(x,'#4a4e58');rr(x,-.08,-.055,.16,.12,.02);fill(x,'#b9d8a6');x.fillStyle='#1d2a18';x.fillRect(-.055,-.02,.04,.05);x.fillRect(.01,-.02,.04,.05)},{ppu:320,edge:.012}),0,-.4,.07));
 if(id=='expert')for(const k in COAT){const c=grp(card([-1.05,-.75,1.05,1.7],COAT[k].b));B.add(c);c.visible=false;C.coats[k]=c}
 const H=at(grp(),0,bodyY+1.78,.4);body.add(H);C.H=H;
 if(id=='lion'){const mane=(R,n,c,sd)=>card([-R-.1,-R-.1,R+.1,R+.1],x=>{const q=rng(sd),p=[];for(let i=0;i<n*2;i++){const a=i/n*Math.PI,k=i%2?R*(.95+q()*.1):R*.8;p.push([k*Math.sin(a)*1.02,k*Math.cos(a)*.98])}blob(x,p,.45);fill(x,c);x.save();x.clip();for(let i=0;i<n;i++){const a=i/n*2*Math.PI;x.beginPath();x.moveTo(.55*Math.sin(a),.55*Math.cos(a));x.lineTo(R*.88*Math.sin(a+.05),R*.88*Math.cos(a+.05));stroke(x,'rgba(60,20,0,.22)',.03)}x.restore()});C.m1=at(mane(1.28,15,'#7a3a14',4),0,-.02,-.2);C.m2=at(mane(1.06,13,'#b0601f',6),0,0,-.12);H.add(C.m1,C.m2)}
 if(id=='dale'){H.add(at(card([-.7,.1,.7,.75],x=>{blob(x,[[-.66,.16],[-.66,.46],[-.34,.7],[-.18,.68],[-.1,.74],[.36,.72],[.66,.46],[.67,.16],[.58,.32],[.3,.4],[-.02,.5],[-.2,.6],[-.36,.46],[-.56,.34]],.45);fill(x,'#4a3527');x.beginPath();x.moveTo(-.25,.7);x.quadraticCurveTo(.1,.62,.5,.4);stroke(x,'#7b5c44',.03)}),0,.02,.03));H.add(at(card([-.62,-.12,.62,.4],x=>{for(const g of[-1,1]){ell(x,g*.3,.13,.235);stroke(x,'#3a2d22',.045)}x.beginPath();x.moveTo(-.07,.15);x.quadraticCurveTo(0,.2,.07,.15);x.moveTo(-.53,.16);x.lineTo(-.62,.2);x.moveTo(.53,.16);x.lineTo(.62,.2);stroke(x,'#3a2d22',.045)},{edge:0,thick:false}),0,0,.06))}
 if(id=='sci'){H.add(at(card([-.35,.35,.4,.85],x=>{blob(x,[[-.3,.5],[-.2,.74],[0,.68],[.12,.82],[.34,.6],[.2,.46],[-.1,.44]],.5);fill(x,'#4c5566')}),0,.02,.03));H.add(at(card([-.62,-.12,.62,.4],x=>{for(const g of[-1,1]){ell(x,g*.3,.13,.235);stroke(x,'#a3293d',.045)}x.beginPath();x.moveTo(-.07,.15);x.quadraticCurveTo(0,.2,.07,.15);stroke(x,'#a3293d',.045)},{edge:0,thick:false}),0,0,.06))}
 const eY=id=='ele'?.08:id=='owl'?.46:id=='gold'?.36:id=='daisy'||id=='bun'?.36:id=='sci'?.3:.38,eX=id=='ele'?.6:id=='owl'?.42:id=='gold'?.62:id=='daisy'||id=='bun'?.26:id=='sci'?.72:id=='bull'?.5:id=='lion'||id=='dale'||id=='bear'?.56:.47;C.eL=at(ear(id),-eX,eY,-.05);C.eR=at(ear(id),eX,eY,-.05);C.er0=id=='ele'?.05:id=='owl'?.12:id=='gold'?-.22:id=='daisy'||id=='bun'?.14:.3;H.add(C.eL,C.eR,head(id));if(id=='ele'||id=='bull')C.eR.scale.x=-1;if(id=='pea'){const cr=C.crest=card([-.75,-.05,.75,1.0],x=>{for(let i=-3;i<4;i++){const a=i*.24,X=.85*Math.sin(a),Y=.85*Math.cos(a)-.02;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(X*.4,Y*.6,X,Y);stroke(x,'#1f9a8a',.045);ell(x,X,Y,.11,.13,-a);fill(x,'#2fc0a8');ell(x,X,Y-.005,.065,.08,-a);fill(x,'#f0c14b');ell(x,X,Y-.01,.035,.045,-a);fill(x,'#1f3f9a')}});H.add(at(cr,0,.48,-.03));C.shades=at(card([-.72,-.2,.72,.36],x=>{for(const g of[-1,1]){rr(x,g*.3-.27,-.13,.54,.48,.17);stroke(x,'#e0325c',.055);poly(x,[[g*.52,.33],[g*.7,.36],[g*.56,.2]]);fill(x,'#e0325c')}x.beginPath();x.moveTo(-.05,.16);x.quadraticCurveTo(0,.2,.05,.16);stroke(x,'#e0325c',.055)},{edge:0,thick:false}),0,0,.06);H.add(C.shades);
   C.fan=at(card([-1.95,-.6,1.95,2.0],x=>{for(const[R,n,o]of[[1.85,15,0],[1.4,13,.5]])for(let i=0;i<n;i++){const a=((i+o*.0)/(n-1)-.5)*3.6,X=R*Math.sin(a),Y=R*Math.cos(a);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(X*.5-Y*.05,Y*.5+X*.05,X,Y);stroke(x,R>1.5?'#1c8a6a':'#26a884',.2);x.save();x.translate(X*.92,Y*.92);x.rotate(-a);ell(x,0,0,.17,.22);fill(x,R>1.5?'#26a884':'#3fc9a0');ell(x,0,.0,.115,.15);fill(x,'#f0c14b');ell(x,0,-.02,.07,.09);fill(x,'#1f3f9a');x.restore()}},{ppu:260}),0,1.35,-.3);body.add(C.fan)}if(id=='owl')H.add(at(card([-.7,-.25,.7,.45],x=>{for(const g of[-1,1]){ell(x,g*.3,.13,.25);stroke(x,'#3a2d22',.045)}x.beginPath();x.moveTo(-.06,.16);x.quadraticCurveTo(0,.2,.06,.16);stroke(x,'#3a2d22',.045)},{edge:0,thick:false}),0,0,.06));if(id=='gold'){C.eL.position.z=C.eR.position.z=.05}
 const fc=cv(640,512);C.fx=fc.getContext('2d');C.ft=tex(fc);const fm=new THREE.Mesh(new THREE.PlaneGeometry(2,1.6),new THREE.MeshLambertMaterial({map:C.ft,transparent:true,depthWrite:false}));fm.position.z=.02;fm.receiveShadow=true;H.add(fm);
 if(id=='ele'){C.trunk=at(card([-.24,-.72,.55,.14],x=>{x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-.02,-.3,-.06,-.58,.12,-.6);x.bezierCurveTo(.26,-.61,.34,-.54,.4,-.44);stroke(x,'#66748a',.27);x.stroke();stroke(x,'#9aa8ba',.23);for(let i=0;i<4;i++){x.beginPath();x.moveTo(-.09,-.14-i*.1);x.quadraticCurveTo(0,-.17-i*.1,.08,-.14-i*.1);stroke(x,'#7c8a9e',.018)}},{edge:.02}),0,-.12,.08);H.add(C.trunk)}else if(!s.beak)H.add(at(card([-.13,-.1,.13,.08],x=>{blob(x,id=='daisy'?[[-.07,.04],[.07,.04],[0,-.05]]:[[-.12,.05],[0,.075],[.12,.05],[.05,-.06],[0,-.09],[-.05,-.06]],.5);fill(x,s.nose);ell(x,-.03,.03,.03,.014);fill(x,'rgba(255,255,255,.55)')},{edge:0}),0,-.2,.07));
 if(id=='daisy'){H.add(at(card([-.6,-.12,.6,.2],x=>{for(let i=-3;i<4;i++){const X=i*.16,Y=.1-Math.abs(i)*.035;for(let k=0;k<5;k++){ell(x,X+.055*Math.cos(k*1.257),Y+.055*Math.sin(k*1.257),.045);fill(x,i%2?'#f7a8b4':'#fff')}ell(x,X,Y,.035);fill(x,'#f3bf3c')}}),0,.38,.06));
  const veil=card([-1,-2.2,1,.5],x=>{x.globalAlpha=1;blob(x,mir([[0,.48],[.5,.3],[.8,-.6],[.98,-2.1],[0,-2.15]]),.5);fill(x,'#f3eaf0');for(let i=-4;i<5;i++){x.beginPath();x.moveTo(i*.08,.3);x.quadraticCurveTo(i*.16,-.8,i*.22,-2.1);stroke(x,'#e2d3de',.015)}});H.add(at(veil,0,.0,-.16))}
 if(id=='expert')for(const k in HAT){const h=at(HAT[k](),0,k=='doctor'?.42:.55,.1);h.visible=false;H.add(h);C.hats[k]=h}
 // blinks
 C.bl=[];let q=r()*2;while(q<90){C.bl.push(q);q+=1.8+r()*2.6}
 C.wear=k=>{for(const n in C.coats){C.coats[n].visible=n==k;C.hats[n].visible=n==k}for(const a of[C.L,C.R])for(const n in a.v)a.v[n].G.visible=n==(k||'base')};
 C.wear(null);
 C.pose=(t,p)=>{const talk=p.talk||0,br=Math.sin(t*2.1+seed)*.012;
  B.scale.y=1+br*.7;body.position.y=(p.dy||0);body.rotation.z=(p.lean||0)+Math.sin(t*1.1+seed*2)*.012+talk*.012*Math.sin(t*9);
  H.position.y=bodyY+1.78+br*2+talk*.035;H.rotation.z=(p.tilt||0)+Math.sin(t*.9+seed)*.02+talk*.025*Math.sin(t*7);H.rotation.y=(p.turn||0)*.5;
  if(C.tail)C.tail.rotation.z=Math.sin(t*1.7+seed)*.09+(p.tail||0);
  const f=Math.max(0,Math.sin(t*1.3+seed*3)-.93)*3;C.eL.rotation.z=C.er0+f+(p.ears||0);C.eR.rotation.z=-C.er0-f*.6-(p.ears||0);
  const jit=p.shake?Math.sin(t*41)*.05*p.shake:0;
  for(const[a,v]of[[C.L,p.l||[.12,.1]],[C.R,p.r||[.12,.1]]]){a.sh.rotation.z=a.g*v[0]+Math.sin(t*1.9+a.g+seed)*.02+jit;for(const n in a.v)a.v[n].e.rotation.z=a.g*v[1]+talk*.08*Math.sin(t*6+a.g)}
  let op=p.open??1;for(const b of C.bl){const d=Math.abs(t-b);if(d<.09)op=Math.min(op,d/.09)}
  face(C.fx,id,{...p,open:op,mouth:p.mouth??talk});C.ft.needsUpdate=true};
 return C}
/* simple busts */
export const BUST={bear:['#8b5a3a','#d9b48c'],cat:['#e2b04d','#fff1cf'],mouse:['#9d9aa8','#e8dfe6'],dog:['#c98a55','#fff0d8'],badger:['#4b4f58','#f4f1ea'],pig:['#f0a3a0','#ffc9c2'],sheep:['#f3ece0','#4b423f'],otter:['#7a5240','#e9cda6'],duck:['#fff3c9','#f29b2e'],rabbit:['#e9d3b4','#fff6e6']};
export function bustHead(x,sp,o={}){const[c,m]=BUST[sp],bk=o.back;x.save();
 const e=(X,Y,r,ri)=>{for(const g of[-1,1]){ell(x,g*X,Y,r);fill(x,c);if(!bk){ell(x,g*X,Y,r*.55);fill(x,ri||m)}}};
 if(sp=='bear'||sp=='badger'||sp=='otter')e(.34,.36,.15);if(sp=='mouse')e(.4,.36,.26,'#f2b7c0');
 if(sp=='rabbit')for(const g of[-1,1]){ell(x,g*.2,.62,.11,.32,-g*.12);fill(x,c);if(!bk){ell(x,g*.2,.6,.055,.22,-g*.12);fill(x,'#f3b3bb')}}
 if(sp=='cat')for(const g of[-1,1]){poly(x,[[g*.44,.2],[g*.4,.62],[g*.1,.4]]);fill(x,c)}
 if(sp=='pig')for(const g of[-1,1]){poly(x,[[g*.42,.2],[g*.5,.5],[g*.14,.4]]);fill(x,'#d98480')}
 blob(x,mir([[0,.44],[.3,.4],[.48,.12],[.48,-.18],[.28,-.4],[0,-.45]]));fill(x,sp=='sheep'&&!bk?m:c);
 if(sp=='sheep')for(let i=0;i<7;i++){ell(x,-.4+i*.133,.34+.1*Math.sin(i*Math.PI/6),.15);fill(x,c)}
 if(sp=='badger')for(const g of bk?[0]:[-1,1]){rr(x,g*.24-.09,-.2,.18,.62,.08);fill(x,m)}
 if(sp=='dog')for(const g of[-1,1]){blob(x,[[g*.36,.34],[g*.58,.16],[g*.56,-.24],[g*.42,-.2],[g*.4,.1]]);fill(x,'#8b5630')}
 if(!bk){const dk=sp=='sheep'?'#fff':'#231a1a';if(sp=='duck'){blob(x,mir([[0,-.02],[.22,-.08],[.26,-.16],[0,-.24]]));fill(x,m)}else if(sp!='sheep'){ell(x,0,-.16,.24,.19);fill(x,m)}
  for(const g of[-1,1]){ell(x,g*.18,.1,.05,.065);fill(x,sp=='badger'?'#231a1a':dk);ell(x,g*.18+.015,.125,.018);fill(x,sp=='sheep'?'#222':'#fff')}
  if(sp!='duck'){ell(x,0,-.08,.06,.045);fill(x,sp=='pig'?'#d98480':'#231a1a');x.beginPath();x.moveTo(-.14,-.18);x.quadraticCurveTo(0,-.32,.14,-.18);if(o.grin){x.closePath();fill(x,'#fff')}stroke(x,dk,.022)}
  if(o.open){ell(x,0,-.24,.13,.12);fill(x,'#4b1420');ell(x,0,-.3,.075,.045);fill(x,'#e8697a')}
  if(o.glasses)for(const g of[-1,1]){ell(x,g*.18,.1,.12);stroke(x,'#c79b3b',.025)}
  if(o.mirror){x.beginPath();x.moveTo(-.45,.24);x.quadraticCurveTo(0,.36,.45,.24);stroke(x,'#39475a',.05);ell(x,0,.32,.1);fill(x,'#dfe8f0');ell(x,0,.32,.04);fill(x,'#6e8499')}}
 x.restore()}
export function bustBody(x,c,o={}){blob(x,mir([[0,-.36],[.22,-.38],[.52,-.56],[.6,-1.3],[0,-1.32]]),.4);fill(x,c);if(o.coat){poly(x,[[-.14,-.38],[.14,-.38],[0,-.85]]);fill(x,o.sh||'#9cc3d8');poly(x,[[-.03,-.44],[.03,-.44],[.05,-.7],[0,-.78],[-.05,-.7]]);fill(x,'#7d2f35');for(const g of[-1,1]){poly(x,[[g*.14,-.36],[g*.3,-.4],[g*.24,-.66],[0,-.92]]);fill(x,'#eef2f6');stroke(x,'#b8c6d6',.014)}x.beginPath();x.moveTo(0,-.92);x.lineTo(0,-1.3);stroke(x,'#b8c6d6',.014)}}

/* full-body guest with a printed back */
export function guest(sp,col,o={}){const G=grp(),dr=(bk,op)=>x=>{x.fillStyle=o.legs||'#2b2730';for(const g of[-1,1]){rr(x,g*.24-.15,.02,.3,.8,.06);fill(x,o.legs||'#2b2730');ell(x,g*.26+(bk?0:.04),.06,.2,.09);fill(x,'#17131a')}
  x.save();x.translate(0,2.62);
  if(o.dress){blob(x,mir([[0,-.36],[.3,-.42],[.5,-.7],[.42,-1.15],[.85,-2.35],[0,-2.42]]),.4);fill(x,col);if(!bk)for(let i=0;i<9;i++){const u=i/8*Math.PI;ell(x,.27*Math.cos(u),-.46-.2*Math.sin(u),.045);fill(x,'#fffdf4')}}
  else{blob(x,mir([[0,-.36],[.3,-.4],[.6,-.62],[.66,-1.2],[.62,-1.9],[0,-1.94]]),.4);fill(x,col);if(!bk){poly(x,[[-.17,-.38],[.17,-.38],[0,-1.0]]);fill(x,'#fbf5e8');if(o.tie){poly(x,[[-.04,-.5],[.04,-.5],[.07,-.85],[0,-.96],[-.07,-.85]]);fill(x,o.tie)}else for(const g of[-1,1]){poly(x,[[0,-.52],[g*.15,-.44],[g*.15,-.6]]);fill(x,'#17131a')}for(const g of[-1,1]){poly(x,[[g*.17,-.36],[g*.34,-.4],[g*.28,-.72],[0,-1.06]]);fill(x,'rgba(0,0,0,.28)')}btn(x,.04,-1.2);btn(x,.04,-1.45)}else{x.beginPath();x.moveTo(0,-1.35);x.lineTo(0,-1.92);stroke(x,'rgba(0,0,0,.35)',.02)}}
  for(const g of[-1,1]){x.beginPath();x.moveTo(g*.56,-.66);x.quadraticCurveTo(g*.82,-1.1,g*.66,-1.5);stroke(x,'rgba(0,0,0,.35)',.3);x.beginPath();x.moveTo(g*.56,-.66);x.quadraticCurveTo(g*.82,-1.1,g*.66,-1.5);stroke(x,col,.25);ell(x,g*.65,-1.58,.13);fill(x,BUST[sp][0]);stroke(x,'rgba(0,0,0,.25)',.015)}
  x.scale(1.12,1.12);bustHead(x,sp,{back:bk,grin:!bk&&o.grin,open:op,glasses:o.glasses});
  if(o.hat=='top'){rr(x,-.3,.42,.6,.55,.04);fill(x,'#231e29');rr(x,-.46,.34,.92,.11,.05);fill(x,'#231e29');x.fillStyle=o.band||'#a3293d';x.fillRect(-.3,.45,.6,.1)}
  if(o.hat=='fedora'){blob(x,[[-.32,.36],[-.28,.72],[0,.66],[.28,.72],[.32,.36]],.4);fill(x,o.hc||'#6b4f39');rr(x,-.56,.3,1.12,.11,.06);fill(x,o.hc||'#6b4f39');x.fillStyle='#2b2018';x.fillRect(-.31,.41,.62,.09)}
  if(o.hat=='cap'){blob(x,[[-.44,.3],[-.4,.55],[0,.66],[.4,.55],[.44,.3]],.4);fill(x,'#7b6a52');rr(x,-.3,.24,.72,.1,.05);fill(x,'#5c4e3b')}
  if(o.hat=='tiara'){poly(x,[[-.25,.38],[-.28,.6],[-.12,.5],[0,.7],[.12,.5],[.28,.6],[.25,.38]]);fill(x,'#f0c14b');ell(x,0,.5,.045);fill(x,'#d5304a')}
  x.restore();if(o.extra&&!bk)o.extra(x)};
 const f=card([-1.1,-.06,1.1,3.85],dr(0),{ppu:240}),b=card([-1.1,-.06,1.1,3.85],dr(1),{ppu:240,thick:false});b.rotation.y=Math.PI;b.position.z=-.05;const T=grp(f,b);if(o.talk){const f2=card([-1.1,-.06,1.1,3.85],dr(0,1),{ppu:240});f2.visible=false;T.add(f2)}G.add(T);G.turn=T;return G}
