// Caches the app shell so the app opens instantly and offline.
// Weather data, radar and map tiles are never cached, so they stay live.
var CACHE="weather-v4";
var SHELL=["./","./index.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css","https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(u).catch(function(){})}))}));
  self.skipWaiting();
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}));
  self.clients.claim();
});
self.addEventListener("fetch",function(e){
  var u=new URL(e.request.url);
  var mine=u.origin===location.origin||u.hostname==="unpkg.com";
  if(e.request.method!=="GET"||!mine)return;
  e.respondWith(fetch(e.request).then(function(r){
    var copy=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy)});return r;
  }).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match("./index.html")})}));
});
