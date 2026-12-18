import {rows50} from './study50.js'
import {tracks} from './tracks48.js'
import {lengths} from './lengths49.js'
import {extra51} from './slots51.js'
const sounds=[
 ['좋아요','조아요','ㅎ 脱落','좋 的收音 ㅎ 遇到元音，后面的 아 直接发音。'],
 ['같이','가치','腭化','ㅌ 遇到 이 时变成 ㅊ。'],
 ['합니다','함니다','鼻音化','收音 ㅂ 在 ㄴ 前读成 ㅁ。'],
 ['먹는','멍는','鼻音化','收音 ㄱ 在 ㄴ 前读成 ㅇ。'],
 ['연락','열락','流音化','ㄴ 与 ㄹ 相邻时，这里两个都读成 ㄹ。'],
 ['한국어','한구거','连音','국 的收音 ㄱ 移到 어 的开头。'],
 ['학교','학꾜','紧音化','收音 ㄱ 后的 ㄱ 读成 ㄲ。'],
 ['축하','추카','送气音化','ㄱ 与 ㅎ 合成 ㅋ。'],
 ['국물','궁물','鼻音化','收音 ㄱ 在 ㅁ 前读成 ㅇ。'],
 ['읽어요','일거요','双收音连音','ㄺ 中的 ㄹ 留在前面，ㄱ 移到 어 的开头。']
]
const $=s=>document.querySelector(s)
export function care60(api,opt){
 const {page,read,put,ask,notify,lookup,esc,cleanup}=api
 function sound(){
  page('听清韩语音变',`<section class="panel"><p>先听自然读法，再展开看发音提示。方括号是发音标记，写作时用原词。</p></section><div class="grid50">${sounds.map(([w,v,t,why],i)=>`<section class="panel"><small>${t}</small><h2 lang="ko">${w}</h2><div class="buttons50"><button class="soft" onclick="care60.play(${i},1)">听原词</button><button class="white" onclick="care60.play(${i},0.8)">慢听</button></div><details><summary>发音拆解</summary><h3 lang="ko">[${v}]</h3><p>${why}</p></details></section>`).join('')}</div>`,'wish50.tools()')
 }
 function billing(){
  const x=read('usage',{}),rates=read('rates60',[0,0])
  return `<details><summary>AI 连接与费用估算</summary><p>按中转返回的用量计算。输入、输出分别按你填写的每百万 tokens 单价估算，币种与单价一致。</p>
  ${['输入','输出'].map((s,i)=>`<label>${s}单价<input type="number" min="0" step="any" value="${+rates[i]||0}" onchange="care60.rate(${i},this.value)"></label>`).join('')}
  <label>每日估算费用上限，0 表示不限<input type="number" min="0" step="any" value="${+localStorage.budget90||0}" onchange="localStorage.budget90=Math.max(0,Number(this.value)||0)"></label><small>按上方价格和中转实际返回的用量累计，达到后停止下一次请求。无用量或单价时无法估算，单次请求可能超出余额。今日已估算 ${read('spending90',{}).date===api.day()?Number(read('spending90',{}).cost||0).toFixed(5):0}</small>
  <p>输入 ${+x.input60||0}　·　输出 ${+x.output60||0}</p><p id="cost60">${cost()}</p>
  <button class="soft wide" onclick="care60.probe(this)">测试已保存的中转 · 发出 1 次请求</button><p role="status" id="probe60"></p></details>`
 }
 function cost(){
  let [a,b]=read('rates60',[0,0]),u=read('usage',{})
  return a||b?'本机估算 '+(((u.input60||0)*a+(u.output60||0)*b)/1e6).toFixed(5)+' · 仅统计启用后有明细的请求':'未设单价'
 }
 async function probe(el){
  el.disabled=true;const o=$('#probe60'),t=Date.now()
  try{await ask('Reply with OK.');o.textContent='连接成功 · '+((Date.now()-t)/1000).toFixed(1)+' 秒';$('#cost60').textContent=cost()}catch(e){o.textContent=e.message}finally{el.disabled=false}
 }
 async function audit(){
  page('资源检查',`<section class="panel"><h3>直播字幕词库</h3><p id="words60" role="status">正在检查字幕词形…</p><div id="missing60" class="buttons50"></div><button class="soft wide" id="moreWords60">显示更多</button><small>按字幕原文分词，包含名字、句尾、语气词和可能的转写错误。存疑项保留字幕原文和上下文，点词可回听、修正。未确认前不会作为单词加入复习。</small></section>
  <section class="panel"><h3>离线资源</h3><p id="audit60" role="status">仅检查这台设备已缓存的文件。</p><button class="soft wide" id="scan60">检查音频和视频完整性</button><button class="white wide" onclick="wish50.cache()">直播缓存管理</button></section>`,'wish50.tools()')
  let stop=false;cleanup(()=>stop=true)
  const edits=read('edits50',{}),freq=new Map()
  for(const r of rows50){
   const text=edits[r.key]?.lines?.map(l=>l[0]).join(' ')||r.ko
   for(const w of text.match(/[가-힣]+/g)||[])freq.set(w,(freq.get(w)||0)+1)
  }
  const pending=[],suspect=[],added=[],inferred=[]
  for(const pair of [...freq].sort((a,b)=>b[1]-a[1])){
   const {zh,note}=lookup(pair[0])
   if(!zh)pending.push(pair)
   else if(note.startsWith('直播转写存疑'))suspect.push(pair)
   else if(note.startsWith('直播词形 · 结合原句'))inferred.push(pair)
   else if(note.startsWith('直播词形'))added.push(pair)
  }
  const count=$('#words60'),list=$('#missing60'),more=$('#moreWords60')
  count.textContent='共 '+freq.size+' 种词形 · 已释义 '+(freq.size-pending.length-suspect.length-inferred.length)+' · 推定纠音 '+inferred.length+' · 转写存疑 '+suspect.length+' · 未收录 '+pending.length
  const tabs=document.createElement('div');tabs.className='buttons50';list.before(tabs)
  function select(group,tab){
   for(const button of tabs.children){button.className=button===tab?'soft':'white';button.setAttribute('aria-pressed',String(button===tab))}
   list.replaceChildren()
   let j=0
   more.onclick=()=>{
    for(const [w,n] of group.slice(j,j+16)){
     const el=document.createElement('button');el.className='white';el.textContent=w+' · '+n;el.onclick=()=>api.define(w);list.append(el)
    }
    j+=16;more.hidden=j>=group.length
   }
   more.onclick()
  }
  for(const [name,group] of [['未收录',pending],['转写存疑',suspect],['推定纠音',inferred],['补录释义',added]]){
   if(!group.length)continue
   const tab=document.createElement('button');tab.textContent=name+' '+group.length;tab.onclick=()=>select(group,tab);tabs.append(tab)
  }
  more.hidden=true;tabs.firstElementChild?.click()
  $('#scan60').onclick=async e=>{
   const button=e.target,o=$('#audit60');button.disabled=true
   try{
    const manifest=await (await fetch('./checks60.json')).json()
    const name=(await caches.keys()).filter(n=>n.startsWith('wish-625-glass-')).at(-1)
    if(!name)throw Error()
    const box=await caches.open(name),paths=Object.keys(manifest),keys=new Set((await box.keys()).map(q=>q.url))
    const active=paths.filter(p=>keys.has(new URL(p,location.href).href)),bad=[]
    for(let i=0;i<active.length;i+=6){
     if(stop)return
     await Promise.all(active.slice(i,i+6).map(async path=>{
      const r=await box.match(path)
      if(!r||!await intact(r,manifest[path]))bad.push(path)
     }))
     o.textContent='检查中　'+Math.min(i+6,active.length)+' / '+active.length
    }
    o.textContent='已缓存 '+active.length+' / '+paths.length+' 个媒体文件 · 异常 '+bad.length+' 个。按需下载的文件未缓存属于正常情况。'
    if(bad.length){
     button.textContent='联网修复异常文件'
     button.onclick=async()=>{
      button.disabled=true;let fixed=0
      for(const path of bad){
       if(stop)return
       try{const r=await fetch(path+'?repair60=1',{cache:'reload'});if(r.ok&&await intact(r.clone(),manifest[path])){await box.put(path,r);fixed++}}catch{}
      }
      o.textContent='修复 '+fixed+' / '+bad.length+' 个文件';button.hidden=true
     }
    }
   }catch{o.textContent='暂时无法检查，请确认离线服务已就绪。'}finally{button.disabled=false}
  }
 }
 async function intact(r,hash){
  const bytes=await crypto.subtle.digest('SHA-256',await r.arrayBuffer())
  return Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('')===hash
 }
 return {audit,sound,billing,probe,rate(i,v){let a=read('rates60',[0,0]);a[i]=Math.max(0,Number(v)||0);put('rates60',a);$('#cost60').textContent=cost()},play:(i,n)=>api.say(sounds[i][0],false,n)}
}
