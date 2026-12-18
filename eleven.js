import {kind49,part49} from './film49.js'
import {time48} from './listen48.js'
import {rows50,people} from './study50.js'
import {archive} from './archive47.js'
import {trackPath} from './listen48.js'
import {blind90} from './orbit90.js'
import {sticker,names34} from './friends.js'
import {entries102} from './book102.js'
import {blob45} from './listen45.js'
const shows=new Map(archive.map(a=>[a[0],a])),clips=new Map(rows50.map(r=>[r.key,r]))
const dayMs=86400000,ko=s=>(s||'').match(/[가-힣]+/g)||[]
const pairs=[
 ['은/는 · 이/가','누＿ 왔어요?','가','는','疑问词问新信息时用主格。누구 + 가 → 누가。','누가 왔어요?'],
 ['에 · 에서','도서관＿ 공부해요.','에서','에','动作发生地点用 에서，表示去往某地用 에。','도서관에서 공부해요.'],
 ['안 · 못','목이 아파서 노래를 ＿ 불러요.（唱不了）','못','안','못 强调能力或条件受限，안 表示否定。','목이 아파서 노래를 못 불러요.'],
 ['아/어서 · 니까','비가 오＿ 우산을 챙기세요.','니까','아서','用原因引出建议或命令常用 니까。','비가 오니까 우산을 챙기세요.'],
 ['알다 · 알아요','네, 저도 ＿.（礼貌回答）','알아요','알다','알다 是词典形，日常礼貌体用 알아요。','네, 저도 알아요.'],
 ['보다 · 보이다','여기서 무대가 잘 ＿.（看得见）','보여요','봐요','보이다 表示看得见，보다 表示主动看。','여기서 무대가 잘 보여요.'],
 ['좋다 · 좋아하다','저는 이 노래를 ＿.','좋아해요','좋아요','좋아하다 是动词，宾语用 을/를。좋다 是形容词。','저는 이 노래를 좋아해요.']]
const roots=[['학','學','학교 学校|학생 学生|학습 学习|대학 大学|유학 留学|장학금 奖学金'],['생','生','학생 学生|생일 生日|생활 生活|생명 生命|선생님 老师'],['어','語','언어 语言|한국어 韩语|영어 英语|단어 单词|어학 语言学'],['음','音','음악 音乐|발음 发音|녹음 录音|음성 语音|음량 音量'],['심','心','관심 关心|중심 中心|진심 真心|안심 放心'],['일','日','일기 日记|매일 每天|생일 生日|일요일 星期日|내일 明天'],['장','場','공연장 演出场地|극장 剧场|시장 市场|입장 入场|운동장 操场'],['문','文','문화 文化|문학 文学|문장 句子|작문 作文|문법 语法']]
const phrases=[
 ['만나서 반가워요.','很高兴见到你','만나다'],['오늘 기분이 어때요?','今天心情怎么样？','기분'],['제 이름을 불러 주세요.','请叫一下我的名字','이름'],['항상 응원할게요.','我会一直支持你','응원'],['다시 한번 말해 주세요.','请再说一遍','다시'],['노래를 들으면 힘이 나요.','听歌就有力量','힘'],['요즘 무슨 음악을 들어요?','最近听什么音乐？','음악'],['기억에 남는 순간이 있어요?','有印象深刻的瞬间吗？','기억'],['덕분에 한국어를 배우기 시작했어요.','多亏你，我开始学韩语了','덕분에'],['다음에 또 만날 수 있으면 좋겠어요.','希望下次还能再见','다음']]
