// yedek/pdf.html dosyasını 16:9 sayfalı PDF olarak yazdırır.
// Kullanım: node yazdir.js <playwright klasörü> <html> <pdf>
const path=require('path');
const {chromium}=require(path.join(process.argv[2],'node_modules/playwright'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const hata=[];p.on('console',m=>{if(m.type()==='error')hata.push(m.text())});p.on('pageerror',e=>hata.push(String(e)));p.on('requestfailed',r=>hata.push('yok: '+r.url()));
await p.goto('file://'+encodeURI(path.resolve(process.argv[3])));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
const tasma=await p.evaluate(()=>[...document.querySelectorAll('.sayfa')].map((s,i)=>{const r=s.getBoundingClientRect();const k=[];s.querySelectorAll('*').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.right>r.right+1||q.bottom>r.bottom+1||q.left<r.left-1||q.top<r.top-1))k.push(e.className||e.tagName)});return k.length?(i+1)+': '+[...new Set(k)].join(','):null}).filter(Boolean));
await p.pdf({path:process.argv[4],width:'1920px',height:'1080px',printBackground:true,preferCSSPageSize:true});
if(process.argv[5]){const n=await p.evaluate(()=>document.querySelectorAll('.sayfa').length);for(let i=0;i<n;i++){const el=(await p.$$('.sayfa'))[i];await el.screenshot({path:path.join(process.argv[5],'s'+String(i+1).padStart(2,'0')+'.jpg'),type:'jpeg',quality:80});}}
console.log('TAŞMA:',tasma,'HATA:',hata);await b.close()})()
