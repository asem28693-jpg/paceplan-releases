'use strict';
const BUILD='220-androidweb1';
const CACHE='paceplan-android-web-'+BUILD;
const ROOT=new URL('./',self.location.href);
const files=['./','./index.html','./app.js?v='+BUILD,'./races.js?v='+BUILD,'./android-web.js?v='+BUILD,'./android-web.css?v='+BUILD,'./hero-run.jpg','./paceplan-logo.png','./manifest.webmanifest','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable.png'];
const shell=files.map(f=>new URL(f,ROOT).href);
const shellByPath=new Map(shell.map(href=>[new URL(href).pathname,href]));
self.addEventListener('install',event=>{
 // The active version remains available if a new download cannot finish.
 event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(shell.map(url=>new Request(url,{cache:'reload'})));})());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('paceplan-android-web-')&&name!==CACHE)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{if(event.data?.type==='PACEPLAN_ACTIVATE_UPDATE')self.skipWaiting()});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname)||url.pathname.endsWith('/version.json'))return;
 if(req.mode==='navigate'){event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   const cached=await cache.match(new URL('./index.html',ROOT).href)||await cache.match(ROOT.href);
   if(cached)return cached;
   try{return await fetch(req)}catch(error){return new Response('<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PacePlan offline</title><body style="font:16px system-ui;padding:24px;background:#10191e;color:#f1f5f2"><h1>PacePlan</h1><p>Situs sementara tidak dapat dimuat. Sambungkan internet lalu muat ulang halaman. Jangan hapus data situs.</p><button onclick="location.reload()">Coba lagi</button></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}})}
 })());return}
 // Use the matching build asset even if an old saved page requests an obsolete query.
 const canonical=shellByPath.get(url.pathname);
 if(canonical){event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(canonical)||await fetch(req)})());}
});
