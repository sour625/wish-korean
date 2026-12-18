import {rows50,people,measure50} from './study50.js'
import {members} from './catalog47.js'
import {archive} from './archive47.js'
import {part49} from './film49.js'
import {trackPath,time48} from './listen48.js'
import {blob45} from './listen45.js'
import {names34} from './friends.js'
const shows=new Map(archive.map(a=>[a[0],a])),byKey=new Map(rows50.map(r=>[r.key,r])),dayMs=86400000
const tokens=s=>String(s).match(/[가-힣]+/g)||[],names=r=>members(shows.get(r.id)),who=r=>names(r).map(i=>people[i]).join(' · ')||'成员未标记'
export const road=[['WISH','问候和简单回应',1,1,0],['Songbird','短句和常用表达',5,2,10],['Steady','日常生活话题',12,3,30],['poppop','自然语速对话',25,5,90],['COLOR','情绪与语气',50,8,200],['WISHFUL','向连续观看直播迈进',100,14,480]]
export const blind90=e=>e.r===3&&!e.hard60&&e.item?.sub60==='off'&&e.item.compare60===false
export function journey90(history){
 const last=new Map(),won=new Map(),dates=new Set(),unlocks=[];let seconds=0
 for(const e of history){
 const r=byKey.get(e.item?.live50);if(!r)continue
 last.set(r.key,e)
 if(!blind90(e))continue
 dates.add(e.day)
 if(!won.has(r.key)){won.set(r.key,e);seconds+=r.seconds}
 const goal=road[unlocks.length]
 if(goal&&won.size>=goal[2]&&dates.size>=goal[3]&&seconds>=goal[4])unlocks.push(e.t)
 }
 return {won,last,seconds:Math.floor(seconds),dates:dates.size,unlocks}
}
const initial='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
const onset='g kk n d tt r m b pp s ss _ j jj ch k t p h'.split(' '),vowels='a ae ya yae eo e yeo ye o wa wae oe yo u wo we wi yu eu ui i'.split(' '),final='_ k k k n n n t l k m l l l p l m p p t t ng t t k t p t'.split(' ')
export function roman90(w,short=false){return [...w].map(c=>{let n=c.charCodeAt(0)-44032,k=Math.floor(n/588);return n<0||n>11171?'':short?initial[k]:onset[k]+vowels[Math.floor(n/28)%21]+final[n%28]}).join('').replaceAll('_','')}
const themes=['问候','心情','日常','饮食','公演','音乐','学习','旅行']
const rules=[/안녕|반가|잘 자/,/기분|행복|좋아|사랑|보고 싶/,/오늘|하루|뭐 해|어제/,/먹|밥|맛있|커피/,/무대|콘서트|공연|팬미팅/,/노래|음악|앨범|녹음/,/공부|한국어|학교|시험/,/여행|비행기|공항|서울/]
const grammar=[['고 싶','愿望','想做某事',7],['고 있','进行','动作正在持续',44],['기 전에','先后','在做某事之前',38],['니까','理由','说明原因或依据',43],['는데도','转折','尽管如此',25],['자마자','先后','刚一结束就…',42],[' 것 같','推测','表达推测，语气较柔和',23],[' 수 있','能力','能够或有可能',12],['려고','目的','打算做某事',11],['지만','转折','前后有对比关系',45],[' 때문에','原因','因为前面的事情',9],['이에요','判断','名词后说明身份或性质',0],['예요','判断','无收音名词后说明身份或性质',1]]
const ready=s=>grammar.filter(([x])=>s.includes(x))
export function orbit90(api,o){
 const {page,esc:E,read,put,notify,day,bank,lessons,say,define,ask,attempts,lookup}=api,L=localStorage
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 const b=(v,a,c='white')=>`<button class="${c}" onclick="${a}">${v}</button>`,card=(t,v)=>'<section class="panel"><h3>'+t+'</h3>'+v+'</section>',show=(t,v,back='nine.home()')=>page(t,'<div class="orbit90">'+v+'</div>',back)
 const known=()=>window.growth.known(),prefs=()=>read('pref90',{}),set=(k,v)=>{put('pref90',{...prefs(),[k]:v});paint()}
 const root=w=>o.forms[w]?.[0]||w,uncertain=w=>/直播转写存疑|结合原句推定/.test(o.forms[w]?.[2])
 const source=r=>E(who(r))+'　·　'+shows.get(r.id)[1]+'　·　'+time48(r.stamp/1000)
 const sound=r=>'<audio preload="none" controls src="'+trackPath(r.key)+'"></audio>'
 const words=s=>s.split(/([가-힣]+)/g).map(w=>/[가-힣]/.test(w)?'<button class="word90" lang="ko" data-w="'+w+'">'+w+'</button>':E(w)).join('')
 const bind=()=>all('.orbit90 [data-w]').forEach(x=>x.onclick=()=>define(x.dataset.w,true,x.parentNode.textContent))
 const cards=()=>read('course90',[]),stamp=t=>new Date(t).toLocaleDateString('zh-CN')
 function metrics(r,k){return measure50(r.ko,r.seconds,k,root)}
 function pick(){
 const saved=read('daily90',{})
 if(saved.date===day()&&byKey.has(saved.key))return byKey.get(saved.key)
 const k=known(),seen=journey90(attempts()).last,level=api.grade(o.lesson()),flags=read('quality80',{})
 const pool=rows50.filter(r=>r.ko&&r.zh&&tokens(r.ko).length>=2&&!tokens(r.ko).some(uncertain)&&!flags[r.key]?.length&&r.seconds>1.3)
 const ranked=pool.map(r=>{const m=metrics(r,k);return [r,Math.abs(m.level-level)+Math.abs(.8-m.ratio)+(seen.has(r.key)?2:0)+(m.words.length<3?.25:0)]}).sort((a,b)=>a[1]-b[1])
 const r=ranked[Math.floor(Date.now()/dayMs)%Math.min(15,ranked.length)]?.[0]||rows50[0]
 put('daily90',{key:r.key,date:day()});return r
 }
 function strip(){
 const r=pick()
 return `<section class="daily90"><button onclick="nine.daily()" class="entry90"><small>今天他们说过的话</small><strong>${E(who(r))}　·　${Math.ceil(r.seconds)} 秒</strong></button><button onclick="nine.home()" class="entry90"><small>双线学习</small><strong>学习中心　›</strong></button></section>`
 }
 const links=[['我离听懂他们还有多远','route()'],['听力预估与播放列表','library()'],['我的韩语成长时间轴','timeline()'],['把我想说的话变成课程','create()'],['查词与句子解析','dictionary()'],['记忆与每周总结','report()'],['伙伴和设备偏好','settings()'],['旅行情景导入','travel()']]
 function home(){
 show('学习中心',b('韩语记忆地图','ten.map()','soft')+b('那些我终于听懂的话','ten.wins()','white')+b('阅读与续学','ten.options()','white')+card('今天他们说过的话','<p>'+source(pick())+'</p>'+b('盲听今日原声','nine.daily()','primary wide'))+'<div class="grid90">'+links.map(([t,a])=>b(t,'nine.'+a,'white tile90')).join('')+'</div>'+card('我的工具',b('七站行程与韩语人格','eight.home()')+b('课程与手账','seven.home()')+b('TOPIK 四级进度','eight.topik()')+b('收藏架','mart.shelf90()')+b('心愿图鉴','mart.book()')+b('备份与 AI','eight.system()')),'go(0)')
 }
 function route(){
 const h=attempts(),m=journey90(h),k=m.unlocks.length
 show('我离听懂他们还有多远',card(k===6?'六个阶段均已达成':road[k][0]+' · '+road[k][1],'<p>独立听懂 '+m.won.size+' 段　·　'+m.dates+' 天　·　'+m.seconds+' 秒</p><small>按播放后无字幕、未核对听写并自评听懂的记录累计。同一片段只计时一次。阶段名表示练习目标，不代表已通过语言测评。</small>'+b('继续盲听','eight.blind()','primary wide'))+road.map(([t,z,n,d,s],i)=>card((k>i?'✓ ':'')+t+'　'+z,'<progress max="1" value="'+Math.min(1,m.won.size/n,m.dates/d,s?m.seconds/s:1)+'"></progress><small>'+n+' 段 · '+d+' 天'+(s?' · '+s+' 秒':'')+(i<k?'　'+stamp(m.unlocks[i])+' 达成':'')+'</small>')).join('')+card('六人听力记录',people.map((p,i)=>{
 const a=[...m.last.values()].filter(e=>{const z=names(byKey.get(e.item.live50));return z.length===1&&z[0]===i})
 const v=a.filter(blind90).length,u=a.filter(e=>e.r===1).length,now=Date.now()
 const ratio=n=>{const list=a.filter(e=>Math.floor((now-e.t)/(dayMs*30))===n);return list.length?Math.round(100*list.filter(blind90).length/list.length)+'%':'暂无'}
 return '<details><summary>'+p+'　独立 '+v+' / '+a.length+'</summary><p>借助提示或未分类 '+(a.length-v-u)+' · 待练 '+u+'</p><small>按每段最近一次自评归期。近 30 天 '+ratio(0)+'，前 30 天 '+ratio(1)+'</small>'+b('练习这一位','nine.library('+i+')')+b('常用表达','eight.map('+i+')')+'</details>'
 }).join('')+'<small>仅按单人场次分组，多人直播不猜测说话者。</small>')+b('第一次听懂的那一天','eight.memory()','soft wide'))
 }
 function daily(n=pick().n){
 const r=rows50[n],k=known(),m=metrics(r,k)
 show('今天他们说过的话',card(source(r),'<p>'+E(shows.get(r.id)[2])+'</p><small>初估难度 '+m.level+' / 4　·　已遇到 '+m.hits+' / '+m.words.length+' 个词形。先盲听，再展开对照。</small>'+b('进入原片盲听','wish50.open('+n+')','primary wide')+b('悬浮听','ten.play('+n+')')+'<details><summary>看原句、译文和解析</summary>'+sound(r)+'<p class="ko90">'+words(r.ko)+'</p><p>'+E(r.zh)+'</p><small>直播字幕可能有转写误差。展开对照后的复听仅用于练习。</small>'+explain(r.ko)+b('跟读与听写','nine.review('+n+')','soft wide')+'</details>')+card('换成自己的话','<textarea id="replace90" placeholder="试着替换人物、时间或地点">'+E(read('rewrite90',{})[r.key]||'')+'</textarea><button class="soft" id="store90">收藏并复习</button> <button class="white" id="correct90">AI 纠正</button><div id="response90"></div>'))
 $('.orbit90 details').ontoggle=e=>{if(e.target.open)seen(r.key)}
 const field=$('#replace90')
 field.oninput=()=>put('rewrite90',{...read('rewrite90',{}),[r.key]:field.value.slice(0,600)})
 $('#store90').onclick=()=>{if(!tokens(field.value).length)return notify('先试着写一句韩语');window.seven.save('expression',field.value,'原句 · '+r.ko,'替换造句');api.add(field.value.trim().slice(0,500),'回忆自己的替换句',3,'原声练习 · '+who(r))}
 $('#correct90').onclick=()=>api.ai($('#response90'),'原句 '+r.ko+'。检查我替换后的韩语，指出语法和语气差异。'+field.value)
 bind()
 }
 function seen(key){put('peek90',{...read('peek90',{}),[key]:Date.now()})}
 function viewed(key){return Date.now()-read('peek90',{})[key]<10*60000}
 function library(i=-1){
 const opts=(a,v=-1)=>a.map((x,n)=>'<option value="'+(n-1)+'" '+(n-1===v?'selected':'')+'>'+x+'</option>').join('')
 const months=[...new Set(archive.map(a=>a[1].slice(0,7)))].sort().reverse()
 show('原声选集',card('筛选与听前准备','<div class="filters90">'+[['成员',['全部成员',...people,'多人']],['月份',['所有月份',...months]],['话题',['所有话题',...themes]],['难度',['所有难度','入门','基础','进阶','挑战']],['练习范围',['全部片段','上次没听懂','适合我','我收藏的','有视频','仅有音频','未练过']]].map(([t,a],k)=>'<select aria-label="'+t+'" id="f90'+k+'">'+opts(a,k===0?i:-1)+'</select>').join('')+'</div><input id="filter90" placeholder="搜日期、场次或韩语"><p id="cnt90"></p><button class="primary wide" id="start90">连续播放筛选结果</button><div id="player90"></div>')+'<div id="hits90"></div>')
 const k=known(),m=journey90(attempts()),fav=new Set(read('marked48',[])),flags=read('quality80',{}),rows=rows50.map(r=>({...r,...metrics(r,k)}))
 let a=[],limit=12
 function draw(){
 const [person,month,topic,level,status]=[0,1,2,3,4].map(j=>+$('#f90'+j).value),q=$('#filter90').value.trim(),unique=new Set()
 $('#player90').replaceChildren()
 if(window.ten)put('filters100',{values:[person,month,topic,level,status],q:$('#filter90').value})
 a=rows.filter(r=>{
 const cast=names(r),show=shows.get(r.id),text=r.ko+' '+r.zh+' '+show[1]+' '+show[2]
 if(person!==-1&&!(person===6?cast.length>1:cast.includes(person))||month>=0&&!show[1].startsWith(months[month])||topic>=0&&!rules[topic].test(r.ko)||level>=0&&level+1!==r.level||!text.includes(q))return false
 if(status>=0&&![m.last.get(r.key)?.r===1,r.ratio>=.65&&r.ratio<1,fav.has(r.key),!!part49(r.key),!part49(r.key),!m.last.has(r.key)][status])return false
 const id=r.id+'-'+r.ko.replace(/\s/g,'');if(r.ko&&unique.has(id))return false;unique.add(id);return true
 })
 $('#start90').disabled=!a.length
 $('#cnt90').textContent=a.length+' 段 · 词汇覆盖按已学或手动标熟词统计，难度参考语速和句长。'
 const misses100=read('miss100',{})
 $('#hits90').innerHTML=a.slice(0,limit).map(r=>{
 const newWords=r.words.filter(w=>!k.has(w)&&!k.has(root(w))&&!uncertain(w)).slice(0,8)
 return card(source(r),'<small>'+(['有生词 · ','辨音 · ','语速 · '][misses100[r.key]]||'')+(part49(r.key)?'视频':'音频')+'　·　'+Math.ceil(r.seconds)+' 秒　·　难度 '+r.level+' / 4　·　覆盖 '+Math.round(100*r.ratio)+'%</small><p>'+E(shows.get(r.id)[2])+'</p><small>'+[...(flags[r.key]||[]).map(n=>['背景音乐','人声重叠','转写存疑'][n]),...(r.words.some(uncertain)?['字幕待核']:[])].join(' · ')+'</small>'+(newWords.length?'<details data-peek="'+r.key+'"><summary>听前关键词 · '+newWords.length+'</summary>'+words(newWords.join(' '))+'</details>':'')+b('盲听','wish50.open('+r.n+')','soft')+b('原句课','nine.daily('+r.n+')'))
 }).join('')+(limit<a.length?'<button id="more90" class="white wide">显示更多</button>':'')
 all('[data-peek]').forEach(d=>d.ontoggle=()=>{if(d.open)seen(d.dataset.peek)})
 if($('#more90'))$('#more90').onclick=()=>{limit+=12;draw()};bind()
 }
 const old=read('filters100',{})
 if(i===-1&&old.values){old.values.forEach((v,i)=>{const el=$('#f90'+i);if([...el.options].some(x=>x.value===String(v)))el.value=v});$('#filter90').value=old.q||''}
 all('.filters90 select').forEach(x=>x.onchange=()=>{limit=12;draw()});$('#filter90').oninput=()=>{limit=12;draw()}
 $('#start90').onclick=()=>{
 const el=$('#player90');el.innerHTML='<p></p><audio controls></audio><button class="white">上一段</button><button class="white">下一段</button><small></small>'
 let n=0;const player=el.querySelector('audio'),buttons=el.querySelectorAll('button')
 const play=j=>{if(!player.isConnected||j<0||j>=a.length)return;n=j;el.querySelector('p').textContent=(n+1)+' / '+a.length+' · '+who(a[n]);buttons[0].disabled=!n;buttons[1].disabled=n===a.length-1;player.hidden=true;el.querySelector('small').innerHTML='<button class="soft wide" onclick="wish50.open('+a[n].n+')">查看本段与官方回放</button>'}
 buttons[0].onclick=()=>play(n-1);buttons[1].onclick=player.onended=()=>play(n+1);play(0)
 }
 draw()
 }

 function explain(s){
 const k=known()
 let a=tokens(s)
 return '<div class="segments90">'+a.map((w,i)=>{
 const v=lookup(w),role=/(은|는|이|가)$/.test(w)&&i<a.length-1?'主题或主语线索':/(을|를)$/.test(w)&&i<a.length-1?'宾语线索':i===a.length-1?'句末':''
 return '<div data-role="'+(role?1:0)+'">'+words(w)+'<small>'+E(role)+' '+(k.has(w)||k.has(root(w))?'已学':'')+'</small><span>'+E(uncertain(w)?'转写待核':v.zh||'点击查词')+'</span></div>'
 }).join('')+'</div>'+ready(s).map(([w,t,z,i])=>b(E(w)+' · '+t+' · '+z,'growth.teach('+i+')','white wide')).join('')+'<small>词尾与句子成分为本地规则提示，需结合上下文。</small>'
 }
 function dictionary(q=''){
 show('查词与句子解析','<section class="panel"><textarea id="lookup90" maxlength="600" placeholder="输入韩文、中文、首字母或简化罗马音">'+E(q)+'</textarea><button class="soft" id="parse90">拆解句子</button> <button class="white" id="ai90">AI 语序与敬语分析</button><div id="results90"></div><div id="aiText90"></div></section>'+b('完整本地词库','glossaryHome()','white wide'))
 const f=$('#lookup90'),out=$('#results90')
 function parse(){const t=f.value.trim();out.innerHTML=tokens(t).length?explain(t):'输入韩语句子再试试';bind()}
 const index=bank.map(v=>[v[0],v[1],roman90(v[0]),roman90(v[0],true)])
 f.oninput=()=>{
 const t=f.value.trim().toLowerCase()
 if(!t)return out.replaceChildren()
 if(t.length>40||tokens(t).length>1)return parse()
 let a=index.filter(x=>x.some(z=>z.includes(t))).sort((a,b)=>+b.includes(t)- +a.includes(t))
 if(!a.length&&t.length>1&&t.length<=15)a=index.filter(x=>near90(t,/[a-z]/.test(t)?x[2]:x[0]))
 if(o.forms[t])a.unshift([t,o.forms[t][1]])
 const seen=new Set()
 out.innerHTML=a.filter(([w])=>!seen.has(w)&&seen.add(w)).slice(0,20).map(([w,z])=>'<p>'+words(w)+'　'+E(z)+'</p>').join('')||'<p>没有匹配。可试试原形或使用完整词库。</p>';bind()
 }
 $('#parse90').onclick=parse
 $('#ai90').onclick=()=>{if(f.value.trim())api.ai($('#aiText90'),'解析这段韩语，标明可能省略的成分、助词、修饰关系、敬语、直译和意译，给出语气不同的替换句。'+f.value)}
 if(q)f.oninput()
 }
 function enrich(d,w,r){
 const block=document.createElement('details'),key=r||w,idx=bank.findIndex(v=>v[0]===key),k=api.cards(),dates=[1000+idx,...[1,2,3,4].map(j=>300000+idx*5+j),350000+idx].filter(()=>idx>=0).map(i=>k[i]?.due).filter(Boolean).map(Number).sort((a,b)=>a-b)
 const own=[...cards().map(x=>x.ko),...read('personal70',[]).filter(e=>!e.deleted).map(e=>e.text)].filter(x=>tokens(x).some(t=>root(t)===key||t===w))
 block.innerHTML='<summary>个人例句、复习和备注</summary><small>'+(dates.length?'六维卡最近到期日 · '+stamp(dates[0]):'没有对应的六维卡记录')+'</small>'+own.slice(0,4).map(t=>'<p>'+E(t)+'</p>').join('')+'<textarea maxlength="500" placeholder="我的笔记"></textarea><button class="white">慢速朗读</button>'
 const f=block.querySelector('textarea');f.value=read('memo90',{})[key]||'';f.oninput=()=>put('memo90',{...read('memo90',{}),[key]:f.value})
 block.querySelector('button').onclick=()=>say(w,true,.72)
 d.append(block)
 }
 const demo=['其实我一直在学韩语，希望有一天可以不用翻译就听懂你说的话。','사실 계속 한국어를 공부하고 있어요. 언젠가는 번역 없이도 하는 말을 알아듣고 싶어요.','强调一直在学，再用愿望表达未来的目标。']
 function create(){
 const draft=read('draft90',{})
 show('把我想说的话变成课程',card('写一句真正想说的话','<textarea id="zh90" maxlength="400" placeholder="输入中文或想表达的意思">'+E(draft.zh||'')+'</textarea><button class="white" id="demo90">试用离线例句</button> <button class="soft" id="translate90">AI 翻成自然韩语</button><textarea lang="ko" maxlength="600" id="ko90" placeholder="也可以自己输入韩语">'+E(draft.ko||'')+'</textarea><p id="note90">'+E(draft.note||'')+'</p><button class="primary wide" id="new90">确认并生成小课</button>')+card('我的课程',cards().map((x,i)=>b(E(x.zh.slice(0,55)),'nine.lesson('+i+')','white wide')).join('')||'<small>课程保存在本机，可随学习备份导出。</small>'))
 const z=$('#zh90'),k=$('#ko90'),note=$('#note90')
 const save=()=>put('draft90',{zh:z.value,ko:k.value,note:note.textContent})
 z.oninput=k.oninput=()=>{note.textContent='';save()}
 $('#demo90').onclick=()=>{[z.value,k.value,note.textContent]=demo;save()}
 $('#translate90').onclick=async e=>{
 const text=z.value.trim(),v=k.value,btn=e.currentTarget;if(!text)return notify('先写一句想说的话')
 btn.disabled=true;note.textContent='翻译中…'
 try{
 const raw=await ask('请将中文改写为自然得体的韩语，默认礼貌语，给出中文语法说明与易错点。仅输出 JSON 对象，字段 ko 和 note。原文 '+text)
 const x=JSON.parse(raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1))
 if(!tokens(x.ko).length||typeof x.note!=='string')throw Error('格式不正确')
 if(!k.isConnected||z.value.trim()!==text||v!==k.value)return
 k.value=x.ko.slice(0,600);note.textContent=x.note.slice(0,1600);save();o.collect(k.value)
 }catch(err){note.textContent=err.message+' · 已保留草稿'}finally{btn.disabled=false}
 }
 $('#new90').onclick=()=>{
 const zh=z.value.trim(),ko=k.value.trim();if(!zh||!tokens(ko).length)return notify('请填写中文和对应韩语')
 let list=cards(),i=list.findIndex(x=>x.ko===ko)
 if(i>=0){put('draft90',{});notify('已有相同韩语，已打开原课程');return lesson(i)}
 list.unshift({ko,zh,t:Date.now(),note:read('draft90',{}).note||''});put('course90',list);put('draft90',{});lesson(0)
 }
 }
 function lesson(i){
 const x=cards()[i];if(!x)return create()
 const a=[...new Set(tokens(x.ko))].filter(w=>!uncertain(w)&&lookup(w).zh)
 show('我的一句话',card(E(x.zh),'<p class="ko90">'+words(x.ko)+'</p><p>'+E(x.note)+'</p>'+b('听整句','nine.sayCourse('+i+')')+b('录音对照','nine.repeat('+i+')')+explain(x.ko))+card('主动回忆','<textarea id="answer90" lang="ko" placeholder="不看原句，试着写一次"></textarea><button class="white" id="check90">对照拼写</button><div id="diff90"></div>')+card('穿插复习','<small>整句跟说和造句会一起加入。勾选想记住的词，可随时增补。</small>'+a.map((w,j)=>'<label><input type="checkbox" data-ix="'+j+'">'+w+'　'+E(lookup(w).zh)+'</label>').join('')+'<button class="primary wide" id="review90">加入 FSRS 复习</button>'),'nine.create()')
 $('#check90').onclick=()=>o.diff($('#diff90'),x.ko,$('#answer90').value)
 $('#review90').onclick=()=>{for(const j of [3,4])api.add(x.ko,x.zh,j,'我的一句话');for(const el of all('[data-ix]:checked')){const w=a[el.dataset.ix];api.add(w,lookup(w).zh,0,'我的一句话')}notify('已加入复习，重复卡片已合并')}
 bind()
 }
 function timeline(){
 const h=attempts(),j=journey90(h),entries=[]
 const add=(t,label,act)=>{if(t)entries.push([t,label,act])}
 add(h[0]?.t,'第一次练习','stats()')
 add(h.find(e=>e.r===3&&e.item?.j===4)?.t,'第一次完成造句自评','seven.notes()')
 add(h.find(e=>e.item?.ref40?.[0]===6)?.t,'第一次评阅写作','study40.writes()')
 add(cards().at(-1)?.t,'第一节个人课','nine.create()')
 add(read('personal70',[]).filter(x=>x.kind==='journal'&&!x.deleted).sort((a,b)=>a.t-b.t)[0]?.t,'第一篇韩语日记','seven.notes(1)')
 add([...j.won.values()][0]?.t,'第一次独立听懂','eight.memory()')
 j.unlocks.forEach((t,i)=>add(t,road[i][0]+' · '+road[i][1],'nine.route()'))
 for(const p of people){const e=[...j.won.values()].find(v=>who(byKey.get(v.item.live50))===p);if(e)add(e.t,'第一次听懂 '+p,'wish50.open('+byKey.get(e.item.live50).n+')')}
 show('我的韩语成长时间轴',card('已经走过的路',entries.sort((a,b)=>a[0]-b[0]).map(([t,z,f])=>b('<small>'+stamp(t)+'</small>'+z,f,'white wide event90')).join('')||'第一次完成练习后，这里会留下记录。')+card('回听最初的自己','<button class="soft wide" id="takes90">查找本机跟读录音</button><div id="voices90"></div>'))
 $('#takes90').onclick=async e=>{
 const box=$('#voices90');e.currentTarget.disabled=true;box.textContent='正在查找本机录音…'
 try{
 const keys=await new Promise((resolve,reject)=>{const q=indexedDB.open('wish-media45',1);q.onupgradeneeded=()=>q.result.createObjectStore('files');q.onerror=reject;q.onsuccess=()=>{const db=q.result,r=db.transaction('files').objectStore('files').getAllKeys();r.onsuccess=()=>{resolve(r.result);db.close()};r.onerror=reject}})
 const list=keys.filter(k=>String(k).startsWith('shadow60-')&&byKey.has(k.slice(9)))
 box.textContent=list.length?'选择同一段，比较最早和最近的录音。':'暂无跟读录音'
 for(const key of list){const r=byKey.get(key.slice(9)),el=document.createElement('button');el.className='white wide';el.textContent=who(r)+' · '+time48(r.stamp/1000);el.onclick=async()=>{
 const a=await blob45(key);if(!a?.length)return
 const urls=[];show('我的跟读',card(source(r),sound(r)+[...new Set([a.at(-1),a[0]])].map(v=>{const url=URL.createObjectURL(v.data);urls.push(url);return '<p>'+stamp(v.t)+'</p><audio controls src="'+url+'"></audio>'}).join('')),'nine.timeline()');api.cleanup(()=>urls.forEach(u=>URL.revokeObjectURL(u)))
 };box.append(el)}
 }catch{box.textContent='当前浏览器无法读取本地录音'}
 }
 }

 function travel(){
 const a=read('travel90',[])
 show('旅行情景导入',card('从你的行程选地点','<small>从 625 in Korea 复制地点清单，每行一处，也可导入纯文本或 JSON。仅保存在本机，不会访问其他网站。</small><input type="file" id="file90" accept=".txt,.json,text/plain,application/json"><textarea id="places90" placeholder="店名或景点，每行一个">'+E(a.join('\n'))+'</textarea><button id="import90" class="primary wide">整理成练习清单</button>'+b('导出清单','nine.exportTrip()','white wide'))+a.map((v,i)=>card(E(v),b('打车到这里','nine.place('+i+',0)')+b('店内交流','nine.place('+i+',1)')+b('问路','nine.place('+i+',2)'))).join('')+b('更多旅行场景','seven.travel()','soft wide'))
 const field=$('#places90')
 $('#file90').onchange=async e=>{
 const file=e.target.files[0];if(!file||file.size>1e6)return notify('请选择 1 MB 以内的文本或 JSON')
 try{let s=await file.text();if(file.name.endsWith('.json')){const x=JSON.parse(s);s=(x.places||x).map(p=>typeof p==='string'?p:p.name||p.title).filter(Boolean).join('\n')}field.value=s}catch{notify('没有可读取的地点，请粘贴文字')}
 }
 $('#import90').onclick=()=>{
 const values=[...new Set(field.value.split('\n').map(v=>v.trim()).filter(Boolean))]
 if(!values.length)return notify('请先输入地点，原清单已保留')
 if(values.length>80||values.some(v=>v.length>120))return notify('最多 80 个地点，每行不超过 120 字，请调整后再试')
 if(a.some(x=>!values.includes(x))&&!confirm('新清单将替换原来的地点，继续吗？'))return
 put('travel90',values);travel()}
 }
 function place(i,k){
 const v=read('travel90',[])[i],names=['请送我到这里','能帮我推荐一下吗','去这里怎么走'],lines=['여기로 가 주세요.','추천해 주시겠어요?','여기까지 어떻게 가요?']
 const old=read('draft90',{})
 if((old.ko||old.zh)&&!confirm('这会替换尚未生成课程的草稿，继续吗？'))return
 put('draft90',{ko:lines[k],zh:names[k]+' · '+v,note:'向对方出示地点名称或地图。'});create()
 }
 function report(){
 const h=attempts(),a=h.filter(x=>x.t>=Date.now()-7*dayMs),m=journey90(h),count=[...m.won.values()].filter(e=>a.includes(e)).length
 const errors=new Map(),recovered=new Set(),times=[0,0]
 for(const e of h){
 if(a.includes(e))times[+exam90(e.i,e.item)]+=e.sec||0
 if(e.r===1||e.hard60){errors.set(e.i,(errors.get(e.i)||0)+1);recovered.delete(e.i)}
 else if(errors.has(e.i)&&a.includes(e))recovered.add(e.i)
 }
 const hard=[...errors].filter(([i,n])=>n>=3&&!recovered.has(i)&&h.findLast(e=>e.i===i)?.r===1).sort((a,b)=>b[1]-a[1]).slice(0,12)
 show('记忆与每周总结',card('过去七天','<p>学习了 '+new Set(a.map(e=>e.day)).size+' 天，第一次独立听懂 '+count+' 段原声。此前出错、这周又答对的内容有 '+recovered.size+' 项。</p><p>实用练习 '+Math.round(times[0]/60)+' 分钟 · 应试练习 '+Math.round(times[1]/60)+' 分钟</p><small>按有记录的答题时长估算。TOPIK 题及课程语法、阅读和填空归入应试侧。每日计划会优先补足较少的一侧。</small>'+b('六维记忆','growth.matrix()')+b('未来七天','seven.forecast()'))+card('反复卡住的内容',hard.map(([id,n])=>b(E(o.title(id))+' · '+n+' 次','nine.practice('+id+')','white wide')).join('')||'目前没有连续需要回补的项目。')+card('一起回顾',b('看成长时间轴','nine.timeline()')+b('错因训练','seven.errors()')+b('本周小课','eight.week()')))
 }
 function finish(start){
 const a=attempts().filter(e=>e.t>=start),last=new Map(a.map(e=>[e.i,e])),win=[...last.values()].filter(e=>e.r===3&&!e.hard60),again=[...last.values()].filter(e=>e.r===1||e.hard60)
 if(!a.length)return ''
 const list=arr=>arr.slice(0,3).map(e=>E(o.title(e.i)).slice(0,50)).join('、')
 return '<section class="panel recap90">'+(win.length?'<p>本轮独立答对 · '+list(win)+'</p>':'')+(again.length?'<p>再熟悉一下 · '+list(again)+'</p>':'')+'<small>下次从'+(again.length?'这些易错点':E(lessons[o.lesson()][0]))+'继续。</small>'+b('今天就到这里','go(0)','primary wide')+'</section>'
 }
 function resolve(){
 const rows=Object.entries(read('collision90',{})),hist=attempts()
 show('逐条核对判定',card('同步记录','<p>只列同一次作答出现不同判定的记录。选择后先生成还原点，再同步更正记录。其他字段冲突保留本机。</p>')+rows.map(([id,x],i)=>{
 const local=hist.find(e=>e.id===id)
 return local?card(E(o.title(local.i)),stamp(local.t)+'<p><button class="white" data-id90="'+i+'">本机 · '+(local.r===3?'答对':'答错')+'</button> <button class="soft" data-id90="'+i+'" data-cloud="1">私网 · '+(x.r===3?'答对':'答错')+'</button></p>'):''
 }).join('')+(rows.length?'':'暂无待处理的判定。'),'nine.settings()')
 all('[data-id90]').forEach(el=>el.onclick=async()=>{const group=el.closest('p');group.querySelectorAll('button').forEach(t=>t.disabled=true);try{await o.resolve90(rows[el.dataset.id90][0],el.dataset.cloud);if(el.isConnected)resolve()}catch(err){notify(err.message);group.querySelectorAll('button').forEach(t=>t.disabled=false)}})
 }
 function settings(){
 const p=prefs()
 show('伙伴和设备偏好',card('学习方式',[['silent','公共场所 · 正课跳过听说题'],['tap','无键盘 · 正课优先点选'],['sleep','睡前 · 只练到期内容'],['economy','轻量显示 · 减少模糊与动画']].map(([key,t])=>`<label>${t}<input type="checkbox" onchange="nine.set('${key}',this.checked)" ${p[key]?'checked':''}></label>`).join('')+'<small>仅调整新开的一轮，已保存的进度继续保留。</small><label>动画速度<select id="tempo90">'+['慢','标准','快'].map((v,i)=>'<option '+((p.tempo??1)===i?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+b('首页与专注模式','eight.home()')+b('配色与字号','seven.prefs()'))+card('六只伙伴 · 同一句话对照',names34.map((n,i)=>'<div class="pair90"><b>'+n+'</b>'+b('试听','nine.testVoice('+i+')')+(i===5?'<small>原版</small>':'<select aria-label="'+n+' 配音" data-v="'+i+'"><option>8.0</option><option '+(p['v'+i]?'selected':'')+'>7.0</option></select>')+'</div>').join('')+'<small>旧版配音需先导入专用语音包，保存在本机。Sakupang 始终使用原版。</small><input type="file" id="legacy90" accept=".json,application/json"><p id="legacyMsg90"></p>'+b('音高、语速、音量','voiceRoom()','soft wide')+b('伙伴互动频率','eight.friends()','white wide'))+card('数据与隐私',b('同步判定冲突 · '+Object.keys(read('collision90',{})).length,'nine.resolve()','white wide')+b('备份、连接和诊断','eight.system()')+b('缓存和同步','seven.system()')+b('导出个人学习数据','nine.exportData()','soft wide')))
 $('#tempo90').onchange=e=>set('tempo',e.target.selectedIndex)
 all('[data-v]').forEach(x=>x.onchange=async()=>{if(x.selectedIndex&&!await blob45('legacy90').catch(()=>null)){x.selectedIndex=0;return notify('请先导入 7.0 配音包')}set('v'+x.dataset.v,!!x.selectedIndex)})
 $('#legacy90').onchange=async e=>{
 const msg=$('#legacyMsg90'),f=e.target.files[0];if(!f)return
 try{if(f.size>12e6)throw Error()
 const data=await f.arrayBuffer(),sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('')
 if(sum!=='73fd6b6ae553803d152c539758a04b847be670be7f15a6f6776d9a7528456010')throw Error()
 await blob45('legacy90',JSON.parse(new TextDecoder().decode(data)));msg.textContent='已校验 265 条配音，可以分别切换。'
 }catch{msg.textContent='文件不匹配或存储失败，当前配音保持不变。'}
 }
 }
 let legacy
 async function voice(src,i){
 if(i===5||!src||!prefs()['v'+i])return src
 try{legacy??=await blob45('legacy90');const value=legacy?.[src.replace(/^\.\//,'')];return value?'data:audio/mpeg;base64,'+value:src}catch{return src}
 }
 function paint(){
 const p=prefs(),el=document.documentElement
 el.classList.toggle('economy90',!!p.economy)
 el.style.setProperty('--speed90',([.38,.23,.13][p.tempo]||.23)+'s')
 }
 paint()
 function plan(q,limit,due){
 const p=prefs(),h=attempts(),items=o.items(),times=[0,0]
 for(const e of h)if(Date.now()-e.t<=7*dayMs)times[+exam90(e.i,e.item)]+=Math.min(180,e.sec||0)
 const allowed=i=>{
 if(i<384)return (!p.silent||![2,3,4].includes(i%8))&&(!p.tap||![5,7].includes(i%8))
 const item=items[i]
 if(item?.ref40)return !(p.silent&&item.ref40[0]===2)&&!(p.tap&&item.ref40[0]===6)
 if(p.silent||p.tap)return i>=1000&&i<6000
 return true
 }
 const a=[...new Set(p.sleep?due:q.concat(due))].filter(allowed)
 if(!p.sleep&&a.length<limit&&(p.tap||p.silent))for(let i=0;i<384&&a.length<limit;i++)if(allowed(i)&&!a.includes(i)&&!api.cards()[i])a.push(i)
 if(!a.length){notify('当前没有符合偏好的内容，可以休息或调整方式');return settings()}
 const n=p.sleep?Math.min(5,limit):limit,chosen=[]
 while(chosen.length<n&&a.length){
 const target=times[0]>times[1],index=a.findIndex(i=>exam90(i,items[i])===target&&(i>=384||!chosen.slice(-2).some(j=>j<384&&(j>>3)===(i>>3))))
 const id=a.splice(chosen.length===0&&due.includes(a[0])?0:Math.max(0,index),1)[0]
 times[+exam90(id,items[id])]+=55;chosen.push(id)
 }
 api.run(chosen)
 }
 return {resolve,strip,home,route,library,daily,timeline,create,lesson,report,settings,travel,place,dictionary,seen,viewed,explain,plan,finish,voice,enrich,set,paint,practice:i=>api.run([i]),testVoice:i=>api.play(o.lines[i][0],i,()=>{},true),sayCourse:i=>say(cards()[i].ko),repeat:i=>o.repeat(cards()[i].ko),review:n=>{seen(rows50[n].key);window.wish50.open(n)},exportData:o.exportAll,exportTrip:()=>o.download(new Blob([JSON.stringify({places:read('travel90',[])})],{type:'application/json'}),'Wish-places.json')}
}
function exam90(i,v){return !!v?.ref40||i<384&&[1,5,6,7].includes(i%8)}
function near90(a,b){
 if(Math.abs(a.length-b.length)>1)return false
 let i=0,j=0,n=0
 while(i<a.length&&j<b.length){
 if(a[i]===b[j]){i++;j++;continue}
 if(++n>1)return false
 if(a.length>=b.length)i++
 if(b.length>=a.length)j++
 }
 return n+a.length-i+b.length-j<=1
}

