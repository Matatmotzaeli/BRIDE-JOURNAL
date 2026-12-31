// Keep all authenticated pages and personal data out of Cache Storage.
self.addEventListener('fetch',event=>{
 if(event.request.mode==='navigate' && new URL(event.request.url).origin===self.location.origin){
 event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><html dir="rtl" lang="he"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BRIDE JOURNAL</title><body style="background:#faf7f2;color:#634537;text-align:center;padding:15vh 1em;font:18px Arial"><h2>BRIDE JOURNAL</h2><p>אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב.</p><a href="./">נסו שוב</a>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})))}
});
