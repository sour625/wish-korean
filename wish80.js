import {rows50,people} from './study50.js'
import {members} from './catalog47.js'
import {archive} from './archive47.js'
import {names34,sticker} from './friends.js'
import {trackPath} from './listen48.js'
import {part49} from './film49.js'
const shows=new Map(archive.map(x=>[x[0],x])), clips=new Map(rows50.map(x=>[x.key,x]))
const dayMs=86400000, stages=[
 ['机场','确认行李在哪里取','수하물은 어디서 찾아요?','수하물','行李'],
 ['酒店','请前台暂存行李','체크인 전에 짐을 맡겨도 될까요?','맡기다','寄存'],
 ['取票','找现场取票处','현장 수령은 어디서 하나요?','수령','领取'],
 ['交换小卡','礼貌地询问能否交换','혹시 이 포카랑 교환 가능할까요?','교환','交换'],
 ['签售','告诉对方你在学韩语','직접 얘기하고 싶어서 한국어를 배우고 있어요.','직접','亲自'],
 ['演唱会','询问座位所在区域','이 자리는 어느 구역이에요?','구역','区域'],
 ['Weverse','结束后写一句留言','오늘 공연 덕분에 정말 행복했어요. 푹 쉬어요!','덕분에','多亏了']]
const tones=['自然日常','可爱亲近','礼貌敬语','粉丝留言','我的语气']
const samples=[
 ['今天辛苦了','오늘도 고생했어.','오늘도 고생 많았어! 푹 쉬어~','오늘도 정말 고생 많으셨어요.','오늘 무대 최고였어! 푹 쉬어 ♡'],
 ['想你了','보고 싶어.','너무 보고 싶어 ㅠㅠ','많이 보고 싶었어요.','우리 위시 너무 보고 싶다 ㅠㅠ'],
 ['谢谢你','고마워.','진짜 고마워~','정말 감사합니다.','오늘도 행복하게 해 줘서 고마워!']]
