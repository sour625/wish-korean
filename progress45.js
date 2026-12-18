import {names34,sticker} from './friends.js'
import {blob45} from './listen45.js'
export const facets=['看词辨义','中文回忆','听音辨义','拼写','自主造句','陌生语境']
export function retention45(events){
 let seen=new Set,n=0,hits=0,first=new Map
 for(let e of events)if(!e.flag&&!first.has(e.i))first.set(e.i,e.t)
 for(let i=events.length-1;i>=0&&n<100;i--){
 let e=events[i]
 if(e.flag||seen.has(e.i))continue
 seen.add(e.i)
 if(e.t-first.get(e.i)>=86400000){n++;hits+=Number(e.r===3)}
 }
 return n<20?.9:hits/n<.75?.94:hits/n>.95?.88:.9
}
export function progress45({page,esc,read,put,attempts,bank,lessons,cards,engine,grade,play,say,sound,notify,run,cleanup,add,define,ai,doll,mood,day,go,check,review,ask}){
 const $=s=>document.querySelector(s),button=(t,f,c='white')=>`<button class="${c}" onclick="growth.${f}">${t}</button>`
 const index=new Map(bank.map((w,i)=>[w[0],i]))
 const id=(i,j)=>j===5?350000+i:j===0?1000+i:300000+i*5+j
 const known=()=>{
 let set=new Set(read('manual45',[]))
 for(let e of attempts()){
 if(e.r!==3)continue
 if(e.i<384){let j=e.i%8,l=e.i>>3;if(j===0)set.add(lessons[l][1]);if(j===1||j===5)set.add('g'+l)}
 if(e.i>=1000&&e.i<6000)set.add(bank[e.i-1000][0])
 if(e.item?.ko)set.add(e.item.ko)
 }
 return set
 }
 function markWord(w){
 let s=new Set(read('manual45',[]));if(s.has(w))s.delete(w);else s.add(w);put('manual45',[...s])
 }
 function card(i,j){return cards()[id(i,j)]}
 function prob(i,j){return card(i,j)?engine().get_retrievability(card(i,j),new Date(),false):-1}
 function matrix(i=0){
 let [w,z]=bank[i],c=cards(),recent=new Set([i,...attempts().reverse().map(e=>e.i>=1000&&e.i<6000?e.i-1000:index.get(e.item?.ko)).filter(Number.isInteger).slice(0,18)])
 let strength=facets.map((_,j)=>prob(i,j))
 let weak=strength.indexOf(Math.min(...strength))
 page('六维记忆',`<section class="panel"><div class="row"><input id="search45" type="search" placeholder="输入韩语或中文查找 5,000 词"><button class="soft" id="find45">查找</button></div><div id="found45"></div>
 <small>最近练过</small><div class="scroll45">${[...recent].map(n=>button(esc(bank[n][0]),'matrix('+n+')')).join('')}</div>
 <h2>${esc(w)}　<small>${esc(z)}</small></h2>
 ${facets.map((s,j)=>button(`<span>${s}</span><progress max="1" value="${Math.max(0,strength[j])}"></progress><b>${strength[j]<0?'未测':Math.round(strength[j]*100)+'%'}</b>`,'test('+i+','+j+')','skill45')).join('')}
 ${button('从「'+facets[weak]+'」开始','test('+i+','+weak+')','primary wide')}
 <p>每项按独立作答记录计算 FSRS 预计回忆概率。造句由你对照自评。完成至少 20 个跨日复习后，根据近期表现调整目标保留率。</p>
 <small>当前目标 ${Math.round(retention45(attempts())*100)}% · 待复习过多时优先安排易错项</small></section>${path()}`)
 $('#find45').onclick=()=>{let s=$('#search45').value.trim();$('#found45').innerHTML=bank.map((w,n)=>[w,n]).filter(([w])=>w[0].includes(s)||w[1].includes(s)).sort(([w])=>w[0]===s?-1:0).slice(0,12).map(([w,n])=>button(esc(w[0]+' · '+w[1]),'matrix('+n+')')).join('')||'暂无匹配'}
 $('#search45').onkeydown=e=>{if(e.key==='Enter')$('#find45').click()}
 }
 function path(){
 let a=attempts(),m=new Map()
 for(let e of a){
 let i=e.i>=1000&&e.i<6000?e.i-1000:index.get(e.item?.ko)
 if(i==null)continue
 let v=m.get(i)||{n:0,first:e.t,t:e.t};v.t=e.t;v.n+=Number(e.r===1);m.set(i,v)
 }
 let items=[...m],old=d=>items.filter(([,v])=>Date.now()-v.t>=d*86400000).sort((a,b)=>a[1].t-b[1].t)[0]?.[0]
 let hard=items.filter(([,v])=>v.n>=2).sort((a,b)=>b[1].n-a[1].n).slice(0,8)
 return `<section class="panel"><h3>换个方式再认一次</h3>${[1,7,30].map((d,j)=>old(d)!=null?button(d+' 天前的词 · '+facets[j+1],'test('+old(d)+','+(j+1)+')','white wide'):'').join('')||'<p>学习满一天后，这里会出现跨日挑战。</p>'}<h3>反复出错的词</h3>${hard.map(([n,v])=>button(esc(bank[n][0])+' · '+v.n+' 次','matrix('+n+')')).join('')||'暂无两次以上错词'}</section>`
 }
 function test(i,j,inside=false,textOnly=false){
 const natural=null
 const [w,z,,,origin,example]=bank[i],t=Date.now(),prompt=natural?'不看字幕听原声，写下你听到的意思和关键词。':[w,z,'听录音，选出意思','听录音，写出韩语','用「'+w+'」写一个新句子','结合语境，解释「'+w+'」并换个场景使用。'+(bank.find((v,k)=>k!==i&&v[5]?.split(/[^가-힣]+/).includes(w))?.[5]||example||'请设计一段新的对话。')][j]
 let set=[i];for(let k=1;set.length<4;k++){let n=(i+13*k)%5000;if(!set.some(m=>bank[m][1]===bank[n][1]))set.push(n)}
 let pos=crypto.getRandomValues(new Uint8Array(1))[0]%4;[set[pos],set[0]]=[set[0],set[pos]]
 page(facets[j],`<section class="panel"><h2>${esc(prompt)}</h2>${natural?'<audio id="live12" controls playsinline preload="metadata" src="./voices48/'+natural.id+'/'+natural.key+'.mp3"></audio><small>原速语境 · 听完再核对。对照转写仅供参考。</small>':''}${j===2||j===3?'<button class="soft wide" id="hear45">听一遍</button>':''}<div id="answer45">${j<3?set.map(n=>'<button class="white wide" data-n="'+n+'">'+esc(bank[n][j===1?0:1])+'</button>').join(''):'<textarea id="typed45" rows="3" lang="ko"></textarea><button id="ok45" class="primary wide">核对</button>'}</div><div id="response45"></div></section>`,inside?'go(2)':'growth.matrix('+i+')')
 let listened=false,modified=false
 const live=$('#live12')
 if(live){
 live.onerror=()=>{
 if(!live.isConnected||document.querySelector('#fallback12'))return
 const b=document.createElement('button');b.id='fallback12';b.className='soft wide';b.textContent='原声暂不可用 · 改练文字语境';b.onclick=()=>test(i,j,inside,true);live.after(b)
 }
 live.onratechange=()=>{if(live.playbackRate!==1)modified=true};live.onended=()=>{listened=live.played.length>0&&live.played.start(0)<.45&&live.played.end(0)>=live.duration-.45}}
 if($('#hear45'))$('#hear45').onclick=()=>say(w)
 function commit(ok){
  let item=j?{ko:w,zh:z,j:[0,2,0,1,4,4][j],facet45:[i,j],detail:'六维记忆 · '+facets[j]}:undefined
  check({i:id(i,j),item,sec:Math.min(300,Math.max(1,Math.round((Date.now()-t)/1000))),r:ok?3:1,reason:ok?'':facets[j]},inside)
  $('#next45').innerHTML=`<p>${ok?'已记下这次掌握情况':'已加入错题本'} · 下次复习 ${card(i,j).due.toLocaleString('zh-CN')}</p>`+(inside?button('继续','next()','primary wide'):button('回看六维记忆','matrix('+i+')','primary wide'))
 }
 function answer(ok,v=''){
 if($('#answer45').hidden)return
 if(natural&&!listened)return notify('请先从头听完一次原声')
 $('#answer45').hidden=true
 $('#response45').innerHTML=`<h3>${esc(w)} · ${esc(z)}</h3>${natural?'<p>'+esc(natural.ko)+'</p><p>'+esc(natural.zh)+'</p>':''}<p>${esc(origin)}　${esc(example)}</p>${v?'<p>你的答案 · '+esc(v)+'</p>':''}<div id="next45"></div>`
 if(j<4)return commit(ok)
 $('#next45').innerHTML='<button class="white" id="bad45">还要练</button><button class="soft" id="good45">能独立运用</button>'
 $('#response45').insertAdjacentHTML('beforeend','<button class="white wide" id="ai45">AI 检查自然度</button><p id="aiout45"></p>')
 $('#bad45').onclick=()=>commit(false);$('#good45').onclick=()=>commit(!modified);if(natural){$('#good45').textContent=modified?'变速听懂 · 还要练':'原速听懂了';$('#ai45').hidden=true}
 $('#ai45').onclick=()=>ai($('#aiout45'),'从语法、日常口语、追星语境分别评价下句，指出是否正确使用 '+w+'，给出中文解释和地道改写：'+v)
 }
 document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>answer(+b.dataset.n===i))
 if($('#ok45'))$('#ok45').onclick=()=>{let v=$('#typed45').value.trim().normalize();if(!v)return notify('先试着写一下');answer(v===w,v)}
 }
 function teach(l=0,k=0){
 let x=lessons[l],steps=['认识','理解','模仿','回忆','应用','复习'],w=index.get(x[1])
 let text=[
 `<h2>${x[1]} · ${x[2]}</h2><p>${x[3]}</p><p>${x[4]}<br>${x[5]}</p>`,
 `<h2>${x[6]}</h2><p>${x[7]}</p><p>${x[8]}</p><details><summary>中文母语者容易忽略的地方</summary>${['看最后一个音节下方有没有收音，再选 이에요 或 예요。','连读时，前一个收音遇到以 ㅇ 开头的元音时常会连到后面，如 먹어요。','中文可以省略的地点关系，韩语常用 에 指目的地，에서 指动作发生地。','先找到句末谓语，再向前找对象。韩语的修饰成分常放在名词前。','面对不熟悉的人，优先使用 요 体。敬语的 시 指向动作主体。'].join('<br><br>')}</details>`,
 `<h2>跟着读一遍</h2><p>${x[4]}</p><p>${x[8]}</p>${button('录音并和上次对比','record('+l+')','soft wide')}`,
 `<h2>补全这句话</h2><p>${x[4].includes(x[6])?x[4].replace(x[6],' ____ '):'根据释义回忆语法形式 · '+x[7].replaceAll(x[6],' ____ ')}</p><p>${x[5]}</p><input id="gap45" placeholder="输入缺少的部分"><button id="judge45" class="soft wide">核对</button><p id="key45"></p>`,
 `<p>${x[9]}</p><textarea id="use45" placeholder="尝试用本课句型回答"></textarea><details><summary>参考回答</summary>${x[4]} · ${x[5]}</details><button class="white wide" id="coach45">AI 检查表达</button><p id="out45"></p>`,
 `<h3>把这一课放进长期记忆</h3><p>做完本课练习后，系统会按每题的作答结果安排复习。</p>${button('开始本课 8 题','lesson('+l+')','primary wide')}${w!=null?button('检查单词五项能力','matrix('+w+')','soft wide'):''}`]
 page(x[0],`<div class="class45"><aside class="panel"><b>第 ${l+1} 课</b><select id="course45">${lessons.map((a,i)=>'<option value="'+i+'" '+(l===i?'selected':'')+'>'+(i+1)+' '+a[0]+'</option>').join('')}</select><div class="scroll45">${steps.map((s,i)=>button(s,'teach('+l+','+i+')',k===i?'soft':'white')).join('')}</div></aside><section class="panel"><small>0${k+1} / 06　${steps[k]}</small>${text[k]}${k<5?button(k===3?'听提示':'播放例句','sound('+l+')','white wide')+button('下一步 · '+steps[k+1],'teach('+l+','+(k+1)+')','primary wide'):''}</section><aside class="panel"><h3>句子拆解</h3>${x[8].split(' · ').map(a=>'<p>'+a+'</p>').join('')}<small>${x[7]}</small></aside></div>`,'go(1)')
 if(k!==3&&globalThis.wish60){
  const aside=document.querySelector('.class45 aside:last-child')
  const notes=document.createElement('textarea');notes.rows=4;notes.placeholder='写下本课笔记，自动保存在本机';notes.ariaLabel='本课笔记'
  notes.value=localStorage['memo'+l]||'';notes.oninput=()=>{localStorage['memo'+l]=notes.value}
  const label=document.createElement('h3');label.textContent='我的笔记';aside?.append(label,notes)
 }
 if(globalThis.wish50&&k<3){
  const where=document.querySelector('.class45 aside:last-child')
  for(let q of [x[1],x[6]])if(where&&wish50.examples(q)){
   let el=document.createElement('button');el.className='soft wide';el.textContent='听真实用法 · '+q;el.onclick=()=>wish50.browse(q);where.append(el)
  }
 }
 globalThis.eight?.attachLesson(l,k)
 $('#course45').onchange=e=>teach(+e.target.value)
 if(k===3)$('.class45 aside:last-child').hidden=true
 if(k===3)$('#judge45').onclick=()=>{$('.class45 aside:last-child').hidden=false;$('#key45').textContent=($('#gap45').value.trim().normalize()===x[6]?'正确！':'参考 · ')+x[6]+'　'+x[7]}
 if(k===4)$('#coach45').onclick=()=>ai($('#out45'),'用中文指出回答的语法、敬语、场景自然度问题，并给替代表达。问题：'+x[9]+' 回答：'+$('#use45').value)
 }
 async function record(l){
 page('跟读历史',`<section class="panel"><h2>${lessons[l][4]}</h2>${button('听原句','sound('+l+')','soft')}<button id="rec45" class="primary">录一遍</button><p id="warn45"></p><div id="takes45"></div><small>最多保留本课最近五段录音，仅保存在本机。单段最长 30 秒。</small></section>`,'growth.teach('+l+',2)')
 let urls=[],stream,rec,timer,b=$('#rec45'),key='takes-'+l
 const stop=()=>{clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop())}
 cleanup(()=>{stop();urls.forEach(u=>URL.revokeObjectURL(u))})
 async function draw(){
 let items=await blob45(key)||[];urls.forEach(u=>URL.revokeObjectURL(u));urls=[]
 if(!b.isConnected)return
 $('#takes45').innerHTML=items.map(({t,data},i)=>{let url=URL.createObjectURL(data);urls.push(url);return `<p>${new Date(t).toLocaleString('zh-CN')} <button data-take="${i}" class="link">删除</button></p><audio controls src="${url}"></audio>`}).join('')
 document.querySelectorAll('[data-take]').forEach(el=>el.onclick=async()=>{if(confirm('删除这条录音？')){items.splice(+el.dataset.take,1);await blob45(key,items);draw()}})
 }
 b.onclick=async()=>{
 if(rec?.state==='recording'){rec.stop();return}
 b.disabled=true
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true});if(!b.isConnected)return stop()
 rec=new MediaRecorder(stream);let chunks=[]
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 rec.onstop=async()=>{stop();if(!b.isConnected)return;b.textContent='再录一遍'
 try{if(!chunks.length)throw Error();let a=await blob45(key)||[];a.unshift({t:Date.now(),data:new Blob(chunks,{type:rec.mimeType})});await blob45(key,a.slice(0,5));draw()}catch{notify('录音未保存，请检查本机空间')}}
 rec.start();b.textContent='停止';timer=setTimeout(()=>{if(rec.state==='recording')rec.stop()},30000)
 }catch{stop();notify('请允许使用麦克风，或检查浏览器录音支持')}finally{b.disabled=false}
 }
 draw().catch(()=>notify('无法打开本机录音库'))
 }

 const themes=[['WISH','初见','用韩语做一次介绍'],['Sail Away','出发','练习出行与换乘'],['Songbird','传递','留下一句心意'],['Steady','坚持','再做一次读解'],['poppop','心动','聊喜欢的歌'],['COLOR','表达','分享你的看法']]
 const goals=[0,4,39,21,34,45]
 function monthly(key=new Date().toLocaleDateString('sv-SE').slice(0,7)){
 let all=attempts(),month=t=>new Date(t).toLocaleDateString('sv-SE').slice(0,7),keys=[...new Set([month(Date.now()),...all.map(e=>month(e.t)),...Object.keys(read('badges45',{})).filter(k=>/^\d{4}-(0[1-9]|1[0-2])$/.test(k))])].sort().reverse()
 let m=keys.includes(key)?key:keys[0],i=(+m.slice(0,4)*12+Number(m.slice(-2))-1)%6
 let a=all.filter(e=>month(e.t)===m),days=new Set(a.map(e=>e.day)),first=a[0],best=a.find(e=>e.r===3),bad=new Set(),corrected=new Set()
 for(let e of a)if(e.r===1)bad.add(e.i);else if(bad.has(e.i))corrected.add(e.i)
 let earned=read('badges45',{}),[song,title,goal]=themes[i],l=goals[i],count=new Set(all.filter(e=>e.i>=l*8&&e.i<l*8+8&&e.r===3).map(e=>e.i)).size
 const prev=all.filter(e=>e.t<Date.now()-30*864e5&&e.r===1&&e.i<384).slice(-6).map(e=>e.i)
 page('我的成长手账',`<section class="panel"><div class="row"><h3>${m} 月报</h3><select id="month45">${keys.map(d=>'<option '+(d===m?'selected':'')+'>'+d+'</option>').join('')}</select></div>
 <p>学习 ${days.size} 天 · ${Math.floor(a.reduce((s,e)=>s+e.sec,0)/60)} 分钟<br>答对过 ${new Set(a.filter(e=>e.r===3).map(e=>e.i)).size} 道题，订正过 ${corrected.size} 道。</p>
 <details><summary>学习时间轴</summary>${[first,best,a.find(e=>e.i<384&&e.i%8===2&&e.r===3),a[99],a.at(-1)].map((e,j)=>e?'<p>'+esc(e.day)+' · '+['首次练习','第一次答对','听懂第一句例句','完成第 100 题','最近一次学习'][j]+(e.i<384?' · '+lessons[e.i>>3][0]:'')+'</p>':'').join('')}</details>
 ${prev.length?button('挑战一个月前的错题','retry(['+prev.join(',')+'])','soft wide'):''}</section>
 <section class="panel badge45"><small>MONTHLY WISH　/　${m}</small><h2>${song} · ${title}</h2><p>${goal}　${count} / 8</p>
 ${earned[m]?'<div class="stamp45">'+sticker(i)+'<b>'+names34[i]+'</b></div><small>已领取 · '+esc(earned[m])+'</small>':count===8?'<button class="primary wide" id="collect45">领取月度伙伴卡</button>':button('参加主题练习','lesson('+l+')','primary wide')}
 <small>按月轮换，完成对应课程即可领取。往期可补领。</small></section><section class="panel"><h3>心愿清单</h3><div id="wish45"></div><input id="goal45" placeholder="我的下一个目标" maxlength="60"><button class="soft wide" id="append45">添加心愿</button></section>`)
 $('#month45').onchange=e=>monthly(e.target.value)
 if($('#collect45'))$('#collect45').onclick=()=>{earned[m]=day();put('badges45',earned);monthly(m);mood(i,12)}
 let wishes=read('goals45',['听懂一段直播','独立完成签售','通过 TOPIK 四级'].map(text=>({text})))
 function draw(){
 put('goals45',wishes)
 $('#wish45').innerHTML=wishes.map(w=>`<div class="row"><label><input type="checkbox" ${w.date?'checked':''}> ${esc(w.text)}　${esc(w.date||'')}</label><button class="link">删除</button></div>`).join('')
 document.querySelectorAll('#wish45 input').forEach((b,j)=>b.onchange=()=>{wishes[j].date=b.checked?day():'';draw()})
 document.querySelectorAll('#wish45 button').forEach((b,j)=>b.onclick=()=>{wishes.splice(j,1);draw()})
 }
 $('#append45').onclick=()=>{let b=$('#goal45');if(b.value.trim())wishes.push({text:b.value.trim()});b.value='';draw()};draw()
 }
 function quiet(){
 let start=(new Date().getDate()*3)%48,ids=[start,(start+1)%48,(start+2)%48],set=new Set(),el
 page('今天只听三句',`<section class="panel"><p>随时停下来。听完三句就记一次陪伴，不影响答题分数。</p>${ids.map((l,j)=>`<button class="white wide play45" lang="ko">${j+1}　${lessons[l][4]}</button><p>${lessons[l][5]}</p>`).join('')}<p role="status" id="rest45">${read('rests45',[]).includes(day())?'今天的陪伴已完成':'0 / 3'}</p></section>`)
 cleanup(()=>el?.pause())
 document.querySelectorAll('.play45').forEach((b,j)=>b.onclick=()=>{
 el?.pause();el=new Audio('./audio/'+ids[j]+'s.mp3')
 el.onended=()=>{set.add(j);b.setAttribute('aria-pressed','true');$('#rest45').textContent=set.size+' / 3'
 if(set.size===3){put('rests45',[...new Set([...read('rests45',[]),day()])]);$('#rest45').textContent='今天的陪伴已完成 · 내일 봐요!'}}
 el.play().catch(()=>notify('请先下载课程音频'))})
 }
 const posts=[
 ['오늘 무대 봤어? 난 아직도 떨려 ㅋㅋ','看到今天的舞台了吗？我现在还紧张呢。','나도! 마지막 부분이 특히 좋았어.','我也是，尤其喜欢最后那段。'],
 ['다들 밥 먹었어? 뭐 먹었는지 알려 줘!','大家吃过饭了吗？告诉我吃了什么！','난 김밥 먹었어. 너는?','我吃了紫菜包饭，你呢？'],
 ['요즘 무슨 노래 들어? 추천 좀!','最近听什么歌？推荐一下！','나는 요즘 이 노래만 들어.','我最近只听这首歌。'],
 ['오늘 하루 어땠어?','你今天过得怎么样？','조금 피곤했지만 즐거웠어.','虽然有点累，但很开心。'],
 ['다음에 또 만날 수 있을까?','下次还能再见吗？','그럼! 꼭 다시 만나자.','当然！一定再见。'],
 ['방금 찍은 사진 올려도 돼?','可以发刚拍的照片吗？','응, 예쁘게 나왔어!','可以呀，拍得很好看！']
 ]
 function social(mode=0,i=Math.floor(Math.random()*6)){
 const j=(i+1+Math.floor(Math.random()*5))%6,[x,z,y,w]=posts[i],list=read('posts45',[])
 if(mode===2)return window.realLive.open()
 page(['私信练习','粉丝社区','直播原声'][mode],`<div class="scroll45">${['私信','社区','直播原声'].map((s,n)=>button(s,'social('+n+')',mode===n?'soft':'white')).join('')}</div><section class="panel"><small>本机模拟 · 不会公开发送</small>
 <div id="thread45">${[i,j].map((id,n)=>`<article class="bubble45 p${id}">${sticker(id)}<div><small>${names34[id]}</small><p>${n?y:x}</p><details><summary>译文</summary>${n?w:z}</details></div></article>`).join('')}</div>
 <textarea id="post45" rows="3" placeholder="${mode===1?'发一条韩语动态或留言':'用韩语接话'}"></textarea>
 <div class="mid wrap"><button id="send45" class="soft">${mode===1?'发布到本机':'回复'}</button><button class="white" id="check45">自然度检查</button>${button('换个话题','social('+mode+','+(i+1)%6+')')}</div><p id="out45"></p><div id="feed45"></div></section>`)
 function draw(){
 $('#feed45').innerHTML=list.map((p,k)=>p.mode===mode?`<article><small>${esc(p.date)} · ${esc(names34[p.i])}</small><p>${esc(p.text)}</p>${p.comments.map(t=>'<p>↳ '+esc(t)+'</p>').join('')}<button data-c="${k}" class="link">跟帖</button><button data-delete="${k}" class="link">删除</button></article>`:'').join('')
 document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{let s=prompt('写一条评论');if(s?.trim()){list[b.dataset.c].comments.push(s.slice(0,500));put('posts45',list);draw()}})
 document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{list.splice(+b.dataset.delete,1);put('posts45',list);draw()})
 }
 $('#send45').onclick=()=>{let text=$('#post45').value.trim();if(!text)return notify('先写一句韩语吧')
 list.unshift({mode,i,text:text.slice(0,800),date:day(),comments:[]});list.splice(50);put('posts45',list);draw();$('#post45').value='';$('#out45').textContent='可以对照这句 · '+y+' '+w}
 $('#check45').onclick=async()=>{let v=$('#post45').value.trim(),out=$('#out45');if(!v)return notify('请先输入韩语')
 out.textContent='正在检查…'
 try{out.textContent=await ask('用中文分别评估语法、口语自然度、追星语境，给出修改。场景：'+x+' 用户：'+v)}
 catch{out.textContent='本地参考 · '+y+' '+w+(/요[!.?]*$/.test(v)?'　你使用了礼貌结尾。':'　与不熟悉的人说话时可以考虑 요 体。')}}
 draw()
 }
 return {matrix,test,teach,record,social,quiet,monthly,known,markWord,index,lesson:l=>run(Array.from({length:8},(_,k)=>l*8+k)),sound:playLesson,retry:run,next:review}
 function playLesson(l){sound(l)}
}

