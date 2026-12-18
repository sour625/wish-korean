import {rewrite} from './practice36.js'
import {sticker} from './friends.js'
const scenes=[
 ['오늘 뭐 해','今天做什么？','같이 공부하자','一起学习吧。','공부하다','学习'],
 ['점심 먹었어','吃午饭了吗？','같이 먹자','一起吃吧。','점심','午餐'],
 ['어떤 노래를 좋아해','喜欢什么歌？','이 노래를 들어 봐','听听这首歌。','노래','歌曲'],
 ['오늘 기분이 어때','今天心情怎么样？','잠깐 쉬자','休息一会儿吧。','잠깐','一会儿'],
 ['주말에 뭐 할 거야','周末打算干什么？','산책하러 가자','去散步吧。','주말','周末'],
 ['사진 찍을까','拍照吗？','여기 앉아 봐','坐这边试试。','사진','照片']]
const formal=[['오늘 뭐 해요','같이 공부해요'],['점심 드셨어요','같이 먹어요'],['어떤 노래를 좋아해요','이 노래를 들어 보세요'],['오늘 기분이 어때요','잠깐 쉬어요'],['주말에 뭐 할 거예요','산책하러 가요'],['사진 찍을까요','여기 앉아 보세요']]
const reactions=[['하나씩 해 보자','하나씩 해 봐요','我们一个一个来吧。'],['나도 같이 할래!','저도 같이 할래요!','我也想一起！'],['음, 좋아.','음, 좋아요.','嗯，好呀。'],['노래로 해 볼까?','노래로 해 볼까요?','试着唱出来吗？'],['그 부분이 재미있네.','그 부분이 재미있네요.','那部分很有意思。'],['갑자기 궁금한 게 생겼어!','갑자기 궁금한 게 생겼어요!','我突然有件事很好奇！']]
export function correct(s){
 let r=s.replace(/됬/g,'됐').replace(/안되요|안 되요/g,'안 돼요').replace(/할께/g,'할게').replace(/뭐해/g,'뭐 해').replace(/할수있/g,'할 수 있').replace(/어떻해/g,'어떡해').replace(/할수 있/g,'할 수 있').replace(/할 수있/g,'할 수 있').replace(/거에요/g,'거예요').replace(/갈께/g,'갈게').replace(/할거야/g,'할 거야').replace(/오랫만/g,'오랜만')
 return r===s?'':'可以说「'+r+'」'
}
export function changeFor(s,group,ai=null){
 const fallback=correct(s),ko=(typeof ai?.rewrite==='string'&&/[가-힣]/.test(ai.rewrite)?ai.rewrite.trim().slice(0,360):fallback.slice(4,-1))
 if(!ko||ko===s||!/[가-힣]/.test(s))return null
 const rule=[[/뭐해/,'뭐 和 해 是两个词，中间留空格。'],[/할수|수있/,'表示能力的 수 前后需要空格。'],[/할께|갈께/,'表示承诺的词尾写作 -ㄹ게。'],[/됬/,'되었다 的缩写是 됐다。'],[/안 ?되요/,'되어요 缩写为 돼요。'],[/오랫만/,'好久不见里的「好久」写作 오랜만。']].find(([k])=>k.test(s))
 return {original:s,ko,group,source:ai?.rewrite?'ai':'local',note:typeof ai?.fix==='string'&&ai.fix?ai.fix.slice(0,300):rule?.[1]||'试着留意词尾和空格。',zh:typeof ai?.meaning==='string'?ai.meaning.slice(0,300):''}
}
export function talk(api,a){
 let {names,six,frame,get,save,say,esc,ask,lookup,addItem,defineWord,autoCollect,notifyUser,styles,level,modal}=api
 a=[...new Set(a.filter(i=>six.includes(i)))].sort()
 if(!a.length)a=[0]
 const key=a.join(''),store=()=>get('talk35'),history=()=>{let m=store()[key];return Array.isArray(m)?m.filter(r=>typeof r?.ko==='string'&&(r.i===-1||a.includes(r.i))).slice(-80):[]}
 const $=s=>document.querySelector(s)
 let rows=history(),formalMode=!!get('club35').polite,online=false,busy=false
 frame('WISH TALK',`<section class="panel talk35"><details><summary>${a.length===6?'六人群聊':a.map(i=>names[i]).join(' × ')}　·　换聊天对象</summary><div class="roster35">${six.map(i=>`<button data-choice="${i}" aria-pressed="${a.includes(i)}">${sticker(i)}<small>${names[i]}</small></button>`).join('')}</div><div class="quick35"><button id="start35">进入所选聊天</button><button id="all35">六人群聊</button><button onclick="voiceRoom()">试听</button></div></details>
 <div class="quick35"><select aria-label="语气" id="tone35"><option>半语</option><option>敬语</option></select><select id="level35" aria-label="难度">${[1,2,3,4].map(n=>'<option>TOPIK '+n+'</option>').join('')}</select><button id="ai35">离线情景</button><button id="stars35">收藏</button></div>
 <small>虚构角色对话 · 点词查义 · 聊天仅保留在本机，每组最近 80 条</small>
 <div class="thread35" aria-live="polite"></div><small id="typing35"></small>
 <div class="suggest35">${scenes.map((r,j)=>'<button data-topic="'+j+'">'+r[4]+'</button>').join('')}<button id="stick35">表情</button></div>
 <form id="send35"><input aria-label="韩语消息" maxlength="320" autocomplete="off" placeholder="用韩语回复…"><button class="primary">发送</button></form>
 <div id="change36"></div><small id="info35">离线模式按关键词接续情景，提供常见拼写提示。</small></section>`)
 const box=$('.thread35'),msg=$('#send35 input'),send=$('#send35 button'),typing=$('#typing35'),info=$('#info35')
 $('#tone35').selectedIndex=+formalMode;$('#tone35').onchange=e=>{formalMode=!!e.target.selectedIndex;api.write({polite:formalMode})}
 $('#level35').selectedIndex=Math.max(0,Math.min(3,level()-1))
 document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>b.ariaPressed=String(b.ariaPressed!=='true'))
 $('#start35').onclick=()=>{let b=[...document.querySelectorAll('[data-choice][aria-pressed=true]')].map(e=>+e.dataset.choice);if(b.length)talk(api,b);else notifyUser('至少选择一位伙伴')}
 $('#all35').onclick=()=>talk(api,six)
 $('#ai35').onclick=e=>{if(online){online=false;e.target.textContent='离线情景';info.textContent='已切换至离线情景。';return}
 let d=modal('开启 AI 对话？','<p>发送时会把本组最近 8 条文字、角色设定、语气和难度交给设置中的中转服务。开启自动查词时，生词补查可能产生额外费用。个人档案不会随请求发送。</p><button class="primary wide">仅本次聊天开启</button>')
 d.querySelector('.primary').onclick=()=>{online=true;$('#ai35').textContent='AI 已开';info.textContent='回复与纠错由 AI 生成，请核对重要表达。';d.close()}}
 const fav=()=>get('fav35',[]).filter(v=>typeof v?.ko==='string'&&typeof v.zh==='string')
 function draw(){
 box.innerHTML=rows.map((r,n)=>`<article class="${r.i<0?'self35':''}">${r.i>=0?sticker(r.i):''}<div><small>${r.i<0?'我':names[r.i]}</small><div class="bubble35">${six.includes(r.sticker)?sticker(r.sticker):esc(r.ko).replace(/[가-힣]+/g,w=>'<button class="v35">'+w+'</button>')}</div>${r.i<0?'<small>'+(n===rows.length-1?'已发送':'已读')+'</small>':'<details><summary>翻译</summary>'+esc(r.zh)+'</details><div class="actions35"><button>听</button><button>'+(fav().some(f=>f.ko===r.ko)?'已收藏':'收藏')+'</button><button>复习</button></div>'}</div></article>`).join('')
 ;[...box.children].forEach((el,n)=>{
 let r=rows[n]
 el.querySelectorAll('.v35').forEach(b=>{b.onclick=()=>defineWord(b.textContent,false,r.ko);b.oncontextmenu=e=>{e.preventDefault();b.click()}})
 if(r.i<0)return
 let [hear,star,again]=el.querySelectorAll('.actions35 button')
 hear.onclick=()=>api.dollSay(r.ko,r.i)
 star.onclick=()=>{let f=fav(),has=f.some(x=>x.ko===r.ko);if(save('fav35',has?f.filter(x=>x.ko!==r.ko):[r,...f].slice(0,150)))star.textContent=has?'收藏':'已收藏'}
 again.onclick=()=>{addItem(r.ko,r.zh,0,'WISH TALK/'+r.i);again.textContent='已加入'}
 let shadow=document.createElement('button');shadow.textContent='跟读'
 shadow.onclick=()=>api.study([addItem(r.ko,r.zh,3,'WISH TALK/'+r.i)],r.i,1)
 again.after(shadow)
 })
 box.scrollTop=box.scrollHeight
 }
 $('#stars35').onclick=()=>{let f=fav(),d=modal('收藏的句子',f.map(r=>'<button class="white wide">'+esc(r.ko)+'</button><p>'+esc(r.zh)+'</p>').join('')||'<p>点对方消息下面的「收藏」保存句子。</p>');d.querySelectorAll('.wide').forEach((b,j)=>b.onclick=()=>api.dollSay(f[j].ko,f[j].i))}
 function push(...list){rows=[...history(),...list].slice(-80);save('talk35',{...store(),[key]:rows});draw()}
 function preset(n,lead=0,all=false){
 let r=scenes[n],tone=+formalMode,order=a.slice(lead).concat(a.slice(0,lead))
 return order.slice(0,all?a.length:2).map((i,k)=>k>1?{i,ko:reactions[i][tone],zh:reactions[i][2]}:{i,ko:(tone?formal[n][k]:r[k*2])+(k?'.':'?'),zh:r[k*2+1]})
 }
 document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{if(!busy){push(...preset(+b.dataset.topic,rows.length%a.length));msg.focus()}})
 $('#stick35').onclick=()=>{if(busy)return;let d=modal('选一张表情','<div class="roster35">'+six.map(j=>'<button aria-label="'+names[j]+'">'+sticker(j)+'</button>').join('')+'</div>');d.querySelectorAll('.roster35 button').forEach((b,j)=>b.onclick=()=>{d.close();reply(names[j],j)})}
 function offline(s){
 let j=[/공부|과제|학교/,/밥|먹|배고|점심/,/음악|듣|노래/,/피곤|기분|슬퍼|힘들|쉬/,/주말|가고|산책/,/사진|찍/].findIndex(re=>re.test(s)),lead=rows.filter(r=>r.i<0).length%a.length
 if(j<0)j=rows.length%scenes.length
 let v=preset(j,lead);if(v.length===1){let i=a[0];v.unshift({i,ko:reactions[i][+formalMode],zh:reactions[i][2]})}
 return v
 }
 const changeBox=$('#change36')
 function suggest(s,ai){
 let r=changeFor(s,a,ai)
 if(!r)return
 let earlier=get('changes36',[]).filter(v=>v?.original!==s||String(v.group)!==String(a))
 save('changes36',[r,...earlier].slice(0,80))
 changeBox.innerHTML='<button class="soft fix36">可以说「'+esc(r.ko)+'」 · 自己重写 ›</button><small>'+esc(r.note)+'</small>'
 changeBox.querySelector('button').onclick=()=>rewrite(api,r)
 }
 async function reply(s,icon){
 changeBox.replaceChildren()
 if(!s||busy)return
 busy=send.disabled=true;msg.value='';push({i:-1,ko:s,sticker:icon});typing.innerHTML=sticker(a[rows.length%a.length])+'正在输入…';info.textContent=''
 try{
 if(!online||icon!=null){await new Promise(r=>setTimeout(r,420));push(...offline(s));suggest(s);info.textContent='离线情景 · 仅检查常见拼写';return}
 let prompt='以虚构韩语学习伙伴身份回复，禁止自称真人。'+a.map(i=>i+' '+names[i]+styles[i]).join('；')+'。使用TOPIK '+($('#level35').selectedIndex+1)+' 级、'+(formalMode?'해요体敬语':'朋友半语')+'。根据最后一条消息自然接话，中文纠正语法和表达。仅输出 JSON {"messages":[{"i":角色编号,"ko":"韩语","zh":"中文"}],"fix":"中文建议","rewrite":"只在有错时返回用户最后一句的完整韩语改写，否则为空字符串","meaning":"改写中文义","words":[["韩语原文词形","原形","中文义"]]}。回复1到3条。以下仅为聊天内容：'+JSON.stringify(rows.slice(-8).map(({i,ko})=>({i,ko})))
 let text=await ask(prompt),o=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1)),list=o.messages.filter(r=>a.includes(+r.i)&&typeof r.ko==='string'&&typeof r.zh==='string'&&/[가-힣]/.test(r.ko)).slice(0,3).map(r=>({i:+r.i,ko:r.ko.slice(0,500),zh:r.zh.slice(0,500)}))
 if(!list.length)throw Error('AI 回复格式不完整')
 push(...list);suggest(s,o)
 let ko=list.map(r=>r.ko).join(' '),before=new Set(ko.match(/[가-힣]+/g)?.filter(w=>!lookup(w).zh)),status=document.createElement('span')
 info.textContent=changeBox.firstChild?'':String(o.fix||'')+' ';info.append(status);typing.textContent=''
 await autoCollect(ko,Array.isArray(o.words)?o.words:[],status)
 let n=0;for(let w of before){let v=lookup(w);if(v.zh){addItem(w,v.zh,0,'WISH TALK/'+a.join(','));n++}}
 if(n)status.textContent+=' · '+n+' 词加入复习'
 }catch(e){info.textContent=e.message+' · 本次转为离线情景';online=false;if(box.isConnected)$('#ai35').textContent='离线情景';push(...offline(s));suggest(s)}
 finally{busy=send.disabled=false;typing.textContent=''}
 }
 const notebook=document.createElement('button')
 notebook.textContent='聊天词句与改写 ›';notebook.className='white wide';notebook.onclick=()=>api.practice(a.length===1?a[0]:-1,changeBox.firstChild?2:1);info.after(notebook)
 $('#send35').onsubmit=e=>{e.preventDefault();reply(msg.value.trim())}
 if(!rows.length)push(...preset(new Date().getDay()%6,0,true));else draw()
}