const voices=['慢一点，先听你最熟悉的那句。','这次换我出题，准备好了吗？','嗯，听听这里停了多久。','跟我一起把这句说完吧。','刚刚那个词，你又遇到了！','今天想试试换个说法吗？']
export function first80(h){
 return h.filter(e=>e.r===3&&e.item?.sub60==='off'&&e.item.compare60===false&&clips.has(e.item.live50)).sort((a,b)=>a.t-b.t)[0]
}
export function plan80(h,now=Date.now()){
 const gap=h.length?Math.floor((now-h.at(-1).t)/dayMs):0,weak=h.slice(-6).filter(e=>e.r===1||e.hard60).length
 return {gap,weak,short:gap>=4||weak>=3}
}
export function wish80(api,opt){
const {attempts,read,put,esc:E,notify,page,lessons,define,say,ask,day,doll}=api,L=localStorage
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q))
const b=(t,a,c='white')=>`<button class="${c}" onclick="${a}">${t}</button>`
const card=(t,h)=>`<section class="panel"><h3>${t}</h3>${h}</section>`
const show=(t,h,back='eight.home()')=>page(t,'<div class="e80">'+h+'</div>',back)
const prefs=()=>read('prefs80',{}),set=(k,v)=>{put('prefs80',{...prefs(),[k]:v});paint()}
const pack=()=>read('trip80',{}),first=()=>first80(attempts())
const links=[['假如明天就要见到他们','trip()','七站情景练习'],['我的韩语人格','style()','一句话，五种语气'],['第一次听懂的那一天','memory()','原声纪念册'],['听力地图','map()','成员表达与回听'],['四级距离','topik()','分项诊断'],['每周小课','week()','跨课复习'],['安静陪伴','friends()','声音与偏好'],['设备与数据','system()','备份与连接']]
const order=()=>[...new Set([...(Array.isArray(prefs().order)?prefs().order:[]),...links.keys()])].filter(n=>Number.isInteger(n)&&links[n])
const visible=i=>!prefs()['hide'+i]
function tiles(full=false){return '<div class="tiles80">'+order().filter(i=>full||visible(i)).slice(0,full?8:3).map(i=>b('<strong>'+links[i][0]+'</strong><small>'+links[i][2]+'</small>','eight.'+links[i][1],'tile80')).join('')+'</div>'}
function strip(){
 const history=attempts(),p=plan80(history)
 const due=history.length>=6&&read('week80',{}).seed!==Math.floor(Date.now()/(7*dayMs))
 const gift=window.mart.surprise(history)
 const note=(gift?b('收下本周的 WISH 收藏礼物','mart.surprise(null,true)','soft wide'):'')+(due?b('本周跨课检测已准备好','eight.week()','white wide'):'')
 return '<section class="strip80"><div class="row"><h3>我的 WISH</h3>'+b('全部与偏好 ›','eight.home()','link')+'</div>'+(p.short?b(p.gap>=4?'欢迎回来，先复习三题':'休息一下，或只练三题','eight.easy()','soft wide'):'')+tiles()+note+'</section>'
}
function home(){
 show('我的 WISH',tiles(true)+card('今天想怎么学',b('考试周 · 三分钟','eight.easy()','soft')+b('拼读与发音','eight.letters()')+b('日常学习','seven.home()')+b('首页排序与显示','eight.layout()'))+card('学习偏好',switches([['calm','隐藏学习时钟、连续天数与结果比例'],['focus','专注模式 · 收起伙伴与装饰'],['auto','跟随时段调整环境色'],['still','减少动画'],['exam','未来七天每天三分钟']])),'go(0)')
}
function switches(items){return items.map(([key,t])=>`<label class="toggle80">${t}<input type="checkbox" onchange="eight.toggle('${key}',this.checked)" ${(key==='exam'?prefs().until>Date.now():key==='auto'?prefs().auto!==false:prefs()[key])?'checked':''}></label>`).join('')}
function layout(){show('首页快捷入口',card('显示前面三个已勾选的入口',order().map((i,n)=>'<div class="row">'+b(visible(i)?'✓':'＋','eight.hide('+i+')')+'<b>'+links[i][0]+'</b><div>'+(n?b('↑','eight.move('+n+',-1)'):'')+(n<7?b('↓','eight.move('+n+',1)'):'')+'</div></div>').join('')+b('调整其他学习模块','personalize()','soft wide')))}
function move(i,d){let a=order();a.splice(i+d,0,...a.splice(i,1));set('order',a);layout()}
function paint(){
 const p=prefs(),r=document.documentElement,h=new Date().getHours()
 r.dataset.light80=p.auto===false?'fixed':h<6||h>=21?'night':h>=17?'dusk':'day'
 for(const k of ['focus','calm','still','quiet'])r.classList.toggle(k+'80',!!p[k])
}
function easy(){const h=attempts();const q=[...new Set([...opt.due(),...h.slice().reverse().filter(e=>e.r===1).map(e=>e.i),...h.slice(-6).map(e=>e.i),0,1,2])];api.run(q.slice(0,3),3)}
function trip(i=0){
 const a=pack(),[t,z,s,w,g]=stages[i],level=api.grade(opt.lesson())
 show('假如明天就要见到他们',card('明天的行程','<div class="route80">'+stages.map(([v],k)=>b((a[k]?.done?'✓ ':'')+v,'eight.trip('+k+')',k===i?'soft':'white')).join('')+'</div>')+card(t+' · '+z,`<p>${level<2?'先说出关键词，再试着跟读。':level===2?'试着用礼貌语完成这次交流。':'先独立回答，再补充一句理由。'}</p><textarea id="talk80" lang="ko" placeholder="写下你想说的韩语">${E(a[i]?.text||'')}</textarea><details ${level===1?'open':''}><summary>关键词</summary>${E(w)} · ${g}</details><details><summary>参考回答</summary><p class="ko80">${s}</p>${b('听例句','eight.hear('+i+')')+b('跟读','eight.repeat('+i+')')+b('查关键词','eight.word('+i+')')}</details><button class="white" id="judge80">帮我润色</button><p id="answer80"></p>${i===4?b('进入限时签售','seven.sign()','soft wide'):''}<button class="primary wide" id="done80">${i===6?'查看我的行程手记':'我练好了，去下一站'}</button>`))
 const input=$('#talk80')
 input.oninput=()=>put('trip80',{...pack(),[i]:{text:input.value.slice(0,2000)}})
 $('#judge80').onclick=()=>{if(input.value.trim())api.ai($('#answer80'),'情境是'+t+'，目标是'+z+'。按韩语'+level+'级水平说明以下回答是否得体，给一句自然改写。'+input.value);else notify('请先写一句话')}
 $('#done80').onclick=()=>{if(!/[가-힣]/.test(input.value))return notify('先写下你会说的韩语，关键词也可以');put('trip80',{...pack(),[i]:{text:input.value.slice(0,2000),done:true}});if(i<6)return trip(i+1);summary()}
 swipe($('.e80'),d=>trip(Math.max(0,Math.min(6,i+d))))
}
function summary(){show('我的行程手记',stages.map(([v],i)=>card(v,'<p>'+E(pack()[i]?.text||'还没有练习')+'</p>'+b('再练','eight.trip('+i+')'))).join('')+b('继续表达练习','eight.style()','primary wide'))}
function style(){
 let p=read('tone80',{})
 show('我的韩语人格',card('你想怎么说？','<textarea id="input80" placeholder="输入中文，或选一条离线例句">'+E(p.text||'')+'</textarea>'+samples.map(([t],i)=>b(t,'eight.sample('+i+')')).join('')+'<label>平时的语气<select id="feel80">'+['简短克制','柔和亲近','礼貌自然','活泼俏皮'].map((s,i)=>'<option '+(i===p.i?'selected':'')+'>'+s+'</option>').join('')+'</select></label><label>我的习惯<input id="habit80" maxlength="180" placeholder="比如少用感叹号，不用叠词" value="'+E(p.habit||'')+'"></label><label class="toggle80">给 AI 参考最近三句收藏<input id="context80" type="checkbox"></label><small>离线例句可直接对照。自定义改写会向你设置的中转发送输入和语气偏好。</small><button class="primary wide" id="make80">生成五种表达</button><div id="text80"></div>'))
 const field=$('#input80'),feel=$('#feel80'),out=$('#text80')
 const update=()=>put('tone80',{text:field.value.slice(0,2000),i:feel.selectedIndex,habit:$('#habit80').value})
 field.oninput=feel.onchange=$('#habit80').oninput=update
 $('#make80').onclick=async e=>{
 update();const text=field.value.trim(),v=samples.find(x=>x[0]===text),btn=e.currentTarget
 if(!text)return notify('先写下中文')
 if(v&&!$('#habit80').value.trim()&&!$('#context80').checked)return render([...v.slice(1).map((k,i)=>[k,['熟人间使用半语','延长尾音或符号表达亲近','使用敬语或正式结尾','带有粉丝互动语境'][i]]),[v[[1,2,3,4][feel.selectedIndex]],'根据你偏好的「'+feel.value+'」选择']])
 btn.disabled=true;out.textContent='正在整理表达…'
 try{
 const examples=$('#context80').checked?read('personal70',[]).filter(x=>!x.deleted&&x.kind==='expression').slice(0,3).map(x=>x.text.slice(0,120)):[]
 const r=await ask('把输入翻成自然韩语，按'+tones.join('、')+'给五版。最后一版参考偏好。只返回 JSON 二维数组，每项为韩语和中文语气说明。'+JSON.stringify({text,feel:feel.value,habit:$('#habit80').value,examples}))
 const a=JSON.parse(r.slice(r.indexOf('['),r.lastIndexOf(']')+1))
 if(!Array.isArray(a)||a.length!==5||!a.every(t=>Array.isArray(t)&&typeof t[0]==='string'&&typeof t[1]==='string'))throw Error('格式不完整，请重试')
 render(a);opt.collect(a.map(t=>t[0]).join(' '))
 }catch(err){out.textContent=err.message+' · 已保留输入'}finally{btn.disabled=false}
 }
 function render(a){out.replaceChildren();a.forEach(([s,z],i)=>{const el=document.createElement('section');el.innerHTML='<h4>'+tones[i]+'</h4><p class="ko80">'+E(s)+'</p><small>'+E(z)+'</small><button class="white">听</button> <button class="soft">喜欢这句</button>';el.querySelector('button').onclick=()=>say(s);el.lastChild.onclick=()=>{opt.save(s,z,tones[i]);put('tone80',{...read('tone80',{}),i:[0,3,2,1,feel.selectedIndex][i]});el.lastChild.disabled=true;el.lastChild.textContent='已收藏，偏好已记住'};out.append(el)})}
}

