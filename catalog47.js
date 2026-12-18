import {kind49,oldVoice} from './film49.js'
import {listen48} from './listen48.js'
import {tracks} from './tracks48.js'
const count48=Object.values(tracks).reduce((a,b)=>a+b.length,0)
import {archive} from './archive47.js'
import {sticker} from './friends.js'
const names=['SION','RIKU','YUSHI','JAEHEE','RYO','SAKUYA']
const partial=["0-174341505","3-228802577","3-226083134","4-219942809","3-218578306","3-218052041","4-216993031","3-216455846","4-214170745","2-166342680","3-211514786"]
const teams={
 '3-243118045':'01',
 '4-214673957':'012345',
 '3-214628861':'01',
 '3-210280147':'14',
 '4-209939873':'05',
 '2-164402660':'012345',
 '3-209080281':'23',
 '3-207547196':'012345',
 '1-163792975':'012345',
 '4-207790118':'04',
 '1-163201397':'012345',
 '1-163122369':'12',
 '3-206495938':'235',
 '3-206235160':'012345',
 '4-205376356':'145',
 '4-205147901':'13',
 '1-160113227':'012345',
 '4-200189785':'03',
 '4-199722756':'25',
 '3-199352721':'124',
 '3-198396985':'145',
 '1-158766188':'23',
 '4-198123128':'012',
 '3-196528441':'134',
 '1-157716102':'01',
 '4-195545797':'2345',
 '0-157292287':'012345',
 '0-157165810':'012345',
 '3-194909783':'345',
 '3-194270371':'012',
 '2-156503685':'135',
 '4-184005580':'012345',
 '3-180968111':'012345',
 '1-149990803':'012345',
 '0-148846270':'012345',
 '0-144790091':'012345',
 '4-168359067':'012345',
 '4-165512447':'012345',
 '1-141980564':'012345',
 '3-157796180':'012345',
 '0-137801854':'012345',
 '2-136638517':'012345',
 '3-152904978':'012345',
 '0-157820726':'012345','0-155835216':'012345',
 '2-172089980':'02','3-203963555':'02','3-200194477':'03','3-196233236':'23','4-193310732':'024','4-172617724':'05','3-172613142':'05'
}
export function members([id,,,who],tags={}){
 const a=names.indexOf(who)
 const chosen=Array.isArray(tags?.[id])?tags[id]:null
 return chosen?names.map((_,i)=>i).filter(i=>chosen.includes(i)):a>=0?[a]:[...(teams[id]||(partial.includes(id)?'3':''))].map(Number)
}
export function catalog({page,read,put,esc,notify,cleanup,define},diary,clips,sources,play){
 const $=s=>document.querySelector(s)
 let format='',mode=0,who=-1,term='',year='',star=false,limit=18,focus=''
 const records=archive.map((r,i)=>({r,i,nums:clips.flatMap((c,n)=>sources[c[1]][3]===r[0]?[n]:[])}))
 function open(){
 page('直播原声',`<div class="catalog47"><section class="panel"><div class="row"><strong>Weverse LIVE</strong><a class="link" href="https://weverse.io/nctwish/live" target="_blank" rel="noopener noreferrer">官方直播页</a></div>
 <div class="buttons50"><button class="soft" onclick="wish50.browse()">按台词找原声</button><button class="white" onclick="wish50.browse('','fresh')">新增短句</button><button class="white" onclick="wish60.speaker()">成员观察</button><button class="white" onclick="wish50.cache()">离线管理</button></div><div class="cast47">${names.map((name,i)=>`<button data-who="${i}">${sticker(i)}<small>${name}</small></button>`).join('')}</div>
 <div class="filters47">${['全部','多人','全员','团体账号','待确认'].map((s,n)=>`<button class="white" data-who="${[-1,6,7,8,9][n]}">${s}</button>`).join('')}</div>
 <div class="tabs47"><button data-mode="0">原声 · ${clips.length+count48}</button><button data-mode="1">全部回放 · ${archive.length}</button></div>
 <div class="search47"><input type="search" aria-label="搜索直播" placeholder="标题、成员或日期" id="q47"><select aria-label="年份" id="year47"><option value="">年份</option>${[...new Set(archive.map(a=>a[1].slice(0,4)))].map(v=>'<option>'+v+'</option>').join('')}</select><button id="fav47" class="white">收藏</button></div>
 <div class="types49">${['全部形式','视频直播','语音直播','视频＋语音','仅官方入口'].map((v,i)=>`<button class="white" data-type49="${i?v:''}">${v}</button>`).join('')}</div>
 <small id="count47"  role="status"></small></section><div id="results47"></div>
 <p><small>直播形式按已收录片段的画面标注，整场可能还有其他形式。日期按 Weverse 页面展示。成员分类依据官方署名、标题及公开出镜记录，包含已标记的多人场次。「等」表示仅确认部分成员。团体账号可能是个人或多人开播。官方回放的播放权限和有效性以 Weverse 为准。</small></p></div>`)
 $('#q47').value=term;$('#year47').value=year
 function reset(){limit=18;focus='';draw()}
 document.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{who=Number(b.dataset.who);if(who===9)mode=1;reset()})
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=Number(b.dataset.mode);if(!mode&&format==='仅官方入口')format='';reset()})
 $('#q47').oninput=e=>{term=e.target.value;reset()}
 $('#year47').onchange=e=>{year=e.target.value;reset()}
 document.querySelectorAll('[data-type49]').forEach(b=>b.onclick=()=>{format=b.dataset.type49;if(format==='仅官方入口')mode=1;reset()})
 $('#fav47').onclick=()=>{star=!star;reset()}
 function draw(){
 let tags=read('cast47',{}),fav=new Set(read('fav47',[])),logs=read('listening45',[]),answers=read('live46',{})
 let list=records.filter(({r,nums})=>{
 const [id,d,title,owner]=r,a=members(r,tags)
 return (!format||(format==='仅官方入口'?!tracks[id]&&!nums.length:kind49(id)===format))&&(who===-1||who===6&&a.length>=2&&a.length<6||who===7&&a.length===6||who===9&&!a.length||who===8&&owner==='NCT WISH'||a.includes(who))&&(!star||fav.has(id))&&d.startsWith(year)&&(mode||nums.length||tracks[id])&&[title,d,d.replaceAll('-','.'),owner,...a.map(i=>names[i]),...nums.map(n=>clips[n][3])].join(' ').toLowerCase().includes(term.trim().toLowerCase())
 })
 document.querySelectorAll('[data-who],[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.who!=null?+b.dataset.who===who:+b.dataset.mode===mode))
 $('#fav47').setAttribute('aria-pressed',star)
 document.querySelectorAll('[data-type49]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type49===format))
 $('#count47').textContent=(names[who]||({6:'多人',7:'全员',8:'团体账号',9:'待确认'})[who]||'全部成员')+'　·　'+list.length+' 场　/　'+list.reduce((s,x)=>s+x.nums.length+(tracks[x.r[0]]?.length||0),0)+' 段原声'
 $('#results47').innerHTML=list.slice(0,limit).map(({r,i,nums})=>{
 let [id,date,title,owner]=r,a=members(r,tags)
 const by=a.length===6?'全员':a.length?a.map(j=>names[j]).join(' · ')+(partial.includes(id)&&!tags[id]?' 等':''):'团体账号 · 待确认'
 return `<section class="panel ep47" id="row47-${i}"><div class="row"><small>${date}　/　${by}</small><button data-star="${i}" class="link" aria-pressed="${fav.has(id)}">${fav.has(id)?'已收藏':'收藏'}</button></div><h3 class="title50">${esc(title)}</h3>
 ${tracks[id]? `<button class="soft wide entry45" data-room="${i}"><span><small>${kind49(id)}　·　${tracks[id].length} 段</small><b>${kind49(id)==='语音直播'?'原声听写与跟读':'分段观看与精听'}</b></span><b>进入</b></button>`:`<small>${id==='4-244193000'?'受保护的回放，仅提供官方入口':'直播已结束，暂未取得官方回放。可导入本机音视频。'}</small>`}
 ${nums.map(n=>`<button class="white wide entry45" data-play="${n}"><span><small>${oldVoice(clips[n][0])?"语音":"视频"} · ${clips[n][2]}　${logs.find(l=>l.live===clips[n][0])?.logs.length?'已记录':answers[clips[n][0]]?'已写':'原声'}</small><b>${clips[n][3]}</b></span><b>播放</b></button>`).join('')}
 <div class="actions47"><a class="link" target="_blank" rel="noopener noreferrer" href="https://weverse.io/nctwish/live/${id}">官方回放</a><button class="link" data-import="${i}">导入音视频</button><button class="link" data-tag="${i}">标记成员</button></div></section>`
 }).join('')+(list.length>limit?'<button class="white wide" id="more47">加载更多</button>':'')+(list.length?'':'<section class="panel">当前条件下没有结果。<button class="soft wide" id="clear47">查看全部回放</button></section>')
 if($('#more47'))$('#more47').onclick=()=>{limit+=18;draw()}
 if($('#clear47'))$('#clear47').onclick=()=>{mode=1;who=-1;star=false;format=term=year='';focus='';limit=18;open()}
 }
 $('#results47').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if(d.room!=null){
  focus=b.closest('section').id
  const row=archive[d.room],a=members(row,read('cast47',{}))
  return listen48({page,read,put,esc,notify,cleanup,define},diary,row,a.length===6?'全员':a.map(i=>names[i]).join(' · ')||'NCT WISH')
 }
 if(d.play!=null){focus=b.closest('section').id;return play(+d.play)}
 if(d.star!=null){let [id]=archive[d.star],fav=new Set(read('fav47',[]));if(fav.has(id))fav.delete(id);else fav.add(id);put('fav47',[...fav]);draw()}
 if(d.import!=null){let [,date,title]=archive[d.import];diary.create((date+' · '+title).slice(0,60))}
 if(d.tag!=null){
 const row=archive[d.tag],tags=read('cast47',{}),ids=members(row,tags)
 let form=document.createElement('div');form.className='tag47'
 form.innerHTML=names.map((name,j)=>`<label><input type="checkbox" value="${j}" ${ids.includes(j)?'checked':''}> ${name}</label>`).join('')+'<button class="soft">保存</button><button class="white">恢复默认</button>'
 form.querySelectorAll('button').forEach((el,j)=>el.onclick=()=>{if(j)delete tags[row[0]];else tags[row[0]]=[...form.querySelectorAll('input:checked')].map(x=>+x.value);put('cast47',tags);draw();notify('已更新成员分类')})
 b.closest('section').append(form);b.disabled=true
 }
 }
 draw()
 if(focus)document.getElementById(focus)?.scrollIntoView({block:'center'})
 }
 return open
}
