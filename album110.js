import {blob45} from './listen45.js'
const b64=bytes=>{let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s)}
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
export function migrate110({modal,lockData,unlockData,download,read,put,checkpoint,notify,remote}){
 const d=modal('手账加密迁移','<p>按月导出文字、照片、手写和贴纸位置。文件可通过私网或隔空投送带到另一台设备。仅在本机解密，无法找回密码。贴纸需在目标设备已解锁。</p><input type="month" aria-label="选择月份"><input type="password" minlength="8" placeholder="至少八位的独立备份密码" autocomplete="new-password"><button class="soft wide" id="bundle110">生成加密文件</button><label>从文件恢复<input type="file" accept=".json"></label><p>使用 11.0 或更新的私网服务时，也可以按月发送加密备份。月份和版本号对服务器可见。</p><div class="paths110"><button class="soft" id="upload110">备份到私网</button><button class="white" id="pull110">从私网恢复</button></div><p role="status"></p>')
 const [month,pass,file]=d.querySelectorAll('input'),status=d.querySelector('[role=status]'),button=d.querySelector('#bundle110')
 const now=new Date();month.value=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')
 const valid=k=>{
 const m=/^journal(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(k)
 if(!m)return false
 const d=new Date(+m[1],+m[2]-1,+m[3])
 return k==='journal'+d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()
 }
 const handles=k=>['wb102-photo-'+k.slice(7),'wb102-ink-'+k.slice(7)]
 const upload=d.querySelector('#upload110'),pull=d.querySelector('#pull110')
 function busy121(yes){
 for(const el of [month,pass,file,button,upload,pull])el.disabled=yes
 }
 upload.onclick=()=>build(true)
 button.onclick=()=>build(false)
 async function build(send){
 busy121(true)
 try{
 if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month.value))throw Error('请选择要备份的月份')
 const [y,m]=month.value.split('-'),v=read('mart32',{}),pages=[]
 if(pass.value.length<8)throw Error('请输入至少八位密码')
 const keys=new Set([...Object.keys(v.styles||{}),...Object.keys(v).map(k=>k.replace(/(Text|Book)$/,''))])
 for(const k of keys)if(valid(k)&&k.startsWith('journal'+y+'-'+Number(m)+'-')){
 const [pic,ink]=await Promise.all(handles(k).map(key=>blob45(key)))
 pages.push({k,text:v[k+'Text']||'',meta:v[k+'Book']||{},items:v.styles?.[k]||[],img:pic?b64(new Uint8Array(await pic.arrayBuffer())):'',ink:ink||[]})
 }
 if(!pages.length)throw Error('这个月还没有日记')
 const data=await lockData({type:'wish-book-11',pages},pass.value)
 if(send){
 const key=y+'-'+m
 if(JSON.stringify(data).length>15500000)throw Error('本月超过私网单次容量，请使用加密文件')
 const r=await remote({month:key})
 if(r.box){
 const prev=await unlockData(r.box,pass.value)
 const old=prev.pages.filter(a=>!pages.some(b=>a.k===b.k))
 const conflicts=prev.pages.filter(a=>pages.some(b=>a.k===b.k&&JSON.stringify(a)!==JSON.stringify(b)))
 if(!confirm('保留私网独有的 '+old.length+' 页。以下日期将使用本机版本：'+(conflicts.map(a=>a.k.slice(7)).join('、')||'无')+'。确认备份？'))return
 pages.push(...old)
 }
 const box=r.box?await lockData({type:'wish-book-11',pages},pass.value):data
 if(JSON.stringify(box).length>15500000)throw Error('合并后超过私网单次容量，请使用加密文件')
 await remote({month:key,revision:r.revision,box});status.textContent='已备份 '+pages.length+' 页到私网';return
 }
 download(new Blob([JSON.stringify(data)],{type:'application/json'}),'WISH-'+month.value+'.json')
 status.textContent='已生成 '+pages.length+' 页加密备份'
 }catch(e){status.textContent=e.message}finally{busy121(false)}
 }
 pull.onclick=()=>restore(null)
 file.onchange=()=>{if(file.files[0])restore(file.files[0])}
 async function restore(f){
 busy121(true)
 try{
 const box=f?JSON.parse(await f.text()):(await remote({month:month.value})).box
 if(!box)throw Error('该月份还没有私网备份')
 const data=await unlockData(box,pass.value)
 if(data?.type!=='wish-book-11'||!Array.isArray(data.pages)||data.pages.length>31)throw Error('不是月度手账备份')
 const v=read('mart32',{});const before=JSON.stringify(v);v.styles||={}
 const incoming=[],seen=new Set()
 for(const x of data.pages){
 if(!x||!valid(x.k)||seen.has(x.k)||typeof x.img!=='string'||!x.meta||Array.isArray(x.meta)||typeof x.meta!=='object')throw Error('手账日期重复或内容格式错误')
 seen.add(x.k)
 if(!valid(x.k)||typeof x.text!=='string'||!Array.isArray(x.items)||!Array.isArray(x.ink)||!x.ink.every(a=>Array.isArray(a)&&a.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))||x.meta?.pal!=null&&(!Number.isInteger(x.meta.pal)||x.meta.pal<0||x.meta.pal>5))throw Error('手账页格式错误')
 if(v.styles[x.k]||v[x.k+'Text']||v[x.k+'Book']||(await Promise.all(handles(x.k).map(key=>blob45(key)))).some(Boolean))continue
 incoming.push(x)
 }
 status.textContent='可恢复 '+incoming.length+' 页，已有 '+(data.pages.length-incoming.length)+' 页将跳过'
 if(!incoming.length||!confirm(status.textContent+'。继续吗？'))return
 await checkpoint('恢复月度手账前')
 const created=[]
 try{
 for(const x of incoming){
 const [pic,ink]=handles(x.k)
 if(x.img){await blob45(pic,new Blob([bytes(x.img)],{type:'image/jpeg'}));created.push(pic)}
 if(x.ink.length){await blob45(ink,x.ink);created.push(ink)}
 v[x.k+'Text']=x.text.slice(0,1200);v[x.k+'Book']=x.meta||{};v.styles[x.k]=x.items.slice(0,48)
 }
 if(JSON.stringify(read('mart32',{}))!==before)throw Error('手账在恢复期间已变动，请重试')
 put('mart32',v)
 }catch(e){await Promise.all(created.map(k=>blob45(k,null)));throw e}
 d.close();window.wishBook.diary(incoming[0].k.slice(7));notify('已恢复 '+incoming.length+' 页')
 }catch(e){status.textContent=e.message}finally{busy121(false);file.value=''}
 }
}
export function paintPaper(g,meta,pic,ink){
 g.fillStyle=['#fffef9','#f8f4ff','#eff9f2','#fff1f4'][meta.paper]||'#fffef9';g.fillRect(0,0,960,640);g.fillStyle='#cfdacd'
 if(meta.rule===1){for(let y=32;y<640;y+=40)g.fillRect(0,y,960,1)}
 else if(meta.rule!==2)for(let x=20;x<960;x+=32)for(let y=18;y<640;y+=32)g.fillRect(x,y,2,2)
 if(pic){
 const s=Math.max(404/pic.width,558/pic.height)*Math.max(1,Math.min(4,Number(meta.zoom)||1))
 g.drawImage(pic,(pic.width-404/s)/2,(pic.height-558/s)/2,404/s,558/s,36,38,404,558)
 }
 g.strokeStyle='#263d37';g.lineWidth=4;g.lineJoin=g.lineCap='round'
 for(const line of ink){g.beginPath();for(const [x,y] of line)g.lineTo(x,y);g.stroke()}
}
export async function pdf110(dates,store,month,mart,load,download){
 if(!dates.length)throw Error('还没有日记')
 await mart.ready()
 const c=document.createElement('canvas'),sheet=document.createElement('canvas')
 c.width=1080;c.height=1528;sheet.width=960;sheet.height=640
 const g=c.getContext('2d'),ctx=sheet.getContext('2d'),pages=[]
 function begin(title){
 g.fillStyle='#fbfaf4';g.fillRect(0,0,1080,1528);g.fillStyle='#315643';g.font='bold 35px sans-serif';g.fillText(title,60,96)
 }
 function page(){if(pages.length>=120)throw Error('本月超过 120 页，请减少空行后再导出');pages.push(bytes(c.toDataURL('image/jpeg',.88).split(',')[1]))}
 begin('MY WISH BOOK     /     월간 일기');g.font='bold 100px sans-serif';g.fillText(month,60,640);g.font='36px sans-serif';g.fillText(dates.length+' 篇日记',65,720);page()
 for(const date of dates){
 const k='journal'+date,meta=store[k+'Book']||{}
 begin('MY WISH BOOK     /     '+date)
 paintPaper(ctx,meta,await load('wb102-photo-'+date),await blob45('wb102-ink-'+date)||[])
 mart.pieces(k,store).forEach(z=>mart.paint(ctx,960,640,z))
 g.drawImage(sheet,60,148);let y=860
 function write(t){if(y>1450){page();begin(date+'   /   续');y=185}g.font='32px sans-serif';g.fillText(t,60,y,960);y+=50}
 g.font='32px sans-serif'
 for(const line of (store[k+'Text']||'').split('\n')){
 let t='';for(const ch of line){if(g.measureText(t+ch).width>955){write(t);t=''}t+=ch}write(t)
 }
 page()
 }
 const pieces=[],offsets=[0],enc=new TextEncoder();let size=0
 function emit(x){const data=typeof x==='string'?enc.encode(x):x;pieces.push(data);size+=data.length}
 function obj(n,s){offsets[n]=size;emit(n+' 0 obj\n'+s+'\n')}
 emit('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>\nendobj')
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>\nendobj')
 pages.forEach((jpg,i)=>{
 const n=3+i*3,cmd='q 540 0 0 764 0 0 cm /Img Do Q\n'
 obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 540 764] /Resources << /XObject << /Img '+(n+2)+' 0 R >> >> /Contents '+(n+1)+' 0 R >>\nendobj')
 obj(n+1,'<< /Length '+cmd.length+' >>\nstream\n'+cmd+'endstream\nendobj')
 obj(n+2,'<< /Type /XObject /Subtype /Image /Width 1080 /Height 1528 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream')
 emit(jpg);emit('\nendstream\nendobj\n')
 })
 const pos=size;emit('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
 offsets.slice(1).forEach(n=>emit(String(n).padStart(10,'0')+' 00000 n \n'))
 emit('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+pos+'\n%%EOF\n')
 download(new Blob(pieces,{type:'application/pdf'}),'WISH-'+month.replace(' / ','-')+'.pdf')
}
