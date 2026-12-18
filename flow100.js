import {rows50} from './study50.js'
import {trackPath} from './listen48.js'
import {blind90} from './orbit90.js'
const groups=['词汇','语法','听力','对话','阅读','写作','词源','句子解析']
const modes=[['正常学习',15],['今天有点累',5],['考试周',3],['通勤听力',10],['睡前复习',5],['多学一组',25],['久别回归',5]]
const aims=['均衡学习','听懂他们','TOPIK','韩国旅行','准备签售','轻松一点']
export function wins100(events){
 const lost=new Map(),won=new Map()
 for(const e of [...events].sort((a,b)=>a.t-b.t)){
 const id=e.item?.live50
 if(!id||won.has(id))continue
 if(e.r===1&&!lost.has(id))lost.set(id,e)
 if(lost.has(id)&&blind90(e)&&e.t>lost.get(id).t)won.set(id,[lost.get(id),e])
 }
 return [...won].reverse()
}
export function classify100(a,b){
 const trim=s=>s.normalize().trim().replace(/[.!?。！？]+$/,'')
 a=trim(a);b=trim(b)
 if(a===b)return ''
 if(a.replace(/\s/g,'')===b.replace(/\s/g,''))return '空格不同，先对照断句。'
 const stem=s=>s.replace(/(에게|에서|으로|은|는|이|가|을|를|에|와|과)(?=\s|$)/g,'')
 if(stem(a)===stem(b))return '检查助词，特别是主题、主语和宾语。'
 if(a.split(' ').slice(0,-1).join(' ')===b.split(' ').slice(0,-1).join(' ')&&a.includes(' '))return '差异集中在句尾，检查时态、敬语和拼写。'
 return '请对照高亮处检查用词和拼写，其他说法可再核对语义。'
}
export function flow100(api,o){
 const {read,put,esc:E,notify,page,run,attempts,lessons,day,lookup}=api
 const $=s=>document.querySelector(s),L=localStorage
 const B=(label,fn,c='white')=>`<button class="${c}" onclick="ten.${fn}">${E(label)}</button>`
 const pref=()=>read('focus100',{}),mode=()=>pref().day===day()?pref().mode:0
 const limit=()=>pref().day===day()?modes[mode()]?.[1]:0
 const panel=(t,s)=>page(t,'<div class="flow100">'+s+'</div>','nine.home()')
 function strip(q){
 const n=q.length,t=limit()||o.goal()
 return `<div class="focus100">${B((limit()?modes[mode()][0]:'今天想学什么')+'　›','choose()','link')}<small>${n?'剩 '+n+' 题 · 约 '+Math.max(1,Math.round(n*.85))+' 分钟':t+' 分钟 · '+aims[limit()?pref().aim:0]}</small></div>`
 }
 function choose(){
 const d=o.modal('今天想学什么',`<form class="form100"><label>学习重点<select id="aim100">${aims.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')}</select></label><label>今天的节奏<select id="mode100">${modes.map(([s,n],i)=>'<option value="'+i+'">'+s+' · '+n+' 分钟</option>').join('')}</select></label><small>仅今天生效。通勤优先听力，考试周和睡前优先复习。旅行和签售可直接进入情景练习。</small><button class="primary wide">保存今日安排</button><button type="button" class="soft wide" id="go100">按此安排立即练习</button></form>`)
 $('#mode100').value=mode();$('#aim100').value=limit()?pref().aim:0
 $('#go100').onclick=()=>{d.querySelector('form').requestSubmit();start()};d.querySelector('form').onsubmit=e=>{e.preventDefault();const aim=+$('#aim100').value;let m=+$('#mode100').value
 if(!m&&aim===5)m=1
 put('focus100',{day:day(),mode:m,aim});d.close();paint();api.go(0)}
 }
 function start(){
 if(!limit())return false
 const {aim,mode:m}=pref()
 if(read('pref90',{}).silent&&(m===3||aim===1&&![2,4].includes(m))){
 notify('已开启静音学习，改为手动选择原声');window.nine.library();return true
 }
 if(m===3){window.nine.library();document.querySelector('#start90')?.click();return true}
 if(aim===1&&![2,4].includes(m)){window.nine.daily();return true}
 if(![2,4].includes(m)&&(aim===3||aim===4)){aim===3?window.nine.travel():window.fan();return true}
 const due=o.due(),l=o.lesson(),pool=[],cap=Math.round(limit()*1.08)
 const order=aim===2?[1,4,5,7,2,6,0,3]:[0,1,2,4,3,7,6,5]
 const p=read('pref90',{}),allowed=i=>i<384?(!p.silent&&m!==4||![2,3,4].includes(i%8))&&(!p.tap||![5,7].includes(i%8)):!p.silent&&!p.tap&&m!==4
 if([2,4,6].includes(m)){
 pool.push(...due,...attempts().slice().reverse().map(e=>e.i).filter(i=>i<384))
 }
 for(let k=Math.min(47,l);k<48&&pool.length<cap*4;k++)for(const j of order)pool.push(k*8+j)
 const seen=new Set(attempts().map(e=>e.i)),valid=[...new Set(pool.filter(allowed))]
 const q=[2,4,6].includes(m)?valid:[...valid.filter(i=>!seen.has(i)),...valid.filter(i=>seen.has(i))],rev=due.filter(allowed),a=[]
 while(a.length<cap&&(q.length||rev.length)){
 let i=rev.length&&(!q.length||a.length%3===0)?rev.shift():q.shift()
 if(!a.includes(i))a.push(i)
 }
 if(!a.length){notify('当前没有符合偏好的题目，请调整学习方式');window.nine.settings();return true}
 const old=read('resume',[])
 if(old.length&&JSON.stringify(old)!==JSON.stringify(a))put('savedSession101',old)
 run(a);return true
 }
 function map(){
 const h=attempts(),due=o.due(),l=Math.min(47,o.lesson())
 panel('我的韩语记忆地图','<p>按基础课程最近 20 次作答统计。优先练到期和不熟练的题。</p><div class="map100">'+groups.map((s,j)=>{
 const a=h.filter(e=>e.i<384&&e.i%8===j).slice(-20),n=a.filter(e=>e.r===3&&!e.hard60).length
 return `<button class="panel" onclick="ten.drill(${j})"><b>${s}</b><progress max="${a.length||1}" value="${n}"></progress><small>${a.length?'独立答对 '+n+' / '+a.length:'第 '+(l+1)+' 课开始'} · 到期 ${due.filter(i=>i<384&&i%8===j).length}</small></button>`
 }).join('')+'</div>')
 }
 function drill(j){
 const l=Math.min(47,o.lesson())
 run([...new Set([...o.due(),...attempts().slice().reverse().filter(e=>e.r===1||e.hard60).map(e=>e.i),...Array.from({length:l+1},(_,i)=>(l-i)*8+j)])].filter(i=>i<384&&i%8===j).slice(0,5))
 }
 const date=t=>new Date(t).toLocaleDateString('zh-CN')
 function wins(){
 const a=wins100(attempts()),all=new Map(rows50.map(r=>[r.key,r]))
 panel('那些我终于听懂的话','<p>曾经没听懂，后来独立盲听通过的原声。使用字幕或提示的记录不计入。</p>'+a.map(([k,[x,y]])=>{
 const r=all.get(k);return r?`<section class="panel"><small>${date(x.t)} 初次未听懂 → ${date(y.t)} 盲听通过</small><p lang="ko">${E(r.ko)}</p>${B('再听一次','play('+r.n+')')}${B('原句课','lesson('+r.n+')')}</section>`:''
 }).join('')+(!a.length?B('从今天的原声开始','lesson()','primary wide'):''))
 }
 function play(n,pos=0){
 if(rows50[n])window.wish50.open(n)
 }
 function stop(){const el=$('#float100');el?.firstChild.pause();el?.remove();document.body.classList.remove('floating100')}
 function inspect(n){window.nine?.seen(rows50[n].key);words(rows50[n].ko,rows50[n].zh)}
 function words(ko,zh=''){
 const a=[...new Set(ko.match(/[가-힣]+/g)||[])];if(!a.length)return
 const d=o.modal('原地查词','<p lang="ko">'+E(ko)+'</p><div class="tokens100">'+a.map((w,i)=>'<button class="white" data-word="'+i+'">'+E(w)+'</button>').join('')+'</div><p class="meaning100"></p><button class="soft wide">收藏并制作复习卡</button>')
 const show=i=>{let w=a[i],x=lookup(w);d.querySelector('.meaning100').textContent=w+' · '+(x.zh||'本地暂无释义')+' '+(x.note||'')}
 d.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>show(+b.dataset.word));show(0)
 d.lastChild.onclick=()=>{d.close();save(ko,zh)}
 }
 function save(ko,zh){
 const d=o.modal('收藏即学习','<form class="form100"><textarea required maxlength="600" lang="ko" aria-label="韩语"></textarea><textarea required maxlength="600" placeholder="填写或核对中文释义"></textarea><small>生成听写、填空和表达卡，同时收录有本地释义的词。</small><button class="primary">加入复习</button></form>')
 const [k,z]=d.querySelectorAll('textarea');k.value=ko;z.value=zh
 d.querySelector('form').onsubmit=e=>{e.preventDefault();const s=k.value.trim(),t=z.value.trim()
 if(!/[가-힣]/.test(s)||!t)return notify('请核对韩语和中文')
 const list=read('course90',[])
 if(!list.some(x=>x.ko===s)){list.unshift({ko:s,zh:t,t:Date.now(),note:'收藏即学习'});put('course90',list)}
 ;[1,2,4].forEach(j=>api.add(s,t,j,'收藏即学习'))
 for(const w of new Set(s.match(/[가-힣]+/g))){const v=lookup(w);if(v.zh)api.add(w,v.zh,0,'收藏即学习')}
 d.close();notify('已加入我的课程和复习卡')}
 }


 function search(q){
 const match=s=>s.toLowerCase().includes(q.toLowerCase())
 return [...read('course90',[]).flatMap((x,i)=>match(x.ko+x.zh+x.note)?[[x.ko,'我的一句话 · '+x.zh,()=>window.nine.lesson(i)]]:[]).slice(0,4),...rows50.filter(r=>match(r.ko+r.zh)).slice(0,5).map(r=>[r.ko,'直播原声 · '+r.zh,()=>window.nine.daily(r.n)])]
 }
 function options(){
 const a=read('text100',{}),d=o.modal('阅读与续学',`<div class="form100">${[['size','韩文字号',16,32,21],['gap','字间距',0,5,0],['line','行距',14,24,17]].map(([k,t,min,max,v])=>'<label>'+t+'<input data-font="'+k+'" type="range" min="'+min+'" max="'+max+'" value="'+(a[k]||v)+'"></label>').join('')}<p lang="ko">오늘도 많이 보고 싶었어요.</p><label>伙伴反馈<select id="pal100"><option>文字和声音</option><option>只看文字</option><option>只听声音</option><option>安静</option></select></label><label><input id="sync100" type="checkbox"> 私网续学</label><small>启用后，同步基础课题号、未提交答案、个人课程草稿和最近原声位置与听写笔记。需配置新版私网服务。</small>${B('查看其他设备进度','pull()','soft')}<p id="state100"></p></div>`)
 d.querySelectorAll('[data-font]').forEach(x=>x.oninput=()=>{a[x.dataset.font]=+x.value;put('text100',a);paint()})
 const p=$('#pal100');p.selectedIndex=+L.pal100||0;p.onchange=()=>{L.pal100=p.selectedIndex;paint()}
 const b=$('#sync100'),status=$('#state100')
 function clearSync(){b.checked=false;L.sync100='no';delete L.remote100;delete L.bind100;$('#other100')?.remove();clearTimeout(clock)}
 b.checked=L.sync100==='yes'&&!!L.sync&&!!L.token&&L.bind100===L.sync
 if(!b.checked&&L.sync100==='yes'){clearSync();status.textContent='私网连接已变更，请核对后再开启。'}
 b.onchange=()=>{
 if(!b.checked){clearSync();status.textContent='已关闭跨设备续学';return}
 if(!L.sync||!L.token){clearSync();status.textContent='请先在设置中保存私网地址和令牌。';return}
 L.sync100='yes';L.bind100=L.sync;pull()
 }
 }
 function paint(){
 const a=read('text100',{}),s=document.documentElement.style
 s.setProperty('--size100',(a.size||21)+'px');s.setProperty('--gap100',(a.gap||0)+'px');s.setProperty('--line100',(a.line||17)/10)
 document.body.classList.toggle('night100',mode()===4)
 document.body.dataset.pal=L.pal100||0
 }
 let clock,last=0
 function position(key,pos,force=false){
 if(!key||!Number.isFinite(pos)||!force&&L.last100===key&&Date.now()-last<1200)return
 last=Date.now();const a=read('positions100',{});delete a[key];a[key]=Math.floor(pos*10)/10
 put('positions100',Object.fromEntries(Object.entries(a).slice(-150)));L.last100=key;changed()
 }
 function changed(){
 L.time100=Date.now()
 if(L.sync100!=='yes')return
 clearTimeout(clock);clock=setTimeout(()=>pull(false),1800)
 }
 const keyFor=i=>(i>=272&&i<296?'answerV2':'answer')+i
 async function pull(show=true){
 const box=show&&$('#state100'),status=t=>{if(box)box.textContent=t}
 if(L.sync100!=='yes'||!L.sync||!L.token)return status('请先在设置中连接私网，再开启续学。')
 if(L.bind100!==L.sync)return status('私网地址变更，请关闭再开启续学。')
 const addr=L.sync,token=L.token
 try{
 if(!L.device100)L.device100=crypto.randomUUID()
 const local=read('resume',[]),q=local[0]<384?local.filter(i=>Number.isInteger(i)&&i>=0&&i<384).slice(0,64):[],k=L.last100||''
 const payload={q,answer:(L[keyFor(q[0])]||'').slice(0,800),draft:read('draft90',{}),k,pos:read('positions100',{})[k],note:read('live46',{})[k]||''}
 const text=JSON.stringify(payload),id='resume_'+L.device100
 const items=L.time100&&text.length<=4000?[{kind:'resume',id,t:+L.time100,text,tag:'10',note:''}]:[]
 status('正在同步…')
 if(text.length>4000)return status('草稿过长，请缩短后重新同步。')
 const res=await o.send(addr,token,{items,kinds:['resume']})
 if(addr!==L.sync||token!==L.token||L.sync100!=='yes')return
 const row=res.items.filter(x=>x.kind==='resume'&&x.id!==id).sort((a,b)=>b.t-a.t)[0]
 if(!row){delete L.remote100;$('#other100')?.remove();return status('尚无其他设备进度')}
 const data=JSON.parse(row.text)
 if(!Array.isArray(data.q)||data.q.length>64||data.q.some(i=>!Number.isInteger(i)||i<0||i>=384))throw Error()
 put('remote100',{...data,t:row.t,addr});if($('.focus100'))after()
 status('最近同步 '+new Date(row.t).toLocaleString())
 if(box)box.insertAdjacentHTML('beforeend',B('预览与恢复','resume()'))
 }catch{status('同步未完成，草稿已保留。请检查私网或更新服务端。')}
 }
 function resume(){
 const x=read('remote100',{}),r=rows50.find(z=>z.key===x.k)
 if(!x.q||x.addr!==L.sync||L.bind100!==L.sync||L.sync100!=='yes')return
 const d=o.modal('其他设备的进度','<p>'+new Date(x.t).toLocaleString()+'</p><small>应用后会替换对应的本机草稿，原记录保留在恢复前快照。</small>'+(x.q.length?'<button class="primary wide" id="rq100">继续第 '+(1+(x.q[0]>>3))+' 课 · '+x.q.length+' 题</button>':'')+(r?'<button class="soft wide" id="rp100">继续原声和听写笔记</button>':'')+(x.draft?.ko||x.draft?.zh?'<button class="white wide" id="rd100">恢复个人课程草稿</button>':''))
 d.querySelectorAll('button[id]').forEach(b=>b.onclick=async()=>{
 b.disabled=true
 try{await o.backup('跨设备续学前')}catch{b.disabled=false;return notify('无法创建快照，未替换进度')}
 document.querySelectorAll('dialog').forEach(v=>v.close())
 if(b.id==='rq100'){L[keyFor(x.q[0])]=String(x.answer||'');run(x.q)}
 else if(b.id==='rp100'){put('live46',{...read('live46',{}),[r.key]:String(x.note||'')});window.nine.daily(r.n);play(r.n,Math.min(r.seconds,Math.max(0,+x.pos||0)))}
 else{put('draft90',Object.fromEntries(['zh','ko','note'].map(k=>[k,String(x.draft[k]||'')])));window.nine.create()}
 })
 }
 function focus(e){
 if(e.target.matches('input,textarea'))setTimeout(()=>{if(e.target===document.activeElement)e.target.scrollIntoView({block:'nearest'})},320)
 }
 document.addEventListener('focusin',focus)
 document.addEventListener('play',e=>{
 const bar=$('#float100 audio');if(bar&&bar!==e.target&&!bar.paused)bar.pause()
 },true)
 document.addEventListener('input',e=>{if(e.target.matches('#writing,#note48,.orbit90 textarea'))changed()})
 window.addEventListener('focus',()=>{paint();if(L.sync100==='yes')pull(false)})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&L.sync100==='yes')pull(false)})
 let hold,suppress
 let px,py;const cancel=e=>{if(e?.type==='pointermove'&&Math.hypot(e.clientX-px,e.clientY-py)<12)return;clearTimeout(hold)}
 document.addEventListener('pointerdown',e=>{
 cancel();px=e.clientX;py=e.clientY;const nav=e.target.closest('nav button'),target=e.target.closest('main .prompt,main .keyanswer,main [lang=ko]:not(input,textarea),main .ko90')
 if(!nav&&!target||e.target.closest('textarea,input,select,.ko')||(!nav&&e.target.closest('button')))return
 hold=setTimeout(()=>{suppress=Date.now()
 if(document.querySelector('dialog[open]'))return
 if(nav)o.modal('快捷练习',`<div class="form100">${[['今天想学什么','choose()'],['记忆地图','map()'],['终于听懂','wins()'],['阅读与续学','options()']].map(([t,f])=>B(t,f)).join('')}</div>`)
 else words(target.innerText.match(/[가-힣][가-힣 ,.!?…]*/g)?.join(' ')||'')
 },550)
 })
 for(const k of ['pointerup','pointercancel','pointermove','scroll'])document.addEventListener(k,cancel,{passive:true})
 document.addEventListener('click',e=>{if(Date.now()-suppress<350){e.preventDefault();e.stopImmediatePropagation();return}
 if(e.target.closest('dialog')?.querySelector('h2')?.textContent==='快捷练习')e.target.closest('dialog').close()
 },true)
 const scrolls=new Map()
 function heading(){return document.querySelector('main .heading h2')?.textContent}
 function leaving(){const title=heading();if(title)scrolls.set(title,scrollY)}
 function after(){
 const title=heading(),pos=scrolls.get(title)
 if(pos)requestAnimationFrame(()=>{if(title===heading())window.scrollTo(0,pos)})
 if($('.quiz')||$('#studio60')||$('#audio40'))stop()
 if($('.focus100')&&read('savedSession101',[]).length&&!$('#prev101'))$('.focus100').insertAdjacentHTML('afterend','<button class="white wide" id="prev101" onclick="ten.previous()">继续切换安排前的练习</button>')
 const remote=read('remote100',{})
 if($('.focus100')&&L.sync100==='yes'&&remote.addr===L.sync&&remote.t>+(L.time100||0)&&!$('#other100'))$('.focus100').insertAdjacentHTML('afterend','<button class="soft wide" id="other100" onclick="ten.resume()">继续其他设备的学习</button>')
 const a=$('.studyActs')
 if(a&&/[가-힣]/.test($('.prompt')?.innerText||'')){const b=document.createElement('button');b.className='link mini';b.textContent='查词';b.onclick=()=>words($('.prompt')?.innerText.match(/[가-힣][가-힣 ,.!?…]*/g)?.join(' ')||'');a.append(b)}
 }
 paint()
 function previous(){
 const old=read('savedSession101',[]),current=read('resume',[])
 if(!old.length)return
 if(current.length)put('savedSession101',current);else delete L.savedSession101
 run(old)
 }
 return {previous,leaving,after,options,resume,position,changed,search,save,words,start,strip,choose,limit,wins,map,drill,play,stop,inspect,pull,lesson:n=>window.nine.daily(n),classify:classify100}
}

