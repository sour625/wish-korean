import {sizes60} from './sizes60.js'
import {extra51} from './slots51.js'
import {corpus} from './corpus50.js'
import {archive} from './archive47.js'
import {members} from './catalog47.js'
import {tracks} from './tracks48.js'
import {listen48,trackPath,time48} from './listen48.js'
import {kind49,part49} from './film49.js'
import {names34,sticker} from './friends.js'
import {makeBank,labels} from './bank40.js'
export const people=['SION','RIKU','YUSHI','JAEHEE','RYO','SAKUYA']
const shows=new Map(archive.map(a=>[a[0],a]))
export const rows50=corpus.map(([id,j,seconds,ko,zh,slot],n)=>{
 const stamp=tracks[id][j],key=id+'-'+stamp
 return {id,j,seconds,key,stamp,ko,zh,n,fresh:slot>=12,card:5000000000+Number(id.replace('-',''))*100+slot}
})
const keyMap=new Map(rows50.map(r=>[r.key,r]))
const tokens=s=>s.match(/[가-힣]+/g)||[]
export const clean50=s=>String(s).normalize().replace(/[^가-힣a-z0-9]/gi,'').toLowerCase()
export function measure50(s,t,known,root){
 const words=[...new Set(tokens(s))],hits=words.filter(w=>known.has(w)||known.has(root(w))).length
 const rate=t>0?tokens(s).join('').length/t:0
 return {words,hits,rate,ratio:hits/(words.length||1),level:!words.length?0:Math.min(4,1+Number(rate>2.9)+Number(rate>4.2)+Number(words.length>9)+Number(/거든|더라고|잖아|으니까|었는데|긴 한데/.test(s)))}
}
export function plan50(mins,due,history,now=Date.now()){
 const gap=history.length?Math.floor((now-history.at(-1).t)/86400000):0
 const soft=gap>=5||due>25
 const times=mins<=3?[3,0,0,0,0]:mins<=5?[2,1,0,2,0]:mins<=10?[2,3,2,2,1]:mins<=15?[3,4,3,3,2]:mins<=30?[6,8,6,6,4]:[12,16,12,12,8]
 if(soft&&times[1]>1){let h=Math.floor(times[1]/2);times[1]-=h;times[0]+=h}
 return {gap,soft,times}
}
const skills=['到期复习','词汇与语法','TOPIK 训练','直播精听','开口表达']
const $=s=>document.querySelector(s)
export function study50(api,diary,opt){
 const {page,read,put,esc,notify,attempts,lessons,bank,day,grade,doll,go,run,cleanup}=api
 const root=w=>opt.forms[w]?.[0]||w
 const tutors=['先拆开最难的一句，我陪你慢慢读。','要不要试试，今天少看一次字幕？','先听一遍吧，安静地听完就好。','我们把刚学的句型说出来吧。','留意句尾，它会告诉你说话的语气。','挑一句最喜欢的，换成自己的话吧。']
 const b=(s,f,c='white')=>`<button class="${c}" onclick="wish50.${f}">${s}</button>`
 const getTags=()=>read('cast47',{})
 const by=(r,t=getTags())=>{const m=members(shows.get(r.id),t);return m.length===6?'全员':m.map(n=>people[n]).join(' · ')||'团体账号'}
 const correction=r=>read('edits50',{})[r.key]
 const text=(r,edits)=>{let a=edits?edits[r.key]:correction(r);return a?.lines?{...r,ko:a.lines.map(l=>l[0]).join(' '),zh:a.lines.map(l=>l[1]).join(' ')}:r}
 const profile=()=>({known:api.known(),level:grade(opt.lesson()),tags:getTags(),edits:read('edits50',{}),past:new Map(attempts().filter(e=>e.item?.live50).map(e=>[e.item.live50,e]))})
 const info=(r,p)=>measure50(r.ko,r.seconds,p.known,root)
 const pick=(p=profile())=>{
  let best=-Infinity,result
  const date=Math.floor(Date.now()/86400000)
  for(const row of rows50){
   let r=text(row,p.edits)
   if(!r.ko||!r.zh||p.edits[r.key]?.flag)continue
   const m=info(r,p),last=p.past.get(r.key),due=api.cards()[r.card]?.due<=new Date()
   if(m.words.length<2||m.rate<.85||m.words.some(w=>opt.forms[w]?.[2]?.startsWith('直播转写存疑')))continue
   const gained=last?.item?.vocab50!=null?m.hits-last.item.vocab50:0
   const score=(last?due?(last.r===1?6:2):-5:0)+Math.min(3,Math.max(0,gained))+(gained>0&&Date.now()-last?.t>=86400000&&last.r===1?4:0)-Math.abs(m.level-p.level)*.85-Math.abs(m.ratio-.78)*3+Math.sin((r.n+date)*13.6)*.36+(members(shows.get(r.id),p.tags).length===1?.3:0)
   if(score>best){result=r;best=score}
  }
  return result||rows50[0]
 }
 const card=(r,p,blind=false)=>{
  const m=info(r,p),prev=p.past.get(r.key),old=prev?.item?.vocab50
  return `<button class="clip50" onclick="wish50.open(${r.n})">${'<span class="wave50" aria-hidden="true">∿</span>'}<span><small>${r.fresh?'新 · ':''}${by(r,p.tags)}　·　${shows.get(r.id)[1]}　/　${time48(r.stamp/1000)}</small><b>${blind?'先听原声，试着抓住关键词':esc(r.ko||'无字幕盲听')}</b><small>${m.level?'难度 '+m.level+'　·　'+m.rate.toFixed(1)+' 音节/秒　·　认识 '+m.hits+' / '+m.words.length+' 个词形':'暂无韩语字幕'}${old!=null&&old<m.hits?'　比上次多认识 '+(m.hits-old)+' 个':''}</small></span><span>›</span></button>`
 }
 const latest=()=>attempts().filter(e=>e.item?.live50)
 function home(){
  const d=plan50(opt.goal(),opt.due().length,attempts()),r=latest().at(-1)
  return `<div class="strip50">${b(d.soft?'轻量恢复计划':'今日计划 · '+opt.goal()+' 分钟','plan()','soft')}${b(r?.r===1?'继续精听':'推荐精听','listen()')}${b('直播原声','catalog()')}${b('学习工具','tools()')}</div>`
 }
 function plan(){
  let p=profile(),n=opt.goal(),due=opt.due(),{soft,times,gap}=plan50(n,due.length,attempts()),l=opt.lesson(),r=pick(p),i=doll.active(),hist=attempts(),bad=hist.filter(e=>e.r===1).at(-1)
  const recent=latest().at(-1),prev=keyMap.get(recent?.item.live50)
  const today=hist.filter(e=>e.day===day()),completed=[today.some(e=>e.t>0&&hist.some(z=>z.i===e.i&&z.t<e.t)),today.some(e=>e.i<384||e.i>=1000&&e.i<6000),today.some(e=>e.item?.ref40),today.some(e=>e.item?.live50),today.some(e=>e.i<384&&[3,5].includes(e.i%8))]
  let note=bad&&hist.some(e=>e.i===bad.i&&e.t>bad.t&&e.r===3)?'上次卡住的那道题，你后来答对了。':prev?'上次练到了 '+by(prev)+' 的 '+time48(prev.stamp/1000)+'。':''
  page('今天怎么学',`<div class="layout45 hub50"><section class="panel"><div class="row"><h3>${n} 分钟计划</h3>${b('休息设置','pause()','link')}</div>
  <div class="seg50">${[3,15,30].map((k,j)=>b(['有点累 · 3','日常 · 15','多学点 · 30'][j],'set('+k+')',n===k?'primary':'white')).join('')}</div>
  <p>${opt.rest()?'暂停期间可自由练习，记录会保留。':soft?(gap>=5?'停了 '+gap+' 天，先用熟悉的内容找回节奏。':'待复习较多，今天少学一点新内容。'):'按最近的作答安排，时间是建议值。'}</p>
  ${times.map((v,j)=>!v?'':`<button class="step50" onclick="wish50.task(${j},${r.n})"><span><b>${skills[j]}</b><small>${esc([due.length?due.length+' 道到期，易错优先':'暂无到期题，温习已学内容',lessons[l][0]+' · '+lessons[l][6],p.level+' 级 · 优先练薄弱题型',by(r)+' · 盲听后自评','用本课句型回答并跟读'][j])}</small></span><small>${completed[j]?'已练 · ':''}${v} 分钟 ›</small></button>`).join('')}
  ${b(opt.resume()?'继续未完成练习':'开始今日混合练习','start()','primary wide')}</section>
  <aside><section class="panel">${doll.enabled()?`<div class="pal50">${sticker(i)}<div><b>${names34[i]}</b><p>${esc(note+tutors[i])}</p></div></div>`:''}<h3>${p.past.get(r.key)?.r===1?'再听上次没听懂的那句':'今天的原声'}</h3>${card(r,p,true)}${b('更多适合我的片段','browse()','soft wide')}</section>${diary.home()}</aside></div>`)
 }
 function task(j,n){
  const d=opt.due(),l=opt.lesson(),v=plan50(opt.goal(),d.length,attempts()).times
  if(j===0&&opt.resume())return opt.start();if(j===0){const pool=d.length?d:[...new Set(attempts().slice().reverse().map(e=>e.i))];return run((pool.length?pool:[8*l,8*l+1,8*l+2]).slice(0,Math.max(2,v[0]*2)))}
  if(j===1)return window.growth.teach(l)
  if(j===2)return opt.exam(grade(l),Math.max(2,v[2]))
  if(j===3)return open(n)
  window.growth.teach(l,4)
 }
 function open(n,inside=false){
  const r=rows50[n];if(!r)return
  return listen48(api,diary,shows.get(r.id),by(r),r.j,inside,document.querySelector("#hits50")?"wish50.browse(null)":"wish50.plan()",!inside&&!!$("#hits50")&&prefs.scope==="fresh")
 }
 function listen(){
  const e=latest().at(-1),last=e?.r===1&&keyMap.get(e.item.live50)
  open((last||pick()).n)
 }
 let prefs={term:'',who:'',level:'',scope:'',size:16}
 function browse(term='',scope=''){
  if(term!==null)prefs={term,scope,who:'',level:'',size:16}
  const p=profile()
  page('原声练习库',`<section class="panel hub50"><div class="row"><b>按表达找原声</b>${b('按场次浏览','catalog()','link')}</div>
  <input id="term50" type="search" placeholder="韩语、中文、语法或歌名" aria-label="搜索原声">
  <div class="seg50"><select id="who50" aria-label="成员"><option value="">所有成员</option>${people.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select><select id="level50" aria-label="难度"><option value="">全部难度</option>${[1,2,3,4].map(i=>'<option value="'+i+'">难度 '+i+'</option>').join('')}</select><select id="scope50" aria-label="筛选"><option value="">全部</option><option value="fresh">本次新增</option><option value="new">未自评</option><option value="due">到期</option><option value="retry">没听懂</option><option value="growth">有进步</option><option value="flag">待校对</option><option value="fav">已收藏</option></select></div>
  <small>难度按语速、词形数量和句式估算。多人场按场次归类，不区分每句说话人。</small>
  <div id="profile50"></div><p id="summary50" role="status"></p><div id="hits50"></div></section>`,'wish50.plan()')
  const fav=new Set(read('marked48',[]))
  function draw(){
   let expr=clean50(prefs.term),q=prefs.term.trim(),scope=prefs.scope
   const list=rows50.map(r=>text(r,p.edits)).filter(r=>{
    if(prefs.who!==''&&!members(shows.get(r.id),p.tags).includes(+prefs.who))return false
    if(q&&!clean50(r.ko).includes(expr)&&!r.zh.includes(q)&&!shows.get(r.id)[2].toLowerCase().includes(q.toLowerCase())&&!tokens(r.ko).some(w=>root(w)===q))return false
    if(q&&!expr&&!r.zh.includes(q)&&!shows.get(r.id)[2].includes(q))return false
    const prev=p.past.get(r.key)
    if(prefs.level&&info(r,p).level!==+prefs.level)return false
    return !scope||(scope==='fresh'?r.fresh:scope==='fav'?fav.has(r.key):scope==='new'?!prev:scope==='due'?api.cards()[r.card]?.due<=new Date():scope==='retry'?prev?.r===1:scope==='flag'?p.edits[r.key]?.flag:prev&&prev.item.vocab50<info(r,p).hits)
   })
   $('#profile50').innerHTML=''
   if(prefs.who!==''){
    const pool=rows50.filter(r=>shows.get(r.id)[3]===people[+prefs.who]),freq=new Map()
    for(const r of pool)for(const w of new Set(tokens(r.ko)))if(w.length>=2)freq.set(w,(freq.get(w)||0)+1)
    const words=[...freq].filter(x=>x[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,7)
    $('#profile50').innerHTML=`<p>个人署名场次里的常见词形</p><div class="scroll45">${words.map(([w,n])=>`<button class="white" data-word50="${w}">${w} · ${n}</button>`).join('')||'样本不足'}</div>`
    $('#profile50').querySelectorAll('button').forEach(el=>el.onclick=()=>{$('#term50').value=prefs.term=el.dataset.word50;draw()})
   }
   $('#summary50').textContent=list.length+' 段 · '+new Set(list.map(r=>r.id)).size+' 场'
   $('#hits50').innerHTML=list.slice(0,prefs.size).map(r=>card(r,p)).join('')+(list.length>prefs.size?'<button class="soft wide" id="more50">显示更多</button>':'')+(!list.length?'暂无匹配片段。试试更短的词或清除筛选。':'')
   if($('#more50'))$('#more50').onclick=()=>{prefs.size+=24;draw()}
  }
  for(let k of ['term','who','level','scope']){
   const node=$('#'+k+'50');node.value=prefs[k]
   node.oninput=()=>{prefs[k]=node.value;prefs.size=16;draw()}
  }
  draw()
 }
 function examples(s){
  const q=clean50(s)
  return q&&rows50.some(r=>clean50(r.ko).includes(q)||tokens(r.ko).some(w=>root(w)===s))
 }
 function mix(q,limit,due){
  const hist=attempts(),d=plan50(opt.goal(),due.length,hist)
  if(opt.goal()<=3)return [...new Set([...due,...q])].slice(0,limit)
  let banked=read('extra',{}),p=profile(),locked=new Set(q),chosen=[]
  const n=d.soft?1:Math.max(1,Math.floor(limit/5))
  const past=hist.filter(e=>e.item?.ref40&&e.item.ref40[1]===p.level)
  const kinds=[0,1,2,3,4,5].sort((a,b)=>past.slice(-40).filter(e=>e.r===1&&e.item.ref40[0]===b).length-past.slice(-40).filter(e=>e.r===1&&e.item.ref40[0]===a).length)
  const flags=read('issues45',{})
  for(let j=0;j<n;j++){
   let k=kinds[j%6]
   if(!past.slice(-40).some(e=>e.r===1))k=(past.length+j)%6
   const size=examBank.sizes(p.level)[k]
   for(let a=0;a<size;a++){
    let x=examBank.get([k,p.level,(a+past.length)%size])
    if(api.cards()[x.id]||locked.has(x.id)||flags[x.id]!=null)continue
    banked[x.id]={ko:x.ko,zh:x.zh,j:[0,2,1,0,3,0][k],detail:'TOPIK · '+x.label+' · '+x.topic,ref40:x.ref}
    locked.add(x.id);chosen.push(x.id);break
   }
  }
  let r=pick(p)
  if(!locked.has(r.card)&&(!api.cards()[r.card]||api.cards()[r.card].due<=new Date())){
   banked[r.card]={j:1,live50:r.key,ko:r.ko,zh:r.zh,detail:'直播精听 · '+by(r),vocab50:info(r,p).hits}
   chosen.splice(1,0,r.card)
  }
  // Test a known word through a weaker skill. Keep each facet on its own FSRS card.
  if(!d.soft&&limit>=10){
   const seen=new Set()
   for(const e of hist.slice(-120).reverse()){
    if(e.i<1000||e.i>=6000||e.r!==3||seen.has(e.i))continue
    seen.add(e.i)
    const ix=e.i-1000,x=bank[ix]
    if(!x)continue
    const j=[2,1,3,4,5].find(k=>!api.cards()[k===5?350000+ix:300000+ix*5+k]&&!banked[k===5?350000+ix:300000+ix*5+k])
    if(!j)continue
    const id=j===5?350000+ix:300000+ix*5+j
    banked[id]={ko:x[0],zh:x[1],j:[0,2,0,1,4,4][j],facet45:[ix,j],detail:'六维记忆 · '+['','中文回忆','听音辨义','拼写','自主造句','语境迁移'][j]}
    chosen.splice(2,0,id);break
   }
  }
  put('extra',banked)
  let result=[...new Set([...(d.soft?due.slice(0,Math.ceil(limit*.6)):[]),...q])]
  chosen.forEach((id,j)=>result.splice(Math.min(result.length,2+j*3,limit-chosen.length+j),0,id))
  return result.slice(0,limit)
 }
 function record(key,ok,sec,inside,evidence={}){
  const row=keyMap.get(key)
  if(!row)return
  globalThis.seven?.revisit(key,ok)
  const r=text(row),m=info(r,profile())
  const item={sub60:evidence.sub60,compare60:!!evidence.compare60,j:1,live50:key,ko:r.ko||'原声听辨',zh:r.zh||'无对照翻译',detail:'直播精听 · '+by(r)+' · '+time48(r.stamp/1000),vocab50:m.hits}
  if(inside)return opt.mark(ok?3:1,item)
  const pending=read('extra',{});if(pending[r.card]?.live50){delete pending[r.card];put('extra',pending)}
  api.check({i:r.card,r:ok?3:1,item,sec:Math.max(1,Math.min(180,sec)),reason:ok?'':'直播听辨'},false)
  return api.cards()[r.card].due
 }
 function review(i,k){
  let r=keyMap.get(k)
  if(r?.card!==i)return false
  open(r.n,true);return true
 }
 function tools(){
  page('学习工具',`<div class="grid50">${[['今日计划','wish50.plan()'],['原声练习库','wish50.browse()'],['听懂他们的那一天','wish60.journey()'],['听力日记','revisit.open()'],['成员原声观察','wish60.speaker()'],['年度回忆','wish60.year()'],['发音拆解','care60.sound()'],['资源检查','care60.audit()'],['六步学韩语','growth.teach('+opt.lesson()+')'],['六维记忆','growth.matrix()'],['易混语法与音变','wish50.lab()'],['TOPIK 覆盖地图','wish50.map()'],['成长手账','growth.monthly()'],['三句轻听','growth.quiet()'],['声音与陪伴','voiceRoom()'],['直播离线管理','wish50.cache()'],['纪念收藏','wish50.shelf()'],['备份与同步','go(4)'],['学习统计','stats()']].map(([s,f])=>`<button class="panel step50" onclick="${f}">${s}<span>›</span></button>`).join('')}</div>`)
 }
 const examBank=makeBank(bank,opt.grammar)
 function map(){
  const seen=new Map()
  for(let e of attempts())if(e.item?.ref40)seen.set(e.i,e)
  const values=[...seen.values()]
  page('TOPIK 覆盖地图',`<div class="grid50">${[1,2,3,4].map(l=>`<section class="panel"><h3>TOPIK ${l} 级</h3>${examBank.sizes(l).map((n,k)=>{
   if(!n)return ''
   let a=values.filter(e=>e.item.ref40[0]===k&&(k===6||e.item.ref40[1]===l))
   return `<button class="step50" onclick="wish50.exam(${l},4,${k})"><span>${labels[k]}<small>${a.filter(e=>e.r===1).length} 道最近未掌握</small></span><b>${a.length} / ${n}</b></button>`
  }).join('')}</section>`).join('')}</div><small>统计站内题库不同题号的练习覆盖率。中级写作共用题库。自评不代表官方成绩。</small>`,'wish50.tools()')
 }
 function lab(){
  const a=[['은/는 · 이/가','提示话题或对比时用 은/는，回答“谁”时常用 이/가。','저는 학생이에요. 제가 갈게요.'],['에 · 에서','目的地用 에，动作发生的场所常用 에서。','학교에 가요. 학교에서 공부해요.'],['아/어서 · (으)니까','表达原因时，命令和建议前常用 (으)니까。','늦었으니까 빨리 가세요.'],['고 싶다 · 고 싶어하다','陈述他人想法时常用 고 싶어하다。','저는 가고 싶어요. 친구도 가고 싶어해요.'],['敬语和半语','第一次见面、签售或面对不熟悉的人，先用礼貌体。','밥 먹었어요? / 밥 먹었어?'],['连音 · 鼻音化','먹어요 → 머거요，국물 → 궁물。先听再模仿。','밥을 먹어요. 국물이 맛있어요.'],['紧音 · 腭化','학교 → 학꾜，같이 → 가치。','같이 학교에 가요.'],['口语缩略','저는 → 전，이것은 → 이건，무엇을 → 뭘。','전 오늘 뭘 할까요?']]
  page('听辨与表达',`<div class="grid50">${a.map(([k,t,x],i)=>`<section class="panel"><b>${k}</b><p>${t}</p><p lang="ko">${x}</p><button class="soft" data-play50="${i}">听例句</button></section>`).join('')}</div>`,'wish50.tools()')
  document.querySelectorAll('[data-play50]').forEach(el=>el.onclick=()=>api.say(a[el.dataset.play50][2].replace('/','。')))
 }
 const album=['WISH','Songbird','Steady','WISHFUL','poppop','COLOR','Ode to Love','I Spy']
 const gifts=[...album.map(s=>s+' · 专辑纪念卡'),...names34.map(s=>s+' · 韩文来信'),'第一次听懂 · 纪念票根','我的韩语手账']
 function owned(){
  return [...new Set(read('keeps50',[]).filter(a=>Number.isInteger(a)&&gifts[a]))]
 }
 function shelf(){
  const wallet=opt.funds(),set=owned(),all=latest(),success=new Set(all.filter(e=>e.r===3).map(e=>e.i))
  page('心愿纪念册',`<button class="soft wide" onclick="wish60.year()">年度回忆 · 免费学习纪念票</button><section class="panel"><div class="row"><b>${wallet} 星尘　·　已收藏 ${set.length}/${gifts.length}</b>${b('回到商店','shop()','link')}</div><p>已听懂 ${success.size} 段原声 · 每件 5 星尘，可重复翻看。主题和房间免费。</p></section>
  <div class="grid50">${gifts.map((s,i)=>`<button class="panel gift50" onclick="wish50.gift(${i})">${i>=8&&i<14?sticker(i-8):'<span class="num50">'+String(i+1).padStart(2,'0')+'</span>'}<b>${s}</b><small>${set.includes(i)?'查看收藏':'预览与兑换'}</small></button>`).join('')}</div>`,'wish50.tools()')
 }
 function gift(i){
  const set=owned(),has=set.includes(i),a=latest(),first=a.find(e=>e.r===3),r=keyMap.get(first?.item.live50)
  let pairs=[['오늘은 내가 옆에 있을게.','今天我会陪在你身边。'],['우리 한 번 더 도전해 볼까?','我们再挑战一次吗？'],['잠깐 쉬었다 가도 돼.','可以休息一下再走。'],['네 목소리로 들려줘!','用你的声音说给我听吧！'],['어제보다 한마디 더 들었네!','比昨天又多听懂了一句！'],['다음에는 어떤 말을 배울까?','下次学什么话好呢？']]
  const msg=i<8?`<h2>${album[i]}</h2><p lang="ko">${lessons[i*4][4]}</p><p>${lessons[i*4][5]}</p>${b('复习这句话','lesson('+(i*4)+')','soft')}`:i<14?`${sticker(i-8)}<h2 lang="ko">${pairs[i-8][0]}</h2><p>${pairs[i-8][1]}</p><small>Wishdoll 虚构留言</small>`:i===14?r?`<h2>${first.day}</h2><p>${by(r)} · ${time48(r.stamp/1000)}</p>${b('重听','open('+r.n+')')}`:'首次自评听懂后生成票根。':`<textarea id="memo50" maxlength="1500" placeholder="记下今天最喜欢的一句话" ${has?'':'disabled'}>${esc(read('memo50',''))}</textarea>`
  page(gifts[i],`<section class="panel gift50">${msg}${has?'<small>已收藏</small>':b('确认兑换 · 5 星尘','buy('+i+')','primary wide')}</section>`,'wish50.shelf()')
  if($('#memo50'))$('#memo50').oninput=e=>put('memo50',e.target.value)
 }
 function buy(i){
  if(!Number.isInteger(i)||!gifts[i]||owned().includes(i))return
  if(opt.funds()<5)return notify('星尘不足，先去练习吧')
  put('keeps50',[...owned(),i]);gift(i)
 }
 async function cache(){
 return page('直播回放','<section class="panel"><p>公开版通过 Weverse 查看直播，无法下载直播缓存。课程音频仍支持离线使用。</p><button class="primary wide" onclick="realLive.open()">选择场次</button></section>','go(5)')
 }
 return {mix,plan,tools,home,browse,examples,review,open,record,listen,lab,cache,task,map,shelf,gift,buy,exam:opt.exam,set:n=>{localStorage.goal=n;plan()},catalog:()=>window.realLive.open(),shop:()=>window.mart.open(),lesson:i=>window.growth.teach(i),pause:()=>go(4),start:opt.start,
  details(key){const row=keyMap.get(key);if(!row)return null
   const r=text(row),m=info(r,profile()),prior=latest().filter(e=>e.item.live50===key),first=prior[0],last=prior.at(-1),diff=m.hits-(first?.item.vocab50??m.hits)
   return {...m,prev:first?Math.floor((Date.now()-first.t)/86400000)+' 天前第一次自评 · 当时认识 '+first.item.vocab50+' 个词形 · 最近'+(last.r===3?'听懂了':'还想再练')+(diff>0?' · 现在多认识 '+diff+' 个':''):'',key,knows:api.known(),root}
  }}
}
