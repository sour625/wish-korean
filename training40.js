import {level80} from './levels80.js'
import {estimate60} from './wish60.js'
import {labels,makeBank,media40,paper} from './bank40.js'
export function training40({bank,inflections,show,esc,read,put,log,leave,stop,cleanup,exam,ai,notify,history}){
 const {get,sizes}=makeBank(bank,inflections)
 const $=s=>document.querySelector(s)
 const action=(s,f,c='white')=>'<button class="'+c+'" onclick="study40.'+f+'">'+s+'</button>'
 let once=false,level=Math.min(4,Math.max(1,Math.round(Number(localStorage.grade40||localStorage.examGoal)||1))),S,clip,epoch=0,stamp
 const save=()=>{if(!S.review)put('session40',S)}
 const current=()=>S.sections[S.part]
 const format=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
 function home(){
  let draft=read('session40',null),list=history()
  return `<section class="lab40">
  ${draft?action('继续 · '+esc(draft.title)+'　'+(draft.index+1)+' / '+draft.sections[draft.part].refs.length,'resume()','primary wide'):''}
  <div class="levels40">${[1,2,3,4].map(l=>'<button aria-pressed="'+(level===l)+'" onclick="study40.change('+l+')">'+l+' 级</button>').join('')}</div>
  <div class="row"><b>TOPIK ${level} 级 · 专项</b>${action('混合 8 题','practice(-1)','soft')}</div>
  ${reports()}<div class="sets40">${sizes(level).map((n,k)=>{
   if(!n)return ''
   const seen=new Set(list.filter(e=>e.item.ref40[0]===k&&(k===6||e.item.ref40[1]===level)).map(e=>e.i)).size
   return action('<b>'+labels[k]+'</b><small>'+seen+' / '+n+(k===4?' 组':' 题')+'</small><progress max="'+n+'" value="'+seen+'"></progress>',k===6?'writes()':'practice('+k+')')
  }).join('')}</div>
  <small>数字为已练习 / 总量。题目按词库和情景模板生成，同一素材从多个角度练习。三、四级共用写作题。</small>
  <h3>原创模拟 · 分科计时卷</h3><label><input type="checkbox" id="once60"> 听力单次播放，整卷不重播</label>
  <div class="form40"><select id="type40" aria-label="试卷类别"><option value="1">TOPIK I · 1–2 级</option><option value="2" ${level>=3?'selected':''}>TOPIK II · 3–4 级范围</option></select>
  <select id="no40" aria-label="卷号">${Array.from({length:20},(_,j)=>'<option value="'+(j+1)+'">第 '+(j+1)+' 卷</option>').join('')}</select></div>
  ${action('查看试卷安排','brief()','primary wide')}
  <p>按纸笔考试题量和分科时间编排。各卷会复用素材，题型和难度与正式考试有差异。</p>
  ${action('错题与成绩趋势','report()','soft wide')}${action('公开真题与本机导入','sources()','white wide')}
  </section>`
 }
 function change(l){level=l;localStorage.grade40=l;exam()}
 function launch(title,sections,t=0,review=false){
  if(!review&&read('session40',null)&&!confirm('已有未完成练习，开始新练习将替换这次进度。已提交的作答记录会保留。'))return
  S={shift80:t?0:Math.floor(Math.random()*4),title,sections,t,review,once:!!t&&once,played:{},part:0,index:0,answers:{},spent:{},end:t?Date.now()+sections[0].min*60000:0}
  save();render()
 }
 function flag(id,k){
 let a=read('issues45',{})
 if(k===-1){delete a[id];put('issues45',a);return exam()}
 a[id]=k;put('issues45',a);notify('已在本机标记，专项组题会跳过此题')
 }
 const issues=['答案有争议','音频问题','解析不清','重复或过易']
 function reports(){
 let list=Object.entries(read('issues45',{})).filter(([n])=>/^\d+$/.test(n))
 return '<details><summary>本机问题标记 · '+list.length+'</summary><p>专项组题会跳过标记项，固定模拟卷和原有错题保留。</p>'+list.map(([id,k])=>action('#'+id+' '+esc(issues[k])+' · 恢复','flag('+id+',-1)')).join('')+'</details>'
 }
 function practice(k,amount=8){
  let ns=sizes(level),list=history(),seen=new Set(list.map(e=>e.i)),refs=[],bad=read('issues45',{})
  const key=([kind,l,n])=>kind<2?kind+'-'+Math.floor(n/(kind?4:2)):kind<5?'s'+n%125:kind+'-'+n
  const recent=new Set(list.filter(e=>e.item.ref40[1]===level).slice(-12).map(e=>key(e.item.ref40)))
  for(let j=0;j<amount;j++){
   let kind=k<0?[0,1,2,3,4,5,2,3][j]:k,count=ns[kind],base=get([kind,level,0]).id
   let last=list.filter(e=>e.item.ref40[0]===kind&&e.item.ref40[1]===level).slice(-20)
   let ratio=last.filter(e=>e.r===3).length/last.length,slow=last.filter(e=>e.sec>50).length>last.length/2
   let best=-Infinity,pick
   for(let n=0;n<count;n++){
    const ref=[kind,level,n],u=key(ref)
    if(bad[base+n]!=null||refs.some(a=>key(a)===u))continue
    let score=Math.random()+(seen.has(base+n)?0:3)-(recent.has(u)?5:0)
    if(last.length>=5&&(kind===2||kind===3)&&Math.floor(n/125)>=2)score+=ratio>.84&&!slow?.65:ratio<.65||slow?-.65:0
    if(score>best){best=score;pick=ref}
   }
   if(pick)refs.push(pick)
  }
  if(!refs.length)return notify('可用题目不足，请先恢复部分标记题')
  launch(level+' 级 · '+(labels[k]||'混合'),[{refs}])
 }

 function screen(title,body,back='exit()'){
  show('<section class="narrow lab40"><div class="row heading">'+action('‹ 返回',back)+'<h2>'+esc(title)+'</h2></div><section class="panel">'+body+'</section></section>')
 }
 function brief(){
  if(!$('#type40')||!$('#no40'))return exam()
  once=!!$('#once60')?.checked
  let t=+$('#type40').value,m=+$('#no40').value,parts=paper(t,m),title='TOPIK '+(t===1?'I':'II')+' · 第 '+m+' 卷'
  screen(title,(once?'<p>本卷听力每题限听一次，中途离开也计入播放。</p>':'')+parts.map(s=>'<p class="row"><b>'+s.name+'</b><span>'+s.refs.length+' 题　'+s.min+' 分钟</span></p>').join('')+'<p>每科独立倒计时，离开页面仍计时，科目之间可以休息。交卷后查看原文和解析。空题计错，写作按参考标准自评。</p><small>建议先试听。语音为韩语合成，语速按等级设置。</small><audio controls preload="none" src="'+media40[0]+'"></audio><button class="primary wide" id="begin40">开始计时</button>')
  $('#begin40').onclick=()=>launch(title,parts,t)
 }
 function writes(){
  if(level<3)level=3
  screen('写作 51–54','<p>每类 100 个变式，三、四级共享。草稿自动保存在本机。</p>'+['短消息填空','说明文填空','图表描述','议论文'].map((x,j)=>'<div class="row"><b>'+(51+j)+' · '+x+'</b><select aria-label="'+x+'题号" id="w40'+j+'">'+Array.from({length:100},(_,n)=>'<option value="'+n+'">'+(n+1)+'</option>').join('')+'</select>'+action('练习','write('+j+')','soft')+'</div>').join(''))
 }
 function write(j){let n=100*j+Number($('#w40'+j).value);launch('写作 · '+(51+j)+' 题',[{refs:[[6,level,n]]}])}
 function exit(){stop();exam()}
 function resume(){S=read('session40');if(S.wait)return between();if(!S.t&&S.graded===S.index)return advance();render()}
 function stopAudio(){epoch++;if(clip){clip.pause();clip=null}}
 function listen(indexes,rate=1,loop=false,button=null){
  stop();stopAudio();const gen=epoch
  let i=0
  function play(){
   if(gen!==epoch)return
   clip=new Audio(media40[indexes[i]]);level80(clip,clip.src);clip.playbackRate=rate
   clip.onended=()=>{if(++i<indexes.length)play();else if(loop){i=0;play()}else if(button)button.textContent=button.disabled?'已播放':'再听一遍'}
   clip.play().catch(()=>{if(gen===epoch){if(button){button.textContent='重新播放';button.disabled=false;if(S?.once&&S.played){delete S.played[button.dataset.key60];save()}};notify('播放失败，请检查网络与离线资源')}})
  }
  if(button)button.textContent='从头播放'
  play()
 }
 function account(){
  if(!stamp)return
  S.spent[S.index]=(S.spent[S.index]||0)+Math.max(0,Date.now()-stamp);stamp=0
 }
 function render(){
  stopAudio()
  let part=current(),n=S.index,ref=part.refs[n],x=get(ref),w=ref[0]===6,chosen=S.answers[n],len=part.refs.length
  if(S.t&&S.end<=Date.now())return submit(true)
  let buttons=x.options?.map((_,pos)=>{const j=(pos+(S.shift80||0))%x.options.length,v=x.options[j][0];return '<button class="opt" aria-pressed="'+(chosen===j)+'" data-choice="'+j+'"><span>'+String.fromCharCode(65+pos)+'</span>'+esc(v)+'</button>'}).join('')
  let nav=S.t?action('答题卡','grid()')+action('交卷','submit()','soft'):action('结束本组','finishPractice()','white')
  show(`<section class="lab40 narrow"><div class="row heading">${action(S.review?'‹ 返回':'‹ 暂存','pause()')}<b>${esc(part.name||x.label)}　${n+1} / ${len}</b><b id="timer40"></b></div>
   <progress max="${len}" value="${n+1}"></progress><section class="panel"><div class="row"><small>${esc(S.title)}</small>${nav}</div>
   ${ref[0]===2?'<button class="soft wide" id="audio40">播放对话</button>':''}
   <p class="pass40" lang="ko">${esc(x.prompt)}</p>
   ${w?'<textarea id="draft40" lang="ko" rows="8" placeholder="在此输入韩语"></textarea><details><summary>原稿纸预览 · 每行 20 格</summary><div id="paper60"></div></details><small id="count40"></small>':buttons}
   <div class="row foot40">${S.t&&n?action('上一题','move(-1)'):''}${action(S.t?(n===len-1?'检查答题卡':'下一题'):(w?'查看写作参考':'核对答案'),'advance()','primary')}</div></section><div id="why40"></div></section>`,true)
  stamp=Date.now()
  let timer
  cleanup(()=>{clearInterval(timer);stopAudio()})
  if(S.t){
   const clock=()=>{let t=Math.max(0,Math.ceil((S.end-Date.now())/1000));$('#timer40').textContent=format(t);if(!t)submit(true)}
   timer=setInterval(clock,500);clock()
   document.querySelectorAll('.pass40 .ko').forEach(el=>el.onclick=null)
  }
  if(w){
   let a=$('#draft40');a.value=chosen??(S.t||S.review?'':localStorage['draft'+x.id]||'')
   a.oninput=()=>{S.answers[n]=a.value;const grid=$('#paper60');if(grid)grid.innerHTML=Array.from(a.value.slice(0,1500)).map(c=>c==='\n'?'<br>':'<span>'+esc(c)+'</span>').join('');if(!S.t&&!S.review)localStorage['draft'+x.id]=a.value;$('#count40').textContent=[...a.value].length+' 字 · 已暂存';if(!S.t){const issues=[];if(/ {2,}| [.,?!]/.test(a.value))issues.push('检查多余空格和标点前空格');if(/[가-힣](은|는|이|가|을|를)  /.test(a.value))issues.push('助词后有重复空格');if(/(해요|어요|예요|아요)[.!?。]?($|\s)/.test(a.value)&&ref[2]>=200)issues.push('长文建议统一书面语');if(issues.length)$('#count40').textContent+=' · '+issues.join(' · ')}save()};a.oninput()
  }else document.querySelectorAll('[data-choice]').forEach((b,j)=>b.onclick=()=>{
   S.answers[n]=Number(b.dataset.choice);save();document.querySelectorAll('[data-choice]').forEach(c=>c.setAttribute('aria-pressed',String(c===b)))
  })
  if($('#audio40')&&x.audio){
   let b=$('#audio40'),key=S.part+'-'+n
   if(S.once&&S.played?.[key]){b.disabled=true;b.textContent='本题已播放'}
   b.onclick=()=>{if(S.once){if(S.played[key])return;S.played[key]=true;b.dataset.key60=key;save();b.disabled=true;b.textContent='播放中'}listen(x.audio,1,false,b)}
  }
 }
 function pause(){account();save();if(S.review)leave(false);else exit()}
 function move(d){account();S.index+=d;save();render()}
 function jump(i){S.index=i;save();render()}
 function grid(){
  account();save()
  screen(current().name+' · 答题卡','<p>实色为已答，点击题号可修改。</p><div class="grid40">'+current().refs.map((r,i)=>action(i+1,'jump('+i+')',answered(i)?'primary':'white')).join('')+'</div>'+action('提交本科','submit()','primary wide'),'jump('+S.index+')')
  let timer=setInterval(()=>{if(Date.now()>=S.end)submit(true)},500);cleanup(()=>clearInterval(timer))
 }
 const answered=i=>S.answers[i]!=null&&String(S.answers[i]).trim()!==''
 function entry(i){
  const x=get(current().refs[i]),v=S.answers[i],w=x.ref[0]===6
  return {ref:x.ref,v,shift80:S.shift80||0,ok:w?undefined:x.options[v]?.[0]===x.answer,sec:Math.max(1,Math.min(300,Math.round((S.spent[i]||0)/1000)))}
 }
 function explain(x,e){
  let w=x.ref[0]===6,html='<p class="pass40">'+esc(x.ko)+'</p><p>'+esc(x.zh)+'</p>'
  if(x.audio)html+='<div class="mid wrap">'+['原速','0.8×','循环','停止','第一句','第二句'].map((s,i)=>action(s,'replay('+x.id+','+i+')','soft')).join('')+'</div>'
  if(w)html='<p class="pass40">'+esc(x.prompt)+'</p><p>我的答案</p><p class="pass40">'+esc(e.v||'未作答')+'</p>'
  html+='<h3>'+(w?'参考':'答案')+' · '+esc(x.answer)+'</h3><p>'+esc(x.note)+'</p>'
  if(!w)html+=x.options.map(([v,why],j)=>'<p class="reason40">'+(e.v===j?'你选了 ':'')+String.fromCharCode(65+(j+x.options.length-(e.shift80||0))%x.options.length)+'　'+esc(v)+(v===x.answer?' ✓':'')+'<small>'+esc(why)+'</small></p>').join('')
  else html+='<small>内容与任务完成度、表达及语法'+(x.points>10?'、结构与衔接':'')+' · 满分 '+x.points+'</small><button class="soft wide" data-correct="'+x.id+'">AI 参考评分与逐句修改</button><div></div>'
  return html+'<details><summary>标记题目问题</summary>'+issues.map((v,i)=>action(v,'flag('+x.id+','+i+')')).join('')+'</details>'
 }
 let displayed=new Map()
 function bind(entries){
  displayed=new Map(entries.map(e=>[get(e.ref).id,e]))
  document.querySelectorAll('[data-correct]').forEach(b=>b.onclick=()=>{
   let e=displayed.get(+b.dataset.correct),x=get(e.ref)
   if(!e.v?.trim())return notify('请先写下答案')
   ai(b.nextElementSibling,'你是韩语写作老师，按 TOPIK II '+x.topic+' 的要求逐句列出原句、改写和修改原因，按内容、结构和语言给出中文反馈及参考分，满分 '+x.points+'，注明非官方。题目：'+x.prompt+'\n学生作答：'+e.v)
  })
 }
 function replay(id,j){
  let a=get(displayed.get(id).ref).audio
  if(j===3)return stopAudio()
  listen(j>=4?[a[j-4]]:a,j===1?.8:1,j===2)
 }
 function advance(){
  if(S.t&&S.end<=Date.now())return submit(true)
  if(S.t)return S.index===current().refs.length-1?grid():move(1)
  if(!answered(S.index))return notify('请先作答')
  account();stopAudio()
  let e=entry(S.index),x=get(e.ref)
  if(x.options&&!S.review&&S.graded!==S.index){log([e]);S.graded=S.index;save()}
  let nav=x.options?action(S.review?'继续复习':'继续','done()','primary wide'):action('还需练习','done(false)','white')+action('已掌握','done(true)','primary')
  show('<section class="lab40 narrow"><section class="panel"><h2>'+(x.options?e.ok?'答对了':'再看一下':'写作对照')+'</h2>'+explain(x,e)+'<div class="foot40">'+nav+'</div></section></section>',true)
  cleanup(stopAudio);bind([e])
 }
 function done(self){
  let e=entry(S.index);if(self!=null)e.ok=self
  if(S.review)return leave(true,e.ok)
  if(self!=null)log([e])
  if(S.index+1<current().refs.length)move(1);else finishPractice()
 }
 function finishPractice(){
  if(S.review)return leave(false)
  localStorage.removeItem('session40');exit()
 }
 function submit(timeout=false){
  if(!S||S.wait||!current())return
  let part=current(),blank=part.refs.filter((_,i)=>!answered(i)).length
  if(!timeout&&!confirm('还有 '+blank+' 题未答。确认提交'+part.name+'？提交后不能修改。'))return
  account();stopAudio()
  part.entries=part.refs.map((_,i)=>entry(i))
  log(part.entries.filter((e,i)=>e.ok!=null&&answered(i)))
  S.part++;S.index=0;S.answers={};S.spent={};S.wait=true
  if(S.part<S.sections.length){save();between();return}
  const results=read('results40',[]),record={title:S.title,t:S.t,date:new Date().toLocaleDateString(),parts:S.sections.map(p=>({name:p.name,entries:p.entries}))}
  results.unshift(record);put('results40',results.slice(0,40));localStorage.removeItem('session40')
  result(0)
 }
 function between(){
  screen('本科已交卷','<p>下一科 · '+current().name+'　'+current().min+' 分钟</p><p>准备好后再开始，休息时间不计入答题。</p>'+action('开始下一科','begin()','primary wide'))
 }
 function begin(){S.wait=false;S.end=Date.now()+current().min*60000;save();render()}
 function score(r){
  return r.parts.map(p=>p.name==='写作'?p.entries.every(e=>Number.isFinite(e.score))?p.entries.reduce((a,e)=>a+e.score,0):null:Math.round(p.entries.filter(e=>e.ok).length*100/p.entries.length))
 }
 function summary(r){
  let s=score(r),a=s.reduce((a,b)=>a+(b||0),0)
  return r.parts.map((p,i)=>p.name+' '+(s[i]??'待自评')).join(' · ')+(s.includes(null)?'':' ｜ '+a+' / '+s.length*100+' · 估算 '+estimate60(r.t,s)+'（仅参考纸笔分数线）')
 }
 function result(i){
  let r=read('results40')[i],entries=r.parts.flatMap(p=>p.entries)
  screen(r.title,'<p id="summary40">'+summary(r)+'</p><small>听读每科按正确率折算为百分制。未答题计零分，不加入错题本或复习计划。写作输入自评分后计入总分，低于单题满分的 60% 会进入错题本。非官方成绩。</small>'+r.parts.map(p=>'<h3>'+p.name+'</h3>'+p.entries.map((e,j)=>{
   let x=get(e.ref)
   return '<details><summary>'+(j+1)+'　'+(x.options?e.ok?'✓':e.v==null?'未答':'×':'写作')+'　'+esc(x.topic)+'</summary>'+explain(x,e)+(x.points?'<label>自评 / '+x.points+'<input type="number" min="0" max="'+x.points+'" data-mark="'+j+'" value="'+(e.score??'')+'"></label>':'')+'</details>'
  }).join('')).join('')+action('成绩趋势','report()','primary wide'))
  bind(entries);cleanup(stopAudio)
  document.querySelectorAll('[data-mark]').forEach(el=>el.onchange=()=>{
   const all=read('results40'),e=all[i].parts[1].entries[+el.dataset.mark],v=Number(el.value),x=get(e.ref)
   if(!el.value||!Number.isInteger(v)||v<0||v>x.points){el.value=e.score??'';return notify('请填写范围内的整数分数')}
   if(String(e.v||"").trim()&&(e.score==null||((e.score>=x.points*.6)!==(v>=x.points*.6))))log([{...e,ok:v>=x.points*.6}])
   e.score=v;put('results40',all);$('#summary40').textContent=summary(all[i])
  })
 }
 function report(){
  let results=read('results40',[]),complete=results.filter(r=>r.t===2&&!score(r).includes(null)).slice(0,3)
  let weak=new Map()
  for(let e of history()){if(e.r===1)weak.set(e.i,e.item.ref40);else weak.delete(e.i)}
  let average=complete.length?Math.round(complete.reduce((a,r)=>a+score(r).reduce((s,n)=>s+n,0),0)/complete.length):0
  screen('错题与成绩趋势','<p>待订正 '+weak.size+' 题</p>'+(weak.size?action('重练最近错题','retry()','soft wide'):'')+'<h3>四级目标参考</h3><p>'+(complete.length?'最近 '+complete.length+' 套含写作自评的 II 类卷均分 '+average+'，'+(average>=150?'达到练习目标。':'距离 150 还差 '+(150-average)+' 分。'):'完成一套 II 类计时卷并填写写作自评分后显示。')+'</p><small>练习题难度未经考试标定，无法据此预测正式考试是否通过。保留最近 40 套。</small>'+[1,2].map(t=>'<h3>TOPIK '+(t===1?'I':'II')+'</h3>'+results.map((r,i)=>r.t!==t?'':action(esc(r.title)+' · '+esc(r.date)+'<small>'+summary(r)+'</small><progress max="'+r.parts.length*100+'" value="'+score(r).reduce((a,b)=>a+(b||0),0)+'"></progress>','result('+i+')','white wide')).join('')).join(''))
 }
 function retry(){
  let weak=new Map()
  for(let e of history()){if(e.r===1)weak.set(e.i,e.item.ref40);else weak.delete(e.i)}
  if(weak.size)launch('错题订正',[{refs:[...weak.values()].reverse().slice(0,12)}])
 }
 function sources(){
  screen('历年公开题','<p><a href="https://www.topik.go.kr/TWSTDY/TWSTDY0090.do?sGrade=1&sNo=91&sType=h" target="_blank" rel="noopener">第 91 回 · 官方 TOPIK I 听力 ↗</a></p><p><a href="https://www.topikguide.com/previous-papers/" target="_blank" rel="noopener">96、91、83、64 回等 · TOPIK GUIDE 索引 ↗</a></p><h3>打开本机试卷和听力</h3><p>选择有使用权限的 PDF 与音频配套练习。只在本机打开，不上传，不自动识别答案。离开页面后需重新选择。</p><input type="file" multiple accept="application/pdf,audio/*" id="source40"><div id="files40"></div>')
  let urls=[]
  function clear(){urls.forEach(u=>URL.revokeObjectURL(u));urls=[]}
  cleanup(clear)
  $('#source40').onchange=e=>{
   clear();let box=$('#files40');box.replaceChildren()
   for(let f of e.target.files){
    let pdf=f.type==='application/pdf'
    if(!pdf&&!f.type.startsWith('audio/'))continue
    let url=URL.createObjectURL(f);urls.push(url)
    let a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=f.name+' ↗';box.append(a)
    let node=document.createElement(pdf?'iframe':'audio');if(pdf)node.title=f.name;else node.controls=true
    node.src=url;box.append(node)
   }
  }
 }
 function review(ref){launch('FSRS · 复习',[{refs:[ref]}],0,true)}
 function daily(l,n,k=-1){
  level=l
  if(read('session40',null))return resume()
  if(k===6)return writes()
  if(k<0){
   const failed=history().filter(e=>e.item.ref40[1]===l&&e.r===1&&e.item.ref40[0]<6).slice(-12)
   if(failed.length)k=failed.at(-1).item.ref40[0]
  }
  practice(k,Math.min(8,n))
 }
 return {daily,flag,home,change,practice,brief,writes,write,resume,exit,pause,move,jump,grid,advance,done,finishPractice,replay,submit,begin,result,report,retry,sources,review,get}
}
