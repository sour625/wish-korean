import {paintPaper,pdf110} from './album110.js'
import {names34,stamp,sticker} from './friends.js'
import {blob45} from './listen45.js'
import {rows50} from './study50.js'
const titles=['封面','成长','日记','收藏','来信']
const moods=['平静','开心','期待','有点累','低落']
const shades=[['#e4f5c9','#315641','#a7d77e'],['#ffdee7','#753f59','#f09fbb'],['#dbeaff','#274877','#90bcf5']]
const pad=n=>String(n).padStart(2,'0')
const parse=s=>new Date(...s.split('-').map((v,i)=>i===1?+v-1:+v))
const fmt=s=>s.split('-').map((n,i)=>i?pad(n):n).join('.')
const image=async src=>{const im=new Image();im.src=src;await im.decode();return im}
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
function crop(g,im,x,y,w,h){
 const z=Math.max(w/im.width,h/im.height)
 g.drawImage(im,(im.width-w/z)/2,(im.height-h/z)/2,w/z,h/z,x,y,w,h)
}
async function photo(file,key,current=()=>true){
 if(!file||!file.type.startsWith('image/'))throw Error()
 const src=URL.createObjectURL(file)
 try{
 const im=await image(src),z=Math.min(1,1280/Math.max(im.width,im.height)),c=canvas(Math.round(im.width*z),Math.round(im.height*z))
 c.getContext('2d').drawImage(im,0,0,c.width,c.height)
 const blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.85))
 if(!blob)throw Error()
 if(!current())return null;await blob45(key,blob);return c
 }finally{URL.revokeObjectURL(src)}
}
async function load(key){
 const b=await blob45(key)
 if(!b)return null
 const url=URL.createObjectURL(b)
 try{return await image(url)}finally{URL.revokeObjectURL(url)}
}
export function entries102(store){
 return [...new Set([...Object.keys(store.styles||{}),...Object.keys(store)].map(k=>k.match(/^journal(\d{4}-\d{1,2}-\d{1,2})(?:Text|Book)?$/)?.[1]).filter(Boolean))].sort((a,b)=>parse(b)-parse(a))
}
export function book102(api,opt){
 const {esc:E,put,read,attempts,day,doll,notify,bank,lessons,download,grade}=api
 const {show,profile,lesson,mart,modal}=opt
 const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
 const raw=()=>read('mart32',{}),data=()=>read('book102',{})
 const B=(label,fn,cls='white')=>`<button class="${cls}" onclick="wishBook.${fn}">${E(label)}</button>`
 const store=(k,v)=>{try{put(k,v);return true}catch{notify('空间不足，未保存。请先导出本页。');return false}}
 const entries=()=>entries102(raw())
 const pal=()=>Number.isInteger(data().pal)&&names34[data().pal]?data().pal:doll.active()
 const exportPNG=(c,name)=>c.toBlob(b=>b?download(b,name+'.png'):notify('图片导出失败，请重试'))
 let sheets
 function assets(){return sheets??=image('./dolls.jpg').catch(()=>{sheets=null;return null})}
 function shell(i,content){
 show(`<div class="wb102"><div class="row heading"><button class="link" onclick="go(3)">‹ 我的</button><h2>MY WISH BOOK</h2><small>0${i+1} / 05</small></div><div class="tabs102">${titles.map((s,n)=>`<button aria-pressed="${i===n}" onclick="wishBook.open(${n})">${s}</button>`).join('')}</div>${content}</div>`)
 }
 function open(i=0){return [cover,record,diary,inserts,letters][i]()}
 function cover(){
 const a=attempts(),info=profile.read(),p=data(),old=raw()
 if(!p.no||!p.join){p.no=crypto.randomUUID().slice(0,8).toUpperCase();p.join=a[0]?.day||day();store('book102',p)}
 const templates=['青苹果','樱花粉','晴空蓝']
 shell(0,`<div class="spread102"><section class="paper102"><div class="kicker102">WISH ID　 /　 나의 학생증</div><button id="flip102" aria-label="翻转名片"><canvas width="1620" height="1020"></canvas></button><div class="row"><button class="link" id="side102">翻到背面 ↻</button>${B('翻开成长档案 ›','open(1)','soft')}</div></section><section class="panel form102"><h3>我的学习名片</h3><div class="swatches102">${templates.map((s,j)=>`<button data-skin="${j}" style="background:${shades[j][0]};color:${shades[j][1]}">${s}</button>`).join('')}</div>
 <label>名片伙伴<select id="pal102">${names34.map((s,j)=>`<option value="${j}" ${pal()===j?'selected':''}>${s}</option>`).join('')}</select></label>
 <label>最喜欢的歌<input id="song102" maxlength="42" value="${E(p.song||'')}" placeholder="NCT WISH · WISH"></label>
 <label>韩语座右铭<input id="motto102" maxlength="60" value="${E(p.motto||'')}" placeholder="오늘도 한 걸음"></label>
 <button class="white" onclick="openProfile(102)">编辑昵称、韩文名与生日</button>
 <label>自选头像<input type="file" accept="image/*" id="avatar102"></label><button class="link" id="clearAvatar102">移除头像</button>
 <label class="check102"><input type="checkbox" checked id="hide102">隐藏姓名、生日、头像、编号和入学日期</label><small>导出与当前预览一致。歌曲和座右铭仍会显示。</small>
 <button class="primary" id="saveID102">保存当前面 PNG</button>${old.profileText||old.styles?.profile?'<button class="white" onclick="mart.edit(\'profile\')">查看旧版名片</button>':''}</section></div>`)
 const c=$('#flip102 canvas'),g=c.getContext('2d')
 let back=false,avatar=null,img=null,rev=0
 function draw(){
 const hide=$('#hide102').checked,[bg,ink,accent]=shades[p.skin]||shades[0]
 all('[data-skin]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.skin===(p.skin||0))))
 g.fillStyle=bg;g.fillRect(0,0,1620,1020);g.fillStyle=accent
 for(let i=0;i<17;i++){g.beginPath();g.arc(60+i*96,955,10,0,Math.PI*2);g.fill()}
 const text=(s,x,y,size,max=1400,style='600')=>{g.fillStyle=ink;g.font=style+' '+size+'px system-ui,sans-serif';g.fillText(s,x,y,max)}
 text('W I S H   /   K O R E A N',88,117,39);text(hide?'MY WISH BOOK':'NO. '+p.no,1130,117,38,405)
 g.fillStyle=ink;g.fillRect(88,164,1444,3)
 if(!back){
 g.save();g.beginPath();g.arc(408,533,298,0,Math.PI*2);g.clip();g.fillStyle='#fffdf5';g.fillRect(70,190,680,680)
 if(avatar&&!hide)crop(g,avatar,110,235,596,596)
 else if(img)stamp(g,img,pal(),408,533,488)
 g.restore()
 text(hide?'WISH STUDENT':info.name||'625',790,350,78,742,'800')
 text(hide?'한국어 학습자':info.ko||'한국어 학습자',790,438,47,730)
 text(names34[pal()]+'   /   LV. '+grade(lesson()),790,590,48,735)
 text('学习 '+new Set(a.map(e=>e.day)).size+' 天',790,686,48)
 text(p.motto||'오늘도 한 걸음',790,823,47,730,'500')
 }else{
 text('ON REPEAT',95,290,38)
 text(p.song||'WISH',90,416,94,1370,'800')
 text(p.motto||'오늘도 한 걸음',98,560,62,1400)
 text('课程阶段   LV. '+grade(lesson())+'     /     '+names34[pal()],98,726,45)
 if(!hide)text('入学   '+fmt(p.join)+'       生日   '+(info.month?pad(info.month)+' / '+pad(info.day):'未填写'),98,835,44)
 }
 $('#side102').textContent=back?'翻到正面 ↻':'翻到背面 ↻'
 }
 const flip=()=>{back=!back;draw();if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&localStorage.motion!=='off')c.animate?.([{transform:'perspective(800px) rotateY(-55deg)'},{transform:'none'}],{duration:260})}
 $('#flip102').onclick=$('#side102').onclick=flip
 const update=()=>{store('book102',p);draw()}
 all('[data-skin]').forEach(b=>b.onclick=()=>{p.skin=+b.dataset.skin;update()})
 for(const k of ['song','motto','pal'])$('#'+k+'102').oninput=e=>{p[k]=k==='pal'?+e.target.value:e.target.value;update()}
 $('#hide102').onchange=draw
 $('#saveID102').onclick=()=>exportPNG(c,back?'WISH-ID-back':'WISH-ID-front')
 $('#avatar102').onchange=async e=>{const file=e.target.files[0];if(!file)return;const token=++rev;e.target.value='';try{const next=await photo(file,'wb102-avatar',()=>rev===token&&c.isConnected);if(token!==rev||!next)return;avatar=next;if(c.isConnected){if($('#hide102').checked)notify('头像已保存，取消隐藏即可预览');draw()}}catch{notify('头像读取失败，请试试 JPG 或 PNG')}}
 $('#clearAvatar102').onclick=async()=>{const token=++rev;try{await blob45('wb102-avatar',null);if(token===rev){avatar=null;if(c.isConnected)draw()}}catch{notify('头像移除失败')}}
 draw();assets().then(v=>{img=v;if(c.isConnected)draw()});load('wb102-avatar').then(v=>{if(!rev)avatar=v;if(c.isConnected)draw()}).catch(()=>{if(c.isConnected)notify('头像加载失败，请检查本机空间')})
 }
 function record(){
 const a=attempts(),days=new Set(a.map(e=>e.day))
 shell(1,`<section class="paper102"><div class="kicker102">LEARNING RECORD　 /　 학습 기록</div><h2>${E(profile.address(profile.read()))} 的学习档案</h2><div class="metrics102">${[[days.size,'学习天数'],[Math.round(a.reduce((n,e)=>n+(e.sec||0),0)/60),'累计分钟'],[new Set(a.filter(e=>e.r===3).map(e=>e.i)).size,'答对过的知识点']].map(([v,l])=>'<div><b>'+v+'</b>'+l+'</div>').join('')}</div><p>当前课程阶段 LV. ${grade(lesson())}　·　第 ${lesson()+1} 课</p><p>${E(lessons[lesson()][0])}</p>${B('写今天的日记 ›','open(2)','primary wide')}<button class="white wide" onclick="ten.map()">韩语记忆地图</button><button class="soft wide" onclick="eleven.life()">我的韩语人生时间轴</button><div class="paths110"><button class="white" onclick="passport()">学习护照</button><button class="white" onclick="growth.monthly()">月度手账</button><button class="white" onclick="annual()">年度回顾</button><button class="white" onclick="nine.timeline()">成长曲线</button></div></section>`)
 }
 function learned(date){
 const a=attempts().filter(e=>e.day===date)
 return [...new Set(a.map(e=>e.item?.ko|| (e.i<384?lessons[e.i>>3][[1,6,4,9,10,4,3,8][e.i%8]]:bank[e.i-1000]?.[0])).filter(Boolean))]
 }
 function reply(i,n,mood){
 const tone=['오늘은 마음이 편안했구나.','좋은 일이 있었구나!','나도 기대돼!','오늘은 푹 쉬자.','괜찮아, 천천히 가자.'][mood]
 const line=['한 문장씩 같이 해 보자.','내일도 같이 하자!','한 줄만 써도 충분해.','좋아하는 노래 한 곡 들을까?','네 속도로 해도 돼.','내일은 무슨 말을 배울까?'][i]
 return [tone,line,n?'这天练过 '+n+' 个表达。':''].filter(Boolean).join(' ')
 }
 function diary(date=day(),add=-1){
 const key='journal'+date,base=raw(),meta=base[key+'Book']||{},items=mart.pieces(key),words=learned(date),own=mart.inventory(),who=meta.pal??pal()
 const pageDate=parse(date),year=pageDate.getFullYear(),m=pageDate.getMonth(),days=new Date(year,m+1,0).getDate(),rows=entries()
 shell(2,`<div class="spread102 journal102"><aside class="panel form102"><details class="dates103" ${matchMedia("(min-width: 790px)").matches?"open":""}><summary>日历与搜索　${fmt(date)}</summary><div class="row">${B('‹','month(-1)')}<b>${year} 年 ${m+1} 月</b>${B('›','month(1)')}</div>
 <div class="calendar102">${[...'一二三四五六日'].map(v=>'<small>'+v+'</small>').join('')}${'<span></span>'.repeat((new Date(year,m,1).getDay()+6)%7)}${Array.from({length:days},(_,i)=>{const k=year+'-'+(m+1)+'-'+(i+1);return `<button data-date="${k}" aria-label="${k}${rows.includes(k)?' 已记录':''}" aria-pressed="${date===k}" class="${rows.includes(k)?'has102':''}">${i+1}</button>`}).join('')}</div>
 <div class="row">${B('回今天','open(2)','link')}${B('本月回忆册','monthBook()','soft')}</div>
 <input type="search" id="find102" placeholder="搜索中韩文日记" aria-label="搜索日记"><div id="results102"></div><div class="paths110"><button class="white" id="pdf110">整月 PDF</button><button class="white" onclick="eleven.media()">加密迁移</button></div></details>
 <details><summary>当天练过的表达 · ${words.length}</summary>${words.map((s,i)=>'<button class="white wide" data-word102="'+i+'">'+E(s)+'</button>').join('')||'<p>完成练习后，可以从这里摘录原句。</p>'}</details></aside>
 <section class="paper102 form102"><div class="row"><button class="link" aria-label="前一天" onclick="wishBook.turn(-1)">‹</button><b>${fmt(date)}　일기</b><button class="link" aria-label="后一天" onclick="wishBook.turn(1)">›</button><small id="saved102" role="status">${rows.includes(date)?'已保存':'自动保存到本机'}</small></div>
 <div class="swatches102">${moods.map((v,i)=>'<button data-mood="'+i+'" aria-pressed="'+(meta.mood===i)+'">'+v+'</button>').join('')}</div>
 <textarea id="text102" rows="5" maxlength="1200" placeholder="오늘은…　用中文或韩语记下今天" aria-label="日记正文">${E(base[key+'Text']||'')}</textarea>
 <details><summary>韩语纠错与自然表达</summary><p>发送日记正文和课程等级给你设置的 AI 中转服务，不附照片或手写。</p><button id="correct102" class="soft">检查这一页</button><button id="extract110" class="white">提取 5 个表达</button><p id="response102" role="status"></p><div id="harvest110"></div></details>
 <div class="row"><button class="soft" id="pen102" aria-pressed="false">手写</button><button class="white" id="undo102">撤销笔画</button><button class="white" id="redo110">重做</button><label class="pick102">加照片<input hidden type="file" id="photo102" accept="image/*"></label><button id="clear102" class="link" hidden>移除照片</button></div>
 <details><summary>纸张与照片</summary><div class="paths110"><select aria-label="纸张颜色" id="paper110"><option>奶油白</option><option>薰衣草</option><option>薄荷</option><option>樱粉</option></select><select aria-label="纸张纹理" id="rule110"><option>点阵</option><option>横线</option><option>空白</option></select></div><label>照片缩放<input id="zoom110" type="range" min="1" max="4" step=".05"></label></details>
 <canvas id="sheet102"  width="960" height="640" aria-label="日记手写和贴纸画布"></canvas><small id="tip102">点贴纸添加，拖动可调位置。开启手写后可用手指或 Pencil 书写。</small>
 <div id="tools102" hidden><label>大小<input type="range" min="6" max="86" id="size102"></label><label>旋转<input type="range" min="-180" max="180" id="turn102"></label><button class="white" id="lower110">下移</button><button class="white" id="raise110">上移</button><button class="link" id="remove102">移除</button></div>
 <div class="tray102 shop32">${own.map(x=>'<button class="white" data-item102="'+x.i+'" aria-label="'+E(x.name)+'">'+x.art+'</button>').join('')}</div>
 <div class="reply102">${sticker(who)}<span><b>${names34[who]}</b><br><span id="reply102">${reply(who,words.length,meta.mood)}</span></span></div>
 <button class="primary wide" id="export102">保存本页 PNG</button><small>照片与手写默认只留在本机。可在日历中导出整月 PDF 或加密迁移。</small></section></div>`)
 const field=$('#text102'),c=$('#sheet102'),g=c.getContext('2d'),picKey='wb102-photo-'+date,inkKey='wb102-ink-'+date
 let selected=-1,pen=false,drag=null,ink=[],pic=null,ready=false,media=false,rev=0
 const redo=[],touch=new Map()
 let pinch=null
 actions.turn=n=>diary(day(new Date(year,m,pageDate.getDate()+n)))
 const changed=()=>{const v=raw();v.styles={...v.styles,[key]:items};v[key+'Text']=field.value;v[key+'Book']={...meta,pal:who}
 $('#saved102').textContent=store('mart32',v)?'已保存':'保存失败'
 all('[data-date]').find(el=>el.dataset.date===date)?.classList.add('has102')}
 field.oninput=changed
 all('[data-date]').forEach(el=>el.onclick=()=>diary(el.dataset.date))
 all('[data-mood]').forEach(el=>el.onclick=()=>{meta.mood=+el.dataset.mood;$('#reply102').textContent=reply(who,words.length,meta.mood);all('[data-mood]').forEach(b=>b.setAttribute('aria-pressed',String(el===b)));changed()})
 all('[data-word102]').forEach(el=>el.onclick=()=>{field.value=(field.value+(field.value?'\n':'')+words[el.dataset.word102]).slice(0,1200);changed();field.focus()})
 $('#find102').oninput=e=>{const q=e.target.value.trim().toLowerCase(),v=raw(),r=$('#results102')
 r.replaceChildren();if(!q)return
 for(const s of entries().filter(s=>(s+' '+(v['journal'+s+'Text']||'')).toLowerCase().includes(q))){
 const b=document.createElement('button');b.className='white wide';b.textContent=fmt(s)+'　'+(v['journal'+s+'Text']||'').slice(0,22);b.onclick=()=>diary(s);r.append(b)}
 if(!r.children.length)r.textContent='没有找到相关日记'}
 $('#correct102').onclick=async e=>{
 const el=e.currentTarget,t=field.value.trim(),out=$('#response102')
 if(!t)return notify('先写一段日记')
 el.disabled=true;out.textContent='正在检查…'
 try{const result=await api.ask('按当前韩语 '+grade(lesson())+' 级水平，将以下学习日记改成自然的韩语日记体，保留原意。用简体中文逐点解释语法和用词，并给一个口语替换。日记正文：'+t)
 out.textContent=field.value.trim()===t?result:'正文已修改，请重新检查。'}catch(e){out.textContent=e.message}finally{el.disabled=false}}
 function draw(clean=false){
 paintPaper(g,meta,pic,ink)
 if(media)items.forEach((z,i)=>{mart.paint(g,960,640,z);if(!clean&&selected===i&&!pen){g.save();g.strokeStyle='#628169';g.lineWidth=2;g.setLineDash([8,7]);const s=z.w*9.6;g.strokeRect(z.x*9.6-s/2,z.y*6.4-s/2,s,s);g.restore()}})
 }
 function tools(){
 const z=items[selected];$('#tools102').hidden=!z||pen
 if(z){$('#size102').value=z.w;$('#turn102').value=z.r}
 $('#pen102').setAttribute('aria-pressed',String(pen));$('#clear102').hidden=!pic
 draw()
 }
 for(const k of ['paper','rule','zoom']){
 const el=$('#'+k+'110')
 if(k==='zoom')el.value=meta.zoom||1;else el.selectedIndex=meta[k]||0
 el.oninput=()=>{meta[k]=k==='zoom'?+el.value:el.selectedIndex;changed();draw()}
 }
 for(const [id,n] of [['lower',-1],['raise',1]])$('#'+id+'110').onclick=()=>{
 const dest=selected+n;if(selected<0||!items[dest])return
 items.splice(dest,0,items.splice(selected,1)[0]);selected=dest;tools();changed()
 }
 $('#pdf110').onclick=async e=>{
 const el=e.currentTarget;el.disabled=true;el.textContent='排版中…'
 try{await pdf110(entries().filter(k=>k.startsWith(year+'-'+(m+1)+'-')).reverse(),raw(),year+' / '+pad(m+1),mart,load,download)}
 catch(err){notify(err.message||'本月导出失败，请检查贴纸缓存')}finally{el.disabled=false;el.textContent='整月 PDF'}
 }
 $('#extract110').onclick=async e=>{
 const el=e.currentTarget,t=field.value.trim(),out=$('#harvest110');if(!t)return notify('先写一段正文')
 el.disabled=true;out.textContent='正在整理…'
 try{
 const v=await api.ask('从以下日记提取最多五个适合当前等级的韩语短语或完整句子。只回复 JSON 二维数组，每行 [韩文,中文]，勿添加其他内容。'+t)
 if(field.value.trim()!==t){out.textContent='正文已改动，请重试。';return}
 const data=JSON.parse(v.slice(v.indexOf('['),v.lastIndexOf(']')+1))
 out.textContent='核对 AI 建议后点选，明天回忆、七天后尝试复述。'
 for(const x of data.slice(0,5)){
 if(!Array.isArray(x)||!x.every(w=>typeof w==='string'&&w.length<250)||!/[가-힣]/.test(x[0])||!x[1])continue
 const b=document.createElement('button');b.className='white wide';b.textContent=x[0]+' · '+x[1]
 b.onclick=()=>{window.eleven.schedule(api.add(x[0],x[1],2,'手账填空 · '+date),1);window.eleven.schedule(api.add(x[0],x[1],4,'手账复述 · '+date),7);b.disabled=true;b.textContent='已安排 · '+x[0]};out.append(b)
 }
 }catch(err){out.textContent='没有生成练习。'+err.message}finally{el.disabled=false}
 }
 const insert=i=>{if(items.length>=48)return notify('本页最多 48 张贴纸');if(!own.some(x=>x.i===i))return
 pen=false;selected=items.push({i,x:56+items.length%4*6,y:36+items.length%5*9,w:22,r:0})-1;changed();tools()}
 all('[data-item102]').forEach(b=>b.onclick=()=>insert(+b.dataset.item102))
 $('#pen102').onclick=()=>{pen=!pen;tools()}
 $('#remove102').onclick=()=>{items.splice(selected,1);selected=-1;changed();tools()}
 for(const [id,k] of [['size','w'],['turn','r']])$('#'+id+'102').oninput=e=>{items[selected][k]=+e.target.value;draw();changed()}
 const point=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*640/r.height]}
 c.onpointerdown=e=>{
 if(!ready)return
 if(pic&&!pen&&e.pointerType==='touch'){
 touch.set(e.pointerId,point(e));c.setPointerCapture(e.pointerId)
 if(touch.size===2){drag=null;const [a,b]=[...touch.values()];pinch=[Math.hypot(a[0]-b[0],a[1]-b[1])||1,meta.zoom||1];return}
 }
 if(drag)return
 const [x,y]=point(e)
 if(pen){redo.length=0;ink.push([[x,y],[x+.1,y]])}
 else selected=items.findLastIndex(z=>Math.max(Math.abs(z.x*9.6-x),Math.abs(z.y*6.4-y))<z.w*4.8)
 const z=items[selected];if(pen||z){c.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:x-(z?.x||0)*9.6,y:y-(z?.y||0)*6.4}}
 tools()}
 c.onpointermove=e=>{
 if(touch.has(e.pointerId))touch.set(e.pointerId,point(e))
 if(pinch&&touch.size===2){const [a,b]=[...touch.values()];meta.zoom=Math.max(1,Math.min(4,pinch[1]*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch[0]));$('#zoom110').value=meta.zoom;draw();return}
 if(!drag||drag.id!==e.pointerId)return
 const [x,y]=point(e)
 if(pen&&ink.length)ink.at(-1).push([x,y])
 else Object.assign(items[selected],{x:Math.min(100,Math.max(0,(x-drag.x)/9.6)),y:Math.min(100,Math.max(0,(y-drag.y)/6.4))})
 draw()}
 let stroke121=0
 function saveInk(){
 changed()
 const n=++stroke121,el=$('#saved102')
 if(el.textContent==='已保存')el.textContent='笔迹保存中…'
 blob45(inkKey,ink).then(()=>{if(n===stroke121&&el.isConnected&&el.textContent==='笔迹保存中…')el.textContent='已保存'}).catch(()=>{if(el.isConnected)el.textContent='笔迹保存失败';notify('手写保存失败，请导出本页')})
 }
 c.onlostpointercapture=e=>{touch.delete(e.pointerId);if(pinch){pinch=null;changed()}
 if(drag?.id!==e.pointerId)return
 if(!pen&&items[selected])for(const k of ['x','y'])if(Math.abs(items[selected][k]-50)<2)items[selected][k]=50
 drag=null;pen?saveInk():changed();draw()}
 $('#undo102').onclick=()=>{if(!drag&&ink.length){redo.push(ink.pop());saveInk();draw()}}
 $('#redo110').onclick=()=>{if(!drag&&redo.length){ink.push(redo.pop());saveInk();draw()}}
 const upload=$('#photo102'),remove=$('#clear102')
 upload.onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 const token=++rev
 upload.value=''
 try{
 const result=await photo(file,picKey,()=>token===rev&&c.isConnected)
 if(token!==rev)return
 if(!result){notify('已离开原日记，未添加照片');return}
 if(c.isConnected){pic=result;meta.zoom=1;tools();changed()}
 else{const v=raw();v[key+'Book']={...v[key+'Book'],zoom:1};store('mart32',v)}
 }catch{notify('照片保存失败，请检查图片或本机空间')}
 }
 remove.onclick=async()=>{
 if(!confirm('移除本页照片？'))return
 const token=++rev
 try{await blob45(picKey,null);if(token===rev&&c.isConnected){pic=null;meta.zoom=1;tools();changed()}}
 catch{notify('移除失败，请重新打开日记后重试')}
 }
 $('#export102').disabled=true
 $('#export102').onclick=()=>{
 if(items.length&&!media)return notify("贴纸尚未加载，请联网后导出")
 draw(true)
 const lines=[]
 g.font='34px sans-serif'
 for(const line of field.value.split('\n')){let t='';for(const ch of line){if(g.measureText(t+ch).width>954){lines.push(t);t=''}t+=ch}lines.push(t)}
 if(lines.length>150){draw();return notify("换行过多，请减少空行后导出")}
 const out=canvas(1080,920+lines.length*53),ctx=out.getContext('2d')
 ctx.fillStyle='#faf8ef';ctx.fillRect(0,0,out.width,out.height);ctx.fillStyle='#234738';ctx.font='bold 32px sans-serif';ctx.fillText('MY WISH BOOK   /   '+fmt(date)+'    '+(moods[meta.mood]||''),60,84)
 ctx.drawImage(c,60,130);ctx.font='34px sans-serif';lines.forEach((s,i)=>ctx.fillText(s,60,850+i*53,960))
 exportPNG(out,'WISH-Diary-'+date);draw()
 }
 actions.month=n=>{diary(day(new Date(year,m+n,1)));$('.dates103').open=true}
 actions.monthBook=()=>{
 const v=raw(),dates=entries().filter(k=>k.startsWith(year+'-'+(m+1)+'-')).reverse()
 const d=modal(year+' 年 '+(m+1)+' 月 · 回忆册','<p>'+dates.length+' 篇日记 · '+new Set(attempts().filter(e=>e.day?.startsWith(year+'-'+(m+1)+'-')).map(e=>e.day)).size+' 天学习</p><section class="month102"></section>')
 if(!dates.length)d.lastChild.textContent='这个月还没有日记。选一天，写下第一句吧。'
 for(const k of dates){const b=document.createElement('button');b.className='paper102';b.textContent=fmt(k)+'　'+(moods[v['journal'+k+'Book']?.mood]||'')+'\n'+(v['journal'+k+'Text']||'照片、手写或贴纸页');b.onclick=()=>{d.close();diary(k)};d.lastChild.append(b)}
 }
 if(add>=0)insert(add)
 if(!own.length)$('.tray102').innerHTML='<button class="white wide" onclick="mart.open()">去心愿商店选贴纸</button>'
 if(!rows.length)$('#find102').placeholder='按日期或正文搜索'

 draw()
 Promise.all([mart.ready().then(()=>true,()=>false),blob45(inkKey),load(picKey)]).then(([ok,lines,im])=>{if(!c.isConnected)return;media=ok;if(!ok)notify("贴纸暂未加载，联网后重新打开")
 ink=lines||[];if(!rev)pic=im;ready=true;tools();$('#export102').disabled=false}).catch(()=>notify('画布资源未就绪，请检查离线缓存或本机空间'))
 }
 function inserts(){
 const keys=new Set([...read('marked48',[]),...attempts().map(e=>e.item?.live50)])
 const map=new Map(rows50.map(r=>[r.key,r]))
 const clips=[...keys].reverse().map(k=>map.get(k)).filter(Boolean)
 shell(3,`<section class="paper102"><div class="kicker102">ARCHIVE　 /　 보관함</div><h2>原声与纪念卡</h2><button class="primary wide" onclick="eleven.spoken()">我终于能说出来了</button><div class="paths110"><button class="white" onclick="eleven.ears()">成员听力档案</button><button class="white" onclick="space31(7)">阶段歌单</button><button class="white" onclick="eleven.collection()">双击收藏</button></div><button class="soft" onclick="memories()">学习纪念卡</button> <button class="white" onclick="ten.wins()">终于听懂的话</button><h3>收藏与练过的原声 · ${clips.length}</h3><div id="clips102"></div><button id="more102" class="link wide">更多原声</button></section>`)
 let at=0;$('#more102').onclick=()=>{const page=clips.slice(at,at+15);for(const r of page){const b=document.createElement('button');b.className='white wide';b.textContent=r.ko;b.onclick=()=>window.nine.daily(r.n);$('#clips102').append(b)}at+=page.length;$('#more102').hidden=at>=clips.length}
 $('#more102').click();if(!clips.length)$('#clips102').innerHTML='<button class="white wide" onclick="nine.library()">去原声选集收藏第一句</button>'
 }
 function letters(){
 const i=pal()
 shell(4,`<section class="paper102 letter102"><div class="kicker102">FROM　 /　 ${names34[i]}</div>${sticker(i)}<p>${reply(i,learned(day()).length,raw()['journal'+day()+'Book']?.mood)}</p><p>已经一起记录了 ${entries().length} 天。</p><button class="soft" onclick="doll.note(${i})">打开伙伴留言</button><button class="white" onclick="eleven.companion()">今日陪学</button> ${B('回到封面','open(0)')}</section>`)
 }
 const actions={open,diary}
 return actions
}