const who=r=>members(shows.get(r.id)).map(i=>people[i]).join(' · ')||'成员待确认'
function memory(key){
 const h=attempts(),f=first80(h),log=h.filter(e=>e.r===3&&e.item?.sub60==='off'&&e.item.compare60===false&&clips.has(e.item.live50)),list=[...new Map(log.slice().reverse().map(e=>[e.item.live50,e])).values()].reverse()
 const entry=list.find(e=>e.item.live50===key)||f
 if(!entry)return show('第一次听懂的那一天',card('还在等你的第一段原声','<p>打开精听，保持盲听，不打开字幕、词表或听写对照。播放后选择「听懂了」，这里会记录你的第一次独立听懂。</p>'+b('去听一段','eight.blind()','primary wide')+b('选择成员','eight.map()','white wide')))
 const r=clips.get(entry.item.live50),date=new Date(entry.t),days=Math.max(1,Math.round((new Date(entry.t).setHours(0,0,0,0)-new Date(h[0].t).setHours(0,0,0,0))/dayMs)+1),text=entry.item.ko||r.ko
 show('第一次听懂的那一天',`<article class="paper80"><small>WISH　/　${date.toLocaleDateString('zh-CN')}　 ·　第 ${days} 天</small><h2>${entry.id===f.id?'第一次听懂了':'我听懂了'}</h2><b>${E(who(r))}</b><p class="ko80">${E(text)}</p><small>${E(shows.get(r.id)[1])} 直播 · 无字幕自评 · 字幕仅供对照</small><audio controls preload="none" src="${trackPath(r.key)}"></audio>${b('回到原片','wish50.open('+r.n+')','soft')} <button class="white" id="image80">保存纪念卡</button></article>`+card('听懂过的原声','<select id="log80">'+list.map((e,i)=>'<option value="'+i+'" '+(entry===e?'selected':'')+'>'+new Date(e.t).toLocaleDateString()+' · '+E(who(clips.get(e.item.live50)))+'</option>').join('')+'</select>'+b('再来一段','eight.blind()','primary wide')))
 $('#log80').onchange=e=>memory(list[e.target.value].item.live50)
 $('#image80').onclick=()=>{
 const c=document.createElement('canvas'),g=c.getContext('2d');c.width=1080;g.font='44px sans-serif'
 let lines=[''];for(const ch of text){if(ch==='\n'||g.measureText(lines.at(-1)+ch).width>880)lines.push('');if(ch!=='\n')lines[lines.length-1]+=ch}
 c.height=Math.max(1120,730+lines.length*74);const bg=g.createLinearGradient(0,0,780,c.height);bg.addColorStop(0,'#edfbc5');bg.addColorStop(1,'#cfeaff');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height)
 g.fillStyle='#ffffffba';g.fillRect(44,44,992,c.height-88);g.fillStyle='#233c35'
 const line=(s,y,n)=>{g.font=n+'px sans-serif';g.fillText(s,102,y,870)}
 line('WISH  /  '+date.toLocaleDateString('zh-CN'),170,33);line(entry.id===f.id?'第一次听懂了':'我听懂了',315,75);line(who(r)+'   ·   第 '+days+' 天',410,38);lines.forEach((s,i)=>line(s,558+74*i,44));line('WISH KOREAN     /     '+shows.get(r.id)[1]+' LIVE     /     无字幕自评',c.height-112,28)
 const a=document.createElement('a');a.download='Wish-'+entry.t+'.png';a.href=c.toDataURL();a.click()
 }
}
function blind(i=-1){
 const past=new Set(attempts().map(e=>e.item?.live50)),list=rows50.filter(r=>r.ko&&r.seconds>=2&&(i===-1||solo(r)===i)&&!window.seven.caution(r.key).length)
 const pool=list.filter(r=>!past.has(r.key)),a=pool.length?pool:list
 if(!a.length)return notify('没有匹配片段')
 window.wish50.open(a[Math.floor(Math.random()*a.length)].n)
}
const solo=r=>{let m=members(shows.get(r.id));return m.length===1?m[0]:-1}
function map(i=0){
 const h=attempts().filter(e=>clips.has(e.item?.live50)),past=new Map(h.map(e=>[e.item.live50,e])),segments=rows50.filter(r=>solo(r)===i),freq=new Map()
 for(const r of segments)for(const w of new Set(r.ko.match(/[가-힣]+/g)||[])){if(w.length>1&&!/直播转写存疑|结合原句推定/.test(opt.forms[w]?.[2]))freq.set(w,(freq.get(w)||0)+1)}
 const words=[...freq].sort((a,b)=>b[1]-a[1]).slice(0,12)
 const saved=segments.filter(r=>past.has(r.key)),retry=saved.filter(r=>past.get(r.key).r===1).sort((a,b)=>past.get(a.key).t-past.get(b.key).t)
 const src=new Set(rows50.map(r=>r.id)),film=new Set(rows50.filter(r=>part49(r.key)).map(r=>r.id))
 show('听力地图',card('单人直播 · 最近一次自评',people.map((v,k)=>{
 let a=rows50.filter(r=>solo(r)===k&&past.has(r.key)),n=a.filter(r=>past.get(r.key).r===3).length
 return b('<b>'+v+'</b><progress value="'+n+'" max="'+(a.length||1)+'"></progress><small>'+(a.length?n+' / '+a.length:'未练')+'</small>','eight.map('+k+')','map80 '+(i===k?'soft':'white'))
 }).join('')+'<p>分母为练过的不同片段。多人场次不推断发言人。</p>')+card(people[i]+' · 常听到的说法','<small>按出现过的片段数排列，点击对照六人的用法。</small><p>'+words.map(([w,n],j)=>'<button class="white phrase80" data-k="'+j+'">'+w+' · '+n+'</button>').join('')+'</p>'+b('无字幕挑战','eight.blind('+i+')','primary wide')+b('听懂纪念册','eight.memory()','soft wide'))+card('再听一次',retry.slice(0,5).map(r=>b(Math.floor((Date.now()-past.get(r.key).t)/dayMs)+' 天前没有听懂 · '+r.seconds+' 秒','wish50.open('+r.n+')','white wide')).join('')||'暂时没有待回听的片段')+card('当前目录','<p>'+archive.length+' 场中，'+src.size+' 场有站内片段，其中 '+film.size+' 场有视频。剩余场次请查看官方入口。仅统计当前目录，未判断你的观看权限。</p>'+b('按场次查看','realLive.open()')+b('核音工作台','seven.audit()')))
 all('.phrase80').forEach(el=>el.onclick=()=>window.seven.live(words[el.dataset.k][0]))
}
function letters(){
 const a=['ㄱ → 가 → 가방','ㄴ → 나 → 나무','ㄷ → 다 → 다리','ㄹ → 라 → 라디오','ㅁ → 마 → 마음','ㅂ → 바 → 바다','ㅅ → 사 → 사람','ㅇ → 아 → 아이','ㅈ → 자 → 자리','ㅊ → 차 → 차','ㅋ → 카 → 카메라','ㅌ → 타 → 타다','ㅍ → 파 → 파도','ㅎ → 하 → 하루']
 show('从字母到句子',card('先认字母，再拼音节',b('全部元音、辅音与收音','abc()','primary wide')+b('拼读实验室','lab()','soft wide')+b('变音与连读','seven.sounds()','white wide'))+card('跟读 · ㅏ 与基本辅音',a.map(t=>'<button class="white wide spell80">'+t+'</button>').join('')))
 all('.spell80').forEach(x=>x.onclick=()=>say(x.textContent.split(' → ').slice(1).join('. ')))
}
function topik(){
 const h=attempts().filter(e=>e.item?.ref40?.[1]===4||e.item?.ref40?.[0]===6),target=read('target70',{}),days=target.date?Math.max(1,Math.ceil((new Date(target.date+'T23:59:59')-Date.now())/dayMs)):0
 let remain=0
 const parts=['词汇','语法','听力','阅读','对话','易混词','写作'].map((s,k)=>{
 const a=[...new Map(h.filter(e=>e.item.ref40[0]===k).map(e=>[e.i,e])).values()].sort((a,b)=>a.t-b.t).slice(-20),n=a.filter(e=>e.r===3&&!e.hard60).length
 const gap=k===6?Math.max(0,4-a.length):Math.max(0,16-n,20-a.length)
 remain+=gap*(k===6?20:2)
 return b('<b>'+s+'</b><progress max="'+(k===6?4:20)+'" value="'+(k===6?a.length:n)+'"></progress><small>'+(k===6?a.length+' 篇':n+' / '+a.length)+'</small>','study40.daily(4,8,'+k+')','white map80')
 }).join('')
 show('距离 TOPIK 四级还有多远',card('四级自测 · 下一轮目标',parts+'<p>每项取最近 20 道不同题，目标至少做满 20 道并独立答对 16 道。三、四级共用写作，目标为 4 篇有评分记录的练习。</p>')+card('建议补练量','<h2>'+remain+' 分钟</h2><p>客观题每道预留 2 分钟，写作每篇 20 分钟。'+(days?'距计划日期 '+days+' 天，建议每天约 '+Math.ceil(remain/days)+' 分钟。':'按每天 15 分钟，约需 '+Math.ceil(remain/15)+' 天。')+'这是完成下一轮练习的估算，不能预测考试成绩。</p>'+b('调整日期','seven.exam()')+b('模拟考试与分项报告','exam()','soft wide')+b('练习长文写作','study40.writes()','white wide')))
}
function week(){
 const h=attempts(),a=[...new Set(h.filter(e=>e.i>=0&&e.i<384).map(e=>e.i>>3))],weak=new Map()
 for(const e of h)if(e.i>=0&&e.i<384)weak.set(e.i,Math.max(0,(weak.get(e.i)||0)+(e.r===1?2:e.hard60?1:-1)))
 const ids=[...weak].filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),list=[...new Set([...ids.map(i=>i>>3),...a.reverse(),opt.lesson()])].slice(0,6)
 const seed=Math.floor(Date.now()/(7*dayMs))
 const q=list.map((l,k)=>ids.find(i=>(i>>3)===l)??l*8+(seed+k)%8)
 show('本周小课',card('跨章节检测','<p>优先回顾仍会出错的内容，再从学过的章节轮换抽题。</p>'+b('开始 · '+q.length+' 题','eight.runWeek()','primary wide'))+list.map(l=>{const x=lessons[l],pre=lessons.slice(0,l).findLastIndex(v=>v[6]&&x[4].includes(v[6])&&x[6]!==v[6])
 return card(x[0]+' · '+E(x[6]),'<p>'+E(x[7])+'</p><b>'+E(x[4])+'</b><p>'+E(x[8])+'</p>'+b('听例句','growth.sound('+l+')')+b('练习','growth.teach('+l+')','soft')+(pre>=0?b('复习句中出现的 '+E(lessons[pre][6]),'growth.teach('+pre+')','white wide'):''))
 }).join(''))
 actions.runWeek=()=>{put('week80',{seed,q});api.run(q)}
}

