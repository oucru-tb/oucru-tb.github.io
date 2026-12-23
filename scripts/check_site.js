const p=require('puppeteer-core');
const fs=require('fs');
(async()=>{
const data=fs.readFileSync(__dirname + '/../site/assets/data.js','utf8');
const m=[...data.matchAll(/"id": "(\d\d-\d\d)"/g)].map(x=>x[1]);
const ids=[...new Set(m)];
const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const pg=await b.newPage(); await pg.setViewport({width:1200,height:900});
const errs=[];
pg.on('pageerror',e=>errs.push('PAGEERROR '+e));
pg.on('requestfailed',r=>{const u=r.url(); if(!/^data:/.test(u)) errs.push('REQFAIL '+u.slice(-50)+' '+r.failure().errorText);});
let n=0;
for (const lang of ['vi','en']) {
  await pg.goto('http://localhost:8099/index.html');
  await new Promise(x=>setTimeout(x,300));
  await pg.evaluate(l=>{const b=[...document.querySelectorAll('.lang-switch button')].find(x=>x.dataset.lang===l); if(b) b.click();},lang);
  await new Promise(x=>setTimeout(x,200));
  const got=await pg.evaluate(()=>localStorage.getItem('tb-lang-v2'));
  if (JSON.parse(got)!==lang) { console.log('LANG SWITCH FAILED', lang, got); }
  for (const id of ids) {
    await pg.goto('http://localhost:8099/index.html#/lesson/'+id);
    await new Promise(x=>setTimeout(x,110)); n++;
    const bad=await pg.evaluate(()=>{
      const hits=[];
      document.querySelectorAll('.notice').forEach(function(el){
        if (/Interactive block could not be read/.test(el.textContent)) hits.push('widget error: '+el.textContent.slice(0,80));
      });
      document.querySelectorAll('.quiz,.flashcards,.case,.order,.match,.reveal').forEach(function(el){
        if (!el.textContent.trim()) hits.push('empty '+el.className+' widget');
      });
      return hits;
    });
    bad.forEach(h=>errs.push('WIDGET '+lang+' '+id+' '+h));
  }
  for (const r of ['#/','#/paths','#/progress','#/glossary','#/summary']) {
    await pg.goto('http://localhost:8099/index.html'+r); await new Promise(x=>setTimeout(x,150)); n++;
  }
}
console.log('pages visited', n, 'lessons', ids.length);
console.log('errors', errs.length); errs.slice(0,15).forEach(e=>console.log(' ',e));
await b.close();})();
// Run with:  cd site && python3 -m http.server 8099 &   then  node scripts/check_site.js
