import {uncertain} from './audit70.js'
import {rows50,people} from './study50.js'
import {members} from './catalog47.js'
import {archive} from './archive47.js'
import {names34,sticker} from './friends.js'
import {part49} from './film49.js'
import {time48,trackPath} from './listen48.js'
const shows=new Map(archive.map(x=>[x[0],x])),byKey=new Map(rows50.map(r=>[r.key,r]))
const split=s=>s.match(/[가-힣]+/g)||[],dayMs=86400000
const moods=['有点累','日常节奏','专心学','只听 WISH','冲刺备考']
const causes=['不认识','一时想不起来','没听清','相似词混淆','助词','敬语','拼写','表达不自然']
export function schedule70(q,due,h,mode,max){
 const weight=new Map(),recent=h.slice(-80)
 for(const e of recent)weight.set(e.i,(weight.get(e.i)||0)+(e.r===1?4:e.hard60?2:-1))
 const ranked=due.slice().sort((a,b)=>(weight.get(b)||0)-(weight.get(a)||0))
 const hard=recent.length>=5&&recent.slice(-10).filter(e=>e.r===1).length>=3
 let a=[...new Set([...ranked.slice(0,Math.ceil(max*(mode===0||hard?.7:.32))),...q,...ranked])],out=[]
 while(a.length&&out.length<max){
 let j=a.findIndex(i=>i>=384||!out.slice(-2).some(v=>v<384&&(v>>3)===(i>>3)))
 out.push(a.splice(Math.max(0,j),1)[0])
 }
 return out
}
export function merge70(a,b){
 const out=new Map
 for(const x of [...a,...b]){
 if(!x||typeof x.id!=="string"||!/^[-\w]{1,80}$/.test(x.id)||!Number.isSafeInteger(x.t)||!['journal','pin','expression','capsule','memo','memory','resume'].includes(x.kind)||typeof x.text!=='string'||typeof x.tag!=='string'||typeof x.note!=='string'||x.text.length>4000||x.note.length>4000)continue
 const y=out.get(x.id)
 if(!y||x.t>y.t||x.t===y.t&&JSON.stringify(x)>JSON.stringify(y))out.set(x.id,x)
 }
 return [...out.values()].sort((x,y)=>y.t-x.t||x.id.localeCompare(y.id))
}
const rounds=[
 ['字母','哪一个音节带收音？','밤|바|보',0,'밤 末尾的 ㅁ 是收音。'],
 ['字母','与 달 的实际收音相同的是？','닭|발|꽃',1,'달 和 발 都以 ㄹ 收尾。'],
 ['词汇','약속 的意思是？','约定|药店|速度',0,'약속을 지키다 表示遵守约定。'],
 ['词汇','미루다 的反义表达是？','버리다|잊다|앞당기다',2,'把日期推迟与提前。'],
 ['语法','도서관___ 공부해요.','에|에서|에게',1,'动作发生的场所用 에서。'],
 ['语法','바쁜 ___ 시간을 내 주셔서 감사합니다.','탓에|바람에|데도',2,'尽管很忙，还是抽出了时间。'],
 ['听力','听音选择意思','学校|学生|牛奶',1,'학생，学生。',0],
 ['听力','听完后选出碰面的地点','学校前|咖啡厅里|站台上',0,'학교 앞에서 만나요. 在学校前见。',3],
 ['阅读','휴관일은 매주 월요일입니다. 오늘은 일요일입니다.','今天闭馆|后天闭馆|明天闭馆',2,'今天周日，明天周一闭馆。'],
 ['阅读','신청자가 많아 접수를 조기에 마감합니다.','延期|提前截止|名额增加',1,'조기 마감 意为提前截止。'],
 ['表达','请用韩语介绍自己的身份。','',0,'저는 대학생이에요. 我是大学生。'],
 ['表达','委婉询问能否把约定推迟到明天。','',0,'혹시 약속을 내일로 미뤄도 될까요?']]
const phoneData=[
 ['三组塞音','달 딸 탈','달 딸 탈','舌尖抵上齿龈，先放松，再绷紧，最后明显送气。月亮、女儿、面具。'],
 ['七种收音','밖 산 옷 달 밤 밥 방','박 산 옫 달 밤 밥 방','ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ。读到收音停住，不额外加元音。'],
 ['连音','음악을','으마글','后面是元音开头的助词，收音接到下一音节。'],
 ['鼻音化','국물','궁물','ㄱ 在 ㅁ 前变成 ㅇ。'],
 ['流音化','신라','실라','ㄴ 和 ㄹ 相邻，这里都读 ㄹ。'],
 ['紧音化','학교','학꾜','收音 ㄱ 后的 ㄱ 变紧。'],
 ['腭化','같이','가치','ㅌ 遇到后缀 이 时读作 ㅊ。'],
 ['送气化','좋다','조타','ㅎ 与 ㄷ 结合成 ㅌ。'],
 ['ㅎ 脱落','좋아요','조아요','接元音开头的词尾时，ㅎ 脱落。'],
 ['口语缩读','저는 무엇을','전 뭘','저는 → 전，무엇을 → 뭘。口语允许缩略。']]
const growth=[
 ['想听歌','노래를 듣고 싶어요.','잠들기 전에 노래를 듣곤 해요.','기분이 가라앉을 때마다 이 노래를 들어요.','이 곡을 듣다 보면 어느새 마음이 편안해져요.'],
 ['约定见面','내일 만나요.','시간이 있으면 내일 만날까요?','내일 만날 수 있을지 아직 모르겠어요.','일정이 바뀌는 바람에 약속을 미뤄야 할 것 같아요.'],
 ['表达感谢','고마워요.','도와줘서 고마워요.','덕분에 포기하지 않을 수 있었어요.','힘들 때마다 건네주신 따뜻한 말씀이 큰 힘이 됐어요.']]
