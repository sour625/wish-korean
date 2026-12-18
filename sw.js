const version='wish-625-glass-public2',files=['./','./index.html','./style.css','./wish.css','./welcome.css','./intro.js','./app.js','./eleven.js','./eleven.css','./refine.css','./album110.js','./layout103.css','./book102.js','./book102.css','./flow100.js','./style100.css','./orbit90.js','./style90.css','./levels80.js','./wish80.js','./style80.css','./studio70.js','./audit70.js','./style70.css','./bridge70.js','./sizes60.js','./shadow60.js','./wish60.js','./care60.js','./style60.css','./checks60.json','./slots51.js','./dictation51.js','./study50.js','./corpus50.js','./style50.css','./film49.js','./lengths49.js','./listen48.js','./tracks48.js','./archive47.js','./catalog47.js','./live46.js','./device45.js','./listen45.js','./depth45.js','./progress45.js','./style45.css','./training40.js','./bank40.js','./scenes40.js','./exam40.css',...Array.from({length:200},(_,n)=>'./exam40/'+Math.floor(n/10)+'-'+n%10+'.mp3'),'./voice37.js','./journey39.js','./moods39.js',...Array.from({length:78},(_,n)=>'./doll39/'+Math.floor(n/13)+'-'+(n%13)+'.mp3'),'./lines37.js',...Array.from({length:6},(_,i)=>Array.from({length:40},(_,j)=>'./doll37/'+i+'-'+j+'.mp3')).flat(),'./club35.js','./club35.css','./talk35.js','./practice36.js','./friends.js','./friends.css','./dolls.jpg','./mart.js','./fanlight.webp','./albums.webp','./collect.webp','./editions.webp','./ispy.webp','./wishclub.webp','./mart.css','./fsrs.js','./manifest.webmanifest','./192.png','./512.png','./faces.webp','./wichu.webp','./lessons.txt','./lex.json','./forms.json','./grammar.json','./human/10977160254378908804.mp3','./human/12145348007686045119.mp3','./human/12265081892466214820.mp3','./human/14154979965794171986.mp3','./human/1416177326007218553.mp3','./human/1478576020790792171.mp3','./human/14923514979432720500.mp3','./human/15001342224327711142.mp3','./human/15605635528416109564.mp3','./human/15617937626652407151.mp3','./human/16612148762288446761.mp3','./human/16694758220433020020.mp3','./human/17007177086593391426.mp3','./human/17019427907352347355.mp3','./human/17483575388071590273.mp3','./human/2100118293244300945.mp3','./human/310862897793026775.mp3','./human/3213569289038173870.mp3','./human/430955191950405910.mp3','./human/5548896353749400376.mp3','./human/7857542809847393642.mp3','./human/9072365577068574126.mp3','./human/9583556477857156844.mp3','./human/lessons.json','./dialogues.txt','./ocr/tesseract.min.js','./ocr/worker.min.js','./ocr/tesseract-core-lstm.wasm.js','./ocr/kor.traineddata.gz',...Array.from({length:24},(_,i)=>['q','s','w'].map(k=>'./voice21/'+i+k+'.mp3')).flat(),'./vocabulary.js','./credits.txt',...Array.from({length:48},(_,i)=>['./audio/'+i+'w.mp3','./audio/'+i+'s.mp3','./audio/'+i+'q.mp3','./audio/'+i+'r.mp3']).flat()]
const assets=['./course.js','./course.css','./intro.js']
const baseFiles=files.filter(u=>!/^\.\/[^/]+\.(js|css)$/.test(u)&&u!=='./')
files.splice(0,files.length,...assets,...baseFiles)
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 const prev=(await caches.keys()).filter(k=>k.startsWith('wish-625-glass-')&&k!==version).pop()
 const old=prev&&await caches.open(prev)
 async function install(url){
 const entry=assets.includes(url)?url+'?v=public2':url
 let req=new Request(entry,{cache:url==='./index.html'?'reload':'default'})
 if(old&&/\.mp3$/.test(url)&&(!/^\.\/doll3[79]\//.test(url)||/^wish-625-glass-(80|90|100|101|102|103|110|120|121|122)/.test(prev))){
 let r=await old.match(req)
 if(r&&r.ok&&r.status===200){await cache.put(req,r);return}
 }
 async function add(){
 const r=await fetch(req)
 if(!r.ok||(!url.endsWith('.html')&&r.headers.get('content-type')?.includes('text/html')))throw Error(url)
 await cache.put(url,r)
 }
 try{await add()}catch{await add()}
 }
 const optional=url=>/\.(mp3|mp4)$|\/ocr\/|\/(albums|collect|editions|ispy|fanlight|wishclub|dolls)\./.test(url)&&!/^\.\/audio\/[0-2][wsqr]\./.test(url)
 const core=files.filter(url=>!optional(url))
 const coreSet=new Set(core),audio=files.filter(url=>!coreSet.has(url))
 for(let j=0;j<core.length;j+=5)await Promise.all(core.slice(j,j+5).map(install))
 if(old){
 const keys=new Set((await old.keys()).map(r=>r.url))
 const keep=audio.filter(url=>keys.has(new URL(url,self.location.href).href))
 for(let j=0;j<keep.length;j+=6)await Promise.allSettled(keep.slice(j,j+6).map(async url=>{
 const r=await old.match(url);if(r)await cache.put(url,r)
 }))
 }
 if(old?.keys&&/^wish-625-glass-(49|50|51|60|61|62|70|80|90|100|101|102|103|110|120|121|122|123)/.test(prev)){
  const existing=await old.keys()
  const metadata=existing.filter(r=>r.url.includes('/voices48/')&&r.url.endsWith('/data.json'))
  for(let j=0;j<metadata.length;j+=5)await Promise.allSettled(metadata.slice(j,j+5).map(r=>install(r.url)))
  for(const r of existing)if(/\/(voices48|film49|film51|preview50)\//.test(r.url)&&!r.url.endsWith('data.json')){
   try{const hit=await old.match(r);if(hit?.status===200)await cache.put(r,hit)}catch{}
  }
 }
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('wish-625-glass-')&&k!==version)await caches.delete(k);await self.clients.claim()})())
self.onfetch=e=>{
 let r=e.request
 const url=new URL(r.url)
 if(r.method!=='GET'||url.origin!==location.origin)return
 if(url.searchParams.has('repair60')){
 if(r.mode==='navigate'&&[new URL('./',location.href).pathname,new URL('./index.html',location.href).pathname].includes(url.pathname)){
 e.respondWith(fetch(r).catch(async()=>await (await caches.open(version)).match('./index.html')||new Response('离线缓存尚未就绪，请联网后重试。',{status:503})))
 }
 return
 }
 e.respondWith((async()=>{
 let c=await caches.open(version),hit=await c.match(r.url)
 if(!hit&&r.mode==='navigate'&&[new URL('./',location.href).pathname,new URL('./index.html',location.href).pathname].includes(url.pathname))hit=await c.match('./index.html')
 if(!hit&&r.url.endsWith('?v=public2'))hit=await c.match(r.url.split('?')[0])
 if(!hit&&((!url.search&&files.includes('./'+url.pathname.slice(new URL('./',location.href).pathname.length)))||r.url.includes('/voices48/')||r.url.includes('/film49/')||r.url.includes('/film51/')||r.url.includes('/preview50/'))){
 try{
  let media=await fetch(new Request(r.url,{credentials:'same-origin'}))
  if(!media.ok||media.status!==200||media.headers.get('content-type')?.includes('text/html'))return media
  hit=media;try{await c.put(r.url,media.clone())}catch{}
 }catch{return new Response('offline',{status:503})}
 }
 if(!hit&&r.url.includes('/alt/')){hit=await caches.match(r.url);if(!hit){try{let t=await fetch(r);if(t.ok)return t}catch{}hit=await c.match(r.url.replace('/alt/','/audio/'))}}if(!hit)return fetch(r)
 const spec=r.headers.get('range')
 if(!spec)return hit
 const range=spec.match(/^bytes=(\d*)-(\d*)$/i)
 if(!range||!range[1]&&!range[2])return hit
 const data=await hit.arrayBuffer(),size=data.byteLength
 const start=range[1]?Number(range[1]):Math.max(0,size-Number(range[2]))
 const end=range[1]&&range[2]?Math.min(Number(range[2]),size-1):size-1
 if(start>=size||start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 const mime=hit.headers.get('Content-Type')||(/\.mp4$/.test(url.pathname)?'video/mp4':'audio/mpeg')
 return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Type':mime,'Content-Length':end-start+1,'Accept-Ranges':'bytes'}})
 })())
}
