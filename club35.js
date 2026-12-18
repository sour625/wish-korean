import {sticker,names34 as names} from './friends.js'
import {practicePage,reviewItems} from './practice36.js'
import {talk} from './talk35.js'
const six=[0,1,2,3,4,5]
export const pairs=six.flatMap(a=>six.slice(a+1).map(b=>[a,b]))
const scenes=[
['同一把伞','비가 오네. 우산 하나면 될까?','下雨了。一把伞够用吗？','응, 더 가까이 와!','嗯，再靠近些！','우산','雨伞','帽子'],
['藏起来的便签','내 메모 못 봤어?','看到我的便签了吗？','등에 붙어 있는데?','就在你背上呀。','등','背','手'],
['深夜录音室','마지막 부분만 다시 해 볼까?','再试试最后那部分？','좋아, 내가 먼저 부를게.','好，我先唱。','먼저','先','最后'],
['迷路的地图','어느 쪽으로 갈까?','往哪边走？','오른쪽으로 두 번 돌아.','向右转两次。','오른쪽','右边','左边'],
['口袋里的云','주머니에 뭐가 있어?','口袋里有什么？','구름이야. 만져 볼래?','云朵。想摸摸吗？','구름','云','月亮'],
['最后一口','한 입만 줘!','给我吃一口！','이미 다 먹었는데…','可是我已经吃完了……','이미','已经','还没'],
['和声练习','같이 노래할래?','一起唱歌吗？','네가 멜로디를 맡아 줘.','你来唱主旋律吧。','같이','一起','独自'],
['相机倒计时','내 옆에 서 줘!','站到我旁边来！','잠깐, 눈 감았어.','等等，我闭眼了。','옆','旁边','下面'],
['失踪的钥匙','열쇠를 어디에 뒀지?','我把钥匙放哪了？','혹시 냉장고 안에?','该不会在冰箱里吧？','열쇠','钥匙','钱包'],
['悄悄练习','한 번만 더 들려줘.','再唱一次给我听。','그럼 조금 작게 부를게.','那我小声点唱。','작게','小声地','响亮地'],
['站台上的风','기차가 아직 안 와.','火车还没来。','시간표를 다시 보자.','再看看时刻表吧。','기차','火车','飞机'],
['猫的语言','오늘은 말 안 할래.','我今天不想说话。','그럼 야옹 해 줘.','那就喵一声吧。','오늘','今天','明天'],
['耳机的一半','왼쪽이 잘 안 들려.','左边听不清。','내 이어폰을 써 봐.','试试我的耳机。','왼쪽','左边','右边'],
['会唱歌的面包','빵이 노래를 한다고?','你说面包会唱歌？','응, 아침마다 나를 깨워.','对，每天早上叫醒我。','아침마다','每天早上','每晚'],
['星星的名字','저 별 이름을 알아?','知道那颗星叫什么吗？','오늘부터 우리 이름으로 부르자!','今天起就用我们的名字叫它吧！','별','星星','花朵']]
const styles=['稳重细致，先给一个具体步骤','热情爱结伴，喜欢发起小挑战','话少，偶尔开个善意玩笑','温柔爱唱歌，会用节奏鼓励人','观察细致，喜欢发现小变化','好奇，常有奇妙的联想']
const gifts=['一起写的计划','双人挑战券','悄悄话','一段旋律','观察笔记','梦境明信片']
const letters=['做不完的那一点，明天我陪你一起。','我给你留了旁边的位置。明天也坐这里好不好？','嘘，今天这个小秘密只有我们知道。','把喜欢的那句话哼成歌吧，我来唱和声。','上次停下的地方也值得记住。我们慢慢走。','如果今天可以折起来，我想把它放进你的口袋。']
const levels=['初次见面','渐渐熟悉','学习搭子','熟悉的朋友','默契伙伴','长期陪伴']
const birthdays=['5-11','6-28','4-5','6-21','8-4','11-18']
export function memory(rows,i){
 let a=rows.filter(e=>Array.isArray(e.with35)&&e.with35.includes(i)),days=new Set(a.map(e=>e.day)).size
 let last=new Map(),bad=new Map(),hours=[0,0,0,0],combo=0,best=0
 for(let e of a){last.set(e.i,e);if(e.r===1)bad.set(e.i,(bad.get(e.i)||0)+1);hours[Math.floor(new Date(e.t).getHours()/6)]++;combo=e.r===3?combo+1:0;best=Math.max(best,combo)}
 let weak=reviewItems(rows,i).map(x=>x.i)
 return {days,best,period:['凌晨','上午','下午','晚上'][hours.indexOf(Math.max(...hours))],first:a[0]?.day,last:a.at(-1)?.i,sec:a.reduce((s,e)=>s+e.sec,0),level:[1,3,7,15,30].filter(n=>days>=n).length,weak,fixed:[...bad.keys()].filter(i=>last.get(i).r===3).length}
}
export function club(api){
 const {doll,read,put,show,esc,modal,day,attempts,run,named,addItem,say,notifyUser,profile}=api
 const $=s=>document.querySelector(s),date=()=>day(new Date()),index=()=>Math.floor(Date.now()/86400000)
 function get(k,def={}){try{let x=read(k,def);return x&&typeof x==='object'&&Array.isArray(x)===Array.isArray(def)?x:def}catch{return def}}
 function save(k,v){try{put(k,v);return true}catch{notifyUser('本机空间不足，请先备份。');return false}}
 const log=()=>get('club35'),write=patch=>save('club35',{...log(),...patch})
 const activityDates=[['2-28','WISH','소원을 빌다','许愿'],['6-26','Songbird','노래하다','唱歌'],['9-24','Steady','꾸준히','坚持不懈地'],['4-14','poppop','설레다','心动'],['9-1','COLOR','물들다','染上颜色']]
 const active=()=>doll.active(), chosen=()=>doll.enabled()?doll.pick():[]
 function record(e,i){if(!chosen().length)return;e.with35=six.includes(i)?[i]:chosen()}
 function selected(i){let m=log();if(!m['first'+i])write({['first'+i]:date()})}
 function invitation(){
 if(!chosen().length)return ''
 let i=active(),m=memory(attempts(),i),q=m.weak.slice(0,2)
 const rows=attempts().filter(e=>e.with35?.includes?.(i)),last=rows.at(-1)
 if(!q.length&&!last)return ''
 if(last&&Date.now()-last.t>72*3600000)return '<button class="invite35" onclick="club35.open('+i+')">'+names[i]+' · 오랜만이야!　好久不见，上次练了「'+esc(named(last.i))+'」。　›</button>'
 if(!q.length)return '<button class="invite35" onclick="club35.talk(['+i+','+(i+1)%6+'])">'+names[i]+' · '+(new Date().getHours()<12?'早上好，聊聊今天的计划？':'上次练了「'+esc(named(last.i))+'」，来聊两句？')+'　›</button>'
 return '<button class="invite35" onclick="club35.again('+i+')">'+names[i]+'　·　上次的「'+esc(named(q[0]))+'」再练一下？　›</button>'
 }
 function again(i){let q=memory(attempts(),i).weak.slice(0,2);if(q.length)api.study(q,i,0);else practice(i)}
 function nav(){return '<div class="quick35"><button onclick="club35.open()">WISH FRIENDS</button><button onclick="club35.talk()">WISH TALK</button><button onclick="club35.practice()">伙伴复习</button></div>'}
 function frame(title,body,back='club35.open()'){
 show(`<div class="club35"><header class="row"><button class="white" onclick="${back}">‹ 返回</button><h2>${title}</h2><button class="white" onclick="go(0)">首页</button></header>${body}</div>`)
 }
 function people(a){return a.map(sticker).join('')}
 function scene(n=index()%15){
 let [i,j]=pairs[n], [title,k,z,k2,z2,w,v,f]=scenes[n],clear=log()['scene'+n],swap=(n+index())%2
 frame('今日小剧场',`<div class="panel scene35"><small>WISH SHORTS　 /　${String(n+1).padStart(2,'0')}　${clear?'✓ 已读':''}</small><h2>${title}</h2>
 ${[[i,k,z],[j,k2,z2]].map(([a,b,c],r)=>`<div class="line35">${sticker(a)}<div><small>${names[a]}</small><button data-line="${r}">${b}　▷</button><details><summary>看翻译</summary>${c}</details></div></div>`).join('')}
 <h3>「${w}」是什么意思？</h3><div class="quick35">${(swap?[v,f]:[f,v]).map(x=>'<button data-opt>'+x+'</button>').join('')}</div><p role="status" id="result35"></p>
 <button class="white wide" id="word35">把这个词加入复习</button><button class="primary wide" onclick="club35.talk([${i},${j}])">加入两人的聊天</button></div><h3>双人故事 · ${pairs.filter((_,q)=>log()['scene'+q]).length} / 15</h3><div class="stories35">${pairs.map((a,t)=>`<button class="panel" onclick="club35.scene(${t})"><span>${people(a)}</span>${scenes[t][0]}${log()['scene'+t]?' ✓':''}</button>`).join('')}</div>`)
 document.querySelectorAll('[data-line]').forEach((b,r)=>b.onclick=()=>api.dollSay(r?k2:k,r?j:i))
 document.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{let ok=b.textContent===v;if(ok){write({['scene'+n]:date()});$('.stories35').previousElementSibling.textContent='双人故事 · '+pairs.filter((_,q)=>log()['scene'+q]).length+' / 15'};$('#result35').textContent=ok?'答对了 · '+w+' 是「'+v+'」':'再听听他们说的话试试。'})
 $('#word35').onclick=e=>{addItem(w,v,0,k+' '+k2);e.target.textContent='已加入 FSRS 复习'}
 }
 function calendar(){
 let d=new Date(),key=d.getMonth()+1+'-'+d.getDate(),b=birthdays.indexOf(key),p=profile(),days=new Set(attempts().map(e=>e.day)).size
 let item=activityDates.find(v=>v[0]===key);let a=[p.birth?'今天是你的生日':null,b>=0?names[b]+' 生日':null,item?item[1]+' 主题日':null,key==='2-21'?'NCT WISH 出道纪念日':null,...[100,365].filter(n=>days===n).map(n=>'一起学习 '+n+' 天')].filter(Boolean)
 return a.length?`<button class="event35" onclick="club35.letters()">${a.join(' · ')}　拆开六封信 ›</button>`:''
 }
 function mail(){
 let p=profile(),now=new Date(),key=now.getMonth()+1+'-'+now.getDate(),b=birthdays.indexOf(key),item=activityDates.find(v=>v[0]===key)
 let special=b>=0?'<h3>'+names[b]+' · 생일 축하해!</h3><p>大家悄悄把灯关了，一起倒数。</p><p>하나, 둘, 셋! 소원을 빌어 봐!　许个愿吧！</p>':key==='2-21'?'<h3>우리의 시작 · 一起出发的日子</h3><p>앞으로도 같이 걷자.　以后也一起走吧。</p>':''
 if(item)special+='<p>'+item[1]+' · '+item[2]+' / '+item[3]+'</p><button class="white wide" id="album35">领取主题词练习</button>'
 let d=modal(p.birth?'생일 축하해!':'WISH LETTERS',special+six.map(i=>`<article class="line35">${sticker(i)}<div><small>${names[i]}</small><p>${esc(p.name||'친구')}，${p.birth?['生日快乐！','今天想给你一个大大的拥抱！','偷偷给你许了个愿。','今天为你唱生日歌。','这一天我记住了。','生日蛋糕会做什么梦呢？'][i]:''}${letters[i]}</p></div></article>`).join('')+'<button class="primary wide">打开本周手账</button>')
 if(item)d.querySelector('#album35').onclick=e=>{addItem(item[2],item[3],0,item[1]);e.target.textContent='已加入复习'}
 d.querySelector('.primary').onclick=()=>{d.close();doll.journal()}
 }
 function year(y=new Date().getFullYear()){
 let a=attempts().filter(e=>new Date(e.t).getFullYear()===y)
 let d=modal(y+' · Our Year',`<h3>${new Set(a.map(e=>e.day)).size} 天 · ${Math.floor(a.reduce((n,e)=>n+e.sec,0)/60)} 分钟</h3><p>完成 ${a.length} 次作答 · 答对 ${a.filter(e=>e.r===3).length} 次</p>${six.map(i=>{let m=memory(a,i);return '<div class="line35">'+sticker(i)+'<div>'+names[i]+'<br><small>'+m.days+' 天 · 一起订正 '+m.fixed+' 题</small></div></div>'}).join('')}<small>按实际陪伴记录统计，从 3.5 版开始记录。</small><div class="quick35"><button>上一年</button><button ${y>=new Date().getFullYear()?'disabled':''}>下一年</button></div>`)
 d.querySelectorAll('.quick35 button').forEach((b,k)=>b.onclick=()=>{d.close();year(y+(k?1:-1))})
 }
 const ctx={...api,names,styles,six,frame,get,save,date,active,people,write,log,selected,open,practice}
 function practice(i=-1,t=0){practicePage(ctx,i,t)}
 function chat(a=[active()]){talk(ctx,a)}
 function open(i=active()){
 let a=attempts(),m=memory(a,i),r=log(),weak=m.weak.slice(0,2),n=index()%15,h=new Date().getHours(),slot=h<6||h>=22?0:h<11?1:h<14?2:h<18?3:4
 let activity=['悄悄地打起了瞌睡','刚睡醒，来打个招呼','正在讨论午饭吃什么','在窗边听歌','在整理今天的手账'][slot]
 let set=[...new Set([i,...pairs[n],(i+1)%6])].slice(0,3),p=profile()
 let first=r['first'+i]||m.first||get('visits34',[]).findLast(x=>x?.i===i)?.d
 let favorite=get('fav35',[]).find(v=>v?.i===i&&typeof v.ko==='string');let addr=esc(r['nick'+i]||p.name||'친구')
 let prefs=`<div class="roster35">${six.map(j=>`<button aria-pressed="${i===j}" onclick="club35.open(${j})">${sticker(j)}<small>${names[j]}</small></button>`).join('')}</div>`
 frame('Wish Friends',`${calendar()}<div class="stage35 t${slot} ${r.rain?'rain35':''}" id="room35"><small>${['NIGHT','MORNING','NOON','AFTERNOON','EVENING'][slot]}　 /　${activity}</small><button class="sky35" id="sky35">${r.rain?'放晴':'下雨'}</button>
 ${set.map((j,k)=>`<button class="pet35 pet${j}" aria-label="与 ${names[j]} 互动" style="left:${[50,16,84][k]}%;top:${k?58:45}%;width:${k?24:36}%" data-id="${j}">${sticker(j)}<span>${names[j]}</span></button>`).join('')}
 <div id="status35" role="status">${addr}，${['先挑一件简单的事吧。','要不要一起挑战新纪录？','……我在听。','一起哼两句吧。','今天想记住哪个词？','如果单词有味道呢？'][i]}</div></div>${prefs}
 <div class="quick35"><button id="pick35">${chosen().length===1&&i===active()?'正在陪伴':'选为伙伴'}</button><button onclick="club35.talk([${i}])">私聊</button><button onclick="club35.practice(${i})">一起复习</button></div>
 <div class="bar37"><small>轻点或长按头像，拖到另一只身边开启双人故事。</small><button class="soft" onclick="voiceRoom()">声音试听</button></div>
 <section class="panel mem35"><small>${names[i]}　 /　${levels[m.level]}</small><h3>${m.days} 天 · ${Math.floor(m.sec/60)} 分 ${m.sec%60} 秒</h3>
 ${p.birth?'<button class="soft wide" onclick="mood39('+i+',11)">생일 축하해! · 听生日祝福</button>':m.days&&Date.now()-a.findLast(e=>e.with35?.includes?.(i)).t>72*3600000?'<button class="soft wide" onclick="mood39('+i+',10)">오랜만이야! · 听久别问候</button>':slot===0?'<button class="white wide" onclick="mood39('+i+',3)">잘 자 · 听晚安</button>':''}
 <p>${first?'最早记录 '+esc(first)+'　':''}${m.days?'常在'+m.period+'学习 · 最高连对 '+m.best+' 题':'选为伙伴后，从下一次作答开始记录。'}</p>
 ${m.last!=null?'<p>上次一起练了「'+esc(named(m.last))+'」，已经一起订正 '+m.fixed+' 题。</p>':''}
 ${weak.length?'<button class="soft wide" id="weak35">再练 '+weak.length+' 题 · '+esc(named(weak[0]))+'</button>':''}
 <button class="primary wide" id="task35">${['今日两题计划','挑战连对 '+(m.best+1)+' 题','安静练习两分钟','开口跟读','回看易错点','联想小剧场'][i]}</button>
 ${favorite?'<p>收藏过的话 · '+esc(favorite.ko)+'</p>':''}
 <details><summary>回忆与礼物 · ${Number(r['gift'+i])||0} 份</summary>
 <p>${m.level?letters[i]:'一起学习一天，收到第一张留言。'}</p>
 <input maxlength="16" id="nick35" placeholder="这个伙伴怎么称呼你" value="${esc(r['nick'+i]||'')}">
 <button class="white wide" id="gift35">送给它 · ${gifts[i]}</button>
 <p>${m.level>=3?'专属信件 · '+letters[(i+2)%6]:''} ${m.level>=4?'双击头像听一句秘密留言。':''} ${m.level>=5?'三十天纪念信已解锁。':''}</p>
 ${m.level>=5?'<button class="soft wide" onclick="club35.letters()">读全员纪念信</button>':''}
 <small>共同学习 1、3、7、15、30 天解锁回忆，不连续也会累计。</small></details></section>
 <button class="story35" onclick="club35.scene()"><span>${people(pairs[n])}</span><span><small>今日小剧场　 /　双人组合</small><b>${scenes[n][0]}</b></span>›</button>
 <div class="quick35"><button onclick="club35.talk([0,1,2,3,4,5])">六人群聊</button><button onclick="doll.journal(${i})">回忆手账</button><button onclick="club35.year()">年度报告</button></div>
 <details class="panel"><summary>双人和三人聊天</summary><div class="stories35">${pairs.map((a,k)=>`<button class="panel" onclick="club35.talk([${a}])"><span>${people(a)}</span>${names[a[0]]} × ${names[a[1]]}</button>`).join('')}</div><button class="soft wide" onclick="club35.talk([${set}])">今天来访的三只一起聊</button></details>
 <button class="white wide" onclick="doll.panel(true)">轮换、全员与隐藏设置</button>`,'space31()')
 $('#sky35').onclick=()=>{write({rain:!r.rain});open(i)}
 $('#pick35').onclick=()=>{selected(i);save('buddy34',i);open(i);if(!doll.enabled())notifyUser('请在设置中关闭静音模式以恢复陪伴')}
 if($('#weak35'))$('#weak35').onclick=()=>api.study(weak,i,0)
 $('#task35').onclick=()=>[()=>api.start(2),()=>api.start(Math.min(24,m.best+1)),api.short,api.voice,()=>practice(i),()=>scene()][i]()
 $('#gift35').onclick=e=>{if(log()['sent'+i]===date())return notifyUser('今天的礼物已经收到啦');write({['sent'+i]:date(),['gift'+i]:(Number(r['gift'+i])||0)+1});e.target.textContent='已收到 · 고마워!';notifyUser(letters[i])}
 if($('#nick35'))$('#nick35').onchange=e=>write({['nick'+i]:e.target.value})
 gestures($('#room35'),i,m)
 }
 function gestures(root,i,m){
 let status=$('#status35'),timer,last=0,lastId=-1,count=0
 const pets=[...root.querySelectorAll('.pet35')]
 for(let b of pets){
 let id=+b.dataset.id,start,hold,moved
 const speak=()=>{let now=Date.now(),twice=lastId===id&&now-last<420;count=twice?count+1:1;last=now;lastId=id
 let word=count>2?['천천히!','나 여기 있어!','쉿…','하나 둘 셋!','잠깐만!','또? 또!'][id]:twice?['잘하고 있어.','우리 최고야!','비밀이야.','같이 부르자!','기억할게.','꿈에서 만나!'][id]:['같이 해 보자.','나도 할래!','응?','랄랄라!','잘 봐!','상상해 봐!'][id]
 status.textContent=names[id]+' · '+word
 if(doll.enabled()&&read('touch37',false)===true)api.dollSay(word,id)
 b.classList.remove('nod35');void b.offsetWidth;b.classList.add('nod35')}
 b.onclick=e=>{if(!e.detail)speak()}
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);let r=root.getBoundingClientRect();start=[e.clientX,e.clientY,r];moved=false;b.classList.add('held35');b.classList.remove('sleep35')
 hold=setTimeout(()=>{b.classList.add('blush35');status.textContent=letters[id]},480)}
 b.onpointermove=e=>{if(!start)return;let [x,y,r]=start;if(Math.hypot(e.clientX-x,e.clientY-y)<7&&!moved)return
 clearTimeout(hold);moved=true;b.style.left=Math.max(15,Math.min(85,(e.clientX-r.left)*100/r.width))+'%';b.style.top=Math.max(34,Math.min(64,(e.clientY-r.top)*100/r.height))+'%'}
 b.onlostpointercapture=e=>{if(!start)return;start=null;clearTimeout(hold);let long=b.classList.contains('blush35');b.classList.remove('held35','blush35')
 if(!moved){if(!long)speak();return}
 let near=pets.find(v=>v!==b&&Math.hypot(v.offsetLeft-b.offsetLeft,v.offsetTop-b.offsetTop)<root.offsetWidth*.18)
 if(near)scene(pairs.findIndex(a=>a.includes(id)&&a.includes(+near.dataset.id)))}
 b.oncontextmenu=e=>e.preventDefault()
 }
 root.onpointermove=e=>{let r=root.getBoundingClientRect();root.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*12+'deg')}
 function rest(){clearTimeout(timer);pets.forEach(b=>b.classList.remove('sleep35'));timer=setTimeout(()=>{if(root.isConnected)pets.forEach(b=>b.classList.add('sleep35'))},18000)}
 rest();root.onpointerdown=rest
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.matches('.calm30,.noMotion')){
 setTimeout(()=>{if(!root.isConnected||root.querySelector('.held35'))return
 for(let [k,b] of pets.entries())if(k)b.animate([{translate:'0px'},{translate:(k===1?'22%':'-22%')+' -8%'},{translate:'0px'}],{duration:1450,delay:k*130,easing:'ease-in-out'})
 },5200)
 }
 }
 function install(){
 let held,sx,sy
 document.addEventListener('pointerdown',e=>{
 let b=e.target.closest('.strip34 button:first-child')
 if(!b)return
 sx=e.clientX;sy=e.clientY
 held=setTimeout(()=>{b.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault()},{capture:true,once:true});doll.panel(!!b.closest('.ws31'))},550)
 })
 for(let k of ['pointerup','pointercancel','pointermove'])document.addEventListener(k,e=>{if(k!=='pointermove'||Math.hypot(e.clientX-sx,e.clientY-sy)>9)clearTimeout(held)},{passive:true})
 let pull
 document.addEventListener('touchstart',e=>{if(scrollY<=0&&document.body.classList.contains('home30')&&!e.target.closest('button,dialog,input,a,textarea')&&doll.enabled())pull=e.touches[0].clientY},{passive:true})
 document.addEventListener('touchmove',e=>{
 if(pull==null||scrollY>0)return
 let dy=e.touches[0].clientY-pull
 if(dy>16&&!$('.pull35'))document.body.insertAdjacentHTML('beforeend','<span class="pull35">'+sticker(active())+'</span>')
 if($('.pull35'))$('.pull35').style.transform='translateY('+Math.min(32,dy/2)+'px)'
 },{passive:true})
 for(let k of ['touchend','touchcancel'])document.addEventListener(k,e=>{
 if(pull!=null&&k==='touchend'&&e.changedTouches[0].clientY-pull>92&&scrollY<=0)api.home()
 pull=null;$('.pull35')?.remove()
 },{passive:true})
 document.addEventListener('focusin',e=>{
 if(!e.target.closest('.club35 input:not([type=file]):not([type=range]),.quiz textarea,.quiz input')||!doll.enabled())return
 let el=document.createElement('span');el.className='peek35';el.innerHTML=sticker(active());e.target.parentNode.append(el);setTimeout(()=>el.remove(),1250)
 })
 }
 return {install,invitation,again,open,scene,nav,talk:chat,practice,record,selected,year,letters:mail,calendar}
}
