// Sunumun grafik sahnelerini (harita, zaman çizgileri, tablolar) alt bilgisiz olarak görüntüye alır.
// Kullanım: node yakala.js <playwright klasörü> <çıktı klasörü>
const path=require('path');const fs=require('fs');
const {chromium}=require(path.join(process.argv[2],'node_modules/playwright'));
const KOK=path.resolve(__dirname,'../..');
// sahne kimliği -> alınacak adım ('son' = son adım)
const SAHNE={acilis:0,harita:1,tez:'son','portal-sayi':'son','hat-a':'son',terminal:'son',akis:'son','ik-yil':'son','ik-dongu':'son',
  'hat-c':'son',gecis:'son','hat-b':'son','hat-d':'son',sayilar:'son',durum:'son',kapanis:0};
(async()=>{const out=process.argv[3];fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1.5});
const U='file://'+encodeURI(KOK)+'/index.html?sabit';await p.goto(U);await p.waitForTimeout(800);
const plan=await p.evaluate(()=>[...document.querySelectorAll('#tuval .sahne')].map(s=>{let n=s.dataset.adimlar?+s.dataset.adimlar:0;if(!s.dataset.adimlar)s.querySelectorAll('[data-from]').forEach(e=>n=Math.max(n,+e.dataset.from||0));return {id:s.id,n,tema:s.dataset.tema}}));
for(let i=0;i<plan.length;i++){const P=plan[i];if(!(P.id in SAHNE))continue;const k=SAHNE[P.id]==='son'?P.n:SAHNE[P.id];
 await p.goto(U+'#'+(i+1)+(k?'.'+k:''));await p.reload();await p.addStyleTag({content:'#cerceve{display:none!important}'});await p.waitForTimeout(500);
 await p.screenshot({path:path.join(out,P.id+'.jpg'),type:'jpeg',quality:86});}
fs.writeFileSync(path.join(out,'plan.json'),JSON.stringify(plan));console.log('görüntü',Object.keys(SAHNE).length);await b.close()})()