function friends(){
 const h=attempts(),d=new Date(),days=new Set(h.map(e=>e.day)),firstDay=h[0]&&new Date(h[0].t),anniversary=firstDay&&firstDay.getFullYear()<d.getFullYear()&&firstDay.getMonth()===d.getMonth()&&firstDay.getDate()===d.getDate()
 const special=opt.birthday()?'生日快乐！今天试着用韩语许个愿吧。':anniversary?'又一起学了一年，想回听第一段原声吗？':d.getMonth()===1&&d.getDate()===21?'今天是 WISH 出道纪念日，一起听首歌吧。':'今天想听谁说话？'
 const missed=h.filter(e=>e.r===1&&e.i<384).at(-1),firstWrite=h.find(e=>e.item?.ref40?.[0]===6),history=read('personal70',[]).filter(x=>!x.deleted&&x.kind==='journal').sort((a,b)=>a.t-b.t)
 show('一起学习',card(special,switches([['quiet','安静陪伴 · 隐藏主动反馈，保留手动试听']])+b('配音试听、音量与语速','voiceRoom()','soft wide')+b('两只一起聊','seven.pals()','white wide'))+card('主动出现的频率',voices.map((v,i)=>'<div class="friend80">'+sticker(i)+'<div><b>'+names34[i]+'</b><small>'+v+'</small></div><select aria-label="'+names34[i]+'" data-pal80="'+i+'">'+['经常','偶尔','只在我点开时'].map((t,j)=>'<option '+(j===prefs()['freq'+i]?'selected':'')+'>'+t+'</option>').join('')+'</select></div>').join(''))+card('一起走过的日子','<p>累计学习 '+days.size+' 天。休息不清零。</p>'+(missed?b('上次卡住的课 · '+E(lessons[missed.i>>3][0]),'growth.teach('+(missed.i>>3)+')','soft wide'):'')+(firstWrite?'<p>第一次评阅作文 · '+E(firstWrite.day)+'</p>':'')+(history.length?'<p>第一篇日记 · '+new Date(history[0].t).toLocaleDateString()+'</p>':'')+b('回听原声','eight.memory()')+b('查看纪念册','wish50.shelf()')))
 all('[data-pal80]').forEach(el=>el.onchange=()=>set('freq'+el.dataset.pal80,el.selectedIndex))
}
function allow(i,n){const v=prefs();return !v.quiet&&!v.focus&&v['freq'+i]!==2&&(v['freq'+i]!==1||n%4===0)}
function system(){
 show('设备与数据',card('Wish Korean 8.0','<p>新增行程对话、个人语气和原声纪念卡。更新了五只伙伴的合成音频。</p><p id="health80"></p>'+b('完整性检查与修复','care60.audit()','soft wide')+b('同步与缓存','seven.system()','white wide')+b('备份与历史恢复','go(4)','white wide')+'<button class="white wide" id="backup80">立即创建还原点</button>')+card('AI 中转配置','<small>配置单独保存在本机。密钥仅存于当前会话，切换配置会更换密钥。请求失败不会自动发给其他服务。</small><div id="profiles80"></div><input id="name80" placeholder="配置名" maxlength="32"><input id="url80" placeholder="HTTPS 基址"><input id="model80" placeholder="模型名"><input id="secret80" type="password" autocomplete="off" placeholder="会话密钥"><button class="primary wide" id="use80">保存并使用</button><p id="connection80"></p>'))
 const o=$('#health80')
 o.textContent=[navigator.onLine?'联网':'离线',navigator.serviceWorker?.controller?'离线服务已接管':'离线服务尚未接管',L.sync?'私网已配置':'本机模式'].join(' · ')
 if(L.backupError80)o.textContent+=' · '+L.backupError80
 navigator.storage?.estimate?.().then(s=>{if(s.usage)o.textContent+=' · 已用 '+Math.round(s.usage/1048576)+' MB'}).catch(()=>{})
 $('#backup80').onclick=async()=>{try{await opt.checkpoint('手动 · 8.0');notify('已备份')}catch{notify('备份未完成，请检查存储空间')}}
 const list=read('connections80',[]),name=$('#name80'),url=$('#url80'),model=$('#model80'),secret=$('#secret80'),out=$('#connection80')
 function load(p){name.value=p.name;url.value=p.url;model.value=p.model;secret.value=sessionStorage['key80_'+p.id]||''}
 function draw(){
 const group=$('#profiles80');group.replaceChildren()
 for(const p of list){
 const el=document.createElement('button');el.textContent=p.name+' · '+p.model;el.className='white';el.onclick=()=>load(p)
 const remove=document.createElement('button');remove.className='white';remove.textContent='删除';remove.onclick=()=>{if(!confirm('删除这组本机配置？'))return;delete sessionStorage['key80_'+p.id];if(L.api===p.url&&L.model===p.model){delete L.api;delete L.model;delete sessionStorage.key}list.splice(list.indexOf(p),1);put('connections80',list);draw()}
 group.append(el,remove)
 }
 }
 draw();url.value=L.api||'';model.value=L.model||''
 const current=list.find(x=>x.url===L.api&&x.model===L.model);if(current)load(current)
 url.oninput=()=>secret.value=''
 $('#use80').onclick=()=>{
 let u;try{u=new URL(url.value.trim())}catch{}
 if(!u||u.protocol!=='https:'||u.username||u.password||u.hash||u.search||!model.value.trim()||!name.value.trim()||!secret.value.trim())return out.textContent='请完整填写名称、HTTPS 基址、模型和密钥。'
 const p={name:name.value.trim(),url:u.href.replace(/\/$/,''),model:model.value.trim(),id:crypto.randomUUID()}
 const i=list.findIndex(x=>x.name===p.name)
 if(i>=0){delete sessionStorage['key80_'+list[i].id];list.splice(i,1)}
 list.push(p);put('connections80',list)
 if(L.api!==p.url){delete L.vision20;delete L.word20;delete L.alt70}
 L.api=p.url;L.model=p.model;sessionStorage.key=sessionStorage['key80_'+p.id]=secret.value.trim()
 out.textContent='正在使用 '+p.name+' · '+u.host;draw()
 }
}
function swipe(el,fn){
 if(!el)return
 let start
 el.addEventListener('touchstart',e=>{start=e.touches.length===1&&!e.target.closest('input,textarea,button,a,select,video,audio,.route80')?e.touches[0]:null},{passive:true})
 el.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;start=null;if(Math.abs(dx)>78&&Math.abs(dx)>2*Math.abs(dy))fn(dx<0?1:-1)},{passive:true})
}
function attachLesson(l,k){
 const aside=$('.class45 aside:last-child')
 if(!aside)return
 const [guide,peer]=guides[l],y=lessons[+peer],box=document.createElement('details')
 box.innerHTML='<summary>接续与易错点</summary><p>'+E(guide)+'</p><b>对照 · '+E(y[6])+'</b><p class="ko80">'+E(y[4])+'</p><small>'+E(y[5])+'</small><p>'+E(y[7])+'</p>'+b('听对照句','growth.sound('+peer+')')+b('回看相关课','growth.teach('+peer+')')
 aside.append(box)
 if(aside.querySelector('textarea'))return swipe($('.class45 section'),d=>window.growth.teach(l,Math.max(0,Math.min(5,k+d))))
 const text=document.createElement('textarea');text.placeholder='我的笔记 · 自动保存在本机';text.value=read('notes80',{})[l]||'';text.maxLength=3000
 text.oninput=()=>put('notes80',{...read('notes80',{}),[l]:text.value})
 aside.append(text)
 swipe($('.class45 section'),d=>window.growth.teach(l,Math.max(0,Math.min(5,k+d))))
}
function quality(key){
 const s=read('quality80',{})[key]||[]
 return ['背景音乐','人声重叠','转写存疑'].map((t,i)=>'<label><input type="checkbox" data-quality="'+i+'" '+(s.includes(i)?'checked':'')+'>'+t+'</label>').join('')
}
function attachLive(key,inside,step,mark){
 const target=$('#controls48');if(!target)return
 $('#qa80')?.remove()
 const el=document.createElement('details');el.id='qa80';el.innerHTML='<summary>声音质量与读音对照</summary>'+quality(key)+'<p>这些标注仅保存在本机。</p><div></div>'
 el.querySelectorAll('input').forEach(x=>x.onchange=()=>put('quality80',{...read('quality80',{}),[key]:all('#qa80 input:checked').map(t=>+t.dataset.quality)}))
 el.ontoggle=()=>{if(el.open){mark();const data=clips.get(key)?.ko||'';const pairs=[['국물','궁물'],['같이','가치'],['학교','학꾜'],['좋아요','조아요'],['좋다','조타'],['음악을','으마글'],['신라','실라'],['저는 무엇을','전 뭘']].filter(([a])=>data.includes(a))
 el.querySelector('div').textContent=pairs.length?pairs.map(p=>p.join(' → ')).join(' · '):'这段还没有核对过的读音标注。'}}
 target.append(el)
 const box=$('#sub48')
 if(box&&!inside&&!box.dataset.swipe){box.dataset.swipe='1';swipe(box,step)}
}
function mini(){
 let timer
 const clear=()=>clearTimeout(timer)
 document.addEventListener('pointerdown',e=>{
 clear();const t=e.target.closest('main [lang=ko],main .ko,main .ko80,main #sub48 p')
 if(!t||e.target.closest('textarea,input,button,select'))return
 let r=document.caretPositionFromPoint?.(e.clientX,e.clientY),node=r?.offsetNode,pos=r?.offset
 if(!node){r=document.caretRangeFromPoint?.(e.clientX,e.clientY);node=r?.startContainer;pos=r?.startOffset}
 if(node?.nodeType!==3)return
 const w=[...node.data.matchAll(/[가-힣]+/g)].find(m=>pos>=m.index&&pos<m.index+m[0].length)?.[0]
 if(w&&!t.matches('[lang=ko],.ko90,.prompt,.keyanswer'))timer=setTimeout(()=>{if(t.isConnected)define(w,true,t.textContent)},520)
 })
 for(const type of ['pointermove','pointercancel','pointerup','scroll'])document.addEventListener(type,clear,{passive:true})
}
paint();mini()
const actions={home,strip,layout,move,trip,style,sample:i=>{$('#input80').value=samples[i][0];$('#input80').oninput();$('#make80').click()},summary,hear:i=>say(stages[i][2]),repeat:i=>opt.repeat(stages[i][2]),word:i=>define(stages[i][3]),map,memory,first,blind,letters,topik,week,friends,system,allow,attachLesson,attachLive,easy,paint,hide:i=>{set('hide'+i,visible(i));layout()},toggle:(k,v)=>k==='exam'?set('until',v?Date.now()+7*dayMs:0):set(k,v)}
return actions
}