const pairs=[
 ['은/는 · 이/가','누가 왔어요?','친구가 왔어요.','친구는 왔어요.','누가 问是谁，用 가 指明新信息。는 则强调朋友来了，别人未必。'],
 ['에 · 에서','어디에서 책을 읽어요?','집에 가요.','집에서 읽어요.','에 表目的地，에서 标记动作场所。'],
 ['안 · 못','감기에 걸려 노래를 부를 수 없어요.','못 불러요.','안 불러요.','能力或条件受限用 못，主动不做用 안。'],
 ['좋다 · 좋아하다','저는 이 노래를 ___.','좋아요.','좋아해요.','를 提示后面用及物动词 좋아하다。'],
 ['니까 · 아서','비가 ___ 우산을 챙기세요.','오니까','와서','后面是命令，表示理由时这里选 니까。'],
 ['을게요 · 을 거예요','내일은 아마 비가 ___.','올게요.','올 거예요.','天气预测不能用表示说话人承诺的 을게요。'],
 ['알다 · 알아보다','请表达「我会去打听一下」。','알아볼게요.','알아요.','알다 表知道，알아보다 还可以指调查、打听。']]
const scenarios=`机场|在哪里取行李|수하물은 어디에서 찾습니까?|짐은 어디서 찾아요?|짐 찾는 곳을 알려 주시겠어요?|짐 어디서 찾아?
酒店|寄存行李|짐 보관을 요청합니다.|짐 좀 맡길 수 있어요?|짐을 잠시 맡아 주실 수 있을까요?|짐 좀 맡겨도 돼?
交通|去首尔站|서울역까지 가고 싶습니다.|서울역까지 가 주세요.|서울역까지 부탁드려도 될까요?|서울역까지 같이 가자.
餐厅|不要辣|맵지 않게 조리해 주십시오.|안 맵게 해 주세요.|맵지 않게 해 주실 수 있을까요?|안 맵게 부탁해.
咖啡厅|打包|포장을 요청합니다.|포장해 주세요.|포장해 주시겠어요?|포장해 줘.
购物|询问退税|세금 환급이 가능합니까?|택스 리펀 돼요?|세금 환급이 가능한지 여쭤봐도 될까요?|이거 환급돼?
便利店|索要袋子|봉투 한 장을 요청합니다.|봉투 하나 주세요.|봉투 하나 주시겠어요?|봉투 하나 줘.
演唱会|询问取票处|티켓 수령 장소를 문의합니다.|표는 어디서 받아요?|티켓 수령처를 알려 주시겠어요?|표 어디서 받아?
签售|请再说一遍|다시 한번 말씀해 주십시오.|한 번 더 말해 줄래요?|다시 한 번 말씀해 주시겠어요?|한 번만 더 말해 줘.
小卡交换|询问能否交换|포토카드 교환을 희망합니다.|포카 교환 가능해요?|혹시 이 포토카드와 교환해 주실 수 있을까요?|이거랑 바꿀래?
公告|截止时间|신청 기한을 문의합니다.|신청은 언제까지예요?|신청 마감 시간을 알려 주시겠어요?|언제까지 신청하면 돼?
粉丝留言|表达支持|늘 응원하겠습니다.|항상 응원해요.|언제나 응원할게요.|늘 응원할게!
生日信|祝福|생일을 진심으로 축하합니다.|생일 축하해요!|생일 진심으로 축하드려요.|생일 축하해!
紧急求助|请帮忙|도움이 필요합니다.|도와주세요!|도와주실 수 있으세요?|도와줘!
问路|最近的车站|가장 가까운 역은 어디입니까?|가까운 역이 어디예요?|근처 역으로 가는 길을 알려 주시겠어요?|여기서 역까지 어떻게 가?`.split('\n').map(x=>x.split('|'))
export function studio70(api,opt){
const {bank,lessons,attempts,read,put,page,esc,notify,day,lookup,say,define,doll}=api
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],b=(txt,act,c='white')=>`<button class="${c}" onclick="${act}">${txt}</button>`,card=(t,s)=>`<section class="panel"><h3>${t}</h3>${s}</section>`
const screen=(name,body,back='seven.home()')=>page(name,'<div class="studio70">'+body+'</div>',back)
const get=()=>merge70(read('personal70',[]),[]).filter(x=>!x.deleted)
const store=x=>{put('personal70',merge70(read('personal70',[]),[x]));opt.backup();opt.share()}
function save(kind,text,note='',tag='',extra={}){
 if(!text.trim())return notify('请先写一点内容')
 store({id:crypto.randomUUID(),kind,text:text.trim().slice(0,4000),note:note.slice(0,4000),tag:tag.slice(0,60),t:Date.now(),...extra})
 notify('已保存到我的手账')
}
const date=t=>new Date(t).toLocaleDateString('zh-CN'),mode=()=>read('mood70',{}).date===day()?read('mood70',{}).n:1
function choose(n){put('mood70',{date:day(),n});home()}
const groups=[
 ['今天怎么学',['学习中心 · 9.0','nine.home()'],['私人课程','nine.create()'],['我的 WISH · 8.0','eight.home()'],['周测与回补','eight.week()'],['水平检测','seven.test()'],['六维记忆','growth.matrix()'],['错因训练','seven.errors()'],['七日复习量','seven.forecast()'],['每日计划','wish50.plan()']],
 ['听懂他们的那一天',['听力成长路线','nine.route()'],['原声选集','nine.library()'],['第一次听懂的那一天','eight.memory()'],['听力地图','eight.map()'],['核音工作台','seven.audit()'],['原声对照','seven.live()'],['成员档案','wish60.speaker()'],['时间胶囊','seven.notes(3)'],['直播目录','realLive.open()'],['听力足迹','wish60.journey()']],
 ['表达练习',['假如明天就要见到他们','eight.trip()'],['我的韩语人格','eight.style()'],['发音与辨析','seven.sounds()'],['旅行与追星','seven.travel()'],['今日签售','seven.sign()'],['歌曲与造句','seven.song()'],['一句话的成长','seven.ladder()'],['AI 老师','coach()']],
 ['考试与记录',['距离 TOPIK 四级还有多远','eight.topik()'],['备考日历','seven.exam()'],['TOPIK 练习','exam()'],['写作工作台','study40.writes()'],['韩语日记','seven.write()'],['收藏与表达','seven.notes()'],['年度报告','wish60.year()']],
 ['我的空间',['伙伴便签','seven.pals()'],['心愿图鉴','mart.book()'],['主题与偏好','seven.prefs()'],['离线与同步','seven.system()'],['全部旧版工具','wish50.tools()']]]
