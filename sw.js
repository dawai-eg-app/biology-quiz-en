/* Wahaat Al-Ahyaa (English) - service worker */
var CACHE='waha-en-v7';
var LOCAL=['./','index.html','data_q_en_ch1.js','ess_en_ch1.js','data_q_en_ch2.js','ess_en_ch2.js','img3a.js','img3b.js','img3c.js','data_q_en_ch3.js','ess_en_ch3.js','img4a.js','img4b.js','img4c.js','data_q_en_ch4.js','ess_en_ch4.js','img5a.js','img5b.js','img5c.js','data_q_en_ch5.js','ess_en_ch5.js'];
var IMGROOT='https://dawai-eg-app.github.io/biology-quiz/';
var IMGFILES=['tests123img1.js','tests123img2.js','tests123img3.js','tests123img4.js','tests123img5.js'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return c.addAll(LOCAL).then(function(){return c.addAll(IMGFILES.map(function(f){return IMGROOT+f}))}).catch(function(){});
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){if(k!==CACHE)return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    return fetch(e.request).then(function(res){
      var copy=res.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,copy)});
      return res;
    }).catch(function(){return caches.match('index.html')});
  }));
});
