/* Wahaat Al-Ahyaa (English) - service worker
   Cache names are namespaced "waha-en-" so activating this worker never deletes the
   Arabic app's offline cache on the same origin, and the Arabic worker never deletes this one. */
var CACHE='waha-en-v15';
var LOCAL=['./','index.html','data_q_en_ch1.js','ess_en_ch1.js','data_q_en_ch2.js','ess_en_ch2.js','img3a.js','img3b.js','img3c.js','data_q_en_ch3.js','ess_en_ch3.js','img4a.js','img4b.js','img4c.js','data_q_en_ch4.js','ess_en_ch4.js','img5a.js','img5b.js','img5c.js','data_q_en_ch5.js','ess_en_ch5.js','img6a.js','img6b.js','img6c.js','data_q_en_ch6.js','ess_en_ch6.js','img7a.js','img7b.js','img7c.js','img7d.js','data_q_en_ch7.js','ess_en_ch7.js'];
var IMGROOT='https://dawai-eg-app.github.io/biology-quiz/';
var IMGFILES=['tests123img1.js','tests123img2.js','tests123img3.js','tests123img4.js','tests123img5.js'];
function warm(c,url){
  return fetch(new Request(url,{cache:'reload',credentials:'same-origin'})).then(function(res){
    if(!res||res.status!==200||res.redirected)return false;
    return c.put(url,res.clone()).then(function(){return true}).catch(function(){return false});
  }).catch(function(){return false});
}
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(async function(c){
    var urls=LOCAL.concat(IMGFILES.map(function(f){return IMGROOT+f}));
    for(var i=0;i<urls.length;i++){await warm(c,urls[i])}
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==CACHE&&k.indexOf('waha-en-')===0}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var u=null;try{u=new URL(e.request.url)}catch(err){}
  var isNav=(e.request.mode==='navigate')||(u&&u.origin===self.location.origin&&(u.pathname==='/'||u.pathname.slice(-11)==='/index.html'));
  if(isNav){
    /* network-first: a new publish must show up on the first open, not after a manual cache clear */
    e.respondWith(fetch(new Request(e.request,{cache:'no-store'})).then(function(res){
      if(res&&res.status===200&&!res.redirected){var cp=res.clone();caches.open(CACHE).then(function(c){c.put('index.html',cp)});}
      return res;
    }).catch(function(){return caches.match('index.html')}));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    return fetch(e.request).then(function(res){
      var copy=res.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,copy)});
      return res;
    }).catch(function(){return caches.match('index.html')});
  }));
});
