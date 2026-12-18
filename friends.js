import {lines39} from './moods39.js'
// Coordinates in the original reference, including the white sticker margin.
export const cuts=[
[1210,240,960,840,'0,24 6,4 32,11 38,22 49,0 64,7 68,22 77,12 95,4 100,27 97,40 87,49 98,67 93,83 76,96 49,100 22,96 8,83 3,66 14,48 3,39'],
[725,1035,1000,785,'0,26 10,12 38,18 43,5 52,0 61,5 66,18 91,12 98,18 99,36 92,54 100,59 100,81 91,82 84,94 65,100 30,100 14,94 8,82 2,81 2,57 9,54 1,42'],
[1820,960,910,840,'0,33 15,27 24,7 29,6 40,19 40,1 58,0 61,21 76,5 81,6 87,27 100,32 100,50 94,51 87,92 80,97 62,100 26,99 17,94 6,50 0,49'],
[201,1901,1092,688,'0,78 2,53 9,30 22,26 39,10 45,0 55,0 62,10 79,26 91,30 98,55 100,76 95,87 85,88 80,82 72,94 56,100 40,100 24,93 19,82 10,89 3,86'],
[1282,1930,1072,620,'0,74 11,25 19,16 25,17 38,5 53,1 68,5 78,17 84,14 91,23 100,62 100,85 93,92 87,87 83,79 74,92 59,99 41,100 27,93 16,78 9,89 3,87'],
[2354,1890,882,673,'0,21 6,11 12,2 21,0 29,6 29,17 43,14 58,14 68,17 71,5 79,0 90,4 100,19 100,32 92,41 87,42 91,56 90,77 82,91 66,98 48,100 27,97 15,91 8,79 6,61 9,42 0,35'],
[1065,2700,1420,740,'0,58 10,41 13,17 23,0 32,1 40,17 47,3 54,1 63,20 73,1 86,3 95,20 96,51 100,67 96,81 87,81 87,100 59,95 46,86 29,95 23,75 5,79']]
export const names34=['SIONI','KURI','BUBBLE NYANG','DAENGTRIEVER','RYONRYON','SAKUPANG']
export const colors=['#ffa947','#a099ba','#ff9463','#ffdf72','#acde4d','#fa95be']
export function sticker(i){
 let [x,y,w,h,p]=cuts[i]
 return '<span class="cut34" aria-hidden="true"><span style="width:'+100*w/Math.max(w,h)+'%;aspect-ratio:'+w+'/'+h+';background-size:'+344200/w+'% '+459000/h+'%;background-position:'+100*x/(3442-w)+'% '+100*y/(4590-h)+'%;clip-path:polygon('+p.split(' ').map(v=>v.replace(',','% ')+'%').join(',')+')"></span></span>'
}
export function stamp(g,img,i,x,y,size){
 let [a,b,w,h,path]=cuts[i],k=size/Math.max(w,h)
 g.save();g.translate(x-w*k/2,y-h*k/2);g.scale(k,k);g.beginPath()
 for(let v of path.split(' ')){let [u,t]=v.split(',');g.lineTo(w*u/100,h*t/100)}
 g.closePath();g.clip();g.drawImage(img,a,b,w,h,0,0,w,h);g.restore()
}
const traits=['稳稳地带你拆步骤','喜欢结伴，直球夸奖','安静，偶尔逗你一下','爱哼歌，也会照顾人','细心又有自己的节奏','好奇，常有奇妙的联想']
const lines=[
['한 문장씩 해 보자.','一句一句来吧。','먼저 짧게 나눠 보자.','先拆成短一点的部分吧。','좋아, 이 속도로 가자.','好，就按这个速度来。','오늘은 여기까지 해도 돼.','今天学到这里就可以了。'],
['내 옆자리 비워 뒀어!','我给你留了旁边的位置！','나랑 한 번 더 해 볼래?','要不要跟我再来一次？','역시 우리, 잘 맞네!','果然，我们真合拍！','내일도 같이 하자!','明天也一起吧！'],
['왔어? 나도 방금 왔어.','来啦？我也刚到。','모른 척해 줄게. 다시!','我假装没看见。再来！','오, 들켰네. 잘하는 거.','哦，被发现了。你很厉害这件事。','벌써 끝이야? 아쉽다.','已经结束了？有点舍不得。'],
['한 소절처럼 읽어 볼까?','像唱一句歌那样读读看？','숨을 고르고 천천히.','调整一下呼吸，慢慢来。','와, 박자가 딱 맞았어!','哇，节奏刚刚好！','오늘의 앙코르는 박수로!','今天就用掌声安可吧！'],
['오늘은 어떤 말이 기억에 남을까?','今天哪句话会留在记忆里呢？','어디가 달랐는지 같이 볼까?','一起看看哪里不一样吧？','이건 꼭 기억해 두자.','这句我们一定要记住。','오늘의 한 문장을 골라 볼래?','想挑一句今天最喜欢的话吗？'],
['단어에 색이 있다면 무슨 색일까?','如果单词有颜色，会是什么颜色？','이걸 그림으로 그리면 어떨까?','把它画下来会怎么样？','방금 별 하나 생겼어!','刚刚冒出了一颗星星！','오늘 배운 말로 꿈을 꿔 볼까?','今晚要不要用学过的话做梦？']]
const parses=['한 문장씩 · 每次一句｜해 보자 · 试试吧','내 옆자리 · 我旁边的座位｜비워 뒀어 · 提前留空了','왔어 · 来了｜나도 · 我也｜방금 · 刚才','한 소절처럼 · 像一段旋律｜읽어 볼까 · 试着读读吗','오늘은 · 今天｜어떤 말이 · 哪句话｜기억에 남을까 · 会记住呢','단어에 · 单词里｜색이 있다면 · 如果有颜色｜무슨 색일까 · 会是什么颜色']
const notes=[['차근차근','一步一步地'],['나란히','并排地'],['살짝','悄悄地'],['흥얼흥얼','轻轻哼唱的样子'],['꼼꼼히','细致地'],['문득','忽然']]
const all=[0,1,2,3,4,5]
export function rotation(d){
 let n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000),seed=Math.floor(n/6),a=all.slice()
 for(let j=5;j>0;j--){seed=(Math.imul(1664525,seed)+1013904223)>>>0;let k=(seed>>>8)%(j+1);[a[k],a[j]]=[a[j],a[k]]}
 return a[n%6]
}
export function friends({read,put,day,attempts,modal,esc,say,dollSay,space31,home,goal,secs,download,notifyUser,quiet}){
 const mode=()=>local('buddy34',-1),enabled=()=>mode()!==-3&&!quiet()&&local('pal100',0)!==3
 const active=(d=new Date)=>all.includes(mode())?mode():rotation(d)
 function local(k,f){try{return read(k,f)}catch{return f}}
 const log=()=>{let a=local('visits34',[]);return Array.isArray(a)?a.filter(r=>r&&all.includes(r.i)&&typeof r.d==='string'):[]}
 const today=()=>day(new Date)
 const pick=()=>mode()===-2?all:[active()]
 const group=a=>'<span class="crew34">'+a.map(sticker).join('')+'</span>'
 const phrase=(i,t)=>lines[i].slice(t*2,t*2+2)
 function visit(a){
 let rows=log(),date=today()
 let count=rows.length;for(let i of a)if(!rows.some(r=>r.d===date&&r.i===i))rows.unshift({d:date,i,t:Date.now()})
 if(rows.length!==count)try{put('visits34',rows.slice(0,2196))}catch{notifyUser('本机空间不足，来访未保存')}
 }
 function strip(room=false){
 if(!enabled())return room?'<button class="white wide" onclick="doll.panel(true)">WISHDOLL · 陪伴设置</button>':''
 let i=active(),a=pick(),[ko,zh]=phrase(i,secs()>=goal()*60?3:0)
 let bubble=local('bubble45',0)
 return `<div class="strip34"  style="--tint:${colors[i]}"><button onclick="doll.note(${i})" aria-label="听${names34[i]}的留言">${group(a)}<span><small>${a.length>1?'WISH FRIENDS':names34[i]}</small><strong lang="ko">${ko}</strong>${bubble===1?'':'<em>'+zh+'</em>'}</span></button><button onclick="doll.panel(${room})">换伙伴</button></div>`
 }
 function panel(room=false){
 let d=modal('WISH FRIENDS',`<div class="hub34"><p>选择每天陪你练习的伙伴</p><div class="six34">${all.map(i=>`<button data-mode="${i}" aria-pressed="${mode()===i}" style="--tint:${colors[i]}">${sticker(i)}<b>${names34[i]}</b><small>${traits[i]}</small></button>`).join('')}</div><div class="tabs34">${['每日轮换','全员','关闭陪伴'].map((s,k)=>`<button data-mode="${-1-k}" aria-pressed="${mode()===-1-k}">${s}</button>`).join('')}</div><label>首页留言<select id="bubbleMode45">${['韩中双语','先只看韩语'].map((s,j)=>'<option value="'+j+'" '+(local('bubble45',0)===j?'selected':'')+'>'+s+'</option>').join('')}</select></label><button class="soft wide" onclick="voiceRoom()">六只伙伴的声音 · 试听</button><button class="primary wide">来访记录与本周手账</button><small>角色台词为学习场景原创，灵感来自<a href="https://www.thefirsttimes.jp/column/0000452389/" target="_blank" rel="noopener">成员采访</a>。来访与偏好保存在本机。${quiet()?'空间静音中，自动互动已暂停。':''}</small></div>`)
 d.querySelector('#bubbleMode45').onchange=e=>{put('bubble45',+e.target.value);d.close();room?space31():home()}
 d.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{put('buddy34',+b.dataset.mode);if(+b.dataset.mode>=0)window.club35.selected(+b.dataset.mode);d.close();room?space31():home()})
 d.querySelector('.primary').onclick=()=>{d.close();journal()}
 }
 function note(i){
 i??=active();visit([i]);let t=secs()>=goal()*60?3:0,[ko,zh]=phrase(i,t),[w,m]=notes[i]
 if(local('pal100',0)===2)return dollSay(ko,i)
 const sessions=attempts().filter(r=>r.with35?.includes(i)),missed=new Set()
 let fixed=0
 for(let e of sessions){if(e.r===1)missed.add(e.i);else if(missed.delete(e.i))fixed++}
 const days=new Set(sessions.map(r=>r.day)).size
 let gift=days>=3&&fixed?'<details><summary>隐藏留言 · 一起把错题做对了</summary><p>一起练过 '+days+' 天，订正了 '+fixed+' 次。'+lines39[12][0]+' '+lines39[12][1]+'</p><button class="white" onclick="mood39('+i+',12)">听听看</button></details>':''
 let d=modal(names34[i],`<div class="letter34" style="--tint:${colors[i]}">${sticker(i)}<strong lang="ko">${ko}</strong><p>${zh}</p><button class="white">听留言</button>${t===0?'<details><summary>拆开读这句话</summary><p>'+parses[i]+'</p></details>':''}<details><summary>今天的小词 · ${w}</summary><p>${m}</p><button class="white">听这个词</button></details></div><button class="soft wide">本周学习手账</button>${gift}`)
 let [s,v,j]=d.querySelectorAll('.letter34 button,.soft.wide');if(local('pal100',0)===1){s.hidden=true;v.hidden=true}s.onclick=()=>dollSay(ko,i);v.onclick=()=>dollSay(w,i);j.onclick=()=>{d.close();journal(i)}
 }
 function guests(){
 if(!enabled())return ''
 let a=pick();visit(a)
 return '<div class="guests34">'+a.map(i=>`<button aria-label="${names34[i]} 来访" onclick="doll.note(${i})">${sticker(i)}</button>`).join('')+'</div>'
 }
 function feedback(ok,combo,id){
 if(!enabled())return ''
 let a=attempts(),i=mode()===-2?all[(a.length+5)%6]:active(),fixed=ok&&a.slice(0,-1).findLast(e=>e.i===id)?.r===1
 let five=combo>0&&combo%5===0
 let j=fixed?6:five?7:ok?Math.floor(Math.random()*2):4+Math.floor(Math.random()*2)
 const last=read('cool90',{})[i]
 if(last&&last.j===j&&Date.now()-last.t<600000){
  if(j===6||j===7)return ''
  j=j%2?j-1:j+1
 }
 put('cool90',{...read('cool90',{}),[i]:{j,t:Date.now()}})
 let [ko,zh]=lines39[j]
 if(!ok||five||fixed||combo===1)visit([i])
 return `<button type="button" onclick="mood39(${i},${j})" class="react34 ${ok?'yes34':'no34'}">${group(five?[i,(i+1)%6]:[i])}<span>${ko} <small>${zh} · 听一听</small></span></button>`
 }
 function end(){
 if(!enabled())return ''
 let a=secs()>=goal()*60?all:pick();visit(a)
 return '<button class="end34" onclick="doll.journal()">'+group(a)+'<span>'+phrase(active(),3)[0]+'<small>查看本周手账 ›</small></span></button>'
 }
 function mark(date){
 if(!enabled())return '✓'
 let i=log().find(r=>r.d===day(date))?.i
 return i==null?'✓':'<span class="stamp34">'+sticker(i)+'</span>'
 }
 async function journal(guest=active(),offset=0){
 let start=new Date();start.setDate(start.getDate()-(start.getDay()+6)%7+offset*7)
 let dates=Array.from({length:7},(_,i)=>{let d=new Date(start);d.setDate(d.getDate()+i);return day(d)})
 let rows=attempts(),week=rows.filter(e=>dates.includes(e.day)),visits=log().filter(r=>dates.includes(r.d)&&all.includes(r.i))
 let old=new Set(rows.filter(e=>e.t<new Date(start.getFullYear(),start.getMonth(),start.getDate()).getTime()).map(e=>e.i))
 let words=new Set(week.filter(e=>e.i>=1000&&e.i<6000&&!old.has(e.i)).map(e=>e.i)).size
 let rank=all.map(i=>visits.filter(r=>r.i===i).length),top=all.filter(i=>rank[i]&&rank[i]===Math.max(...rank)),seconds=week.reduce((n,e)=>n+(e.sec||0),0)
 let store=local('journal34',{})
 if(!store||typeof store!=='object'||Array.isArray(store))store={}
 let data=store[dates[0]]||{},title=dates[0]+' — '+dates[6]
 let d=modal('WISH DIARY',`<div class="diary34"><div class="row"><button class="white">上周</button><small>${title}</small><button class="white" ${offset?'':'disabled'}>下周</button></div><canvas width="960" height="1152" aria-label="本周学习手账"></canvas><small>拖动头像排版，点下方头像增减手账伙伴</small><div class="roll34">${all.map(i=>'<button aria-label="'+names34[i]+'">'+sticker(i)+'</button>').join('')}</div><input maxlength="38" aria-label="本周喜欢的一句话" placeholder="写下本周最喜欢的一句韩语"><button class="primary wide" disabled>保存手账 PNG</button><h3>来访记录 · ${visits.length}</h3>${visits.map(r=>'<div class="entry34">'+sticker(r.i)+'<span>'+names34[r.i]+' · '+esc(r.d)+'<small>'+notes[r.i].join('　')+'</small></span></div>').join('')||'<p>这周还没有来访记录。</p>'}</div>`)
 let c=d.querySelector('canvas'),g=c.getContext('2d'),input=d.querySelector('input'),save=d.querySelector('.primary'),toggles=[...d.querySelectorAll('.roll34 button')]
 d.querySelectorAll('.diary34 .row button').forEach((b,k)=>b.onclick=()=>{d.close();journal(guest,offset+(k?1:-1))})
 input.value=data.text||''
 let points=Array.isArray(data.points)&&data.points.length===6&&data.points.every((p,i)=>p?.i===i&&Number.isFinite(p.x)&&Number.isFinite(p.y))?data.points:all.map((i)=>({i,x:[150,480,810,150,480,810][i],y:[355,230,355,590,715,590][i],on:mode()===-2||i===guest||rank[i]>0}))
 let img=new Image();img.src='./dolls.jpg'
 try{await img.decode()}catch{return notifyUser('手账素材加载失败，请检查离线缓存')}
 function persist(){store[dates[0]]={text:input.value,points};try{put('journal34',store)}catch{notifyUser('本机空间不足，请直接保存图片')}}
 function draw(){
 g.fillStyle='#faf9f2';g.fillRect(0,0,960,1152)
 g.fillStyle='#e4eeda';g.fillRect(45,144,870,650)
 g.textAlign='center';g.fillStyle='#2c433d';g.font='italic bold 58px Georgia';g.fillText('Our Wish Diary',480,80)
 g.font='26px monospace';g.fillText(title,480,122)
 stamp(g,img,6,480,473,480)
 for(let p of points){toggles[p.i].setAttribute('aria-pressed',String(p.on));if(p.on){g.save();g.translate(p.x,p.y);g.rotate(p.i%2?.095:-.095);stamp(g,img,p.i,0,0,170);g.restore()}}
 g.font='bold 35px system-ui';g.fillText(Math.floor(seconds/60)+' 分 '+seconds%60+' 秒     /     '+week.length+' 次练习     /     '+words+' 个新词',480,868,866)
 g.font='27px system-ui';g.fillText(top.length?'陪伴天数最多 · '+top.map(i=>names34[i]).join(' + '):'WICHU   /   WISH FRIENDS',480,932,845)
 g.font='bold 39px system-ui';g.fillText(input.value||phrase(guest,3)[0],480,1035,846)
 g.font='22px monospace';g.fillText('WISH KOREAN     ✦     '+new Set(week.map(e=>e.day)).size+' / 7 DAYS',480,1112)
 }
 let drag
 const xy=e=>{let b=c.getBoundingClientRect();return [(e.clientX-b.left)*960/b.width,(e.clientY-b.top)*1152/b.height]}
 c.onpointerdown=e=>{let [x,y]=xy(e);drag=points.findLast(p=>p.on&&Math.hypot(x-p.x,y-p.y)<98);if(drag)c.setPointerCapture(e.pointerId)}
 c.onpointermove=e=>{if(!drag)return;let [x,y]=xy(e);drag.x=Math.min(862,Math.max(98,x));drag.y=Math.min(715,Math.max(230,y));draw()}
 c.onlostpointercapture=()=>{drag=null;persist()}
 toggles.forEach((b,i)=>b.onclick=()=>{points[i].on=!points[i].on;draw();persist()})
 input.oninput=()=>{draw();persist()};draw();save.disabled=false
 save.onclick=()=>c.toBlob(blob=>blob?download(blob,'Wish-'+dates[0]+'.png'):notifyUser('未能生成图片'))
 }
 function hint(i){
 if(!enabled())return ''
 const tips=['先看题型，再定每组的时间。','和我一起找出上次卡住的地方吧。','先听对方怎么说，再接一句试试。','把单词放进例句里，跟着节奏读一次。','第一遍抓主旨，第二遍留意句尾。','先写下脑海里冒出来的第一句话吧。']
 return '<button class="tip34" onclick="doll.note('+i+')">'+sticker(i)+'<span><small>'+names34[i]+'</small>'+tips[i]+'</span></button>'
 }
 function progress(pct){return enabled()?'<span class="stars34" aria-hidden="true">'+colors.map((c,k)=>'<span style="background:'+(pct>=Math.floor((k+1)*100/6)?c:'var(--sub)')+';opacity:'+(pct>=Math.floor((k+1)*100/6)?1:.18)+'"></span>').join('')+'</span>':''}
 return {enabled,active,pick,hint,progress,strip,guests,mark,feedback,end,panel,note,journal}
}
