/* SOX Tester Watch-Along: offline support. Bump V to force phones to refresh the app files. */
var V='soxwa-shell-v7',AUD='soxwa-audio-v1',CDN='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
var SHELL=['./','index.html','world.js','sim.js','sim.css','prereq.js','brief.js','manifest.json','icon-192.png','icon-512.png'];
for(var i=1;i<=25;i++){var n=('0'+i).slice(-2);SHELL.push('d'+n+'.js');SHELL.push('audio/cues_d'+n+'.json')}
SHELL.push('module2_brief.js');[26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41].forEach(function(i){SHELL.push('d'+i+'.js');SHELL.push('audio/cues_d'+i+'.json')});
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(SHELL.concat([CDN]).map(function(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(r.ok)return c.put(u,r)}).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('soxwa-shell-')===0&&k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function ranged(req,res){var h=req.headers.get('range');if(!h)return res;var m=/bytes=(\d+)-(\d*)/.exec(h);if(!m)return res;
 return res.arrayBuffer().then(function(b){var s=+m[1],en=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;if(s>=b.byteLength)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+b.byteLength}});
  return new Response(b.slice(s,en+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':'bytes '+s+'-'+en+'/'+b.byteLength,'Content-Length':String(en-s+1)}})})}
self.addEventListener('fetch',function(e){var req=e.request;if(req.method!=='GET')return;var u=new URL(req.url);
 if(u.href.indexOf(CDN)===0){e.respondWith(caches.match(CDN).then(function(r){return r||fetch(req)}));return}
 if(u.origin!==location.origin)return;
 if(/\.mp3$/.test(u.pathname)){e.respondWith(caches.open(AUD).then(function(c){return c.match(u.pathname)}).then(function(r){return r?ranged(req,r):fetch(req)}));return}
 /* app files: newest from the network when online, saved copy when offline */
 e.respondWith(fetch(req).then(function(r){if(r.ok){var cp=r.clone();caches.open(V).then(function(c){c.put(u.pathname,cp)})}return r}).catch(function(){return caches.open(V).then(function(c){return c.match(u.pathname,{ignoreSearch:true}).then(function(r){return r||(req.mode==='navigate'?c.match('index.html'):undefined)||Response.error()})})}))});
