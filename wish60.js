import {rows50,people,clean50} from './study50.js'
import {archive} from './archive47.js'
import {sticker,names34} from './friends.js'
import {time48} from './listen48.js'
const shows=new Map(archive.map(r=>[r[0],r]))
const byKey=new Map(rows50.map(r=>[r.key,r]))
const $=s=>document.querySelector(s)
const date=t=>new Date(t).toLocaleDateString('zh-CN')
const btn=(s,action,c='white')=>`<button class="${c}" onclick="wish60.${action}">${s}</button>`
export function week60(events,now=new Date()){
 const d=new Date(now);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7)
 const e=new Date(d);e.setDate(e.getDate()+7)
 return new Set(events.filter(a=>a.t>=+d&&a.t<+e).map(a=>a.day)).size
}
export function journeys60(events){
 const map=new Map()
 for(const e of events){
  const key=e.item?.live50
  if(!byKey.has(key))continue
  if(!map.has(key))map.set(key,{r:byKey.get(key),first:e,count:0})
  const item=map.get(key);item.count++;item.last=e
  if(e.r===3&&e.item.sub60==='off'&&!e.item.compare60&&!item.clear)item.clear=e
 }
 return [...map.values()].sort((a,b)=>b.last.t-a.last.t)
}
export function estimate60(type,scores){
 if(scores.some(v=>!Number.isFinite(v)))return '待写作自评'
 const total=scores.reduce((a,b)=>a+b,0)
 return type===1?(total>=140?'2 级':total>=80?'1 级':'未到 1 级参考线'):(total>=150?'4 级或以上':total>=120?'3 级':'未到 3 级参考线')
}
export function create60(api,opt){
 const {page,esc,read,put,attempts,bank,lessons,notify,define,doll,ask,cleanup}=api
 const root=w=>opt.forms[w]?.[0]||w
 const target=()=>Math.max(1,Math.min(7,Number(localStorage.week60)||4))
 function home(){
  const events=attempts(),n=week60(events),last=journeys60(events)[0]
  return `<div class="launch60">${btn('<small>本周学习　'+n+' / '+target()+' 天</small><b>今日计划 · '+opt.goal()+' 分钟</b>','plan()','soft')}${btn('<small>'+(last?'最近听过 · '+shows.get(last.r.id)[1]:'推荐原声')+'</small><b>'+(last?'继续精听':'听一句直播')+'</b>',last?'open('+last.r.n+')':'listen()')}${btn('<small>字幕 · 听写 · 跟读</small><b>直播原声</b>','catalog()')}${btn('<small>全局搜索 · 手账</small><b>学习空间</b>','studio()')}</div>`
 }
 function memory(){
  const last=journeys60(attempts())[0],id=doll.active(),birthday=opt.birthday(),hour=new Date().getHours()
  const lines=['先听懂一句就好。','今天试试少看一次字幕？','安静听一小段吧。','把听到的那句跟我读一遍吧！','这次留意一下句尾吧。','挑一句喜欢的，换成自己的说法吧。']
  const alt=['今天只复习也很好。','能用刚学的句尾接一句吗？','不用急着看翻译。','我们跟读一次，再听听自己的发音。','今天听听大家怎么说「真的」吧。','选一句你想在签售时说的话吧。']
  const note=(new Date().getDate()+id)%2?lines[id]:alt[id]
  const greeting=birthday?'생일 축하해! 오늘도 네 편이야. 生日快乐，今天也站在你这边。':hour<6||hour>=22?'夜深了，想休息就明天再来。':last&&last.last.r===1?'上次停在 '+shows.get(last.r.id)[1]+' 的 '+time48(last.r.stamp/1000)+'。'+note:note
  return `<section class="panel memory60"><div class="pal50">${sticker(id)}<div><small>${names34[id]}　·　${birthday?'生日来信':'今日留言'}</small><p>${esc(greeting)}</p></div></div><div class="buttons50">${btn('听懂他们的那一天','journey()','soft')}${btn('年度回忆','year()')}</div></section>`
 }
 function journey(mode=0){
  const items=journeys60(attempts()),list=items.filter(x=>mode===0||mode===1&&x.last.r===1||mode===2&&x.first.r===1&&x.clear)
  function summary(e){
   const m=e.item
   return date(e.t)+' · '+(m.sub60?m.compare60?'已核对听写':({off:'盲听',hint:'提示生词',partial:'部分韩文',ko:'韩语',both:'双语',parse:'逐句解析'})[m.sub60]:'未记录字幕')+' · '+(e.r===3?'听懂了':'还想再练')+' · 认识 '+Number(m.vocab50||0)+' 个词形'
  }
  page('听懂他们的那一天',`<section class="panel"><div class="row"><b>听过 ${items.length} 段</b><button class="soft" onclick="revisit.open()">听力日记</button></div>
  <div class="seg50">${['全部','再听一次','从没听懂到盲听成功'].map((s,k)=>btn(s,'journey('+k+')',mode===k?'primary':'white')).join('')}</div>
  <small>按每次自评前使用过的最完整字幕记录。旧记录不推测字幕状态。</small></section>
  <div id="history60"></div><button id="more60" class="soft wide">更多记录</button>`,'go(0)')
  let cursor=0
  const more=$('#more60')
  more.onclick=()=>{
   for(const {r,first,last,count,clear} of list.slice(cursor,cursor+12)){
    const [,d,title]=shows.get(r.id)
    $('#history60').insertAdjacentHTML('beforeend',`<section class="panel"><small>${d}　/　${time48(r.stamp/1000)}　·　自评 ${count} 次</small><h3>${esc(title)}</h3><p>初听　${summary(first)}</p>${first!==last?'<p>最近　'+summary(last)+'</p>':''}${clear?'<p>首次盲听成功　'+date(clear.t)+'</p>':''}${btn('回到这句原声','open('+r.n+')','soft wide')}</section>`)
   }
   cursor+=12;more.hidden=cursor>=list.length
  }
  more.onclick()
  if(!list.length)$('#history60').innerHTML=`<section class="panel"><p>这里还没有记录。听完一段后选择「还没听懂」或「听懂了」，就能留下第一次记录。</p>${btn('去听一句','listen()','primary wide')}</section>`
 }
 function milestones(rows){
  const hist=journeys60(rows),days=new Set(),fixed=new Set(),miss=new Set(),passed=new Set(),cards=[]
  for(const e of rows){days.add(e.day);if(e.r===1)miss.add(e.i);else{if(miss.has(e.i))fixed.add(e.i);if(e.item?.ref40)passed.add(e.i)}}
  const moments=[['WISH','第一次自评听懂',rows.filter(e=>e.item?.live50&&e.r===3).length,1],['Songbird','不看字幕听懂 5 段',hist.filter(x=>x.clear).length,5],['Steady','累计学习 7 天',days.size,7],['poppop','重新答对 10 题',fixed.size,10],['COLOR','答对 50 道 TOPIK 练习',passed.size,50],['WISHFUL','累计学习 30 天',days.size,30]]
  return '<h3>学习纪念票 · 达成后免费点亮</h3><div class="grid50">'+moments.map(([name,caption,n,goal],i)=>`<article class="ticket60 ${n>=goal?'earned60':''}"><small>${n>=goal?'已点亮':n+' / '+goal}</small><h3>${name}</h3><span>${caption}</span>${n>=goal?sticker(i):''}</article>`).join('')+'</div>'
 }
 function year(y=new Date().getFullYear()){
  const all=attempts(),rows=all.filter(e=>new Date(e.t).getFullYear()===y),days=new Set(rows.map(e=>e.day)),hist=journeys60(rows)
  const months=Array.from({length:12},(_,i)=>new Set(rows.filter(e=>new Date(e.t).getMonth()===i).map(e=>e.day)).size)
  const flags=new Set(),fixed=new Set()
  for(const e of rows)if(e.r===1)flags.add(e.i);else if(flags.has(e.i))fixed.add(e.i)
  page('年度回忆',`<section class="panel"><div class="row"><h3>${y} · Wish Korean</h3><select aria-label="选择年份" id="year60">${[...new Set([new Date().getFullYear(),...all.map(e=>new Date(e.t).getFullYear())])].map(n=>'<option '+(n===y?'selected':'')+'>'+n+'</option>').join('')}</select></div>
  <h2>一起学习了 ${days.size} 天</h2><p>累计 ${Math.floor(rows.reduce((v,e)=>v+e.sec,0)/60)} 分钟　·　重新答对 ${fixed.size} 道题</p>
  <div class="chart60">${months.map((v,i)=>`<div><small>${v}</small><i style="height:${2+v*3}px"></i><small>${i+1}月</small></div>`).join('')}</div>
  <small>按月统计学习天数</small><h3>${hist.length} 段原声　·　${hist.filter(r=>r.clear).length} 段盲听成功</h3>
  ${btn('看初听与复听对比','journey()','soft wide')}<button class="white wide" onclick="growth.monthly()">月度手账</button></section>
  ${milestones(rows)}<section class="panel"><label>每周目标 · 达到任意学习天数<select id="weekly60">${[1,2,3,4,5,6,7].map(n=>'<option value="'+n+'" '+(target()===n?'selected':'')+'>'+n+' 天</option>').join('')}</select></label><p>这周已学 ${week60(all)} 天。休息不会清零累计记录。</p></section>`)
  $('#year60').onchange=e=>year(+e.target.value)
  $('#weekly60').onchange=e=>{localStorage.week60=e.target.value;notify('已更新每周目标')}
 }
 function word(d,word,base){
  const id=bank.findIndex(w=>w[0]===base),forms=opt.grammar[base],all=attempts()
  const rows=all.filter(e=>e.i===1000+id&&id>=0||e.i<384&&lessons[e.i>>3][1]===base||e.item?.ko?.split(/[^가-힣]+/).some(w=>root(w)===base))
  const clips=rows50.filter(r=>r.ko.split(/[^가-힣]+/).some(w=>root(w)===base||w===word))
  const labels=['现在','过去','将来','正式','非敬语','否定','条件','连接','愿望','进行','修饰']
  const block=document.createElement('details')
  block.innerHTML=`<summary>词形与学习足迹 · ${rows.length} 次练习</summary>
  <p>${esc(word)} → ${esc(base)}　·　相关练习未掌握 ${rows.filter(e=>e.r===1).length} 次</p>
  ${forms?forms.map((v,i)=>`<button class="white" data-form60="${i}">${labels[i]||'活用'}　${esc(v)}</button>`).join(''):''}
  ${id>=0?btn('查看六维记忆','matrix('+id+')','soft wide'):''}
  ${clips.slice(0,3).map(r=>btn(esc(shows.get(r.id)[3]+' · '+r.ko.slice(0,66)),'open('+r.n+')','white wide')).join('')}`
  block.querySelectorAll('[data-form60]').forEach(el=>el.onclick=()=>api.say(forms[+el.dataset.form60]))
  block.addEventListener('click',e=>{if(e.target.closest('[onclick]'))d.close()},true)
  d.insertBefore(block,d.querySelector('input'))
 }
 function speaker(i=0){
  const p=people[i],pool=rows50.filter(r=>shows.get(r.id)[3]===p&&r.ko),hits=new Map(),ends=new Map()
  const add=(m,k)=>m.set(k,(m.get(k)||0)+1)
  let syllables=0,total=0
  for(let r of pool){
   const words=r.ko.match(/[가-힣]+/g)||[]
   for(const w of new Set(words))if(w.length>1)add(hits,w)
   const ending=words.at(-1)?.match(/(거든요|잖아요|는데요|어요|아요|세요|네요|해요|습니다|까요|죠|요|다)$/)
   if(ending)add(ends,ending[0])
   syllables+=words.join('').length;total+=r.seconds
  }
  const entries=m=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,10).map(([w,n])=>`<button class="white" data-sample60="${w}">${w} · ${n}</button>`).join('')
  page('成员原声观察',`<section class="panel"><div class="members60">${people.map((name,k)=>btn(sticker(k)+'<small>'+name+'</small>','speaker('+k+')',k===i?'soft':'white')).join('')}</div>
  <h3>${p}　·　${pool.length} 段有字幕原声</h3><small>只统计个人署名场次，不推断多人场次的说话人。估算语速包含停顿，字幕可能有误。</small>
  <p>平均 ${total?(syllables/total).toFixed(1):'—'} 个韩语音节 / 秒</p><h3>常见词形</h3><div class="buttons50">${entries(hits)}</div><h3>常见句尾</h3><div class="buttons50">${entries(ends)}</div>
  <p>点词比较不同场次的用法。요、습니다 常用于礼貌表达，听到短句也要结合上下文判断语气。</p><div id="samples60"></div></section>`,'wish50.tools()')
  document.querySelectorAll('[data-sample60]').forEach(el=>el.onclick=()=>{
   const w=el.dataset.sample60
   $('#samples60').innerHTML='<h3>'+w+'</h3>'+[p,...people.filter(a=>a!==p)].map(name=>{
    const r=rows50.find(x=>shows.get(x.id)[3]===name&&x.ko.includes(w))
    return r?btn(esc(name+'　'+r.ko),'open('+r.n+')','soft wide'):''
   }).join('')
   $('#samples60').scrollIntoView({block:'nearest'})
  })
 }
 return {studio:()=>window.seven.home(),home,memory,journey,year,word,speaker,plan:()=>window.wish50.plan(),catalog:()=>window.realLive.open(),listen:()=>window.wish50.listen(),tools:()=>window.wish50.tools(),open:n=>window.wish50.open(n),matrix:i=>window.growth.matrix(i)}
}