function home(){
 const due=get().filter(x=>x.kind==='capsule'&&x.due<=Date.now()&&!x.done)
 const m=mode(),r=attempts().slice(-10),hard=r.filter(x=>x.r===1).length
 screen('学习空间',`<section class="panel lead70"><div class="row"><h3>今天的节奏</h3><small>${opt.goal()} 分钟</small></div><div class="chips70">${moods.map((v,i)=>b(v,'seven.choose('+i+')',m===i?'soft':'white')).join('')}</div>
 <p>${m===3?'只播放直播原声，自己控制字幕。':m===4?'按现阶段练 TOPIK，保留日常进度。':hard>=3?'最近十题有 '+hard+' 道错题，先复习再学新内容。':'按到期时间和近期错因安排复习。'}</p>${b('开始'+(m===3?'精听':m===4?'专项训练':'学习'),'beginDay()','primary wide')}
 ${due.length?b('有 '+due.length+' 条原声等你回听','seven.notes(3)','soft wide'):''}</section>
 <section class="panel search70"><input id="query70" type="search" placeholder="搜单词、课程、原声、错题和手账" aria-label="全局搜索"><div id="result70"></div></section>
 <div class="grid70" id="groups70">${groups.map(([t,...a],i)=>card('<small>0'+(i+1)+'</small> '+t,a.map(([n,f])=>b(n+'<span>›</span>',f,'entry70')).join(''))).join('')}</div>`,'go(0)')
 $('#query70').oninput=e=>search(e.target.value.trim())
}
function search(q){
 $('#groups70').hidden=!!q;const out=$('#result70');out.replaceChildren();if(!q)return
 const add=(name,label,fn)=>{const el=document.createElement('button');el.className='entry70';el.textContent=name+'　'+label;el.onclick=fn;out.append(el)}
 if(lookup(q).zh)add('词典',q+' · '+lookup(q).zh,()=>define(q))
 bank.filter(x=>x[0]!==q&&(x[0]+x[1]).includes(q)).slice(0,5).forEach(x=>add('词汇',x[0]+' · '+x[1],()=>define(x[0])))
 lessons.forEach((x,i)=>{if(x.join(' ').includes(q))add('课程',x[0]+' · '+x[4],()=>window.detail(i))})
 const clips=rows50.filter(r=>(r.ko+r.zh).includes(q))
 if(clips.length)add('直播',clips.length+' 段原声',()=>window.wish50.browse(q))
 get().filter(x=>(x.text+x.note+x.tag).includes(q)).slice(0,8).forEach(x=>add('手账',x.text.slice(0,55),()=>notes(0,x.id)))
 const wrong=[...new Set(attempts().filter(e=>e.r===1&&caption(e).includes(q)).map(e=>e.i))]
 if(wrong.length)add('错题',wrong.length+' 道',()=>api.run(wrong.slice(-10)))
 for(const k of Object.keys(localStorage))if(/^(wordMemo|memo)\d+$/.test(k)&&localStorage[k].includes(q))add('笔记',localStorage[k],()=>opt.finder())
 if(!out.children.length)out.textContent='没有匹配项，试试较短的词。'
}

