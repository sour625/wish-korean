import {sticker,stamp,names34} from './friends.js'
const types=['全部','配饰','贴纸','摆件']
const catalog=Array(44)
const archive=[
 ['NCT WISH · Fanlight','https://weverse.io/nctwish/notice/18949'],
 ['WISH · Cupid','https://www.youtube.com/watch?v=9jG8L0C-tSg'],
 ['Songbird','https://shop.weverse.io/en/shop/JPY/artists/155/notices/6026'],
 ['Steady','https://www.youtube.com/watch?v=IKlkZZv76Ho'],
 ['WISHFUL','https://www.nct-jp.net/news/detail.php?id=1120811'],
 ['poppop','https://www.allkpop.com/photo/2025/03/nct-wish-unveils-charming-poppop-teaser-photos'],
 ['COLOR','https://www.soompi.com/article/1767414wpp/nct-wish-paints-the-town-in-explosive-new-teasers-for-color-comeback']
,
 ['Hands Up','https://kprofiles.com/nct-wish-discography/'],
 ['WISHLIST','https://shop.mu-mo.net/avx/sv/item1?categ_id=&jsiteid=mumo&seq_exhibit_id=391445'],
 ['Ode to Love','https://global.shop.smtown.com/products/the-1st-album-ode-to-love-wichu-ver-smart-album'],
 ['I SPY','https://NCTWISH.lnk.to/ISPY'],
 ['YO-I-DON! / BOY MEETS GIRL','https://www.avexnet.jp/contents/NCT12-XXXX-XXXX/discography/1021607'],
 ['INTO THE WISH : Our WISH','https://www.nct-jp.net/en/live/']
]
archive.push(['WISHDOLL','https://www.thefirsttimes.jp/column/0000452389/'])
const series=archive.map(a=>a[0])
const fan=[
 ['NCT WISH 应援棒',0,0,'按实物照片重绘。浅绿透明外壳内是白色交叠字标。点亮或熄灭房间里的灯。'],
 ['丘比特羽翼',1,25,'从出道企划中的丘比特身份延伸出一对白色羽翼。'],
 ['星芒光环',1,30,'把丘比特的光环与 Wichu 的蓝色星轨结合。'],
 ['Songbird 航空信',2,15,'灵感来自 Letter Ver.，把邮戳和羽毛放在同一封信上。'],
 ['蓝鸟珠链',2,40,'融合 Songbird 的飞鸟意象和专辑挂件珠链。'],
 ['Steady 小幽灵',3,25,'取自 Steady MV 的小幽灵意象。'],
 ['Dunk Shot 篮球',3,15,'为 Steady 收录曲 Dunk Shot 画的篮球贴纸。'],
 ['WISHFUL TREE',4,60,'来自 WISHFUL 发售纪念活动的圣诞树。'],
 ['poppop 彩蛋',5,15,'取材于 poppop 复活节概念照。'],
 ['poppop 兔耳结',5,35,'从复活节主题延伸出的丝带兔耳造型。'],
 ['COLOR 调色盘',6,20,'把 COLOR 用自己的颜色描绘世界的概念做成调色盘。'],
 ['Wichu 迷你挂件',1,1,'以你的 Wichu 原图为灵感，保留星身和小翅膀。']
,
 ['Hands Up 银手坠',7,15,'出道前单曲 Hands Up 的举手意象，做成银色手掌坠。'],
 ['WISHarc 封套',8,25,'取材于 WISHLIST 的 WISHarc 版。原版采用 LP 尺寸纸套包装 CD，这里画成渐变绿色抽拉封套。'],
 ['BUBBLE GUM 糖纸',8,10,'WISHLIST 第三首 BUBBLE GUM 的粉色糖纸。'],
 ['WICHU 拍立得',9,1,'Ode to Love 的 WICHU 版收录拍立得。把相纸里的画面换成你的绿色 Wichu，保留粉色相框。'],
 ['Sticky 芒果杯',9,15,'将 Sticky 官方宣传中的芒果意象和 MV 快餐店场景组合成一杯芒果冰沙。'],
 ['I SPY 藤蔓显示器',10,25,'把 MV 约 2:22 的藤蔓显示器和 3:08 片尾的像素眼睛组合成一台小摆件。左眼是 IS，右眼是 PY。'],
 ['Hubble Time 太空望远镜',10,35,'I SPY 第五首 Hubble Time 的轨道望远镜。'],
 ['金翼奖杯',11,25,'YO-I-DON! MV 中，成员们为了赢得 Cupid Run 比赛的丘比特金翼奖杯展开训练。'],
 ['BOY MEETS GIRL 双樱桃',11,20,'把双主打里相遇的两个人画成系在一起的樱桃。'],
 ['Surf 冲浪板',6,30,'来自 COLOR 的 Surf Ver. 冲浪板造型 NFC CD。'],
 ['CHOO CHOO 冬日列车',4,30,'WISHFUL 第九首 CHOO CHOO 的圣诞列车。'],
 ['Sail Away 帆船',1,20,'出道单曲 B 面 Sail Away 的蓝白小船。'],
 ['WICHU 胶片相机',3,1,'Steady 的 Keyring Ver. 内含 WICHU Camera 和照片胶片。'],
 ['Steady 校服',3,35,'取自 Steady MV 开场的教室和校服造型，保留领带与校徽。'],
 ['粉色 WICHU',5,1,'以 poppop 的粉色 WICHU 挂件为原型。'],
 ['Surf 套圈水机',6,1,'COLOR 的 Surf Ver. 水套圈游戏挂件。放进房间后点击挑战。'],
 ['WISHport 球形盒',8,1,'WISHLIST 限量 WISHport 版的球形专辑包装。'],
 ['I SPY 星形立牌',10,40,'从 Acrylic Stand Ver. 的透明立牌形式延伸，改为星形。'],
 ['WISHFUL 圣诞礼盒',4,40,'日语首张专辑 Christmas Present Box 版的节日包装。'],
 ['Songbird 送信包',2,30,'从 Letter Ver. 的信件概念延伸出的邮差包。'],
 ['Eros × Anteros 双碟',9,2,'把两个 Big SMini 版本并成一对红蓝 CD 挂件。'],
 ['Cheat Code 手柄',6,25,'为 COLOR 的 Cheat Code 设计的游戏手柄。'],
 ['双 A 面唱片',11,35,'把日语双主打的两个版本设计成一张双色唱片。'],
 ['Our WISH 纪念票',12,1,'首巡 INTO THE WISH : Our WISH 的纪念票根，使用真实学习进度制票。']
]
const sources={
 57:'https://www.avexnet.jp/contents/NCT12-XXXX-XXXX/news/1128584',
 59:'https://shop.weverse.io/en/shop/USD/artists/155/sales/57796',
 60:'https://kstyle.com/article.ksn?articleNo=2277861',
 61:'https://youtu.be/xIlFjHHUfI0?t=142',
 63:'https://youtu.be/E1d8dVSs0Bg',
 55:'https://shop.weverse.io/en/shop/USD/artists/155/sales/22801',
 65:'https://global.shop.smtown.com/products/the-3rd-mini-album-color-surf-ver-smart-album',
 66:'https://avexnet.jp/release/1020578',
 68:'https://shop.weverse.io/en/shop/USD/artists/155/sales/29323',
 69:'https://www.youtube.com/watch?v=IKlkZZv76Ho',
 70:'https://shop.mu-mo.net/st/special/nctwish2504/',
 71:'https://global.shop.smtown.com/products/the-3rd-mini-album-color-surf-ver-smart-album',
 73:'https://www.nct-jp.net/en/news/detail.php?id=1136045',
 74:'https://avexnet.jp/release/1020578',
 77:'https://global.shop.smtown.com/products/the-3rd-mini-album-color-surf-ver-smart-album'
}
names34.forEach(name=>fan.push([name+' 立贴',13,15,'将 '+name+' 的头像贴到房间或小卡。点房间里的立贴就能收到韩语留言。陪伴角色可在 Wish Space 免费选择。']))
fan.forEach(([name,line,cost,desc],j)=>{
 let id=44+j
 let origin=id>=80?"角色立贴":[44,47,55,57,65,68,70,71,72,74].includes(id)?'实物参考':[45,49,52,61,63,69].includes(id)?'影像造型':[46,48,51,53,59,60,73,75,76,78,79].includes(id)?'企划延伸':'歌曲联想'
 catalog.push({name,line,cost,desc,origin,art:j%12,k:cost>=10||!cost?0:[55,70,76,79].includes(id)?2:1,type:id>=80?3:[45,46,48,53,55,69,70,75].includes(id)?1:[44,49,51,57,60,61,63,62,65,66,67,68,71,72,73,74,77,78,79].includes(id)?3:2})
})
const valid=i=>Number.isInteger(i)&&!!catalog[i],ids=a=>Array.isArray(a)?[...new Set(a.filter(valid))]:[]
export function account(raw={},funds=[0,0,0]){
 let owned=new Set([44]),orders=[],wallet=funds.slice()
 for(let i of ids(raw?.gifts80))owned.add(i)
 for(let r of Array.isArray(raw?.orders)?raw.orders:[]){
 if(!Number.isSafeInteger(r?.t)||r.t<0||r.t>8640000000000000)continue
 let items=ids(r.items).filter(i=>!owned.has(i))
 for(let i of items){let {k,cost}=catalog[i];wallet[k]-=cost;owned.add(i)}
 if(items.length)orders.push({items,t:r.t})
 }
 return {owned,orders,wallet:wallet.map(v=>Math.max(0,v))}
}
export function invoice(items,own,wallet){
 let list=ids(items).filter(i=>!own.has(i)),sum=[0,0,0]
 list.forEach(i=>sum[catalog[i].k]+=catalog[i].cost)
 return {list,sum,ok:!!list.length&&sum.every((n,k)=>n<=wallet[k])}
}
export function makeMart({$,esc,btn,ic,show,modal,notifyUser,download,read,put,day,space31,prints31,money31,data31,paint31,intro,prizes,cost31,collection,express30,memories,shop}){
 const media=['fanlight.webp','wishclub.webp','albums.webp','collect.webp','editions.webp','ispy.webp','dolls.jpg'],sheets=media.map(()=>new Image())
 const finishes=['专辑珠光','手绘纸感','银饰玻璃']
 let look=0
 const syncLook=()=>{let n=raw().finish;look=[1,2].includes(n)?n:0}
 const ready=()=>Promise.all(sheets.map((im,i)=>{if(!im.src)im.src='./'+media[i];return im.decode()}))
 const editions=[57,59,60,61,63]
 const group=i=>i===61?5:editions.includes(i)?4:i===44?0:i<56?1:i<68?2:3
 const sheet=i=>sheets[group(i)]
 const surface=()=>'<div class="tools32 finish32" role="group" aria-label="画风">'+finishes.map((label,j)=>button(label,'finish('+j+')',j===look?'primary':'white')).join('')+'</div>'
 function finish(j){let v=get();v.finish=j;if(save(v)){syncLook();open(current,line)}}

 const base=new Image();base.src='./wichu.webp'
 const all=fan.map((_,i)=>i+44),cash=a=>a.map((n,j)=>n?n+' '+money31[j]:'').filter(Boolean).join(' · ')||'免费'
 const price=i=>{let {cost,k}=catalog[i];return cost?cost+' '+money31[k]:'赠品'}
 const raw=()=>{try{return read('mart32',{})||{}}catch{return {}}}
 syncLook()
 const net=w=>account(raw(),w).wallet
 const get=()=>{let v=raw();return {...v,...account(v,data31().wallet),cart:ids(v.cart),likes:ids(v.likes),taste:ids(v.taste),styles:v.styles&&typeof v.styles==='object'&&!Array.isArray(v.styles)?v.styles:{}}}
 function save({owned,wallet,...v}){try{put('mart32',v);return true}catch{notifyUser('保存失败，请检查本机空间');return false}}
 const lampPath=[[12,5],[16,3.9],[84,3.9],[88,5],[92,8],[92,10],[95,10],[95,38],[92,38],[87,40.8],[87,43.2],[79,44.3],[72,46],[68,48.5],[65.4,53],[65,95.5],[62,96.5],[50,96.8],[38,96.5],[35,95.5],[34.6,53],[32,48.5],[28,46],[21,44.3],[13,43.2],[13,40.8],[8,38],[5,38],[5,10],[8,10],[8,8]]
 function rect(i){
 if(i===61)return [724*look,0,724,724]
 if(group(i)===4){
 let x=[24,372,675,965,1276],width=[341,298,285,302,318],j=editions.indexOf(i)
 return [x[j],[5,322,643][look],width[j],[311,316,318][look]]
 }
 if(i===44)return [[88,568,1050][look],0,400,1024]
 let j=catalog[i].art,a=j%6,b=Math.floor(j/6)+look*2
 let x=[4,219,439,635,836,1044,1254],y=[5,234,448,644,837,1054,1254]
 if(i>=68){x=[0,209,410,627,843,1039,1254];y=[38,246,451,655,846,1042,1248];if(a===2&&b%2===0)x[2]=399}
 else if(i>=56){
 x=[4,225,426,625,839,1049,1254];y=[0,221,426,646,838,1050,1254]
 if(a===1){y=[0,275,426,687,838,1090,1254]}
 if(a===3)y=[0,221,437,641,851,1050,1254]
 }
 return [x[a],y[b],x[a+1]-x[a],y[b+1]-y[b]]
 }
 // CSS and exported PNGs use the same crop and uniform scale.
 const size33=[[1536,1024],[1254,1254],[1254,1254],[1254,1254],[1619,972],[2172,724]]
 function art(i){
 if(i>=80)return '<span class="obj32 pin34">'+sticker(i-80)+'</span>'
 const [x,y,w,h]=rect(i),[W,H]=size33[group(i)],max=Math.max(w,h)
 let mask=i===44?'clip-path:polygon('+lampPath.map(([x,y])=>x+'% '+y+'%').join(',')+');':group(i)===2?'border-radius:28%;':''
 return `<span aria-hidden="true" class="obj32${i===44?' lamp32':''}" style="--scale33:${i===44?1.14:[46,47,75,79].includes(i)?1.06:[51,59,71].includes(i)?.93:1}"><span style="${mask}width:${100*w/max}%;height:${100*h/max}%;background-image:url(./${media[group(i)]});background-size:${100*W/w}% ${100*H/h}%;background-position:${100*x/(W-w)}% ${H===h?0:100*y/(H-h)}%"></span></span>`
 }
 const button=(label,action,cl='white')=>btn(label,'mart.'+action,cl)
 const toggle=(a,i)=>a.includes(i)?a.filter(n=>n!==i):[...a,i]
 const funds=w=>'<div class="fund31">'+w.map((n,j)=>'<span><b>'+n+'</b> '+money31[j]+'</span>').join('')+'</div>'
 const wrap=(name,html,back='space31()')=>show('<div class="ws31 shop32"><div class="row heading">'+btn('‹ 返回',back,'white')+'<h2>'+name+'</h2>'+button(ic(9)+' 账单','history()')+'</div>'+html+'</div>')
 const useText=['','叠戴、调大小，保存后同步显示在首页与房间。','装饰纪念卡和贴纸日记，可反复使用。','布置房间，可拖动、缩放和旋转。']
 let current=0,line=-1
 function open(t=0,l=-1){
 current=t;line=l
 syncLook();let v=get(),filter=all.filter(i=>!t||t===8&&v.likes.includes(i)||t===9&&v.owned.has(i)||catalog[i].type===t).filter(i=>l<0||catalog[i].line===l)
 const label=['FANLIGHT','WISH','Songbird','Steady','WISHFUL','poppop','COLOR','Hands Up','WISHLIST','Ode to Love','I SPY','YO-I-DON!','Our WISH','WISHDOLL']
 const at=l<0?59:all.find(i=>catalog[i].line===l)
 const select='<select id="series32" aria-label="按作品筛选"><option value="-1">全部作品</option>'+[0,13,7,1,2,3,4,5,6,8,9,11,10,12].map(j=>'<option value="'+j+'" '+(l===j?'selected':'')+'>'+series[j]+'</option>').join('')+'</select>'
 const nav=(n,name)=>button(name,'open('+(t===n?0:n)+','+l+')',t===n?'primary':'white')
 const hero=`<section class="archive33"><div><small>NCT WISH　 /　FAN ART</small><h2>${l<0?'Wish Archive':label[l]}</h2><span>${l<0?'14 个系列':series[l]}　·　${filter.length} 件</span></div><div class="cover33 ${l<0?'':'single33'}">${l<0?art(57)+art(59)+art(61):art(at)}</div></section>`
 const shelf=filter.map(i=>{
 let p=catalog[i],gap=p.cost-v.wallet[p.k],own=v.owned.has(i)
 let name=i===64?'双樱桃':i===63?'Cupid Run 金翼奖杯':p.name
 return button(`<span class="figure33">${art(i)}</span><small class="album33">${i===64?'BOY MEETS GIRL':label[p.line]}</small><b>${name}</b><span class="cost33 ${own?'kept33':''}">${own?'已拥有 · 使用':price(i)+(t===8&&gap>0?' · 差 '+gap:'')}</span>`,'item('+i+')','product32')
 }).join('')
 wrap('WISH MART',hero+'<button class="soft wide" onclick="wish50.shelf()">纪念册 · 专辑卡、伙伴来信与票根</button><div class="wallet33">'+funds(v.wallet)+surface()+'</div><div class="actions33">'+nav(8,'心愿单 '+v.likes.length)+nav(9,'仓库 '+v.owned.size)+button('购物袋 '+v.cart.length,'bag()','primary')+button('作品图鉴','book()')+'</div><div class="filter33"><div>'+types.map((s,j)=>button(s,'open('+j+','+l+')',j===t?'active33':'')).join('')+'</div>'+select+'</div>'+(t===9?'<div class="tools32">'+button('配饰搭配',"edit('wear')")+button('布置房间',"edit('room')")+button('小卡 DIY','choose()')+'</div>':'')+'<div class="goods32">'+shelf+'</div>'+(!filter.length?'<p>当前筛选没有商品。</p>'+button('查看全部商品','open()','soft wide'):'')+'<div class="tools32">'+btn('免费布景','space31(6)','white')+btn('免费主题','shop()','white')+'</div>')
 $('#series32').onchange=e=>open(t,+e.target.value)
 }
 function item(i){
 let v=get(),p=catalog[i],own=v.owned.has(i),gap=p.cost-v.wallet[p.k]
 let d=modal(p.name,'<div class="case32">'+art(i)+'</div><small>'+series[p.line]+'　/　'+p.origin+'</small>'+((p.desc&&i>=80)?'<p>'+p.desc+'</p>':p.desc?'<p>'+p.desc+'</p><a target="_blank" rel="noopener noreferrer" href="'+(sources[i]||archive[p.line][1])+'">查看灵感来源 ↗</a><small>粉丝插画 · 非官方素材</small>':'')+'<p>'+useText[p.type]+'</p><b>'+(own?'已拥有':price(i)+(gap>0?' · 还差 '+gap+' '+money31[p.k]:''))+'</b><button class="primary wide">'+(own?'立即使用':v.cart.includes(i)?'从购物袋移除':'加入购物袋')+'</button><button class="white wide like32">'+(v.likes.includes(i)?'移出心愿单':'加入心愿单')+'</button>'+(p.type===1||p.type===3?'<button class="soft wide test32">试用预览</button>':''))
 d.querySelector('.case32').onclick=e=>e.currentTarget.classList.toggle('magnify32')
 let update=k=>{let a=get();a[k]=toggle(a[k],i);if(save(a)){let pos=scrollY;d.close();open(current,line);scrollTo(0,pos)}}
 d.querySelector('.primary').onclick=()=>{if(own){d.close();use(i)}else update('cart')}
 d.querySelector('.like32').onclick=()=>update('likes')
 if(own){let b=document.createElement('button');b.className='soft wide';b.textContent='贴到小卡上';b.onclick=()=>{d.close();choose(i)};d.append(b)}
 if(d.querySelector('.test32'))d.querySelector('.test32').onclick=()=>{d.close();edit(p.type===1?'wear':'room',0,i,true)}
 }
 function lines(a,rem=false){return a.map(i=>'<div class="row line32">'+art(i)+'<b>'+catalog[i].name+'</b><small>'+price(i)+'</small>'+(rem?button('移除','remove('+i+')','link mini'):'')+'</div>').join('')}
 function bag(){
 let v=get(),{list,sum,ok}=invoice(v.cart,v.owned,v.wallet)
 wrap('购物袋','<section class="panel">'+funds(v.wallet)+(list.length?lines(list,true)+'<h3>合计　'+cash(sum)+'</h3>'+(ok?button('核对兑换','pay()','primary wide'):'<p>还差 '+cash(sum.map((n,j)=>Math.max(0,n-v.wallet[j])))+'</p>'):'<p>购物袋还是空的。</p>')+button('继续逛逛','open()','white wide')+'</section>','mart.open()')
 }
 function remove(i){let v=get();v.cart=v.cart.filter(j=>j!==i);if(save(v))bag()}
 function pay(){
 let v=get(),a=invoice(v.cart,v.owned,v.wallet);if(!a.ok)return bag()
 let d=modal('确认兑换',lines(a.list)+'<p>'+cash(a.sum)+'</p><button class="primary wide">确认兑换并拆包</button>')
 d.querySelector('.primary').onclick=async e=>{
 e.target.disabled=true
 const settle=()=>{let y=get(),b=invoice(y.cart,y.owned,y.wallet);d.close()
 if(!b.ok||a.list.join()!=b.list.join()){bag();notifyUser('购物袋或余额有变化，请重新核对');return}
 let order={items:b.list,t:Date.now()};y.orders.push(order);y.cart=[]
 if(save(y)){open(9);let r=modal('已收入仓库','<div class="slip32"><small>WISH MART　 /　'+day(new Date(order.t))+'</small>'+lines(order.items)+'<h3>'+cash(b.sum)+'</h3></div><button class="primary wide">使用第一件</button>');r.querySelector('.primary').onclick=()=>{r.close();use(b.list[0])}}
 }
 if(navigator.locks)await navigator.locks.request('wish-mart32',settle);else settle()
 }
 }
 function history(){
 let v=get(),a=data31(),old=read('owned',[]),stars=Array.isArray(old)?[...new Set(old.filter(Number.isInteger))].reduce((n,i)=>n+(prizes[i]?.[1]||0),0):0,refund=[0,0,0]
 a.x.bought.forEach(i=>{let [k,n]=cost31(i);refund[k]+=n})
 wrap('我的账单','<section class="panel">'+funds(v.wallet)+'<h3>旧版返还</h3><p>纹理　'+stars+' 颗星<br>房间布景　'+(refund.some(Boolean)?cash(refund):'无扣款')+'</p><small>本机旧记录中上述扣款已取消。重开或恢复同一份记录不会重复返还。星星仅用于记录学习成果。</small><details><summary>奖励规则</summary><p>每天首次作答 +5 星尘，累计学习 15 分钟 +30，每题每天首次尝试 +1，首次纠错成功 +10。完成一整课获得 1 水晶，每张新卡获得 1 碎片。商品永久拥有。</p></details></section><h3>兑换小票</h3>'+([...v.orders].reverse().map(r=>'<section class="panel"><small>'+new Date(r.t).toLocaleString()+'</small>'+lines(r.items)+'<b>合计　'+cash(invoice(r.items,new Set(),[]).sum)+'</b></section>').join('')||'<p>还没有兑换记录。</p>'),'mart.open()')
 }
 function choose(i=-1){
 let a=data31(),have=prints31.map((_,j)=>j).filter(j=>a.have[j])
 wrap('装饰小卡','<section class="panel"><p>选择已经解锁的卡面</p>'+have.map(j=>button(prints31[j][1],"edit('card',"+j+','+i+')','white wide')).join('')+(!have.length?'<p>完成第一次作答后就能收藏第一张小卡。</p>':'')+btn('贴到今天的日记','wishBook.diary(undefined,'+i+')','soft wide')+'</section>','mart.open(9)')
 }
 function use(i){
 if(!get().owned.has(i))return
 if(i===79)return edit('memo',i)
 let type=catalog[i].type
 if(type===1||type===3)return edit(type===1?'wear':'room',0,i)
 if(type===2||type===7)return choose(i)
 if(type===6)return edit('memo',i)
 play(i)
 }
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,+n||0))
 function pieces(key,v=raw()){
 let a=v.styles?.[key],own=account(v).owned
 return Array.isArray(a)?a.filter(z=>valid(z?.i)&&own.has(z.i)).slice(0,48).map(({i,x,y,w,r})=>({i,x:clamp(x,0,100),y:clamp(y,0,100),w:clamp(w,5,98),r:clamp(r,-180,180)})):[]
 }
 function place(z){return 'left:'+z.x+'%;top:'+z.y+'%;width:'+z.w+'%;transform:translate(-50%,-50%) rotate('+z.r+'deg)'}
 function layer(k){syncLook();return pieces(k).map(z=>'<span class="piece32 '+(z.i===44&&raw().lit?'illuminate32 ':'')+(k==='room'?'live32':'')+'" '+(k==='room'?'role="button" tabindex="0" aria-label="'+catalog[z.i].name+'" onclick="mart.play('+z.i+')" onkeydown="if(event.key===\'Enter\')this.click()"':'')+' style="'+place(z)+'">'+art(z.i)+'</span>').join('')}
 function paint(g,w,h,z){
 let {i}=z
 g.save()
 let side=w*z.w/100
 g.translate(z.x*w/100,z.y*h/100);g.rotate(z.r*Math.PI/180)
 if(i>=80){stamp(g,sheets[6],i-80,0,0,side*.9);g.restore();return}
 let crop=rect(i),ratio=side/Math.max(crop[2],crop[3]),width=crop[2]*ratio,height=crop[3]*ratio
 g.translate(-width/2,-height/2)
 if(i===44){
 g.beginPath();lampPath.forEach(([x,y],j)=>g[j?'lineTo':'moveTo'](width*x/100,side*y/100));g.closePath();g.clip()
 if(raw().lit)g.filter='brightness(1.13) saturate(1.55)'
 }else if(group(i)===2){g.beginPath();g.roundRect(0,0,width,height,side*.28);g.clip()}
 g.drawImage(sheet(i),...crop,0,0,width,height)
 g.restore()
 }
 async function overlay(c,key){
 let list=pieces(key);if(!list.length)return
 await ready();let g=c.getContext('2d');g.save();g.resetTransform();list.forEach(z=>paint(g,c.width,c.height,z));g.restore()
 }
 function init(i,mode){
 if(i===61&&mode==='room')return {i,x:72,y:66,w:25,r:0}
 if(i===69&&mode==='wear')return {i,x:48,y:79,w:36,r:0}
 if(i===44&&mode==='room')return {i,x:82,y:68,w:36,r:14}
 if(i===46&&mode==='wear')return {i,x:55,y:11,w:35,r:17}
 if(i===53&&mode==='wear')return {i,x:51,y:22,w:32,r:0}
 let [x,y,w]=mode==='wear'?[[40,36,19],[53,24,24],[51,22,33],[49,39,58]][i]||[72,40,16]:mode==='room'?[28,74,32]:[75,73,23]
 return {i,x,y,w,r:0}
 }
 async function edit(mode,n=0,add=-1,trial=false){
 if(mode==='journal'&&window.wishBook)return window.wishBook.diary(typeof n==='string'?n:day(),add)
 let v=get(),a=data31(),key=mode+(['card','memo'].includes(mode)?n:''),title={room:'布置房间',wear:'配饰搭配',card:'小卡 DIY',memo:catalog[n]?.name,profile:'旧版名片',journal:'贴纸日记'}[mode]
 if(mode==='card'&&!a.have[n]||mode==='memo'&&!v.owned.has(n))return
 if(mode==='journal')key='journal'+(typeof n==='string'&&/^\d{4}-\d{1,2}-\d{1,2}$/.test(n)?n:day())
 let items=pieces(key,v),at=items.length-1,room=mode==='room',wear=mode==='wear',kind=i=>valid(i)
 let palette=all.filter(i=>v.owned.has(i)&&kind(i)),note=mode==='journal'||mode==='profile'
 let w=1200,h=room?882:wear?1200:1680
 wrap(trial?'试用 · '+title:title,`<div class="split31"><div class="stage32"><canvas aria-label="装饰预览" width="${w}" height="${h}"></canvas><small id="hint32">正在准备画布…</small></div><section class="panel">${note?'<textarea maxlength="104" placeholder="写下你想记录的话">'+esc(v[key+'Text']||'')+'</textarea>':''}${mode==='journal'?'<label>日记日期<select id="journal32">'+[...new Set([day(),...Object.keys(v.styles).filter(k=>/^journal\d{4}-\d{1,2}-\d{1,2}$/.test(k)).map(k=>k.slice(7))])].map(d=>'<option '+(key==='journal'+d?'selected':'')+'>'+d+'</option>').join('')+'</select></label>':''}<div id="tools32"></div><div class="tools32"><button id="under32" class="white">下移一层</button><button id="over32" class="white">上移一层</button><button id="del32" class="white">移除</button></div><div class="chips32" id="tray32">${palette.map(i=>'<button class="white" aria-label="'+catalog[i].name+'" data-p="'+i+'">'+art(i)+'</button>').join('')}</div>${trial?button('返回商店','open()','primary wide'):'<button id="save32" class="primary wide">保存搭配</button><button id="export32" class="white wide">保存高清 PNG</button>'+(wear||room?'<details><summary>搭配收藏</summary><div id="slots32"></div></details>':'')}${button('逛逛商店','open()','white wide')}</section></div>`,mode==='card'?'space31(2)':trial?'mart.open()':wear||room?'space31(6)':mode==='profile'?'wishBook.open()':'mart.open(9)')
 let c=$('.stage32 canvas'),g=c.getContext('2d'),bg=document.createElement('canvas'),b=bg.getContext('2d'),area=$('.shop32 textarea')
 if($('#journal32'))$('#journal32').onchange=e=>edit('journal',e.target.value)
 bg.width=w;bg.height=h
 try{await Promise.all([base.decode(),ready()])}catch{return notifyUser('素材未加载，请重新打开页面')}
 if(!c.isConnected)return
 if(mode==='card')await paint31(bg,n)
 else {
 let pair=prints31[room?a.x.room:mode==='memo'?n%12:0],grad=b.createLinearGradient(0,0,w,h)
 grad.addColorStop(0,pair[5]);grad.addColorStop(.5,'#fffdf8');grad.addColorStop(1,pair[6])
 b.fillStyle=grad;b.fillRect(0,0,w,h)
 if(wear||room){
 let size=wear?w:w*.65,offset=room?[[.05,-.05,1],[.24,.03,.85],[-.21,-.02,.8],[0,-.1,.87]][a.x.spot]:[0,0,1]
 b.save();b.translate(w/2+size*offset[0],h/2+size*offset[1]);b.scale(offset[2],offset[2]);b.translate(-size/2,-size/2);b.drawImage(base,0,0,size,size)
 if(room)pieces('wear',v).forEach(z=>paint(b,size,size,z));b.restore()
 }else{
 let p=intro.read(),who=p.ko||p.name||'625'
 b.textAlign='center';b.fillStyle='#24364b';b.font='bold 40px sans-serif';b.fillText('W I S H    /    '+(mode==='journal'?key.slice(7):day()),600,130)
 b.font='italic bold 98px Georgia';b.fillText(mode==='memo'?'INTO THE WISH':title,600,296,1080)
 b.drawImage(base,270,340,660,660)
 if(mode==='memo'){
 b.setLineDash([16,11]);b.strokeStyle='#27465a';b.lineWidth=3;b.beginPath();b.moveTo(30,1335);b.lineTo(1170,1335);b.stroke();b.setLineDash([]);b.fillStyle='#27465a';b.font='bold 58px monospace';b.fillText('Our WISH  /  '+String(a.days).padStart(4,'0'),600,1480)
 paint(b,w,h,{i:n,x:76,y:53,w:24,r:12})
 }
 b.font='bold 78px sans-serif';b.fillText(who,600,1110,1040);b.font='40px sans-serif';b.fillText(a.days+' 天　 /　 '+a.words+' 个词　 /　 '+a.stars.length+' 个知识点',600,1230)
 b.strokeStyle='white';b.lineWidth=6;b.strokeRect(38,38,w-76,h-76)
 }
 }
 function draw(active=true){
 g.drawImage(bg,0,0)
 if(area){g.fillStyle='#24364b';g.textAlign='center';g.font='40px sans-serif';(Array.from(area.value.replace(/\n/g,' ')).join('').match(/.{1,22}/gu)||[]).forEach((s,j)=>g.fillText(s,600,1340+52*j,1090))}
 items.forEach(z=>paint(g,w,h,z))
 let z=items[at];if(active&&z&&catalog[z.i].type!==7){let s=w*z.w/100;g.save();g.translate(z.x*w/100,z.y*h/100);g.rotate(z.r*Math.PI/180);g.strokeStyle='#44588199';g.setLineDash([12,11]);g.lineWidth=3;g.strokeRect(-s/2,-s/2,s,s);g.restore()}
 }
 function tools(){
 let z=items[at];$('#hint32').textContent=z?'拖动调整位置 · '+(at+1)+' / '+items.length:'点下方素材添加，点画布选中'
 $('#tools32').innerHTML='<h3>'+(z?catalog[z.i].name:'我的素材')+'</h3>'+(items.length?'<select aria-label="图层">'+items.map((q,j)=>'<option value="'+j+'" '+(j===at?'selected':'')+'>'+(j+1)+' · '+catalog[q.i].name+'</option>').join('')+'</select>':'')+(z&&catalog[z.i].type!==7?'<label>大小<input type="range" min="5" max="98" value="'+z.w+'"></label><label>旋转<input type="range" min="-180" max="180" value="'+z.r+'"></label>':'')
 if(items.length)$('#tools32 select').onchange=e=>{at=+e.target.value;tools()}
 document.querySelectorAll('#tools32 input').forEach((el,j)=>el.oninput=()=>{z[j?'r':'w']=+el.value;draw()})
 draw()
 }
 function addOne(i){
 if(!kind(i)||(!v.owned.has(i)&&!trial))return
 if(items.length>=48)return notifyUser('最多 48 层')
 if(catalog[i].type===7)items=items.filter(q=>catalog[q.i].type!==7)
 items.push(init(i,mode));at=items.length-1;tools()
 }
 if(valid(add))addOne(add);else tools()
 if(area)area.oninput=()=>draw()
 $('#tray32').onclick=e=>{let b=e.target.closest('[data-p]');if(b)addOne(+b.dataset.p)}
 function shift(j){if(items[j]){let z=items.splice(at,1)[0];items.splice(j,0,z);at=j;tools()}}
 $('#under32').onclick=()=>shift(at-1);$('#over32').onclick=()=>shift(at+1);$('#del32').onclick=()=>{if(items.length)items.splice(at,1);at=items.length-1;tools()}
 let drag=null
 function point(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height]}
 c.onpointerdown=e=>{let [x,y]=point(e);let j=items.findLastIndex(z=>catalog[z.i].type!==7&&Math.abs(x-z.x)<z.w/2&&Math.abs(y-z.y)<z.w*w/h/2)
 if(j<0)return;at=j;drag=[x-items[j].x,y-items[j].y];c.setPointerCapture(e.pointerId);tools()}
 c.onpointermove=e=>{if(!drag||!items[at])return;let [x,y]=point(e);items[at].x=clamp(x-drag[0],0,100);items[at].y=clamp(y-drag[1],0,100);draw()}
 c.onlostpointercapture=()=>drag=null
 if(!trial){
 if($('#slots32')){
 function slots(){
 let panel=$('#slots32'),v=get()
 panel.replaceChildren()
 for(let j=1;j<=3;j++){
 let slot=key+'Slot'+j
 let row=document.createElement('div');row.className='tools32'
 let hold=document.createElement('button'),load=document.createElement('button')
 hold.className=load.className='white'
 hold.textContent='存入搭配 '+j;load.textContent='读取搭配 '+j
 load.disabled=!v.styles[slot]
 hold.onclick=()=>{let y=get();if(y.styles[slot]&&!confirm('替换这套收藏搭配？'))return;y.styles[slot]=items;if(save(y)){slots();notifyUser('已存入搭配 '+j)}}
 load.onclick=()=>{items=pieces(slot);at=items.length-1;tools();notifyUser('已预览，点保存搭配即可应用')}
 row.append(hold,load);panel.append(row)
 }}
 slots()
 }
 $('#save32').onclick=()=>{let y=get();y.styles[key]=items;if(area)y[key+'Text']=area.value;if(save(y)){draw(false);notifyUser('搭配已保存')}}
 $('#export32').onclick=()=>{draw(false);c.toBlob(blob=>{if(blob)download(blob,'Wish-'+key+'.png')})}
 }
 }
 function shelf90(){
 const v=get(),order=[...new Set([...ids(v.order90),...all])].filter(i=>v.owned.has(i))
 const full=series.filter((name,j)=>{const group=all.filter(i=>catalog[i].line===j);return group.length&&group.every(i=>v.owned.has(i))})
 wrap('我的收藏架','<section class="panel"><p>点击物品查看灵感来源。箭头调整陈列顺序。</p>'+button('想要的物品','open(8)','soft')+button('作品图鉴','book()')+'</section><div class="cab90">'+order.map((i,n)=>'<article class="panel">'+button(art(i)+'<b>'+catalog[i].name+'</b>','item('+i+')','case90')+'<div>'+(n?button('←','move90('+i+',-1)'):'')+(n<order.length-1?button('→','move90('+i+',1)'):'')+'</div></article>').join('')+'</div>'+(full.length?'<section class="panel"><h3>完整系列</h3>'+full.map(x=>'<p>✓ '+x+'</p>').join('')+'</section>':''),'mart.book()')
 }
 function move90(i,d){
 const v=get(),a=[...new Set([...ids(v.order90),...all])].filter(x=>v.owned.has(x)),j=a.indexOf(i),y=scrollY
 if(j<0||j+d<0||j+d>=a.length)return
 a.splice(j,1);a.splice(j+d,0,i);v.order90=a;if(save(v)){shelf90();scrollTo(0,y)}
 }
 function book(){
 let v=get()
 wrap('作品图鉴',button('我的收藏架','shelf90()','primary wide')+'<section class="panel"><p>同名日韩版本合并。实物参考、影像造型、企划延伸和歌曲联想均为粉丝绘制。</p>'+[0,13,7,1,2,3,4,5,6,8,9,11,10,12].map(j=>{
 let list=all.filter(i=>catalog[i].line===j)
 return button(art(list[0])+'<span>'+series[j]+'<small>'+list.filter(i=>v.owned.has(i)).length+' / '+list.length+' 件</small></span>'+ic(5),'open(0,'+j+')','route31')
 }).join('')+'</section>','mart.open()')
 }
 function play(i){
 let v=get();if(!v.owned.has(i))return
 if(i>=80)return window.doll.note(i-80)
 if(i===44){v.lit=!v.lit;if(save(v)){document.querySelectorAll('.live32[aria-label="NCT WISH 应援棒"]').forEach(e=>e.classList.toggle('illuminate32',v.lit));notifyUser(v.lit?'应援棒已点亮':'应援棒已熄灭')}return}
 if(i===71){
 let d=modal('Surf · 水套圈','<p>等彩环经过中心时按下按钮。每轮 5 次。</p><div class="water32"><span></span></div><p role="status">0 / 5</p><button class="primary wide">套圈</button>'),j=0,hits=0
 let ring=d.querySelector('.water32 span'),b=d.querySelector('.primary')
 b.onclick=()=>{if(j===5){d.close();return play(i)}
 let x=ring.getBoundingClientRect(),y=ring.parentElement.getBoundingClientRect()
 if(Math.abs(x.x+x.width/2-y.x-y.width/2)<y.width*.14)hits++
 d.querySelector('[role=status]').textContent='已投 '+(++j)+' / 5 · 套中 '+hits+' 次'
 if(j===5){b.textContent='再玩一轮';ring.style.animationPlayState='paused'}}
 return
 }
 item(i)
 }
 let offer80
 function surprise(history,claim=false){
 const week=Math.floor((Date.now()+3*86400000)/604800000)
 if(!claim){
 if(history.length<7||raw().week80===week)return false
 if(history.filter(e=>e.t>=(week*7-3)*86400000&&e.r===3).length<7)return false
 const v=get(),pool=all.filter(i=>i<80&&!v.owned.has(i))
 if(!pool.length)return false
 offer80={week,i:pool[Math.floor(Math.random()*pool.length)]};return true
 }
 if(!offer80||offer80.week!==week)return
 const v=get(),i=offer80.i
 if(v.week80===week||v.owned.has(i))return notifyUser('已在收藏中')
 v.gifts80=[...ids(v.gifts80),i];v.week80=week;v.cart=v.cart.filter(k=>k!==i)
 if(save(v)){offer80=null;item(i);notifyUser('本周礼物 · '+catalog[i].name+' 已收入仓库')}
 }
 return {paint,pieces,ready,inventory:()=>{syncLook();const own=get().owned;return all.filter(i=>own.has(i)).map(i=>({i,name:catalog[i].name,art:art(i)}))},shelf90,move90,surprise,open,finish,net,item,remove,pay,bag,history,layer,play,book,edit,choose,overlay}
}