export function history110(a){
 const first=new Map(),last=new Map(),miss=new Map(),wins=[],by=people.map(()=>({n:0,sec:0,heard:new Set(),seen:new Set(),miss:new Map()}))
 for(const e of a){
 const r=clips.get(e.item?.live50)
 if(!r)continue
 const k=r.key
 if(e.r===1&&!miss.has(k))miss.set(k,e)
 if(blind90(e)&&!first.has(k)){first.set(k,e);if(miss.has(k)&&miss.get(k).day!==e.day)wins.push([miss.get(k),e])}
 last.set(k,e)
 const m=by[people.indexOf(shows.get(r.id)?.[3])]
 if(!m)continue
 m.n++;m.sec+=e.sec||0;m.seen.add(k)
 if(blind90(e))m.heard.add(k)
 if(e.r===1)m.miss.set(k,r);else if(blind90(e))m.miss.delete(k)
 }
 return {last,first,by,wins}
}
export function rank110(q,a,items,day){
 const score=new Map(),errors=new Map(),recent=a.slice(-100),wins=new Set()
 for(const e of recent){
 if(e.day===day&&e.r===3&&!e.hard60)wins.add(e.i)
 const j=e.i<384?e.i%8:-1
 if(j>=0&&e.r===1)errors.set(j,1+(errors.get(j)||0))
 score.set(e.i,Math.max(0,(score.get(e.i)||0)+(e.r===1?4:e.hard60?2:-2)))
 }
 const weight=i=>(score.get(i)||0)+Math.min(3,errors.get(i%8)||0)*(i<384?1:0)+(items[i]?.facet45?1:0)-(wins.has(i)?8:0)
 return [...new Set(q)].sort((a,b)=>weight(b)-weight(a))
}
export function eleven(api,o){
 const {esc:E,read,put,notify,page,attempts,day,run,lessons,bank,grade,add,ask,lookup,doll,go}=api,L=localStorage
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 const prefs=()=>read('ux110',{}),memory=()=>read('life110',{}),save=v=>put('life110',{...memory(),...v})
 const btn=(t,f,c='white')=>`<button class="${c}" onclick="${f}">${E(t)}</button>`
 const B=(t,f,c)=>btn(t,'eleven.'+f,c)
 const section=(t,s)=>`<section class="panel part110"><h3>${E(t)}</h3>${s}</section>`
 const wrap=(t,s,back='go(0)')=>page(t,'<div class="eleven">'+s+'</div>',back)
 const since=(e,t=Date.now())=>Math.floor((t-e.t)/dayMs)
 const stamp=t=>new Date(t).toLocaleDateString('zh-CN')
 let snapshot110
 function items110(){if(!snapshot110){snapshot110=o.items();queueMicrotask(()=>snapshot110=null)}return snapshot110}
 const expr=i=>i<384?lessons[i>>3]?.[i%8===0?1:4]:bank[i-1000]?.[0]||items110()[i]?.ko||''
 const learned=()=>new Set(attempts().filter(e=>e.r===3&&!e.hard60).map(e=>expr(e.i)).filter(Boolean))
 function search(q){
 const v=read('mart32',{}),seen=new Set(),out=[]
 for(const k of entries102(v))if((v['journal'+k+'Text']||'').includes(q))out.push([k,'手账 · '+v['journal'+k+'Text'].slice(0,40),()=>window.wishBook.diary(k)])
 for(const e of attempts().slice().reverse()){
 if(out.length>=9)break
 if(e.r!==1||seen.has(e.i))continue
 const w=e.item?.ko||expr(e.i)
 if(w.includes(q)){out.push([w,'错题 · '+e.day,()=>run([e.i])]);seen.add(e.i)}
 }
 for(const [i,r] of roots.entries())if(r.join('').includes(q))out.unshift([r[0]+' · '+r[1],'汉字词族',()=>family(i)])
 for(const [i,p] of pairs.entries())if(p.join('').includes(q))out.unshift([p[0],'易混淆辨析',()=>compare(i)])
 return out.slice(0,10)
 }
 function family(i=0){
 const [s,z,words]=roots[i]
 wrap('汉字词族',section(s+'　'+z,roots.map(([x,y],j)=>B(x+' '+y,'family('+j+')',i===j?'soft':'white')).join(''))+section('同一个字，放进不同的词',words.split('|').map((w,j)=>B(w,'word('+i+','+j+')','white wide')).join('')+'<small>只按这里列出的汉字义归类，读音相同的词不一定同源。</small>')+B('易混淆辨析','compare()','soft wide'),'go(1)')
 }
 function word(i,j){const w=roots[i][2].split('|')[j].split(' ')[0];api.define(w)}
 function compare(i){
 const h=memory().pairs||{}
 if(i==null){
 const m=attempts().filter(e=>e.r===1&&e.i<384).slice(-15).map(e=>lessons[e.i>>3][6]).join(' ')
 const weight=j=>(h[j]||0)*4+pairs[j][0].split(' · ').filter(w=>m.includes(w)).length
 i=pairs.map((_,j)=>j).sort((a,b)=>weight(b)-weight(a))[0]
 }
 const p=pairs[i]
 wrap('易混淆辨析',section('先选出更自然的说法','<h2 lang="ko">'+p[1]+'</h2><div id="pair110">'+[2,3].sort(()=>Math.random()-.5).map(j=>B(p[j],'judge('+i+','+j+')','white')).join('')+'</div>')+section('对照练习',pairs.map((x,j)=>B(x[0]+(h[j]?' · 再练':''),'compare('+j+')',j===i?'soft':'white')).join('')),'go(2)')
 }
 function judge(i,j){
 const p=pairs[i],wrong=j!==2,h=memory().pairs||{}
 save({pairs:{...h,[i]:Math.max(0,(h[i]||0)+(wrong?2:-1))}})
 if(wrong){const id=add(p[5],p[4],2,p[0]);schedule(id,1)}
 $('#pair110').innerHTML='<p>'+(wrong?'再记一次 · 明天回看':'答对了')+'</p><b>'+p[5]+'</b><p>'+p[4]+'</p>'+B('听例句','listenPair('+i+')','soft')+B('下一组','compare('+((i+1)%pairs.length)+')')
 }
 function schedule(id,n){
 if(id)save({reviews:{...memory().reviews,[id]:Date.now()+dayMs*n}})
 }
 function pending(){
 const v=memory().reviews||{},a=attempts(),items=o.items()
 return Object.keys(v).map(Number).filter(i=>items[i]&&v[i]<=Date.now()&&!a.some(e=>e.i===i&&e.t>=v[i])).sort((i,j)=>v[i]-v[j])
 }
 function sprint(n){
 const p=read('pref90',{}),pool=[...pending(),...o.due(),...attempts().slice(-45).reverse().map(e=>e.i),...Array.from({length:384},(_,i)=>(8*o.lesson()+i)%384)]
 const a=[...new Set(pool)].filter(i=>i<384?(!p.silent||![2,3,4].includes(i%8))&&(!p.tap||![5,7].includes(i%8)):!p.silent&&!p.tap)
 if(n===.5&&!p.silent)return blind()
 const old=read('resume',[]);if(old.length&&n<15)put('savedSession101',old)
 if(n===1){const words=a.filter(i=>i<384&&i%8===0||i>=1000&&i<6000);return run(words.slice(0,3),true)}
 if(n>=15){delete L.focus100;put('mood70',{date:day(),n:n===30?2:1});L.goal=n;return o.begin()}
 run(a.slice(0,Math.ceil(n*1.3)),n<=3?3:false)
 }
 function home(){
 const a=attempts(),m=memory(),r=pending().length,old=a.findLast(e=>e.r===1&&e.item?.live50&&since(e)>=3)
 return `<div class="quick110">${B('选择时长','choose()','soft')}${btn('复习 · '+(new Set([...o.due(),...pending()]).size),'review(0)','white')}${B('今天休息','rest12()','link')}</div>${r?B('有 '+r+' 个表达可以回看','due()','primary wide'):''}${old?B('不知不觉听懂了 · 再听一次','blind()','white wide'):''}${m.nextFan&&Date.now()>=m.nextFan?B('一周后的签售挑战','fan()','soft wide'):''}`
 }
 function choose(){
 const d=o.modal('今天有多少时间？','<div class="eleven">'+[.5,1,3,5,15,30].map((n,i)=>`<button class="white wide" data-min="${n}">${['30 秒 · 听一句','1 分钟 · 三个词','3 分钟 · 轻量练习','5 分钟 · 重点复习','15 分钟 · 日常计划','30 分钟 · 深入学习'][i]}</button>`).join('')+'<p>短练按题量估算，静音时会替换听力。长练会更新每日目标。</p></div>')
 d.querySelectorAll('[data-min]').forEach(b=>b.onclick=()=>{d.close();sprint(+b.dataset.min)})
 }


 function ears(){
 const {by,wins,first}=history110(attempts())
 wrap('听懂他们的那一天',section('独立听懂 · '+first.size+' 段',B('原声回访 · 常用表达与成员对照','replay12()','soft wide')+B('不知不觉听懂了 · 盲听挑战','blind()','primary wide')+btn('打开原声选集','nine.library()','white wide')+'<small>仅统计单人场次，按无字幕、未对照的自评计算。多人场不推断说话人。</small>')+
 '<div class="duet110">'+by.map((m,i)=>section(people[i],sticker(i)+'<p>'+m.seen.size+' 段 · '+m.sec+' 秒练习</p><progress max="'+(m.seen.size||1)+'" value="'+m.heard.size+'"></progress><p>独立听懂 '+m.heard.size+' 段 · 待再听 '+m.miss.size+'</p>'+B('听这一位','blind('+i+')','soft')+btn('选片','nine.library('+i+')')+[...m.miss.values()].slice(-3).map(r=>btn(r.ko||'原声听辨','wish50.open('+r.n+')','white wide')).join(''))).join('')+'</div>'+
 section('跨日听懂 · '+wins.length,wins.reverse().slice(0,15).map(([a,e])=>btn(a.day+' → '+e.day+'　'+e.item.ko,'wish50.open('+clips.get(e.item.live50).n+')','white wide')).join('')||'先听一遍，再在另一天无字幕试试。'),'go(5)')
 }
 function blind(i=-1,n=-1){
 const flags=read('quality80',{}),h=history110(attempts()),pool=rows50.filter(r=>!flags[r.key]&&clean12(r)&&trackPath(r.key)&&ko(r.ko).length&&(i===-1||shows.get(r.id)?.[3]===people[i]))
 const prev=memory().lastClip
 const score=r=>{const e=h.last.get(r.key);return (r.key===prev?-20:0)+(!e?1:e.r===1&&since(e)>=3?10:e.r===1&&since(e)>=1?6:since(e)>=7?3:0)}
 const r=rows50[n]||pool.sort((x,y)=>score(y)-score(x))[0]
 if(!r)return notify('这一位尚无可用的单人原声')
 const old=h.last.get(r.key),who=shows.get(r.id)?.[3]||'WISH'
 wrap('不知不觉听懂了',section(who+'　·　'+Math.ceil(r.seconds)+' 秒','<p>先不看文字，听完后判断自己能否理解整句。再找关键词。</p><audio id="ear110" controls playsinline preload="metadata" src="'+E(trackPath(r.key))+'"></audio><div class="rates110">'+[.75,.9,1].map(n=>'<button class="white" data-speed="'+n+'">'+n+'×</button>').join('')+'</div><div id="check110"><button id="yes110" class="primary wide" disabled>独立听懂了</button><button id="no110" class="white wide" disabled>还需要提示</button></div>')+btn('打开完整片段与跟读','wish50.open('+r.n+')','white wide'),'eleven.ears()')
 const a=$('#ear110'),box=$('#check110'),start=Date.now()
 $('.rates110').hidden=true;box.querySelectorAll('button').forEach(b=>b.disabled=false);box.insertAdjacentHTML('afterbegin','<p>请到官方回放 '+Math.floor(r.stamp/60000)+':'+String(Math.floor(r.stamp/1000)%60).padStart(2,'0')+' 处听完再自评。</p>')
 a.playbackRate=n>=0?1:prefs().speed||1
 let slow12=a.playbackRate!==1
 a.onratechange=()=>{if(a.playbackRate!==1)slow12=true}
 all('[data-speed]').forEach(b=>b.onclick=()=>{a.playbackRate=+b.dataset.speed;put('ux110',{...prefs(),speed:a.playbackRate})})
 a.onended=()=>{if(a.played.length&&a.played.start(0)<.45&&a.played.end(0)>=a.duration-.45)box.querySelectorAll('button').forEach(b=>b.disabled=false);else notify('请从头完整听一遍')}
 a.onerror=()=>notify('原声未加载，请联网或检查缓存')
 for(const ok of [true,false])$(ok?'#yes110':'#no110').onclick=()=>{
 a.onended=null
 const aided=window.nine.viewed(r.key)||slow12
 window.wish50.record(r.key,ok,Math.round((Date.now()-start)/1000),false,{sub60:aided?'ko':'off',compare60:aided})
 save({lastClip:r.key})
 const words=ko(r.ko),target=words.sort((a,b)=>b.length-a.length)[0],opts=[...new Set([target,...bank.slice(5,35).map(w=>w[0]).filter(w=>!r.ko.includes(w))])].slice(0,3).sort(()=>Math.random()-.5)
 box.innerHTML='<p>'+(aided?'使用了变速或提示，按辅助练习记录。':ok&&old?.r===1&&old.day!==day()?old.day+' 没听懂，今天做到了。':'已记录，按记忆状态安排复习。')+'</p><b>刚才出现了哪个词？</b><div>'+opts.map((w,j)=>'<button data-ear="'+j+'" class="soft">'+E(w)+'</button>').join('')+'</div>'
 all('[data-ear]').forEach(b=>b.onclick=()=>{
 window.nine.seen(r.key)
 const log=memory().ear12||{};log[r.key]=[...(log[r.key]||[]),{t:Date.now(),ok:opts[b.dataset.ear]===target}].slice(-8);save({ear12:log})
 box.innerHTML='<p>'+(opts[b.dataset.ear]===target?'听对了':'再留意')+' · '+E(target)+'</p><h2 lang="ko">'+E(r.ko)+'</h2><details><summary>查看中文</summary>'+E(r.zh||'暂无译文')+'</details>'+btn('拆词与解析','ten.inspect('+r.n+')','soft wide')+btn('跟读和区间循环','wish50.open('+r.n+')','white wide')+listenLog(r.n)+B('下一段','blind('+i+')','white wide')
 })
 }
 }
 function fan(){
 const v=memory(),words=learned(),texts=(v.said||[]).map(x=>x.text)
 const rank=p=>texts.includes(p[0])?3:words.has(p[2])?2:ko(p[0]).some(w=>words.has(w))?1:0
 wrap('如果今天就去签售',section('你的签售准备单','<p>按已经独立答对的词和练习过的句子排序。点中文试着说，再展开核对。</p>'+btn('进入限时签售','fan()','primary wide')+B('我终于能说出来了','spoken()','white wide'))+
 section('十句实用表达',[...phrases].sort((a,b)=>rank(b)-rank(a)).map(p=>`<details><summary>${p[1]} · ${['新表达','遇到过','关键词熟悉','已自评说出'][rank(p)]}</summary><h3 lang="ko">${p[0]}</h3>${B('听示范','sample('+phrases.indexOf(p)+')')}${B('加入复练','keep('+phrases.indexOf(p)+')','soft')}</details>`).join(''))+
 section('签售复盘',(v.fans||[]).slice(0,8).map(f=>'<details><summary>'+stamp(f.t)+' · '+f.seconds+' 秒 · '+f.lines.length+' 轮</summary><p>'+E(f.lines.join('\n')||'还没说出口')+'</p><p>'+E(f.tip)+'</p></details>').join('')||'完成一轮后，在签售页点「结束并复盘」。'),'go(5)')
 }
 function attachFan(){
 const input=$('#reply'),clock=$('#fanTime');if(!input||!clock)return
 const lines=[],idx=Math.min(9,Math.max(0,grade(o.lesson())*2-1))
 input.parentElement.querySelector('.send122 + .mid').insertAdjacentHTML('afterend','<div class="fan110"><details><summary>卡住了？看看关键词</summary>'+phrases.slice(Math.max(0,idx-2),idx+2).map(p=>'<p>'+p[2]+' · '+p[1]+'</p>').join('')+'</details><button id="finish110" class="soft wide">结束并复盘</button></div>')
 input.value=L.fanDraft110||''
 input.addEventListener('input',()=>L.fanDraft110=input.value.slice(0,1000))
 actions.line=v=>{lines.push(v.slice(0,500));delete L.fanDraft110}
 $('#finish110').onclick=()=>{
 const missed=input.value.trim().slice(0,500)
 const casual=lines.filter(v=>!/(요|다|까|세요)[.!?~。！？ ]*$/.test(v))
 const tip=lines.length?(casual.length?'检查句尾的礼貌程度，试着改成 -요 或 -습니다。':'句尾符合常见礼貌形式。'):'先练一句简短的问候。'
 const d=o.modal('签售复盘','<p>'+lines.length+' 轮 · '+tip+'</p><small>按句尾初筛，语境需要单独判断。</small><p>'+E(lines.join('\n'))+'</p><div id="oral110"></div><label>没说出来的一句<textarea maxlength="500">'+E(missed)+'</textarea></label><button class="soft wide" id="fanAI110">用 AI 检查自然度和敬语</button><p id="eval110"></p><button class="primary wide" id="recap110">保存并预约一周后再练</button>')
 for(const v of lines.filter(v=>ko(v).length)){const b=document.createElement('button');b.className='white wide';b.textContent='独立说出 · '+v;b.onclick=()=>{remember(v);b.disabled=true};$('#oral110').append(b)}
 $('#fanAI110').onclick=()=>api.ai($('#eval110'),'以下为签售练习。逐句检查语气、自然度、敬语，给出中文解释和替换表达：'+lines.join('\n')+'\n'+d.querySelector('textarea').value)
 $('#recap110').onclick=()=>{
 const text=d.querySelector('textarea').value.trim()
 if(ko(text).length)schedule(add(text,'签售时想说的话',4,'签售复盘'),1)
 save({nextFan:Date.now()+7*dayMs,fans:[{t:Date.now(),seconds:+clock.value,lines,tip:tip+(text?'\n下次想说：'+text:'')},...(memory().fans||[])].slice(0,40)})
 d.close();fan()
 }
 }
 }
 function remember(text){
 text=text.trim().slice(0,500);if(!ko(text).length)return notify('请填写韩语表达')
 const said=memory().said||[]
 if(said.some(x=>x.text===text))return notify('这句已经收录')
 save({said:[{text,t:Date.now()},...said]});notify('已存入手账 · 我终于能说出来了')
 }
 function spoken(){
 const list=memory().said||[]
 wrap('我终于能说出来了',section('独立表达 · 自评记录','<textarea id="new110" lang="ko" maxlength="500" placeholder="记录一句现在可以独立说出的韩语"></textarea><button id="add110" class="primary wide">存入手账</button>')+section('一分钟独白','<p>用韩语说说今天做了什么。只计时，不录音。</p><button id="minute110" class="white wide">开始 60 秒</button>')+section('我的第一千句韩语 · '+list.length+' / 1000','<progress max="1000" value="'+list.length+'"></progress>'+list.map((x,j)=>B(stamp(x.t)+' · '+x.text,'repeat('+j+')','white wide')).join('')||'第一句可以从 안녕하세요 开始。'),'wishBook.open(3)')
 const minute=$('#minute110')
 minute.onclick=()=>{
 const start=performance.now()
 minute.disabled=true
 function tick(){
 if(!minute.isConnected)return
 const left=Math.ceil(60-(performance.now()-start)/1000)
 if(left>0){minute.textContent='还剩 '+left+' 秒';setTimeout(tick,250);return}
 minute.disabled=false;minute.textContent='确认我连续说满了一分钟'
 minute.onclick=()=>{if(!memory().minute)save({minute:Date.now()});minute.disabled=true;minute.textContent='已完成 · 第一次完成时间已记入时间轴'}
 }
 tick()
 }
 $('#add110').onclick=()=>{remember($('#new110').value);spoken()}
 }
 function life(){
 const a=attempts(),m=memory(),h=history110(a),diary=read('mart32',{}),days=entries102(diary),first=m.said?.at(-1),rows=[],hits=new Map(),fixed=new Set(),vocab=new Set()
 const push=(t,s)=>{if(t)rows.push([t,s])}
 push(m.minute,'第一次连续说满一分钟 · 自评');push(a[0]?.t,'开始学习韩语');push(first?.t,first?.text&&'第一次独立表达 · '+first.text)
 for(const date of days.slice().reverse()){if(ko(diary['journal'+date+'Text']).length){push(new Date(...date.split('-').map((x,i)=>i===1?+x-1:+x)).getTime(),'第一篇韩文日记');break}}
 for(const e of a){
 if(e.r===1){hits.set(e.i,e);continue}
 if(e.hard60)continue
 if(e.i>=1000&&e.i<6000&&api.cards()[e.i]?.reps>=2)vocab.add(e.i)
 const old=hits.get(e.i)
 if(old&&old.day!==e.day&&!fixed.has(e.i)){fixed.add(e.i);push(e.t,'隔了 '+since(old,e.t)+' 天，独立答对 · '+expr(e.i))}
 }
 const heard=[...h.first.values()][0];push(heard?.t,'第一次无字幕听懂 · '+(heard?.item.ko||''))
 const old=[...hits.values()].filter(e=>since(e)>=28&&!fixed.has(e.i)).sort((a,b)=>a.t-b.t)
 const prev=old[new Date().getMonth()%Math.max(1,old.length)]
 wrap('我的韩语人生时间轴',section('成长对照',B('以前的我','back12()','soft wide')+B('韩语年度回顾','film12()','white wide')+'<p>累计学习 '+new Set(a.map(x=>x.day)).size+' 天 · 跨日纠正 '+fixed.size+' 项</p>'+(prev?btn('再试 '+since(prev)+' 天前的错题','run(['+prev.i+'])','primary wide'):'<small>有满四周的旧错题后，这里会推荐一题。</small>')+B('不知不觉听懂了','blind()','soft wide')+btn('查看课程成长曲线','nine.timeline()','white wide'))+
 section('纪念票根',[[heard,'独立听懂原声'],[first,'独立表达'],[vocab.size>=100,'百词跨次练习'],[fixed.size,'跨日纠错'],[days.some(k=>ko(diary['journal'+k+'Text']).length),'韩语日记']].filter(x=>x[0]).map(x=>'<span class="ticket110">'+x[1]+'</span>').join('')||'第一次完成后自动收录。')+
 section('那些第一次',rows.sort((a,b)=>b[0]-a[0]).slice(0,100).map(([t,s])=>'<p class="when110"><small>'+stamp(t)+'</small><br>'+E(s)+'</p>').join('')||'完成一次学习后，就会留下第一条记录。'),'wishBook.open(1)')
 }


 function companion(){
 const i=doll.active(),a=attempts(),k=names34[i],m=memory(),last=a.at(-1),text=last?expr(last.i):'',past=a.filter(e=>e.i===last?.i&&e.r===1).length
 const lines=['把今天的一句话拆成小块，再连起来读。','来挑战一句你以前没听懂的原声吧。','我在这里。今天安静地看一段就好。','先听一遍，再用自己的声音读出来。','慢一点，看看两个相似的说法差在哪里。','从一个汉字能找出多少新词呢？']
 const actions=['growth.teach('+o.lesson()+')','eleven.blind()','eleven.quiet()','growth.record('+o.lesson()+')','eleven.compare()','eleven.family()']
 const now=new Date(),first=a.length?new Date(a[0].t):null,ann=first&&first.getFullYear()<now.getFullYear()&&first.getMonth()===now.getMonth()&&first.getDate()===now.getDate()
 const special=window.WishIntro?.birthday(window.WishIntro.read())?'生日快乐！생일 축하해요. 今天想给未来的自己写一句什么话？':ann?'我们一起学韩语满 '+(now.getFullYear()-first.getFullYear())+' 年了。还记得第一天的「'+expr(a[0].i)+'」吗？':''
 const miss=new Map()
 for(const e of a.slice(-50))if(e.r===1)miss.set(e.i,(miss.get(e.i)||0)+1)
 const hard=[...miss].sort((a,b)=>b[1]-a[1])[0],next=(i+1)%6
 const extra=(special?'<p>'+E(special)+'</p>':'')+(read('resume',[]).length?btn('接着上次学','beginDay()','soft wide'):'')+(hard&&hard[1]>1?B('陪我再练 · '+expr(hard[0]).slice(0,22),'again12('+Number(hard[0])+')','white wide'):'')+(!prefs().quiet&&new Date().getDate()%3===0?'<small>'+names34[next]+'　'+E(lines[next])+'</small>':'')
 const d=o.modal(k+' · 陪学',sticker(i)+extra+'<p>'+E(lines[i])+'</p><p>'+E(text?last.r===3&&past?'「'+text+'」曾经错过 '+past+' 次，这次答对了。':'上次练到「'+text+'」。':'今天从第一句开始。')+'</p><small>'+E(a.length?'从 '+a[0].day+' 开始，一起学习了 '+new Set(a.map(x=>x.day)).size+' 天。':'')+E(read('book102',{}).song?' 正在听 '+read('book102',{}).song:'')+'</small>'+btn('一起练习',actions[i],'primary wide')+btn('伙伴来信','doll.note('+i+')','white wide')+B('安静陪伴','quiet()','white wide'))
 d.querySelectorAll('[onclick]').forEach(b=>b.addEventListener('click',()=>d.close(),true))
 }
 let noise=null,volume=null
 function ambient(){
 if(noise){noise.close();noise=volume=null;notify('环境声已关闭');return}
 try{
 const c=new (window.AudioContext||window.webkitAudioContext)(),buf=c.createBuffer(1,c.sampleRate*4,c.sampleRate),data=buf.getChannelData(0)
 let x=0;for(let i=0;i<data.length;i++){x=.98*x+.02*(Math.random()*2-1);data[i]=x*Math.min(1,i/200,(data.length-i)/200)}
 const src=c.createBufferSource();src.buffer=buf;src.loop=true;volume=c.createGain();volume.gain.value=(prefs().noise??20)/100;src.connect(volume);volume.connect(c.destination);src.start();noise=c;c.resume();notify('轻风声已开启，再点一次关闭')
 }catch{notify('当前设备无法播放环境声')}
 }
 function duck(on){if(volume)volume.gain.setTargetAtTime(on?.01:(prefs().noise??20)/100,noise.currentTime,.12)}
 function apply(){
 const p=prefs(),r=document.documentElement
 r.dataset.fx110=L.motion==='off'?'off':p.fx||'full'
 r.dataset.paper12=p.paper12||'normal'
 r.dataset.night12=p.paper12==='night'||p.paper12==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches?'yes':'no'
 r.dataset.companion110=String(doll.active())
 r.classList.toggle('quiet110',!!p.quiet)
 r.classList.toggle('light110',!!p.light||navigator.deviceMemory<=2||navigator.connection?.saveData===true)
 r.style.setProperty('--k110',p.font==='serif'?'"Noto Serif KR","AppleMyungjo",serif':'"Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif')
 r.style.setProperty('--w110',+p.weight||500)
 r.style.setProperty('--s110',Math.min(3,+p.spacing||0)+'px')
 r.style.setProperty('--h110',Math.min(2.5,+p.line||1.65))
 }
 function settings(){
 const p=prefs(),select=(key,title,values,d)=>`<label>${title}<select data-p110="${key}">${values.map(([k,v])=>`<option value="${k}" ${String(p[key]??d)===String(k)?'selected':''}>${v}</option>`).join('')}</select></label>`
 const toggle=(key,title,v)=>`<label class="row">${title}<input type="checkbox" data-p110="${key}" ${v?'checked':''}></label>`
 const range=(key,title,v,min=0,max=100,step=1)=>`<label>${title}<input data-p110="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${Number(p[key]??v)}"></label>`
 wrap('学习体验',section('韩文阅读',select('paper12','阅读底色',[['normal','跟随主题'],['warm','暖纸'],['night','深色'],['auto','跟随系统']],'normal')+'<h2 lang="ko">오늘도 한 걸음</h2>'+select('font','字体',[['sans','系统黑体'],['serif','系统明朝体']],'sans')+range('weight','字重',500,400,800,100)+range('spacing','字间距',0,0,3,.25)+range('line','行距',1.65,1.4,2.4,.1)+select('zh','例句中文提示',[['auto','按阶段减少'],['on','始终显示'],['off','点开查看']],'auto')+btn('字号与对比度','ten.options()','soft'))+
 section('动效与操作',select('fx','动效',[['full','完整'],['lite','轻量'],['off','极简']],L.motion==='off'?'off':'full')+toggle('light','降低玻璃模糊开销',p.light)+toggle('oneHand','单手模式',L.oneHand==='on')+toggle('left20','左手优先',L.left20==='on')+btn('专辑与主题','seven.prefs()','white'))+
 section('陪伴与声音',toggle('quiet','安静陪伴',p.quiet)+toggle('sfx','答题音效',L.sfx==='on')+range('voice','伙伴声音',80)+range('course','课程发音',100)+range('noise','轻风音量',20)+B(noise?'关闭轻风':'播放轻风','ambient()','soft')+B('查看今日伙伴','companion()'))+
 section('弹性学习周',select('target','近七天目标',[1,2,3,4,5,6,7].map(n=>[n,n+' 天 · 可休息 '+(7-n)+' 天']),5)+'<small>休息日自由安排，不扣奖励，也不会降低伙伴关系。</small>'+B('挑选今天的时长','choose()','soft wide'))+
 section('离线与备份',B('查看缓存占用','storage()')+btn('音频分包','pack45()')+btn('媒体检查与修复','care60.audit()')+btn('设备同步','vault()')+B('手账加密迁移','media()')),'go(3)')
 all('[data-p110]').forEach(el=>el.oninput=()=>{
 const k=el.dataset.p110,v=el.type==='checkbox'?el.checked:el.type==='range'?+el.value:el.value
 if(['sfx','oneHand','left20'].includes(k)){L[k]=v?'on':'off';document.documentElement.classList.toggle(k,v)}
 if(k==='fx'){L.motion=v==='off'?'off':'on';document.documentElement.classList.toggle('noMotion',v==='off')}
 put('ux110',{...prefs(),[k]:v});apply();if(k==='noise')duck(false)
 })
 }
 function quiet(){put('ux110',{...prefs(),quiet:!prefs().quiet});apply();notify(prefs().quiet?'已开启安静陪伴':'恢复伙伴互动')}
 function feedback(i,ok){
 const f=$('#feedback .keyanswer');if(!f||i>=384)return
 const p=prefs(),l=i>>3,x=lessons[l],a=attempts().filter(e=>e.i===i),past=a.slice(0,-1).findLast(e=>e.r===1)
 const zh=f.querySelector('div')
 if(zh?.textContent&&(p.zh==='off'||p.zh!=='on'&&(grade(l)>=3||a.filter(e=>e.r===3).length>=2))){
 const d=document.createElement('details');d.innerHTML='<summary>查看中文</summary>';zh.replaceWith(d);d.append(zh)
 }
 if(ok&&past&&past.day!==day())f.insertAdjacentHTML('afterend','<p class="when110">'+E(past.day)+' 还没掌握，这次答对了。</p>')
 const node=document.createElement('details')
 node.innerHTML='<summary>原句分层解析</summary><h3 lang="ko">'+E(x[4])+'</h3><p>'+E(x[8])+'</p><p>'+E(x[6])+' · '+E(x[7])+'</p>'+btn('逐词查义与收藏','eleven.split('+l+')','soft')+btn('原声跟读','growth.record('+l+')')+'<button class="white" id="explain110">AI 深入解析</button><p id="ex110"></p>'
 f.after(node)
 $('#explain110').onclick=()=>api.ai($('#ex110'),'逐词分析以下韩语，给出自然翻译、语序、实际读音与音变、敬语等级、可替换表达和一道造句题。中级请附简明韩语释义。'+x[4])
 }
 function rescue(e,k){
 const w=expr(e.i),i=bank.findIndex(x=>x[0]===w)
 if(/语法|助词|相似|时态|敬语/.test(k))return compare()
 if(i>=0)return window.growth.test(i,/拼写/.test(k)?3:/听|音/.test(k)?2:1)
 if(e.item?.live50)return window.wish50.open(clips.get(e.item.live50)?.n)
 if(e.i<384&&/听|音/.test(k))return run([(e.i>>3)*8+2])
 if(e.i<384&&/拼写/.test(k))return run([(e.i>>3)*8+5])
 run([e.i])
 }
 function after(){
 apply();route();after12()
 const q=$('.quiz'),p=prefs()
 rail(q)
 if(q&&p.quiet&&doll.enabled())q.insertAdjacentHTML('afterbegin','<div class="silent110">'+sticker(doll.active())+'</div>')
 if(q&&$('.studyActs')&&!$('#clock'))$('.studyActs').insertAdjacentHTML('beforeend',B('随手记','note()','link mini'))
 if($('#fanTime'))queueMicrotask(attachFan)
 if($('.focus100')&&noise)$('.focus100').insertAdjacentHTML('beforeend',B('关轻风','ambient()','link'))
 const t=$('.reviewGrid103 aside')
 if(t)t.insertAdjacentHTML('beforeend',B('易混淆专项','compare()','white wide')+B('薄弱维度练习','archiveView()','soft wide')+(pending().length?B('表达回看','due()','soft wide'):''))
 const sheet=$('.wb102 .form102 #text102')
 if(sheet)sheet.spellcheck=true
 }
 function note(){
 const i=o.current(),k='memo'+(i<384?i>>3:i),d=o.modal('随手记','<textarea rows="6" maxlength="1500" placeholder="笔记自动保存"></textarea>'+btn('打开手写板','ink('+(i<384?i>>3:o.lesson())+')','soft wide'))
 const t=d.querySelector('textarea');t.value=L[k]||'';t.oninput=()=>L[k]=t.value;d.querySelector('[onclick]').addEventListener('click',()=>d.close(),true)
 }
 let hold,start=null,prev=0
 document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('main .ko,main .soundbar,main .heading button:first-child')
 start={x:e.clientX,y:e.clientY,el:e.target}
 if(!el||el.closest('button')&&!el.matches('button')||el.matches('button')&&!/返回|‹/.test(el.textContent))return
 hold=setTimeout(()=>{
 if(!start||!el.isConnected)return
 prev=Date.now()
 if(el.matches('.ko'))api.define(el.textContent)
 else if(el.matches('.soundbar'))o.play(+el.dataset.l,el.dataset.part,el,.75)
 else go(0)
 },650)
 },{passive:true})
 document.addEventListener('pointermove',e=>{if(start&&Math.hypot(start.x-e.clientX,start.y-e.clientY)>12)clearTimeout(hold)},{passive:true})
 document.addEventListener('pointercancel',()=>{clearTimeout(hold);start=null})
 document.addEventListener('pointerup',e=>{
 clearTimeout(hold);const s=start;start=null
 if(s&&e.clientY-s.y>105&&Math.abs(e.clientX-s.x)<65&&s.el.closest('dialog .row:first-child')&&!s.el.closest('button,input,select,textarea')){s.el.closest('dialog').close();return}
 if(!s||Math.abs(e.clientY-s.y)>48||s.el.closest('button,input,textarea,canvas,select,audio,video,[contenteditable]'))return
 const dx=e.clientX-s.x
 const d=$('dialog[open]:last-of-type')
 if(d)return
 if(s.x<23&&dx>85){const b=$('main .heading button:first-child');if(b&&/返回|‹|我的/.test(b.textContent))b.click();return}
 if(Math.abs(dx)>100&&$('.journal102')&&!s.el.closest('.tray102'))window.wishBook.turn?.(dx<0?1:-1)
 },{passive:true})
 document.addEventListener('click',e=>{if(Date.now()-prev<350){e.preventDefault();e.stopImmediatePropagation()}},true)
 document.addEventListener('play',e=>{if(e.target.matches?.('audio,video')){duck(true);e.target.volume=(prefs().course??100)/100} },true)
 document.addEventListener('pause',()=>duck(false),true)
 
 function star(w,el){
 const v=lookup(w)
 if(!v?.zh)return api.define(w)
 add(w,v.zh,0,'双击收藏')
 const old=memory().stars||[]
 if(!old.includes(w))save({stars:[w,...old].slice(0,1000)})
 notify('已收藏 · '+w)
 if(document.documentElement.dataset.fx110!=='full'||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const r=el.getBoundingClientRect(),end=$('nav button:last-child')?.getBoundingClientRect(),s=document.createElement('span')
 s.textContent=w;s.setAttribute('aria-hidden','true');s.style.cssText='position:fixed;pointer-events:none;z-index:120;color:var(--action);font-size:26px;left:'+r.left+'px;top:'+r.top+'px'
 document.body.append(s)
 s.animate?.([{transform:'translate(0,0)'},{transform:'translate(16px,-28px) scale(1.2)',offset:.28},{transform:'translate('+((end?.left??innerWidth-42)-r.left)+'px,'+((end?.top??38)-r.top)+'px) scale(.5)',opacity:0}],{duration:550,easing:'ease-out'})
 setTimeout(()=>s.remove(),600)
 }
 matchMedia('(min-width:1000px) and (orientation:landscape)').addEventListener?.('change',()=>{if(!$('.side110'))rail($('.quiz'))})
 function rail(q){
 if(!q||!$('.studyActs')||$('#clock')||!matchMedia('(min-width:1000px) and (orientation:landscape)').matches)return
 const i=o.current(),aside=document.createElement('aside'),k='memo'+(i<384?i>>3:i)
 aside.className='side110'
 aside.innerHTML='<h3>学习侧栏</h3><input type="search" placeholder="输入韩语查词" aria-label="侧栏查词"><p></p><label>随手记<textarea rows="5" maxlength="1500"></textarea></label><small>自动保存 · 不随答题提交</small>'
 const t=aside.querySelector('textarea'),input=aside.querySelector('input')
 t.value=L[k]||'';t.oninput=()=>{L[k]=t.value}
 input.oninput=()=>{const w=input.value.trim(),v=w&&lookup(w);aside.querySelector('p').textContent=w?(v?.zh||'本地未收录')+'\n'+(v?.note||''):''}
 q.append(aside)
 }
 function route(){
 actions.before=()=>{};const key=$('main .heading h2,main .page103 h2,main .narrow h2')?.textContent||''
 if(!key||$('.quiz')||$('#fanTime'))return
 const current=$('main'),dets=all('main details').filter(d=>!d.closest('.wb102,.quiz,.room48'))
 const states=read('views110',{})
 const previous=states[key]
 if(previous){
 dets.forEach((d,i)=>{if(previous.open?.includes(i))d.open=true})
 requestAnimationFrame(()=>{if(current.firstElementChild===first&&previous.y>0)window.scrollTo(0,previous.y)})
 }
 const first=current.firstElementChild
 const store=()=>{
 if(current.firstElementChild!==first)return
 const m=read('views110',{})
 delete m[key];m[key]={y:Math.max(0,scrollY),open:dets.map((d,i)=>d.open?i:-1).filter(i=>i>=0)}
 try{put('views110',Object.fromEntries(Object.entries(m).slice(-30)))}catch{}
 }
 actions.before=store
 }
 function collection(){
 const v=memory().stars||[]
 wrap('双击收藏',section('我的单词 · '+v.length,v.length?v.map((w,j)=>B(w+'　'+(lookup(w).zh||''),'showStar('+j+')','white wide')).join(''):'在课程里双击可查词的韩文，即可收藏并加入复习。'),'wishBook.open(3)')
 }
 function assist(){
 const a=attempts()
 const d=o.modal('今日练习安排','<p>按最近七天的作答时长平衡实用和应试。错题较多时先巩固，剩余时间再学新内容。</p><p id="balance110"></p><div id="reason110"></div>'+B('开始学习','start()','primary wide'))
 const times=[0,0],tags=read('reason30',{}),counts={}
 for(const e of a.filter(e=>since(e)<7)){
 times[+(!!e.item?.ref40||e.i<384&&[1,4,5,7].includes(e.i%8))]+=Math.min(180,e.sec||0)
 if(e.r===1){const k=tags[e.id]||e.reason||'未标记';counts[k]=(counts[k]||0)+1}
 }
 $('#balance110').textContent='实用 '+Math.round(times[0]/60)+' 分钟 · 应试 '+Math.round(times[1]/60)+' 分钟'
 $('#reason110').textContent=Object.entries(counts).sort((x,y)=>y[1]-x[1]).slice(0,3).map(([k,n])=>k+' '+n+' 次').join(' · ')||'本周暂时没有错题'
 d.querySelector('[onclick]').addEventListener('click',()=>d.close(),true)
 }
 function archiveView(){
 const a=attempts()
 const score=new Map()
 for(const e of a){
 const n=e.i>=1000&&e.i<6000?e.i-1000:e.item?.facet45?.[0]
 if(n==null)continue
 const j=e.item?.facet45?.[1]||0
 const s=score.get(n)||Array(6).fill(-1)
 const c=api.cards()[e.i];if(c)s[j]=api.engine().get_retrievability(c,new Date(),false)
 score.set(n,s)
 }
 const options=[...score].map(([i,s])=>[i,s.indexOf(Math.min(...s)),Math.min(...s)]).sort((a,b)=>a[2]-b[2]).slice(0,12)
 wrap('薄弱维度练习',section('同一个词，换个方向',options.map(([i,j,n])=>btn(bank[i][0]+'　·　'+['认读','中文回忆','听音','拼写','造句','陌生语境'][j]+'　'+(n<0?'未测':Math.round(n*100)+'%'),'growth.test('+i+','+j+')','white wide')).join('')||'先学习一组分级词汇，系统会在这里推荐未测或最弱的维度。'+btn('六维记忆','growth.matrix()','soft wide')),'go(2)')
 }
 async function storage(){
 wrap('离线空间',section('本机缓存','<p id="space110" role="status">正在统计…</p>'+btn('按包管理音频','pack45()','soft wide')+btn('校验与修复','care60.audit()','white wide')+btn('直播缓存','wish50.tools()','white wide')),'eleven.settings()')
 const out=$('#space110')
 try{
 const names=await caches.keys(),totals=new Map()
 for(const name of names.filter(s=>s.startsWith('wish-'))){
 const c=await caches.open(name),q=await c.keys()
 for(let i=0;i<q.length;i+=16){
 if(!out.isConnected)return
 await Promise.all(q.slice(i,i+16).map(async r=>{
 const path=new URL(r.url).pathname,key=/film49|\.mp4$/.test(path)?'视频':/voices48/.test(path)?'直播原声':/doll/.test(path)?'伙伴':/\.mp3$/.test(path)?'课程音频':'应用及词库'
 const x=await c.match(r);if(!x)return
 const size=Number(x.headers.get('content-length'))||(await x.blob()).size
 totals.set(key,(totals.get(key)||0)+size)
 }))
 out.textContent='统计中 '+Math.min(q.length,i+16)+' / '+q.length
 }
 }
 out.textContent=[...totals].map(([s,n])=>s+'　'+(n/1048576).toFixed(1)+' MB').join('\n')||'本机尚未建立离线缓存'
 }catch{out.textContent='当前环境不支持读取缓存空间'}
 }



 const edit12=v=>{put('ux110',{...prefs(),...v});apply()}
 const readerMedia=matchMedia('(prefers-color-scheme: dark)')
 readerMedia.addEventListener?.('change',apply)
 window.visualViewport?.addEventListener?.('resize',()=>{
 const v=window.visualViewport
 document.documentElement.style.setProperty('--keyboard12',Math.max(0,innerHeight-v.height-v.offsetTop)+'px')
 })
 function clean12(r){return !ko(r.ko).some(w=>/直播转写存疑|结合原句推定/.test(o.forms[w]?.[2]||''))}
 function natural12(w){
 const flags=read('quality80',{})
 return (index12().get(w)||[]).find(r=>!flags[r.key]&&clean12(r)&&r.zh&&trackPath(r.key)&&!window.nine?.viewed(r.key))
 }
 let idx12
 function index12(){
 if(idx12)return idx12
 idx12=new Map()
 for(const r of rows50)for(const w of new Set(ko(r.ko).flatMap(x=>[x,o.forms[x]?.[0]]).filter(Boolean))){
 if(!idx12.has(w))idx12.set(w,[])
 idx12.get(w).push(r)
 }
 return idx12
 }
 const label12=r=>[...(!clean12(r)?['转写待核']:[]),shows.get(r.id)?.[3],shows.get(r.id)?.[1],time48(r.stamp/1000),part49(r.key)?'视频片段':kind49(r.id)==='语音直播'?'语音直播':'音频片段'].join(' · ')
 const link12=r=>btn(label12(r)+'　'+r.ko,'wish50.open('+r.n+')','white wide')
 function network(w){
 const base=o.forms[w]?.[0]||lookup(w)?.root||w,id=bank.findIndex(x=>x[0]===base),forms=o.grammar[base]||[]
 const tags=['现在礼貌体','过去礼貌体','将来或推测','正式陈述','半语','否定','条件','原因或先后',...(forms.length===11?['愿望','进行','现在定语']:['定语'])]
 const words=[...new Set([base,w,...forms,...(base==='먹다'?['먹을게요','먹어도 돼요','드시다']:[])])]
 const hits=[...new Set(words.flatMap(x=>index12().get(x)||[]))]
 const err=attempts().filter(e=>e.r===1&&ko(e.item?.ko||expr(e.i)).some(x=>words.includes(x)||o.forms[x]?.[0]===base)).reverse()
 const d=o.modal(E(base)+' · 知识网络','<p>'+E(lookup(base)?.zh||lookup(w)?.zh||'')+'</p>'+words.map((v,i)=>'<button class="soft" data-say12="'+i+'">'+E(v)+' · '+E(forms.includes(v)?tags[forms.indexOf(v)]:({'먹을게요':'主动承诺','먹어도 돼요':'许可','드시다':'尊敬语'})[v]||(!i?'词条':'原文'))+'</button>').join('')+'<p>点击听发音。活用按规则生成，实际含义取决于语境。</p>'+(id>=0?btn('六维记忆 · '+base,'growth.matrix('+id+')','primary wide'):'')+'<h3>我的相关错题 · '+err.length+'</h3>'+err.slice(0,4).map(e=>btn(e.day+' · '+expr(e.i),'run(['+Number(e.i)+'])','white wide')).join('')+'<h3>原声例句 · '+hits.length+'</h3><div id="hits12"></div><button id="more12" class="soft wide">更多原声</button>')
 let n=0
 const more=d.querySelector('#more12')
 more.onclick=()=>{d.querySelector('#hits12').insertAdjacentHTML('beforeend',hits.slice(n,n+5).map(link12).join(''));n+=5;more.hidden=n>=hits.length}
 more.click()
 d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-say12'))api.say(words[+b.dataset.say12]);else if(b.hasAttribute('onclick'))d.close()},true)
 }
 function wordLink(d,w){
 const b=document.createElement('button');b.className='soft wide';b.textContent='知识网络 · 活用、原声与错题';b.onclick=()=>{d.close();network(w)};d.append(b)
 }
 function listenLog(n){
 const r=rows50[n],a=attempts().filter(e=>e.item?.live50===r.key),log=memory().ear12?.[r.key]||[]
 return '<p>'+E(label12(r))+'</p>'+a.slice(-6).map(e=>'<p>'+E(e.day)+'　'+(e.r===1?'需要提示':blind90(e)?'独立听懂 · 自评':'辅助理解')+'</p>').join('')+log.slice(-4).map(e=>'<small>'+E(stamp(e.t))+' · '+(e.ok?'关键词辨认正确':'关键词待复习')+'</small><br>').join('')
 }
 const fragments=['진짜','약간','근데','그냥','맞아요','너무','여러분','사실','그러니까','감사합니다','같아요','있어요','잖아요','거든요','네요','죠']
 function replay12(i=-1){
 const h=history110(attempts()),matches=r=>i<0||shows.get(r.id)?.[3]===people[i]
 const rows=rows50.filter(matches),past=rows.filter(r=>h.last.has(r.key)).sort((a,b)=>h.last.get(a.key).t-h.last.get(b.key).t)
 const ranked=fragments.map(w=>[w,rows.filter(r=>r.ko.includes(w))]).filter(x=>x[1].length).sort((a,b)=>b[1].length-a[1].length)
 wrap('原声回访',section('先听原速，再看字幕',[-1,0,1,2,3,4,5].map(j=>B(j<0?'全部':people[j],'replay12('+j+')',i===j?'primary':'white')).join('')+'<p>只按单人场次归属成员。数字为命中片段数，包含部分词形。</p>')+section('一个月后再听',past.slice(0,10).map(r=>B((since(h.last.get(r.key))>=30?'到期 · ':'提前回听 · ')+label12(r),'blind('+i+','+r.n+')','soft wide')).join('')||'完成一次盲听后，这里会保留原片段。')+section('第一次独立听懂',Array.from(h.first.keys()).map(k=>clips.get(k)).filter(matches).slice(0,6).map(link12).join('')||'等待你的第一次记录')+section('常用表达与句尾',ranked.map(([w,list])=>'<details><summary>'+w+' · '+list.length+' 段</summary>'+list.slice(0,3).map(link12).join('')+B('比较不同成员','contrast12('+fragments.indexOf(w)+')','soft')+'</details>').join('')||'暂无匹配片段'),'eleven.ears()')
 }
 function contrast12(k){
 const w=fragments[k]
 const rows=people.map(name=>rows50.find(r=>shows.get(r.id)?.[3]===name&&r.ko.includes(w))).filter(Boolean)
 wrap(w+' · 不同语境',section('按成员各取一段，比较重音和句尾',rows.map(r=>'<p>'+E(label12(r))+'</p><audio controls preload="none" src="'+E(trackPath(r.key))+'"></audio><details><summary>查看原句</summary>'+link12(r)+'</details>').join('')||'暂无单人片段'),'eleven.replay12()')
 all('main audio').forEach(a=>a.onplay=()=>all('main audio').forEach(b=>{if(a!==b)b.pause()}))
 all('main details').forEach((el,j)=>el.ontoggle=()=>{if(el.open)window.nine.seen(rows[j].key)})
 }
 function exam12(l=Number(L.grade40)||1){
 l=[1,2,3,4].includes(l)?l:1
 const a=attempts().filter(e=>e.item?.ref40?.[1]===l&&e.item.ref40[0]<6).slice(-100)
 const rows=['词汇','语法','听力','阅读','对话','辨析'].map((s,k)=>{
 const pool=a.filter(e=>e.item.ref40[0]===k),ok=pool.filter(e=>e.r===3).length,sec=pool.reduce((t,e)=>t+(e.sec||0),0)
 return {s,k,n:pool.length,ok,sec,rate:(ok+1)/(pool.length+2)}
 }).sort((a,b)=>a.rate-b.rate)
 const date=prefs().exam12||'',left=date?Math.ceil((new Date(date+'T00:00:00')-new Date().setHours(0,0,0,0))/dayMs):null
 const pct=Math.round(100*a.filter(e=>e.r===3).length/Math.max(1,a.length))
 wrap('TOPIK · 考前安排',section('目标等级',[1,2,3,4].map(j=>B(j+' 级','exam12('+j+')',j===l?'primary':'white')).join('')+'<label>考试日期<input type="date" id="date12" value="'+E(date)+'"></label><p>'+(a.length<20?'再做 '+(20-a.length)+' 道客观题后显示趋势':'最近 '+a.length+' 题正确率 '+pct+'% · '+(pct>=85?'可尝试限时整卷':pct>=65?'优先巩固薄弱题型':'建议先分项复习'))+'</p><small>含重复练习，不折算官方分数或通过概率。以下使用本站模拟题。</small>')+section(left===null||left<0?'今日推荐':'距考试 '+left+' 天',left!==null&&left>=0&&left<=2?btn('轻量回顾错题','review(1)','soft wide'):btn('优先练习 · '+rows[0].s,'study40.daily('+l+',6,'+rows[0].k+')','primary wide'))+section('正确数 / 已做 · 平均用时',rows.map(r=>btn(r.s+'　'+r.ok+' / '+r.n+(r.n?'　'+Math.round(r.sec/r.n)+' 秒/题':''),'study40.daily('+l+',5,'+r.k+')','white wide')).join('')+(l>2?btn('写作分项练习','study40.daily('+l+',1,6)','soft wide'):'')+btn('限时模拟与历次报告','exam()','soft wide')),'exam()')
 $('#date12').onchange=e=>{edit12({exam12:e.target.value});exam12(l)}
 }

 function back12(){
 const a=attempts(),old=a.filter(e=>e.r===1&&since(e)>=7),past=memory().said||[],list=old.length?old:a.filter(e=>e.r===1)
 const x=list[Math.floor(Math.random()*list.length)],y=past[Math.floor(Math.random()*past.length)]
 wrap('以前的我',section('重新挑战',x?'<small>'+E(x.day)+' · 曾经答错</small>'+B('再试这道题','again12('+Number(x.i)+')','primary wide')+B('换一道','back12()','white'):'暂时没有历史错题')+section('再说一遍',y?'<p>'+E(stamp(y.t))+'</p><details><summary>回看当时写的句子</summary><p lang="ko">'+E(y.text)+'</p></details>'+B('写下今天的版本','spoken()','soft'):'在独立表达里写下第一句吧')+section('我的旧录音','<div id="takes12">正在读取本机录音…</div>'),'eleven.life()')
 const box=$('#takes12')
 ;(async()=>{
 let found=[]
 for(let i=0;i<lessons.length&&box.isConnected;i++){
 const a=await blob45('takes-'+i)||[]
 if(a.length)found.push([i,a.at(-1).t])
 }
 if(box.isConnected)box.innerHTML=found.sort((a,b)=>a[1]-b[1]).map(([i,t])=>btn(stamp(t)+' · '+lessons[i][0],'growth.record('+i+')','white wide')).join('')||'本机还没有单课跟读录音'
 })().catch(()=>box.textContent='本机录音暂时无法读取')
 }
 function again12(i){const old=read('resume',[]);if(old.length)put('savedSession101',old);run([i])}
 function film12(year=new Date().getFullYear()){
 const inYear=t=>new Date(t).getFullYear()===year
 const a=attempts().filter(e=>inYear(e.t)),m=memory(),ss=(m.said||[]).filter(x=>inYear(x.t))
 const diary=read('mart32',{}),dates=entries102(diary).filter(k=>+k.split('-')[0]===year)
 const first=Array.from(history110(attempts()).first.entries()).find(([,e])=>inYear(e.t)),r=first&&clips.get(first[0])
 const stages=[['01　/　足迹',year+' · '+new Set(a.map(e=>e.day)).size+' 个学习日',Math.floor(a.reduce((s,e)=>s+(e.sec||0),0)/60)+' 分钟 · '+a.length+' 次作答','']]
 if(r)stages.push(['02　/　第一次独立听懂 · 自评',r.ko,label12(r),'<audio controls preload="none" src="'+E(trackPath(r.key))+'"></audio>'])
 if(ss.length)stages.push(['03　/　独立表达',ss.at(-1).text,stamp(ss.at(-1).t)+' · 这一年写了 '+ss.length+' 句',''])
 if(dates.length)stages.push(['04　/　手账',dates.length+' 天',String(diary['journal'+dates[0]+'Text']||dates[0]).slice(0,150),B('翻开这一页','openDiary12()','soft')])
 const last=a.at(-1)
 stages.push(['05　/　伙伴来信',names34[doll.active()],last?'这一年，最后一次练到的是「'+expr(last.i)+'」。下次一起把它说进新的句子里吧。':'这一年还没有练习记录。',sticker(doll.active())])
 wrap('韩语年度回顾',section('回放年份',[...new Set([new Date().getFullYear(),...attempts().map(e=>new Date(e.t).getFullYear()),...entries102(diary).map(x=>+x.split('-')[0])])].filter(Number.isInteger).map(n=>B(n+' 年','film12('+n+')',year===n?'primary':'white')).join(''))+'<section class="panel film12"><div id="frame12" aria-live="polite"></div><div class="row"><button id="prev12" class="soft">上一页</button><button id="play12" class="white">播放</button><button id="next12" class="soft">下一页</button></div></section>','eleven.life()')
 actions.openDiary12=()=>window.wishBook.diary(dates[0])
 let n=0,timer
 const box=$('#frame12'),play=$('#play12')
 const stop=()=>{clearInterval(timer);timer=null;play.textContent='播放'}
 const draw=()=>{const [tag,title,desc,more]=stages[n];box.querySelector('audio')?.pause();box.innerHTML='<article><small>'+E(tag)+'</small><h2>'+E(title)+'</h2><p>'+E(desc)+'</p>'+more+'</article>';$('#prev12').disabled=n===0;$('#next12').disabled=n===stages.length-1;const a=box.querySelector('audio');if(a)a.onplay=stop}
 $('#prev12').onclick=()=>{stop();n--;draw()};$('#next12').onclick=()=>{stop();n++;draw()}
 play.onclick=()=>{if(timer)return stop();if(n===stages.length-1){n=0;draw()}play.textContent='暂停';timer=setInterval(()=>{if(!box.isConnected||n===stages.length-1)return stop();if(!document.hidden){n++;draw()}},5500)}
 draw()
 }
 function rest12(){
 const active=prefs().rest12===day(),days=read('rest',[])
 if(!active&&!days.includes(day()))put('rest',[...days,day()])
 edit12({rest12:active?'':day()});go(0)
 }
 function pace12(a){
 const last=a.at(-1)
 if(read('pauses12',[]).filter(t=>Date.now()-t<1800000).length>=3)return '最近几次学习被打断了，想先完成一个短练习吗？'
 if(!last||since(last)>=7)return last?'隔了一阵子，先回顾三个熟悉的词。':''
 const r=a.filter(e=>Date.now()-e.t<900000).slice(-6),old=a.slice(-46,-6).filter(e=>e.sec>0)
 const avg=v=>v.reduce((n,e)=>n+(e.sec||0),0)/Math.max(1,v.length)
 return r.length>=4&&(r.filter(e=>e.r===1).length>=3||old.length>=10&&avg(r)>Math.max(15,avg(old)*2))?'刚才几题花了些力气，可以先换一组熟悉的内容。':''
 }
 function relax12(){
 const a=attempts(),familiar=[...new Set(a.filter(e=>e.r===3&&e.i<384).map(e=>e.i))].reverse().slice(0,3)
 if(!familiar.length)return sprint(1)
 const old=read('resume',[]);if(old.length)put('savedSession101',old);run(familiar)
 }
 function landing12(){
 const hero=$('.art30');if(!hero)return
 if(prefs().rest12===day()){
 hero.querySelector('.heroText').innerHTML='<small>WISH　/　OFF DAY</small><h2>今天没有任务</h2><p>学习记录和星星都会保留。</p>'+btn('听听原声','nine.library()','primary')+btn('翻手账','wishBook.open(2)','white')+B('恢复任务','rest12()','link')
 for(const child of [...hero.parentElement.children])if(child!==hero&&child.tagName!=='SCRIPT'&&!child.classList.contains('companions60'))child.style.setProperty('display','none','important')
 return
 }
 const pace=pace12(attempts())
 if(pace)hero.insertAdjacentHTML('afterend','<aside class="row soft pace12"><span>'+pace+'</span>'+B('轻松回顾','relax12()','white')+'</aside>')
 const targets=[['听力档案','eleven.ears()'],['独立表达','eleven.spoken()'],['手账','wishBook.open(2)'],['TOPIK','exam()'],['练习室','go(5)'],['错题本','review(1)'],['模拟签售','eleven.fan()']]
 const counts=read('recent12',{})
 const fav=targets.filter(([,s])=>counts[s]>1).sort((a,b)=>counts[b[1]]-counts[a[1]]).slice(0,3)
 const spot=$('.more90');if(spot&&fav.length)spot.querySelector('summary')?.insertAdjacentHTML('afterend','<div>常用　'+fav.map(([t,s])=>btn(t,s,'soft')).join('')+'</div>')
 }
 let previous12=null
 function last12(i){
 if(!Number.isInteger(i)){previous12=null;return}
 previous12=i
 }
 function view12(){
 if(previous12==null)return
 const e=attempts().findLast(v=>v.i===previous12),w=e?.item?.ko||expr(previous12)
 const x=previous12<384?lessons[previous12>>3]:null,j=previous12%8
 const desc=x?[x[1]+' · '+x[2],x[6]+' · '+x[7],x[5],x[9]+' → '+x[4],x[10]+' '+x[11]+' → '+x[12],x[5],x[3],x[8]][j]:e?.item?.zh||lookup(w)?.zh||''
 const d=o.modal('上一题 · 只读','<p>'+E(e?.r===1?'上次未答对':e?'已有作答记录':'跳过')+'</p><h2>'+E(w)+'</h2><p>'+E(desc)+'</p>')
 }
 function after12(){
 landing12()
 if(previous12!=null&&$('.quiz .studyActs')&&!$('#clock'))$('.studyActs').insertAdjacentHTML('beforeend',B('上一题','view12()','link mini'))
 const h=$('.quiz h2');if(h?.textContent.includes('잘했어요')&&doll.enabled()&&!prefs().quiet)h.insertAdjacentHTML('beforebegin','<div class="catch12" aria-hidden="true"><span>✦</span><i class="face f1"></i></div>')
 }
 document.addEventListener('click',e=>{
 const b=e.target.closest('button'),s=b?.getAttribute('onclick')
 if(s==='leave()'){try{put('pauses12',[...read('pauses12',[]).slice(-2),Date.now()])}catch{}}
 if(['eleven.ears()','eleven.spoken()','wishBook.open(2)','exam()','go(5)','review(1)','eleven.fan()'].includes(s)){
 try{const f=read('recent12',{});f[s]=(f[s]||0)+1;put('recent12',f)}catch{}
 }
 if(!b||!document.startViewTransition||!b.matches('.swatch')||!anim12())return
 document.documentElement.style.setProperty('--tap12',e.clientX+'px '+e.clientY+'px')
 },true)
 function anim12(){return document.documentElement.dataset.fx110==='full'&&!matchMedia('(prefers-reduced-motion:reduce)').matches}
 function ripple12(paint){if(!document.startViewTransition||!anim12())return paint()
 const root=document.documentElement;root.classList.add('ripple12');const t=document.startViewTransition(paint);t.finished.finally(()=>root.classList.remove('ripple12'))}


const actions={natural12,contrast12,wordLink,network,replay12,exam12,back12,film12,again12,rest12,relax12,last12,view12,ripple12,before:()=>{},start:o.begin,showStar:j=>api.define(memory().stars[j]),archiveView,assist,storage,collection,note,star,home,choose,companion,quiet,ambient,duck,settings,fan,spoken,life,ears,blind,apply,after,feedback,rescue,search,family,word,compare,judge,pending,listenPair:i=>api.say(pairs[i][5]),sample:i=>api.say(phrases[i][0]),repeat:i=>api.say(memory().said[i].text),keep:i=>{const [k,z]=phrases[i];schedule(add(k,z,4,'签售准备'),1);notify('已安排明天复练')},due:()=>run(pending().slice(0,10)),split:l=>window.ten.words(lessons[l][4],lessons[l][5]),media:()=>o.media(),schedule}
 return actions
}