function test(i=0,scores=[]){
 if(i===rounds.length){
 const n=scores.filter(Boolean).length,l=n<4?0:n<8?8:n<11?16:24
 put('level70',{n,l,scores})
 screen('学习起点',card('建议从第 '+(l+1)+' 课试学',`<p>${n} / 12 · 小样本自测，不能换算成正式 TOPIK 成绩。</p>${rounds.filter((_,k)=>!(k%2)).map(([a],k)=>'<p>'+a+'　'+scores.slice(k*2,k*2+2).filter(Boolean).length+' / 2</p>').join('')}${b('试学 · '+esc(lessons[l][0]),'growth.teach('+l+')','soft wide')}${b('设为学习起点','seven.startAt('+l+')','primary wide')}${b('完整分级测试','placement()','white wide')}`));return
 }
 const [group,title,items,ans,why,audio]=rounds[i]
 screen('水平检测',card(group+'　'+(i+1)+' / 12',`<progress max="12" value="${i+1}"></progress><h2>${title}</h2>${audio!=null?b('播放','sound('+audio+','+(i===6)+')','soft wide'):''}${items?items.split('|').map((x,j)=>'<button class="white wide answer70">'+x+'</button>').join(''):'<textarea lang="ko" placeholder="写下你的表达"></textarea><button id="reveal70" class="soft wide">看参考表达</button>'}<div id="why70"></div>`))
 function answer(ok){
 all('.answer70').forEach(x=>x.disabled=true)
 $('#why70').innerHTML='<p>'+(ok?'答对了':'再看一下')+' · '+why+'</p><button class="primary wide">继续</button>'
 $('#why70 button').onclick=()=>test(i+1,[...scores,ok])
 }
 all('.answer70').forEach((x,k)=>x.onclick=()=>answer(k===ans))
 if(!items)$('#reveal70').onclick=()=>{$('#reveal70').hidden=true;$('#why70').innerHTML='<p>'+why+'</p><button class="white">需要帮助</button> <button class="soft">能独立表达</button>';all('#why70 button').forEach((x,j)=>x.onclick=()=>test(i+1,[...scores,!!j]))}
}
function startAt(i){localStorage.begin=i;api.go(0)}
const caption=e=>e.item?.ko||bank[e.i-1000]?.[0]||lessons[e.i>>3]?.[4]||'专项练习'
function classify(id,n){put('why70',{...read('why70',{}),[id]:n});notify('已记录 · '+causes[n])}
function errors(){
 const h=attempts(),last=new Map(h.map(e=>[e.i,e])),counts={},tags=read('why70',{}),a=[]
 for(const e of h)if(e.r===1){counts[e.i]=(counts[e.i]||0)+1;if(last.get(e.i)===e)a.push(e)}
 a.sort((x,y)=>counts[y.i]-counts[x.i]||y.t-x.t)
 const modes=[0,1,2,5,5,4,3,4]
 screen('错因训练',card('尚未重做正确 · '+a.length,a.length?b('先练最难的 5 道','run(['+a.slice(0,5).map(e=>e.i)+'])','primary wide'):'暂时没有待纠正的题目。')+a.slice(0,40).map((e,k)=>{
 const w=caption(e),ix=bank.findIndex(x=>x[0]===(lessons[e.i>>3]?.[1]||w)),tag=tags[e.id]
 return card(esc(w),`<small>累计错 ${counts[e.i]} 次 · ${esc(e.reason)}</small><select data-cause="${k}" aria-label="错因"><option value="-1">选择错因</option>${causes.map((c,j)=>'<option value="'+j+'" '+(tag===j?'selected':'')+'>'+c+'</option>').join('')}</select>${b('重做','run(['+e.i+'])')}${ix>=0&&tag>=0?b('换个角度练','growth.test('+ix+','+modes[tag]+')','soft'):''}`)
 }).join(''))
 all('[data-cause]').forEach(el=>el.onchange=()=>{if(+el.value>=0){classify(a[+el.dataset.cause].id,+el.value);errors()}})
}
function forecast(){screen('复习安排',opt.forecast()+card('复习方式',b('六维记忆','growth.matrix()','soft')+b('错因训练','seven.errors()')+b('复习中心','go(2)')))}
function sounds(i=0){
 const [t,w,p,z]=phoneData[i]
 screen('发音与辨析',card('音变练习','<div class="chips70">'+phoneData.map(([v],k)=>b(v,'seven.sounds('+k+')',i===k?'soft':'white')).join('')+'</div><h2 lang="ko">'+w+'　→　['+p+']</h2><p>'+z+'</p>'+b('整句听','seven.readSound('+i+')','primary')+Array.from(p.replaceAll(' ','')).map((a,k)=>b(a,'seven.readSound('+i+','+k+')')).join('')+'<small>单音节使用设备朗读，连续语流请听整词。</small>')+card('容易混淆的表达',pairs.map(([a,q,x,y,why],k)=>`<details><summary>${a}</summary><p>${q}</p><button class="white" data-pair="${k}" data-n="0">${x}</button> <button class="white" data-pair="${k}" data-n="1">${y}</button><p role="status"></p></details>`).join('')))
 all('[data-pair]').forEach(x=>x.onclick=()=>{const k=+x.dataset.pair;x.parentElement.lastElementChild.textContent=(+x.dataset.n===k%2?'答对了。':'再想想。')+pairs[k][4]})
}
function readSound(i,k){say(k==null?phoneData[i][1]:phoneData[i][2].replaceAll(' ','')[k])}
function phrase(text,zh,tag){
 return `<div class="line70"><b lang="ko">${esc(text)}</b><small>${esc(zh)}</small><div><button class="soft hear70">听</button> <button class="white keep70">收藏</button> <button class="white review70">加入复习</button></div><details><summary>逐词查阅</summary>${split(text).map(w=>'<button class="white word70">'+w+'</button>').join('')}</details><i hidden>${esc(tag)}</i></div>`
}
function wire(){
 all('.line70').forEach(x=>{
 const w=x.querySelector('b').textContent,z=x.querySelector('small').textContent,tag=x.querySelector('i').textContent
 x.querySelector('.hear70').onclick=()=>say(w)
 x.querySelector('.keep70').onclick=()=>save('expression',w,z,tag)
 x.querySelector('.review70').onclick=()=>{api.add(w,z,2,tag);notify('已加入复习')}
 x.querySelectorAll('.word70').forEach(el=>el.onclick=()=>define(el.textContent,true,w))
 })
}
function travel(i=0){
 const [t,z,...a]=scenarios[i]
 screen('旅行与追星',card('离线表达库','<div class="chips70">'+scenarios.map(([s],k)=>b(s,'seven.travel('+k+')',k===i?'soft':'white')).join('')+'</div>')+card(z,'<small>与陌生人交谈优先使用礼貌表达。熟人版只适用于关系亲近的人。</small>'+a.map((w,k)=>phrase(w,['书面','日常','礼貌','熟人'][k]+' · '+z,t)).join('')))
 wire()
}
function ladder(i=0){
 const [t,...a]=growth[i]
 screen('一句话的成长',card('从一句话到一段表达',growth.map(([s],k)=>b(s,'seven.ladder('+k+')',k===i?'soft':'white')).join('')+a.map((w,k)=>phrase(w,['基础句','添加习惯或条件','补充理由与限制','展开感受与背景'][k]+' · '+t,t)).join('')));wire()
}
function sign(){
 const prompts=[['오늘은 무슨 얘기를 하고 싶어요?','今天想聊什么？'],['어떤 노래를 제일 좋아해요?','最喜欢哪首歌？'],['다음에 또 만날까요?','下次再见好吗？']]
 screen('今天去见他们',card('签售排练',`<select id="seconds70"><option>15</option><option selected>30</option><option>60</option></select><p>先准备想说的话，开始后可查看小抄。练习使用教学语音。</p><textarea id="script70" maxlength="500" placeholder="想说的话">${esc(read('script70',''))}</textarea><button class="primary wide" id="go70">开始倒计时</button><div id="clock70"></div><div id="talk70"></div><textarea hidden id="reply70" placeholder="可口头回答，或写在这里" lang="ko"></textarea><div id="end70"></div>`)+b('完整签售模拟','fan()','soft wide'))
 let timer,k=0,stop=false
 api.cleanup(()=>clearInterval(timer))
 $('#go70').onclick=()=>{
 const script=$('#script70').value;put('script70',script);$('#script70').hidden=$('#go70').hidden=$('#seconds70').hidden=true;$('#reply70').hidden=false
 const end=Date.now()+1000*Number($('#seconds70').value)
 function finish(){
 if(stop)return;stop=true;clearInterval(timer);opt.stop()
 $('#clock70').textContent='练习结束';$('#talk70').innerHTML='<p>'+prompts[k][1]+'</p><p>'+esc(script)+'</p>'
 $('#end70').innerHTML='<button class="soft">存入表达库</button> <button class="white">AI 复盘</button><p></p>'+b('再练一次','seven.sign()','primary wide')
 const [a,c]=all('#end70 button');a.onclick=()=>save('expression',$('#reply70').value||script,prompts[k][0],'签售');c.onclick=()=>api.ai($('#end70 p'),'点评这段模拟签售的自然度，保留原意并改成口语。问题 '+prompts[k][0]+' 回答 '+($('#reply70').value||script))
 }
 function prompt(){
 const [q,z]=prompts[k];say(q);$('#talk70').innerHTML='<h2>'+q+'</h2><details><summary>提示</summary>'+z+'<p>'+esc(script)+'</p>다시 말씀해 주시겠어요?</details><button class="soft">'+(k===2?'结束':'下一问')+'</button>'
 $('#talk70 button').onclick=()=>k===2?finish():(k++,prompt())
 }
 const tick=()=>{let n=Math.ceil((end-Date.now())/1000);if(n<=0)return finish();$('#clock70').textContent=n+' 秒'+(n<=5?' · 记得道别':'')}
 prompt();tick();timer=setInterval(tick,200)
 }
}
const songs=[['WISH','愿望','소원','-고 싶다','한국어로 이야기하고 싶어요.','想用韩语聊天。'],['Songbird','鸣禽','새','-고 있다','새가 노래하고 있어요.','鸟儿正在唱歌。'],['Steady','持续','꾸준히','-기로 하다','매일 꾸준히 공부하기로 했어요.','决定每天坚持学习。'],['Wishful Winter','满怀心愿的冬天','겨울','-면','눈이 오면 같이 걸어요.','下雪的话一起散步吧。'],['poppop','怦怦','두근거리다','-자마자','무대가 시작되자마자 가슴이 두근거렸어요.','舞台刚开始我就心跳加速了。'],['COLOR','色彩','색깔','-(으)ㄹ수록','볼수록 이 색깔이 좋아져요.','越看越喜欢这个颜色。'],['Ode to Love','爱的颂歌','마음','-도록','마음이 전해지도록 편지를 썼어요.','为了传达心意写了一封信。'],['I SPY','我发现','발견하다','-다가','사진을 보다가 작은 별을 발견했어요.','看照片时发现了一颗小星星。']]
function song(i=0){
 const [t,z,w,g,s,c]=songs[i]
 screen('跟着歌名学韩语',card(t+' · '+z,'<div class="chips70">'+songs.map(([v],j)=>b(v,'seven.song('+j+')',i===j?'soft':'white')).join('')+'</div><p>'+w+'　'+g+'</p><small>主题原创例句</small>'+phrase(s,c,t)+'<textarea id="song70" placeholder="用这个语法写一句话" lang="ko"></textarea><button id="save70" class="soft">收藏造句</button> <button id="ai70" class="white">AI 检查</button><p id="out70"></p>'));wire()
 $('#save70').onclick=()=>save('expression',$('#song70').value,g,t)
 $('#ai70').onclick=()=>api.ai($('#out70'),'请检查是否正确使用 '+g+'，用中文解释并给自然口语版本。'+$('#song70').value)
}

