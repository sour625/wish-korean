import {speaker37} from './voice37.js'
import {sticker} from './friends.js'

// Keep the history of each partnership, but retire an error after a later success with anyone.
export function reviewItems(rows,partner=-1){
 const items=new Map()
 for(const e of rows){
  if(e.flag||e.i>=272&&e.i<296&&!e.unitRev)continue
  let a=items.get(e.i)
  if(e.r===1&&(partner===-1||e.with35?.includes?.(partner))){
   if(!a){a={i:e.i,count:0};items.set(e.i,a)}
   a.count++;a.last=e
  }
  if(a)a.done=e.r===3
 }
 return [...items.values()].filter(a=>!a.done).sort((a,b)=>b.count-a.count||b.last.t-a.last.t)
}

export function chatCards(items,fav,partner,due){
 const byText=new Map()
 for(let [id,r] of Object.entries(items).reverse()){
  if(!r?.detail?.startsWith?.('WISH TALK')||![0,1,3].includes(r.j))continue
  const group=r.detail.split('/')[1]?.split(',')||[]
  if(partner!==-1&&!group.includes(String(partner)))continue
  let a=byText.get(r.ko)||{...r,ids:[],ready:[]}
  a.ids.push(+id)
  if(due.has(+id))a.ready.push(+id)
  if(r.j===0)a.zh=r.zh
  byText.set(r.ko,a)
 }
 for(let r of fav){
  let a=byText.get(r.ko)||{...r,ids:[],ready:[]}
  a.favorite=true;a.zh=r.zh;byText.set(r.ko,a)
 }
 return [...byText.values()].sort((a,b)=>Number(!!b.ready.length)-Number(!!a.ready.length))
}