const guides=[["名词有收音接 이에요，无收音接 예요。否定另用 아니에요。", "1"], ["别把 예요 写成 에요。人名后带昵称后缀时，要按整个名词的末音节判断。", "0"], ["宾语有收音用 을，无收音用 를。口语可省略，考试先找谓语支配的对象。", "0"], ["에서 标记动作发生地或出发点，에 标记存在位置或目的地。", "5"], ["表工具或方向时，有收音用 으로，无收音或 ㄹ 收音用 로。", "5"], ["表示具体时刻、目的地、存在位置。今天、明天单独作时间状语时通常不加。", "3"], ["词干末元音 ㅏ、ㅗ 常接 았，其余接 었，하다 变 했。注意缩合。", "10"], ["接动词词干，陈述自己的愿望。客观描述别人的愿望常换成 고 싶어 하다。", "11"], ["动词接 아도 或 어도 表许可，不能与表示义务的 아야 或 어야 混用。", "46"], ["这里用 아서 或 어서 表顺序或原因。后接命令、提议表达理由时可优先考虑 으니까。", "43"], ["动词接将来定语形再加 거예요。多表达计划或推测，与当场向人承诺不同。", "32"], ["有收音接 으려고，无收音或 ㄹ 收音接 려고。强调打算。", "7"], ["动词后接将来定语形再加 수 있다，수 前后分写。否定换 없다。", "10"], ["假设条件，有收音用 으면，无收音或 ㄹ 收音用 면。", "27"], ["表达同时做两件事，主语通常相同。듣다 接元音时 ㄷ 变 ㄹ。", "42"], ["经历用过去定语形加 적이 있다。只叙述某次具体事件可用一般过去时。", "6"], ["动词接 는 바람에，常带意外或不如意的后果。中性原因可换别的因果表达。", "9"], ["习惯性动作修饰名词，动词现在定语形用 는，ㄹ 收音先脱落。", "21"], ["名词后接 에 비해，引入比较基准。注意看清谁比谁高或低。", "28"], ["转述消息要区分词类，动作动词、形容词和名词的现在时引用形式不同。", "17"], ["아 或 어 加 두다 表示提前做并保留结果。해 뒀어요 是缩略形式。", "44"], ["动词加 는 것 将动作名词化，作主语接 이。口语可缩为 게。", "17"], ["动词接 기 위해，名词接 을 或 를 再加 위해。前后目的要合理。", "11"], ["看定语形判断推测的时间。过去动作、现在动作、未来动作要分开。", "10"], ["名词接 에 따르면 交代信息来源，后句常为转述。注意与随条件变化区分。", "29"], ["动词现在时用 는데도，形容词用 은데도 或 ㄴ데도，表示出乎意料的结果。", "28"], ["固定搭配表示产生影响。影响对象常用 에 或 에게，影响本身作宾语。", "2"], ["表示若想实现某事，后面常接所需条件或建议。与一般假设区分。", "13"], ["对比两方面。动词现在定语形用 는，形容词按收音选择 은 或 ㄴ。", "18"], ["随情况变化用 에 따라，交代说法来源常用 에 따르면。", "24"], ["名词直接接 뿐만 아니라，动词或形容词先接将来定语形。后项常呼应 도。", "28"], ["名词 전망 接正式句尾，前面常用将来定语形，适合趋势说明。", "23"], ["向对方承诺自己的行动。不要把对方的计划说成自己的承诺。", "10"], ["动词接 아 或 어 加 주세요，表示请求对方帮忙。注意与许可问句区分。", "8"], ["最高程度副词放在所修饰的成分前。比较范围通常要明确。", "18"], ["去做某事用 으러 或 러，后面接移动动词。一般目的可用 기 위해。", "22"], ["扁平物用 장。固有数词在量词前有缩略，注意数量与日期的读法不同。", "34"], ["试探性询问可用 을까요 或 ㄹ까요，存在动词有收音。", "12"], ["动词词干加 기 전에，名词直接加 전에，注意先后顺序。", "42"], ["주다 接 어서 后缩成 줘서，常用于表达感谢的原因。", "33"], ["越做越怎样。듣다 在元音前发生不规则变化，不能机械拼接。", "14"], ["动词将来定语形，ㄹ 收音不再叠加 ㄹ。根据上下文区分将来和推测。", "10"], ["前一动作结束后立刻发生后一动作，时态通常落在后句。", "38"], ["有收音接 으니까，无收音接 니까，词干末 ㄹ 在此脱落。可以引出建议。", "9"], ["动词加 고 있다 表进行，有些穿戴类动词也能表示结果状态。", "20"], ["名词有收音接 이지만，无收音可接 지만。动词和形容词直接接 지만。", "25"], ["动词接 아야 或 어야 加 하다 表义务。别混同表示允许的结构。", "8"], ["动词接将来定语形加 필요가 있다。否定表示没有必要，与禁止不同。", "46"]]