function clip(r){
 const a=shows.get(r.id)
 return `<button class="entry70" onclick="seven.open(${r.n})"><span><small>${esc(a[3])} · ${esc(a[1])} · ${time48(r.stamp/1000)} · ${part49(r.key)?'视频':'音频'}</small>${esc(r.ko.slice(0,60))}</span>›</button>`
}
function audit(){
 const seen=new Set(get().filter(x=>x.kind==='memo'&&x.tag==='核音').map(x=>x.key+' '+x.text.split('\n')[0]))
 screen('核音工作台',card('对照直播原声','<input id="query70" type="search" placeholder="搜索词形或原句"><select id="statusAudio70"><option>转写存疑</option><option>结合语境推定</option><option>已做笔记</option></select><p id="totalAudio70"></p><select aria-label="选取原句" id="pickAudio70"></select>')+'<div id="audioBox70"></div>')
 const pick=$('#pickAudio70'),filter=$('#statusAudio70'),q=$('#query70'),box=$('#audioBox70')
 function draw(){
 const row=uncertain[+pick.value],r=row&&byKey.get(row[1])
 box.replaceChildren()
 if(!pick.value||!r)return
 const [w,key,alt]=row
 box.innerHTML=card(esc(w),' <audio style="width:100%" controls preload="none" src="'+trackPath(key)+'"></audio><p>'+esc(r.ko)+'</p><small>'+esc(opt.forms[w][2])+'</small>'+(alt?'<details><summary>另一份自动转写，可能有误</summary><p>'+esc(alt)+'</p></details>':'')+'<textarea maxlength="500" id="listenNote70" placeholder="你听到的读音、猜测或疑问"></textarea><button class="primary" id="saveAudio70">记入手账</button> <button class="white" id="openAudio70">进入精听</button><p>笔记会保留原字幕，存疑拼写不会自动加入复习。</p>')
 $('#saveAudio70').onclick=()=>{
 const v=$('#listenNote70').value.trim();if(!v)return notify('先写下听到的内容')
 save('memo',w+'\n'+r.ko,v,'核音',{key});seen.add(key+' '+w);$('#listenNote70').value=''
 }
 $('#openAudio70').onclick=()=>window.wish50.open(r.n)
 }
 function refresh(){
 const mode=filter.selectedIndex
 pick.replaceChildren()
 uncertain.forEach(([w,key],i)=>{
 if(!(w+' '+byKey.get(key)?.ko).includes(q.value.trim()))return
 const done=seen.has(key+' '+w)
 if(mode===2?!done:Number(!opt.forms[w][2].includes('直播转写存疑'))!==mode)return
 pick.add(new Option((done?'✓ ':'')+w,i))
 })
 $('#totalAudio70').textContent=pick.length?'找到 '+pick.length+' 个词形':'暂时没有匹配的词形'
 draw()
 }
 q.oninput=filter.onchange=refresh;pick.onchange=draw;refresh()
}
function live(q='오늘'){
 const hist=attempts().filter(e=>e.item?.live50),past=new Map(hist.map(e=>[e.item.live50,e]))
 const solo=rows50.map(r=>{const m=members(shows.get(r.id));return m.length===1?m[0]:-1})
 screen('同一个词，六种说法',card('原声对照','<input type="search" id="find70" placeholder="输入韩语，例如 진짜" value="'+esc(q)+'"><small>只统计有单人标记的场次。比例来自每段最近一次自评，未练习的片段不计入。</small><div id="match70"></div>')+card('以前没听懂的片段',[...past].filter(([k,e])=>byKey.has(k)&&e.r===1).slice(0,5).map(([k])=>clip(byKey.get(k))).join('')||'还没有需要重听的片段。'))
 function draw(){
 const q=$('#find70').value.trim()
 $('#match70').innerHTML=people.map((p,i)=>{
 let a=rows50.filter(r=>solo[r.n]===i),seen=a.map(r=>past.get(r.key)).filter(Boolean),hits=seen.filter(e=>e.r===3).length
 let matching=a.filter(r=>r.ko.includes(q)),freq={}
 for(const r of a)for(const w of split(r.ko))if(w.length>1&&!opt.forms[w]?.[2]?.startsWith('直播转写存疑'))freq[w]=(freq[w]||0)+1
 return `<details ${matching.length&&q?'open':''}><summary>${p}　${matching.length} 段 · ${seen.length?hits+'/'+seen.length+' 听懂':'未测'}</summary><small>本地片段高频词</small>${Object.keys(freq).sort((a,b)=>freq[b]-freq[a]).slice(0,4).map(w=>b(w,"seven.live('"+w+"')")).join('')}${matching.slice(0,3).map(clip).join('')}${b('语言档案','wish60.speaker('+i+')','soft')}</details>`
 }).join('')
 }
 $('#find70').oninput=draw;draw()
}
function pin(key,delay){
 const r=byKey.get(key);if(!r)return
 const old=attempts().filter(e=>e.item?.live50===key).at(-1)
 save(delay?'capsule':'pin',r.ko,r.zh,shows.get(r.id)[3],{key,due:Date.now()+delay*dayMs,from:old?.r||0,help:old?.item?.sub60||''})
}
function revisit(key,ok){
 const a=get().filter(x=>x.key===key&&x.kind==='capsule'&&!x.done&&x.due<=Date.now())
 for(const x of a)store({...x,done:ok?3:1,t:Date.now()})
 if(a.length)notify('回听对比 · '+(a[0].from===1?'当时还没听懂':a[0].from===3?'当时听懂了':'当时未自评')+' → '+(ok?'这次听懂了':'再练一次'))
}
const categories=['全部','韩语日记','表达库','时间胶囊','原声','个人记忆','笔记'],keys=['','journal','expression','capsule','pin','memory','memo']
function notes(i=0,only=''){
 const list=get().filter(x=>x.kind!=='resume'&&(!only||only===x.id)&&(!i||keys[i]===x.kind))
 screen('我的手账',card('收藏与表达','<div class="chips70">'+categories.map((v,k)=>b(v,'seven.notes('+k+')',i===k?'soft':'white')).join('')+'</div><input id="tag70" placeholder="搜索标题、标签或正文" type="search">'+b('写一篇','seven.write()','soft')+b('新增表达','seven.write(2)')+b('新增笔记','seven.write(6)'))+'<div id="book70"></div>')
 function draw(){
 const q=$('#tag70').value.trim()
 $('#book70').innerHTML=list.map((x,k)=>{
 if(!(x.text+x.tag+x.note).includes(q))return ''
 const r=byKey.get(x.key),cap=x.kind==='capsule',a=cap?(x.done?'回听完成 · '+(x.done===3?'听懂了':'再练练'):date(x.due)+' 回听'):''
 return card(esc(x.tag||categories[keys.indexOf(x.kind)])+'　<small>'+date(x.t)+'</small>',`<small>${a}</small>${cap?'<details><summary>看原句</summary>':''}<p>${esc(x.text)}</p><small>${esc(x.note)}</small>${cap?'</details>':''}${r?b('回听原片','seven.open('+r.n+')','soft'):b('编辑','seven.edit('+k+')','soft')+b('听一遍','seven.speak('+k+')')}${b('删除','seven.remove('+k+')','link')}`)
 }).join('')||'<p>暂无记录。精听时可以把一句原声寄给未来的自己。</p>'
 }
 $('#tag70').oninput=draw;draw()
 actions.edit=k=>write(keys.indexOf(list[k].kind),list[k])
 actions.speak=k=>say(list[k].text)
 actions.remove=k=>{if(confirm('删除这条记录？')){store({...list[k],text:'',tag:'',note:'',deleted:true,t:Date.now()});notes(i)}}
}
function write(i=1,item={}){
 const draft=read('draft70',{}),init=item.id?item:draft.kind===keys[i]?draft:{}
 screen(categories[i],card('今天想记下什么',`<input id="label70" maxlength="60" value="${esc(init.tag)}" placeholder="标签，例如签售要用"><textarea id="ko70" lang="ko" maxlength="3800" rows="6" placeholder="오늘은…">${esc(init.text)}</textarea><small id="words70"></small><textarea id="zh70" maxlength="3000" placeholder="中文、心情或备注">${esc(init.note)}</textarea><div class="chips70"><button id="fix70" class="soft">AI 润色</button><button id="extract70" class="white">提取词语</button></div><p id="polish70"></p><div id="terms70"></div><button class="primary wide" id="keep70">保留原文并保存</button>`),'seven.notes('+i+')')
 const field=$('#ko70'),getDraft=()=>({text:field.value,note:$('#zh70').value,tag:$('#label70').value,kind:keys[i]})
 function count(){const x=getDraft();$('#words70').textContent=x.text.length+' 字 · '+new Set(split(x.text)).size+' 个韩语词形';if(!item.id)put('draft70',x)}
 for(const f of [field,$('#zh70'),$('#label70')])f.oninput=count
 count()
 $('#extract70').onclick=()=>{$('#terms70').innerHTML=[...new Set(split(field.value))].map(w=>'<button class="white">'+w+'</button>').join('');all('#terms70 button').forEach(el=>el.onclick=()=>define(el.textContent,true,field.value))}
 $('#fix70').onclick=()=>api.ai($('#polish70'),'给出自然韩语改写，再逐句解释语法、空格与敬语修改，保留原意。'+field.value)
 $('#keep70').onclick=()=>{const x=getDraft();if(!x.text.trim())return notify('先写下内容');save(x.kind,x.text,[x.note,$('#polish70').textContent].filter(Boolean).join('\n'),x.tag,item.id?{id:item.id}:{});if(!item.id)delete localStorage.draft70;notes(i)}
}
function pals(){
 const i=doll.active(),h=attempts(),d=new Date(),j=(i+1+d.getDay()%5)%6,mem=get().find(x=>x.kind==='memory')
 const q=[['오늘은 뭐 먹었어?','今天吃什么了？'],['나랑 게임 한 판 할래?','要一起玩一局吗？'],['요즘 무슨 노래 들어?','最近听什么歌？'],['같이 불러 볼까?','一起唱唱看吗？'],['오늘 배운 단어가 뭐야?','今天学了什么词？'],['내일은 뭐 하고 싶어?','明天想做什么？']]
 const missed=new Set();let fixed;for(const e of h){if(e.r===1)missed.add(e.i);else if(e.r===3&&missed.has(e.i))fixed=e}
 const note=fixed?'以前答错过的「'+esc(caption(fixed))+'」，你后来答对了。':h.length?'上次练到了「'+esc(caption(h.at(-1)))+'」。':'今天想从哪句话开始？'
 const pair=(k,text)=>'<div class="duo70">'+sticker(k)+'<div><small>'+names34[k]+'</small><b>'+text+'</b></div></div>'
 screen('伙伴便签',card(d.getHours()>=21||d.getHours()<6?'晚安 · 잘 자':'今天的搭档',pair(i,note)+pair(j,q[j][0])+'<details><summary>看中文</summary>'+q[j][1]+'</details><textarea id="chat70" lang="ko" placeholder="用韩语回复"></textarea><button id="send70" class="soft wide">接着聊</button><p id="reply70"></p><button class="white" id="check70">最后一起纠正</button><p id="edit70"></p>')+card('只留在这里的记忆',(mem?'<p>'+esc(mem.text)+'</p>':'')+b('记下一件事','seven.write(5)','soft')+b('查看与删除','seven.notes(5)')+b('声音','voiceRoom()')))
 let chat=q[j][0]
 $('#send70').onclick=async e=>{const v=$('#chat70').value.trim(),el=$('#reply70'),button=e.currentTarget;if(!v)return;button.disabled=true;chat+='\n我：'+v;try{let r=await api.ask('扮演学习伙伴，用一句简短自然的韩语回应并提问，暂不纠错。'+chat);el.textContent=r;chat+='\n伙伴：'+r;$('#chat70').value='';opt.learn(r)}catch(err){el.textContent='그랬구나! 조금 더 이야기해 줄래? · 再多说一点好吗？ '+err.message}finally{button.disabled=false}}
 $('#check70').onclick=()=>api.ai($('#edit70'),'用中文简短纠正「我」的韩语表达，说明理由。'+chat)
}
function exam(){
 const cfg=read('target70',{}),days=cfg.date?Math.ceil((new Date(cfg.date+'T23:59:59')-Date.now())/dayMs):0
 const h=attempts().filter(e=>e.item?.ref40&&e.item.ref40[1]===(cfg.level||4)).slice(-80)
 screen('TOPIK 备考',card(days>0?'还有 '+days+' 天':'设置考试日期',`<label>目标等级<select id="level70">${[1,2,3,4].map(i=>'<option '+(i===(cfg.level||4)?'selected':'')+'>'+i+'</option>').join('')}</select></label><input id="date70" type="date" value="${esc(cfg.date)}"><button class="soft wide" id="save70">更新目标</button><p>${days>0&&days<=7?'最后一周，优先重做错题，安排一次计时模拟。':'建议每周交替练听力、阅读和写作，每周末做一次限时训练。'}</p>`)+card('最近 '+h.length+' 次专项作答',['词汇','语法','听力','阅读','对话','易混词','写作'].map((s,k)=>{
 const a=h.filter(e=>e.item.ref40[0]===k);return b(s+'　'+(a.length?a.filter(e=>e.r===3).length+'/'+a.length:'未测'),'seven.drill('+k+')','entry70')
 }).join('')+b('成绩与错题','study40.report()','soft wide')+b('真题导入','study40.sources()','white wide')))
 $('#save70').onclick=()=>{put('target70',{date:$('#date70').value,level:+$('#level70').value});exam()}
}
function drill(k=-1){window.study40.daily(read('target70',{}).level||Number(localStorage.grade40)||4,8,k)}

