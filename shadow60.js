import {blob45} from './listen45.js'
export function peaks60(samples,bins=96){
 const n=Math.max(1,Math.ceil(samples.length/bins)),out=[]
 for(let i=0;i<samples.length;i+=n){
  let sum=0;for(let j=i;j<Math.min(samples.length,i+n);j++)sum+=samples[j]**2
  out.push(Math.sqrt(sum/Math.min(n,samples.length-i)))
 }
 const max=Math.max(.001,...out)
 return out.map(x=>x/max)
}
export function shadow60({player,source,key,notify,replay,stopLoop}){
 const $=s=>document.querySelector(s),box=$('#studio60')
 let remain=0,pauseTimer=0;let a=0,b=0,rec,stream,timer,url,gen=0,ctx,frame,waiting=false,turn=0
 const list60=$('#takes60'),ab60=$('#ab60'),echo=$('#mine60'),msg=$('#msg60'),recBtn=$('#record60')
 function stopMic(){clearTimeout(timer);if(rec?.state==='recording')rec.stop();stream?.getTracks().forEach(t=>t.stop());stream=null;recBtn.textContent='开始录音'}
 function release(){turn++;echo.pause();echo.removeAttribute('src');if(url)URL.revokeObjectURL(url);url=''}
 const bounds=document.createElement('div')
 bounds.className='loop100'
 bounds.innerHTML='<label>起点 A<input type="range" step=".05" min="0"></label><label>终点 B<input type="range" step=".05" min="0"></label><output></output><button class="soft wide">循环所选范围</button>'
 ab60.parentElement.after(bounds)
 const [start,end]=bounds.querySelectorAll('input')
 const label=()=>bounds.querySelector('output').textContent=Number(start.value).toFixed(2)+' – '+Number(end.value).toFixed(2)+' 秒'
 function refresh(){const duration=player().duration;bounds.hidden=!Number.isFinite(duration)||duration<.4;if(bounds.hidden)return;start.max=end.max=duration;start.value=0;end.value=duration;label()}
 start.oninput=end.oninput=label
 bounds.lastChild.onclick=()=>{if(+end.value- +start.value<.35)return notify('请至少选择 0.35 秒');if(b)ab60.click();const p=player();p.currentTime=+start.value;ab60.dataset.a='';ab60.click();p.currentTime=+end.value;ab60.click()}
 function reset(){
  clearTimeout(pauseTimer);gen++;release();stopMic();cancelAnimationFrame(frame);a=b=0;waiting=false
  ab60.textContent='设起点 A';box.open=false;msg.textContent='';list60.replaceChildren()
  for(let n of ['#ref60','#wave60'])$(n).replaceChildren()
 }
 function tick(){
  const p=player()
  if(b&&p.currentTime>=b-.045&&!p.paused){
 if(remain>0&&--remain===0){p.pause();ab60.click();msg.textContent='这组练习已完成';return}
 p.currentTime=a
 const delay=+$('#gap70').value
 if(delay){p.pause();clearTimeout(pauseTimer);pauseTimer=setTimeout(()=>{if(b&&box.isConnected&&box.open)p.play().catch(()=>notify('请点播放'))},delay*1000)}
 }
  if(b&&box.isConnected)frame=requestAnimationFrame(tick)
 }
 $('#ab60').onclick=e=>{
  let p=player()
  if(b){clearTimeout(pauseTimer);b=a=0;cancelAnimationFrame(frame);e.target.textContent='设起点 A';msg.textContent='已取消区间循环';return}
  if(e.target.dataset.a!=='1'){a=p.currentTime;e.target.dataset.a='1';e.target.textContent='设终点 B';msg.textContent='起点 '+a.toFixed(1)+' 秒';return}
  if(p.currentTime-a<.35)return notify('终点需比起点晚至少 0.35 秒')
  remain=+$('#reps70').value;b=p.currentTime;stopLoop();e.target.dataset.a='';e.target.textContent='取消 A–B'
  msg.textContent=a.toFixed(1)+' – '+b.toFixed(1)+' 秒循环';p.currentTime=a;p.play().catch(()=>notify('请点播放'));tick()
 }
 async function wave(blob,selector,token,version=turn){
  try{
   ctx??=new (window.AudioContext||window.webkitAudioContext)()
   const buffer=await ctx.decodeAudioData(await blob.arrayBuffer())
   if(token!==gen||!box.isConnected||selector==='#wave60'&&version!==turn)return
   const levels=peaks60(buffer.getChannelData(0))
   if(selector==='#wave60'){
    const x=buffer.getChannelData(0),rate=buffer.sampleRate
    let i=0,j=x.length-1
    while(i<j&&Math.abs(x[i])<.015)i++
    while(j>i&&Math.abs(x[j])<.015)j--
    if(j-i>rate*.2){echo.dataset.from=Math.max(0,i/rate-.15);echo.dataset.to=j/rate+.2}
   }
   $(selector).innerHTML=levels.map(x=>'<i style="height:'+Math.max(4,x*100)+'%"></i>').join('')
   $(selector).setAttribute('aria-label',buffer.duration.toFixed(1)+' 秒音量波形')
   return buffer.duration
  }catch{return null}
 }
 async function history(){
  const token=gen,store='shadow60-'+key()
  let items=await blob45(store).catch(()=>[])||[]
  if(token!==gen)return
  const list=$('#takes60')
  list.replaceChildren();release()
  echo.hidden=$('#pair60').disabled=$('#drop60').disabled=!items.length
  if(!items.length){$('#wave60').replaceChildren();list.add(new Option('还没有跟读录音',''));return}
  items.forEach((v,i)=>list.add(new Option((i?'历史':'最新')+' · '+new Date(v.t).toLocaleString('zh-CN'),i)))
  list.onchange=async()=>{
   release();const now=turn,data=items[+list.value].data
   delete echo.dataset.from;delete echo.dataset.to
   echo.onplay=()=>{if(echo.currentTime<+echo.dataset.from||echo.currentTime>=+echo.dataset.to)echo.currentTime=+echo.dataset.from}
   echo.ontimeupdate=()=>{if(echo.currentTime>=+echo.dataset.to&&!echo.paused){echo.pause();echo.currentTime=0}}
   echo.src=url=URL.createObjectURL(data)
   const duration=await wave(data,'#wave60',token)
   if(token===gen&&now===turn&&duration)msg.textContent='跟读 '+duration.toFixed(1)+' 秒 · 可对照波形中的停顿'
  }
  $('#drop60').onclick=async()=>{if(!confirm('删除所选的本机跟读录音？'))return;items.splice(+list.value,1);try{await blob45(store,items);if(token===gen)history()}catch{notify('删除失败，请重试')}}
  list.onchange()
 }
 box.ontoggle=async()=>{
  if(!box.open){stopMic();echo.pause();turn++;return}
  refresh();if(bounds.hidden)player().addEventListener('loadedmetadata',refresh,{once:true});const token=gen;history()
  try{let r=await fetch(source());if(token===gen&&r.ok)wave(await r.blob(),'#ref60',token)}catch{}
 }
 recBtn.onclick=async()=>{
  if(rec?.state==='recording')return stopMic()
  const token=gen,store='shadow60-'+key();player().pause();echo.pause();turn++
  recBtn.disabled=true;msg.textContent='正在请求麦克风…'
  try{
   const input=await navigator.mediaDevices.getUserMedia({audio:true})
   if(token!==gen||!box.open||!box.isConnected){input.getTracks().forEach(t=>t.stop());return}
   stream=input;msg.textContent='准备跟读 · 1 秒后开始'
   await new Promise(resolve=>setTimeout(resolve,1000))
   if(token!==gen||!box.open||!box.isConnected){input.getTracks().forEach(t=>t.stop());return}
   const chunks=[],m=rec=new MediaRecorder(input)
   m.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   m.onstop=async()=>{
    try{
     if(!chunks.length)throw Error()
     const list=await blob45(store)||[]
     list.unshift({t:Date.now(),data:new Blob(chunks,{type:m.mimeType})})
     await blob45(store,list.length>5?[...list.slice(0,4),list.at(-1)]:list)
     if(gen===token)history()
    }catch{if(token===gen)msg.textContent='录音未保存，请检查存储空间。'}
   }
   m.start();recBtn.textContent='停止录音';msg.textContent='正在录音，最长 30 秒';timer=setTimeout(stopMic,30000)
  }catch{stopMic();msg.textContent='录音不可用。请在 Safari 网站设置中允许麦克风，再检查是否使用 HTTPS。'}
  finally{recBtn.disabled=false}
 }
 $('#pair60').onclick=()=>{
  stopMic();stopLoop();echo.pause();echo.currentTime=0
  const p=player(),n=++turn;b=a=0;$('#ab60').textContent='设起点 A';$('#ab60').dataset.a=''
  p.addEventListener('ended',()=>{if(n===turn&&box.open)echo.play().catch(()=>notify('请点下方录音播放'))},{once:true})
  replay()
 }
 return {reset(){reset();$('#ab60').dataset.a=''},clear(){a=b=0;cancelAnimationFrame(frame);$('#ab60').dataset.a='';$('#ab60').textContent='设起点 A'},dispose(){reset();ctx?.close().catch(()=>{})}}
}
export const controls60=`<details id="studio60"><summary>区间循环与跟读</summary>
<div class="buttons50"><button class="white" id="ab60">设起点 A</button><button class="soft" id="record60">开始录音</button></div>
<div class="controls70"><select id="reps70" aria-label="区间次数"><option value="0">持续循环</option><option value="2">两次</option><option value="3">三次</option><option value="5">五次</option></select><select id="gap70" aria-label="跟读间隔"><option value="0">连续播放</option><option value="2">留白 2 秒</option><option value="4">留白 4 秒</option><option value="6">留白 6 秒</option></select></div>
<small>原声</small><div class="wave60" id="ref60"></div>
<select id="takes60" aria-label="选择跟读录音"></select><div class="wave60" id="wave60"></div>
<audio id="mine60" controls hidden></audio>
<div class="buttons50"><button class="soft" id="pair60" disabled>先听原声，再听自己</button><button class="white" id="drop60" disabled>删除录音</button></div>
<p role="status" id="msg60"></p><small>每段只在本机保留最近 5 次录音。波形显示相对音量，不能判断发音对错。</small></details>`