export function practicePage(api,i=-1,tab=0){
 const {names,six,get,frame,esc,allIDs,allDue,attempts,study,named,reason,say,addItem,practice,active,extras}=api
 const who=six.includes(i)?i:active(),valid=new Set(allIDs()),due=new Set(allDue()),rows=attempts()
 const misses=reviewItems(rows,i).filter(a=>valid.has(a.i))
 const filtered=rows.filter(e=>i===-1||e.with35?.includes?.(i)),today=filtered.filter(e=>e.day===api.date())
 const saved=get('queue36'),resume=Array.isArray(saved.q)?saved.q.filter(x=>valid.has(x)):[]
 const fav=get('fav35',[]).filter(r=>r&&(i===-1||r.i===i)&&typeof r.ko==='string'&&typeof r.zh==='string')
 const changes=get('changes36',[]).filter(r=>r&&(i===-1||r.group?.includes?.(i))&&typeof r.ko==='string'&&typeof r.original==='string')
 const pane=['错题','聊天词句','改写'][tab]
 frame('伙伴复习',`<section class="review36"><div class="summary36">${sticker(who)}<div><small>${i===-1?'全部学习记录':names[i]}　/　TODAY</small><h3>练习 ${today.length} 次 · 答对 ${today.filter(r=>r.r===3).length} 次</h3></div></div>
 <select aria-label="按伙伴筛选"><option value="-1">全部学习记录</option>${six.map(j=>'<option value="'+j+'">'+names[j]+'</option>').join('')}</select>
 ${resume.length?'<button class="white wide" id="resume36">继续上次的伙伴练习 · 剩 '+resume.length+' 题</button>':''}
 <div class="quick35">${['错题','聊天词句','改写'].map((label,j)=>`<button aria-pressed="${j===tab}" onclick="club35.practice(${i},${j})">${label}</button>`).join('')}</div>
 <div id="list36"></div></section>`,i<0?'go(0)':'club35.open('+i+')')
 const root=document.querySelector('.review36'),box=root.querySelector('#list36'),select=root.querySelector('select')
 select.value=String(i);select.onchange=()=>practice(+select.value,tab)
 if(resume.length)root.querySelector('#resume36').onclick=()=>study(resume,six.includes(saved.view?.[0])?saved.view[0]:-1,[0,1,2].includes(saved.view?.[1])?saved.view[1]:0)
 function drill(list){if(list.length)study([...new Set(list)],i,tab)}
 function button(label,fn,css='white'){let b=document.createElement('button');b.className=css;b.textContent=label;b.onclick=fn;return b}
 function card(kicker,title,detail,buttons){
  let a=document.createElement('article');a.className='panel item36'
  a.innerHTML='<small>'+esc(kicker)+'</small><h3>'+esc(title)+'</h3><p>'+esc(detail)+'</p><div class="quick35"></div>'
  a.lastElementChild.append(...buttons);box.append(a)
 }
 function empty(text){
  box.innerHTML='<article class="panel item36"><h3>'+pane+'里还没有内容</h3><p>'+text+'</p></article>'
  box.firstChild.append(button(tab?'打开 WISH TALK':due.size?'练习到期题目':'打开今日小剧场',()=>tab?window.club35.talk([who]):due.size?drill([...due].slice(0,3)):window.club35.scene(),'soft wide'))
 }
 if(tab===0){
  if(!misses.length){empty('已答对的错题会从这里移出，仍按 FSRS 计划复习。');return}
  box.append(button('先练最常错的 '+Math.min(5,misses.length)+' 题',()=>drill(misses.slice(0,5).map(a=>a.i)),'primary wide'))
  paginate(misses,a=>{
   let r=a.last
   card((due.has(a.i)?'已到期':'提前练')+' · 错过 '+a.count+' 次',named(a.i),r.day+' · '+(reason(r.id)||r.reason||'再试一次'),[button('重练这题',()=>drill([a.i]))])
  })
 }else if(tab===1){
  const list=chatCards(extras(),fav,i,due)
  if(!list.length){empty('在聊天里收藏句子或点「复习」，就能在这里听写和跟读。');return}
  const make=(r,k)=>addItem(r.ko,r.zh,k,r.detail||'WISH TALK/'+(r.i??i))
  const ready=list.filter(r=>!r.ids.length||r.ready.length)
  if(ready.length)box.append(button('练习收藏和到期词句 · '+Math.min(5,ready.length)+' 条',()=>drill(ready.slice(0,5).map(r=>r.ready[0]||make(r,0))),'primary wide'))
  paginate(list,r=>card((r.favorite?'已收藏 · ':'')+(!r.ids.length?'未练习':r.ready.length?'待复习':'已安排复习'),r.ko,r.zh,[
   button('播放',()=>api.dollSay(r.ko,speaker37(r,who))),button('听写',()=>drill([make(r,1)])),button('跟读',()=>drill([make(r,3)]))
  ]))
 }else{
  if(!changes.length){empty('聊天中的拼写改写和 AI 给出的改写建议会保存在本机。');return}
  paginate(changes,r=>card(r.source==='ai'?'AI 建议 · 请核对':'离线拼写提示',r.ko,'原句 · '+r.original+'\n'+(r.note||''),[
   button('听改写',()=>api.dollSay(r.ko,speaker37(r,who))),button('自己重写',()=>rewrite(api,r)),button('加入复习',e=>{addItem(r.ko,r.zh||'听写改写后的句子',1,'WISH TALK/'+r.group.join(','));e.currentTarget.textContent='已加入'})
  ]))
  box.insertAdjacentHTML('afterbegin','<small>改写记录仅存本机。主动加入复习的句子会按你的设置参与同步。</small>')
 }
 function paginate(list,render){
  let n=0,more=button('查看更多',next,'white wide')
  function next(){more.remove();list.slice(n,n+12).forEach(render);n+=12;if(n<list.length)box.append(more)}
  next()
 }
}

export function rewrite(api,r){
 const d=api.modal('自己重写',`<p>试着把这句话改得更自然。</p><p lang="ko">${api.esc(r.original)}</p><form class="retry36"><input aria-label="重写句子" placeholder="输入韩语" autocomplete="off" required><p role="status"></p><button class="primary wide">检查改写</button></form><button class="white wide">听参考句</button>`)
 const field=d.querySelector('input'),out=d.querySelector('[role=status]'),norm=x=>x.normalize().trim().replace(/[.?!。！？]+$/,'').replace(/\s+/g,' ')
 d.querySelector('form').onsubmit=e=>{e.preventDefault();let ok=norm(field.value)===norm(r.ko);out.textContent=ok?'和参考句一致。잘했어!':'参考写法 · '+r.ko+'。其他表达也可能成立。';if(ok)d.querySelector('.primary').textContent='再检查一次'}
 d.querySelector('.white.wide').onclick=()=>api.dollSay(r.ko,speaker37(r,api.active()));field.focus()
}