function prefs(){
 screen('主题与偏好',card('唱片配色 · 全部免费',opt.chooser())+card('阅读与动态',`<label>韩语字号<input id="size70" type="range" min="95" max="135" step="5" value="${Number(localStorage.size70)||100}"></label><label><input type="checkbox" id="quiet70" ${localStorage.motion70==='off'?'checked':''}> 减少动画</label><label><input type="checkbox" id="touch70" ${localStorage.touch70==='on'?'checked':''}> 支持时启用答题轻触反馈</label>`+b('伙伴声音','voiceRoom()','soft')+b('所有设置','go(4)')))
 $('#size70').oninput=e=>{localStorage.size70=e.target.value;appearance()}
 $('#quiet70').onchange=e=>{localStorage.motion70=e.target.checked?'off':'on';appearance()}
 $('#touch70').onchange=e=>localStorage.touch70=e.target.checked?'on':'off'
}
function appearance(){
 document.documentElement.style.setProperty('--k70',Math.min(135,Math.max(95,Number(localStorage.size70)||100))+'%')
 document.documentElement.classList.toggle('no70',localStorage.motion70==='off')
}
function system(){
 const active=read('sync70',[])
 screen('离线与同步',card('存储与备份',b('检查并修复离线资源','care60.audit()','entry70')+b('课程与配音下载','pack45()','entry70')+b('直播缓存','wish50.cache()','entry70')+b('导出与恢复 · 私网配置','go(4)','entry70')+'<p id="weekly70"></p>')+card('手账私网同步','<small>仅向已配置的私网服务同步勾选的类别。取消后停止传输，私网已有副本仍保留。相同记录以最近修改为准，删除也会同步。</small>'+keys.slice(1).map((key,k)=>'<label><input class="share70" type="checkbox" value="'+key+'" '+(active.includes(key)?'checked':'')+'> '+categories[k+1]+'</label>').join('')+'<button class="soft wide" id="push70">保存选择并同步</button><p id="status70"></p>')+card('AI 请求管理','<label>备用模型（同一中转）<input id="alt70" maxlength="100" value="'+esc(localStorage.alt70)+'"></label><small>仅在主模型不可用时重试一次，计入请求限额。</small>'+b('取消当前请求','seven.abort()','white wide')+window.care60.billing()))
 $('#weekly70').textContent=localStorage.weekly70?'最近的周备份 · '+date(+localStorage.weekly70):'有新学习内容时自动创建每周快照。'
 $('#status70').textContent=localStorage.status70||'尚未同步手账'
 $('#alt70').onchange=e=>localStorage.alt70=e.target.value.trim()
 $('#push70').onclick=()=>{put('sync70',all('.share70:checked').map(x=>x.value));opt.share(true)}
}
function dialog(d,w,z){
 const box=document.createElement('div'),saveBtn=document.createElement('button')
 saveBtn.className='white wide';saveBtn.textContent='收藏到表达库';saveBtn.onclick=()=>save('expression',w,z,'词典')
 if(z&&!z.startsWith('待核音'))box.append(saveBtn)
 const root=lookup(w).root||w
 const families=[['學','학교 학생 학원 학기 학습 대학 유학 학비'],['生','학생 생활 생일 생명 생물 인생'],['電','전기 전화 전자 전철 전력 발전'],['時','시간 시계 시차 당시 임시'],['食','식사 식당 음식 식품 한식 외식'],['心','마음 관심 안심 중심 결심 자신감'.replace('마음 ','').replace(' 자신감','')],['文','문학 문화 문자 문장 작문'],['語','언어 한국어 영어 일본어 단어 외국어']]
 for(const [han,words] of families)if(words.split(' ').includes(root)){
 const g=document.createElement('details');g.innerHTML='<summary>同源汉字 · '+han+'</summary>'
 for(const s of words.split(' '))if(s!==root){const x=document.createElement('button');x.className='white';x.textContent=s;x.onclick=()=>define(s);g.append(x)}
 box.append(g)
 }
 d.append(box)
}
const actions={save,audit,caution:key=>split(byKey.get(key)?.ko||"").filter(w=>/直播转写存疑|结合原句推定/.test(lookup(w).note)),home,test,choose,mode,startAt,forecast,errors,live,sounds,readSound,travel,ladder,sign,song,pin,revisit,notes,write,pals,exam,drill,prefs,appearance,system,dialog,abort:opt.abort,open:n=>window.wish50.open(n)}
appearance()
return actions
}
