import {part49,pack49,source49,mediaLabel49} from './film49.js'
import {clipPath} from './live46.js'
export const dates45=[1,3,6]
export function anniversary(t,m){
 const d=new Date(t),day=d.getDate()
 d.setDate(1);d.setMonth(d.getMonth()+m)
 d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()))
 d.setHours(0,0,0,0);return +d
}
export function nextListen(r){
 return dates45.map(m=>anniversary(r.t,m)).find(t=>!r.logs.slice(1).some(l=>l.t>=t))
}
export function parse45(s,parse){
 let rows=parse(s).filter(([t,end,line])=>t>=0&&end>t&&line.trim())
 if(!rows.length)rows=s.split(/\n/).map(s=>s.trim()).filter(Boolean).map(s=>[null,null,s])
 return rows
}
const writes121=new Map()
export function blob45(key,blob){
 const prev=writes121.get(key)
 if(blob===undefined&&!prev)return openMedia121(key)
 const data=Array.isArray(blob)?JSON.parse(JSON.stringify(blob)):blob
 const op=(prev||Promise.resolve()).catch(()=>{}).then(()=>openMedia121(key,data))
 if(blob!==undefined){
 writes121.set(key,op)
 const finish=()=>{if(writes121.get(key)===op)writes121.delete(key)}
 op.then(finish,finish)
 }
 return op
}
function openMedia121(key,blob){
 return new Promise((resolve,reject)=>{
 let q=indexedDB.open('wish-media45',1)
 q.onupgradeneeded=()=>q.result.createObjectStore('files')
 q.onerror=()=>reject(q.error)
 q.onsuccess=()=>{
 let db=q.result,tx=db.transaction('files',blob===undefined?'readonly':'readwrite'),s=tx.objectStore('files')
 let op=blob===undefined?s.get(key):blob===null?s.delete(key):s.put(blob,key)
 tx.oncomplete=()=>{db.close();resolve(op.result)}
 tx.onabort=()=>{db.close();reject(tx.error)}
 }
 })
}
export function listening({page,esc,read,put,parse,cleanup,notify,lookup,define,add,known,lessons,say,ask,mediaWord}){
 const $=s=>document.querySelector(s),get=()=>read('listening45',[]),date=t=>new Date(t).toLocaleDateString('zh-CN')
 const btn=(s,f,c='white')=>' <button class="'+c+'" onclick="revisit.'+f+'">'+s+'</button>'
 function save(r){
 let rows=get().filter(a=>a.id!==r.id)
 try{put('listening45',[r,...rows])}catch(e){notify('保存失败，请先导出备份并释放本机空间');throw e}
 }
 function reminder(r){if(!r.logs.length)return '待初听';let t=nextListen(r);return t?t<=Date.now()?'今天可以重听':date(t)+' 重听':'已完成半年回听'}
 function home(){
 let r=get().sort((a,b)=>(nextListen(a)||Infinity)-(nextListen(b)||Infinity))[0]
 return `<button class="listen45" onclick="revisit.open()"><span><small>LISTENING DIARY　/　01 · 03 · 06</small><b>听懂他们的那一天</b><small>${r?esc(r.title)+' · '+reminder(r):'存一段视频，记录从听不懂到听懂的过程'}</small></span><strong aria-hidden="true">♪</strong></button>`
 }
 function open(){
 let rows=get()
 page('听懂他们的那一天',`<section class="panel film45"><small>LISTENING DIARY　·　1 / 3 / 6 个月</small><h2>${rows.length?'再听听那时的声音':'从你喜欢的一段开始'}</h2><p>先关掉字幕听一遍，记下听懂的内容。一个月、三个月和半年后，回来听同一段。</p>${btn('导入视频或音频','create()','primary')} <button class="white" onclick="realLive.open()">练习 Weverse 原声</button></section>
 ${rows.map((r,i)=>`<button class="panel entry45" onclick="revisit.view(${i})"><span><small>${date(r.t)}　·　${reminder(r)}</small><b>${esc(r.title)}</b><small>${r.logs.length?'初听 '+r.logs[0].value+'%　→　最近 '+r.logs.at(-1).value+'%':'尚未记录初听'}　·　${r.lines.length} 行</small></span><b>打开</b></button>`).join('')}`)
 }
 function create(title=''){
 page('加入听力日记',`<section class="panel"><label>本机视频或音频<input type="file" accept="video/*,audio/*" id="file45"></label>
 <label>片段名称<input maxlength="60" id="name45" placeholder="例如，第一次看懂的直播"></label>
 <label>韩语字幕或歌词 · 可选<input type="file" accept=".srt,.vtt,.lrc,.txt" id="sub45"></label><textarea id="text45" placeholder="也可以直接粘贴韩文，每句一行" rows="5"></textarea>
 <small>视频和音频保存在这台设备的浏览器中。请保留原文件。没有字幕也可以盲听和记笔记，逐词分析需要导入文本。</small><p role="status" id="msg45"></p><button class="primary wide" id="save45">保存并开始初听</button></section>`,'revisit.open()')
 $('#name45').value=title
 $('#file45').onchange=e=>{if(!$('#name45').value)$('#name45').value=e.target.files[0]?.name.slice(0,60)||''}
 $('#sub45').onchange=async e=>{let f=e.target.files[0];if(f)$('#text45').value=await f.text()}
 $('#save45').onclick=async e=>{
 let b=e.target,f=$('#file45').files[0],msg=$('#msg45')
 if(!f)return msg.textContent='请先选择一个本机音视频文件。'
 let lines=parse45($('#text45').value,parse)
 if(JSON.stringify(lines).length>240000)return msg.textContent='字幕太长，请截取想练习的片段。'
 let r={title:$('#name45').value.trim()||f.name,id:crypto.randomUUID(),t:Date.now(),lines,logs:[],size:f.size}
 b.disabled=true;msg.textContent='正在存入本机…'
 try{await blob45(r.id,f);save(r);if(b.isConnected)view(0)}
 catch{await blob45(r.id,null).catch(()=>{});msg.textContent='本机储存空间不足或不允许存储，请选择较短的文件。';b.disabled=false}
 }
 }
 function demo(){
 let l=32,rows=get(),i=rows.findIndex(x=>x.demo)
 if(i>=0)return view(i)
 save({id:crypto.randomUUID(),title:'演唱会应援 · 课程试听',demo:true,t:Date.now(),lines:[[null,null,lessons[l][4]]],logs:[]});view(0)
 }
 async function view(i,study=false){
 const r=get()[i];if(!r)return open()
 const history=r.logs.map(a=>`<article><small>${date(a.t)}　·　理解自评 ${a.value}%</small><progress max="100" value="${a.value}"></progress><p>${esc(a.note)}</p>${a.words!=null?'<small>记录时已点亮 '+a.words+' 个词形</small>':''}</article>`).join('')
 const flags=known(),matches=w=>flags.has(w)||flags.has(lookup(w).root)
 const unique=[...new Set(r.lines.flatMap(a=>a[2].match(/[가-힣]+/g)||[]))],lit=unique.filter(matches).length
 const grammar=lessons.map((x,j)=>[x,j]).filter(([x])=>x[6].length>1&&r.lines.some(a=>a[2].includes(x[6])))
 const shown=study&&r.logs.length?r.logs.at(-1).value:0
 const delta=r.logs.length>1?r.logs.at(-1).value-r.logs[0].value:null
 const voice49=r.live&&mediaLabel49(r.live)==="语音直播"
 page(esc(r.title),`<div class="layout45"><section class="panel"><small>${reminder(r)}　·　${study?'精听':'盲听'}</small><small>${r.live?' · '+mediaLabel49(r.live):''}</small><${voice49?'audio':'video'} playsinline controls preload="metadata" id="media45"></${voice49?'audio':'video'}><div id="missing45" role="status"></div>
 <div class="mid wrap"><button class="white" id="slow45">0.8×</button><button class="white" id="restart45">回到开头</button></div>
 <label>这次听懂了多少？ <b id="rate45">${shown}%</b><input type="range" min="0" max="100" step="5" value="${shown}" id="score45"></label>
 <textarea rows="3" id="note45" placeholder="不看字幕，写下听懂的词或大意"></textarea><button class="primary wide" id="log45">${r.logs.length?'记录这次重听':'保存初听水平'}</button>
 <details ${study?'open':''}><summary>回听记录 · ${r.logs.length} 次</summary>${r.logs.length?'<p>'+dates45.map(m=>m+' 个月 · '+date(anniversary(r.t,m))+(r.logs.slice(1).some(a=>a.t>=anniversary(r.t,m))?' ✓':'')).join('<br>')+'</p>':''}${delta===null?'':'<b>较初听 '+(delta>=0?'+':'')+delta+' 个百分点</b>'}${history||'先保存一次自评'}</details>
 <details><summary>管理这个片段</summary><label>重新关联本机媒体<input type="file" id="rel45" accept="video/*,audio/*"></label><label>替换字幕或歌词<input id="replace45" type="file" accept=".srt,.vtt,.lrc,.txt"></label><button id="delete45" class="white wide">删除片段与回听记录</button></details></section>
 <section class="panel"><h3>逐句精听</h3><small>先盲听再展开。点亮代表已答对或手动确认，按词形匹配，不等同于实际听懂。</small><details ${study?'open':''}><summary>字幕 · ${lit} / ${unique.length} 个词形</summary><label><input type="checkbox" id="loop45"> 单句循环 · 需时间轴</label><div id="lines45"></div>
 ${grammar.length?'<h3>可能用到的语法</h3>'+grammar.map(([x,j])=>'<p><b>'+(flags.has('g'+j)?'✓ ':'')+esc(x[6])+'</b> · '+esc(x[7])+'</p>').join(''):''}
 </details><div id="word45"></div></section></div>`,'revisit.open()')
 let el=$('#media45'),url,last=-1,selected=-1
 cleanup(()=>{el.pause();if(url)URL.revokeObjectURL(url)})
 $('#score45').oninput=e=>$('#rate45').textContent=e.target.value+'%'
 $('#log45').onclick=()=>{let t=Date.now();if(!r.logs.length)r.t=t;r.logs.push({t,value:+$('#score45').value,note:$('#note45').value.slice(0,1500),words:lit});save(r);view(0,true)}
 $('#slow45').onclick=e=>{el.playbackRate=el.playbackRate===1?.8:1;e.target.textContent=el.playbackRate===1?'0.8×':'恢复原速'}
 $('#restart45').onclick=()=>{selected=-1;el.currentTime=0}
 $('#delete45').onclick=async()=>{if(confirm('删除这段本机媒体及其回听记录？')){await blob45(r.id,null);put('listening45',get().filter(a=>a.id!==r.id));open()}}
 $('#rel45').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{await blob45(r.id,f);r.size=f.size;r.demo=false;delete r.live;save(r);view(0)}catch{notify('无法保存，请检查设备空间')}}
 $('#replace45').onchange=async e=>{let f=e.target.files[0];if(f){let lines=parse45(await f.text(),parse);if(!lines.length||JSON.stringify(lines).length>240000)return notify('请检查字幕格式和大小');r.lines=lines;save(r);view(0,true)}}
 const list=$('#lines45')
 if(!r.lines.length)list.textContent='没有字幕，可在「管理这个片段」中补充。'
 function inspect(w,text){
 let {zh,root,note}=lookup(w),box=$('#word45')
 box.innerHTML=`<h3>${esc(w)}</h3><p>${esc(zh||'暂无本地释义')}</p><small>${esc(note)}</small><div class="mid wrap"><button class="soft">详细查词</button><button class="white">${read('manual45',[]).includes(w)?'取消手动标记':flags.has(w)?'已在练习中答对':'我认识了'}</button>${zh?'<button class="white">加入复习</button>':''}</div>`
 let [d,m,a]=box.querySelectorAll('button')
 d.onclick=()=>define(w,false,text)
 m.disabled=flags.has(w)&&!read('manual45',[]).includes(w);m.onclick=()=>{mediaWord(w);save(r);view(0,true)}
 if(a)a.onclick=()=>{add(root||w,zh,0,text);a.textContent='已加入'}
 box.scrollIntoView({block:'nearest'})
 }
 r.lines.forEach(([t,end,line],j)=>{
 let p=document.createElement('article'),play=document.createElement('button')
 play.className='soft';play.textContent=t==null?'朗读':Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 play.onclick=()=>{if(t==null){el.pause();return say(line)}selected=j;el.currentTime=t;el.play().catch(()=>notify('请检查媒体格式'))}
 p.append(play)
 for(let w of line.split(/([가-힣]+)/g)){
 if(!/[가-힣]/.test(w)){p.append(w);continue}
 let b=document.createElement('button');b.className='term45'+(matches(w)?' lit45':'');b.textContent=w;b.onclick=()=>inspect(w,line);p.append(b)
 }
 list.append(p)
 })
 el.ontimeupdate=()=>{
 let t=el.currentTime,line=r.lines[selected]
 if(line&&$('#loop45')?.checked&&t>=line[1])el.currentTime=line[0]
 let j=r.lines.findIndex(a=>a[0]!=null&&t>=a[0]&&t<a[1])
 if(last!==j){list.children[last]?.classList.remove('now45');let row=list.children[j];row?.classList.add('now45');if(row&&list.clientHeight){let y=row.getBoundingClientRect().top-list.getBoundingClientRect().top;if(y<0||y+row.offsetHeight>list.clientHeight)list.scrollTop+=y-list.clientHeight/3}last=j}
 }
 el.onerror=()=>{if(el.isConnected)$('#missing45').textContent='无法解码。请关联 Safari 支持的 MP4 或音频文件。'}
 if(clipPath(r.live)){
  let part=part49(r.live)
  if(part)try{
   const data=await pack49(part.id,part.extra)
   if(!el.isConnected)return
   el.src=url=source49(data,part);return
  }catch{if(!el.isConnected)return;$('#missing45').textContent='视频未加载，已切换原声。'}
  el.src=clipPath(r.live);return
 }
 if(r.demo){el.src='./audio/32s.mp3';return}
 let blob=await blob45(r.id).catch(()=>null)
 if(!el.isConnected)return
 if(blob)el.src=url=URL.createObjectURL(blob)
 else $('#missing45').textContent='这台设备还没有视频，请在管理中重新关联原文件。'
 }
 function official(key,title,lines){
 if(!clipPath(key))return
 let i=get().findIndex(a=>a.live===key)
 if(i>=0)return view(i)
 save({id:crypto.randomUUID(),t:Date.now(),title,live:key,lines,logs:[]})
 view(0)
 }
 return {open,home,view,create,demo,official}
}

export function mergeDiary(local,incoming){
 const rows=new Map(local.map(a=>[a.id,a]))
 for(let a of incoming){
 const prev=rows.get(a.id)
 if(!prev){rows.set(a.id,a);continue}
 const logs=[...new Map([...prev.logs,...a.logs].map(l=>[JSON.stringify([l.t,l.value,l.note]),l])).values()].sort((x,y)=>x.t-y.t)
 rows.set(a.id,{...prev,...a,lines:a.lines.length?a.lines:prev.lines,logs,t:logs[0]?.t||Math.min(a.t,prev.t)})
 }
 return [...rows.values()].sort((a,b)=>b.t-a.t)
}
