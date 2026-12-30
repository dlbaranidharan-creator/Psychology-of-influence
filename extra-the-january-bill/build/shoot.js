// node shoot.js still t1 t2.. | node shoot.js seq worker nworkers [scale]
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');
const root=path.join(__dirname,'..'),mt={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'application/octet-stream'});r.end(d)})});
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('console',m=>/error|warn/i.test(m.type())&&console.log(m.text().slice(0,300)));p.on('pageerror',e=>{console.log('ERR',String(e.stack).slice(0,400));if(!p.up)process.exit(1)});
await p.goto(`http://localhost:${srv.address().port}/build/index.html`);await p.waitForFunction('window.ready',null,{timeout:120000});p.up=1;
const snap=async(t,f,q=.96)=>{const d=await p.evaluate(([t,q])=>{render(t);return document.getElementById('o').toDataURL('image/jpeg',q)},[t,q]);fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'))};
const[,,m,...a]=process.argv;
if(m=='still'){fs.mkdirSync('stills',{recursive:true});for(const t of a){const s=Date.now();await snap(+t,`stills/${(+t).toFixed(2).padStart(5,'0')}.jpg`);console.log(t,Date.now()-s,'ms')}}
else if(m=='cuts')fs.writeFileSync('cuts.json',JSON.stringify(await p.evaluate(()=>window.cuts)));
else if(m=='thumb'){const d=await p.evaluate(()=>{render(1001);return document.getElementById('o').toDataURL('image/png')});fs.writeFileSync('../thumbnail.png',Buffer.from(d.split(',')[1],'base64'))}
else{fs.mkdirSync('frames',{recursive:true});const N=Math.round(JSON.parse(fs.readFileSync('timeline.json')).dur*30);for(let i=+a[0];i<N;i+=+a[1]){const f=`frames/${String(i).padStart(5,'0')}.jpg`;if(!fs.existsSync(f)){await snap(i/30,f+'.t');fs.renameSync(f+'.t',f)}}}
await b.close();srv.close()})();
