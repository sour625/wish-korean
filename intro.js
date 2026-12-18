;(()=>{
const L=localStorage
const names=['Wish Green · 青苹果','Cherry Pink · 樱粉','Angel Blue · 天蓝','Lavender · 薰衣草','Y2K Silver · 镭射银','Film Diary · 胶片','Pearl White · 珍珠','Midnight · 午夜']
const colors=[
 ['#f7ffef','#c5f594','#c4f7ec','#183f2b'],
 ['#fff7fb','#ffcede','#ffedca','#722945'],
 ['#f5fcff','#9cdbff','#d7e4ff','#193c6c'],
 ['#fcf8ff','#d6bdfd','#f3d8fb','#472771'],
 ['#edf2ff','#c7d7ff','#bcf3ec','#272e4f'],
 ['#fffbee','#ffe190','#ffdbc6','#563727'],
 ['#f9fcff','#e5e8f4','#d6f7f5','#2c4460'],
 ['#10121b','#272841','#253146','#f1efff']
]
function clean(p={}){
 const str=x=>typeof x==='string'?x.normalize().replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,24):''
 let month=+p?.month,day=+p?.day
 if(!Number.isInteger(month)||month<1||month>12||!Number.isInteger(day)||day<1||day>new Date(2000,month,0).getDate())month=day=0
 return {name:str(p?.name),ko:str(p?.ko),style:['nim','ssi','friend','exact','none'].includes(p?.style)?p.style:'plain',month,day,skin:Number.isInteger(p?.skin)&&names[p.skin]?p.skin:-1,on:p?.on!==false,sound:p?.sound===true}
}
function read(){try{return clean(JSON.parse(L.wishProfile||'{}'))}catch{return clean()}}
function birthday(p,d=new Date){return p.month===d.getMonth()+1&&p.day===d.getDate()}
function address(p){
 let s=p.ko||p.name||'친구',c=s.charCodeAt(s.length-1)-44032
 if(p.style==='none')return ''
 if(p.style==='nim')return s+'님'
 if(p.style==='ssi')return s+' 씨'
 if(p.style==='friend'&&c>=0&&c<11172)return s+(c%28?'아':'야')
 return s
}
function greet(p,bday=birthday(p)){
 let a=address(p),polite=['nim','ssi'].includes(p.style)
 if(bday)return (a?a+', ':'')+(polite?'생일 축하해요!':'생일 축하해!')
 if(p.style==='friend')return a+', 안녕!'
 return (polite?'안녕하세요':'안녕')+(a?', '+a:'')+'!'
}
let active=null
function chime(el){
 if(!(window.AudioContext||window.webkitAudioContext))return
 try{
 let c=new (window.AudioContext||window.webkitAudioContext)(),played=false
 const play=()=>{
 if(played||!el.isConnected||c.state!=='running')return
 played=true
 ;[880,1318.51,1760].forEach((f,i)=>{
 let t=c.currentTime+i*.108,o=c.createOscillator(),g=c.createGain()
 o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.026/(i+1),t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+.74)
 o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.8)
 })
 }
 c.resume().then(play).catch(()=>{});play()
 return ()=>c.close().catch(()=>{})
 }catch{}
}
function start(p=read(),demo='',force=false){
 active?.end()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||L.motion==='off'||L.motion70==='off'
 if(!demo&&!force&&(!p.on||reduced||['hide','end'].includes(L.pal30)))return
 let d=new Date,key=[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')
 const short=!force&&!demo&&(L.openDay===key||sessionStorage.warm100==='1')
 if(!demo)sessionStorage.warm100='1'
 let i=p.skin>=0?p.skin:L.dark==='yes'?7:(+L.theme||0)
 const skin=colors[i]||colors[0],isDay=demo==='birthday'||(!demo&&birthday(p)),late=demo==='night'||(!demo&&(d.getHours()>=23||d.getHours()<5))
 let el=document.createElement('div')
 el.id='welcome';el.className=(short?'speed ':'')+(reduced?'still ':'')+(isDay?'party ':'')+(late?'sleepy ':'')
 el.dataset.sky=i;el.setAttribute('role','button');el.tabIndex=0;el.ariaLabel='跳过开屏'
 ;['base','halo','haze','pen'].forEach((x,j)=>el.style.setProperty('--'+x,skin[j]))
 if(p.skin<0&&i===4&&L.dark!=='yes'){el.style.setProperty('--base','#eefff8');el.style.setProperty('--halo','#88efd1');el.style.setProperty('--haze','#afe7f3');el.style.setProperty('--pen','#063e35')}
 el.innerHTML=`<div class="wakeSky"></div><div class="wakeScene"><div class="wakeOrbit"><i></i><i></i><i></i></div><div class="wakeDust"></div><div class="flyStar"><div class="feather leftWing"></div><div class="feather rightWing"></div><div class="coreStar"><i></i><i></i></div><div class="lastFace"></div></div></div>
 <div class="wakeWords"><div class="wordmark">Wish Korean</div><div class="wakeLine" lang="ko"></div><div class="wakeNote"></div></div><span class="wakeSkip">轻点跳过</span>`
 let line=el.querySelector('.wakeLine'),note=el.querySelector('.wakeNote'),star=el.querySelector('.flyStar')
 let status='',isReady=!!demo||force
 function setState(count=0,done=false){
 let happy=demo==='done'||(!demo&&done),week=demo==='week'||(!demo&&count>0&&count%7===0)
 el.classList.toggle('weekHalo',week);el.classList.toggle('happy',happy||isDay)
 line.textContent=isDay?greet(p,true):happy?'오늘도 해냈어요!':late?'좋은 밤이에요':week?'꾸준히 잘하고 있어요!':'오늘도 한 걸음'
 note.textContent=isDay?'HAPPY BIRTHDAY':happy?'今日目标已完成':week?'连续学习 '+(count||7)+' 天':(p.ko||p.name)?greet(p,false):''
 }
 setState()
 for(let j=0;j<(isDay?26:14);j++){
 let dot=document.createElement('i'),theta=(j*137.51)*Math.PI/180,r=34+(j*17%27)
 dot.className=isDay&&j%3===0?'ribbon':i===1&&j%3===1?'petal':j%4===1?'bubble':'twinkle'
 dot.style.cssText='left:'+(50+Math.cos(theta)*r)+'%;top:'+(50+Math.sin(theta)*r*.75)+'%;--s:'+(5+j*7%13)+'px;--d:'+(j%9)*55+'ms;--angle:'+j*29+'deg'
 el.querySelector('.wakeDust').append(dot)
 }
 let old=document.activeElement,closed=false,leaving=false,release,clock,exitTimer
 const first=!demo&&!force
 function end(){
  if(closed)return
  closed=true;clearTimeout(clock);clearTimeout(exitTimer);release?.()
  el.remove();document.documentElement.classList.remove('waking','landingFlight')
  document.removeEventListener('visibilitychange',visibility);document.removeEventListener('keydown',skipKey,true)
  window.removeEventListener('resize',resizing)
  if(active?.el===el)active=null
  if(old&&old!==document.body&&old.isConnected)old.focus({preventScroll:true})
 }
 function skipKey(e){if(['Escape','Enter',' ','Tab'].includes(e.key)){e.preventDefault();e.stopPropagation();end()}}
 function visibility(){if(document.hidden)end()}
 function resizing(){if(leaving)end()}
 function land(){
  if(closed||leaving)return
  leaving=true
  let target=!demo&&document.querySelector('#sticker .face')
  let duration=reduced?90:short?225:490
  exitTimer=setTimeout(end,duration+65)
  if(!star.animate)return end()
  const ease='cubic-bezier(.38,0,.18,1)',opts={duration,easing:ease,fill:'forwards'}
  for(let item of el.querySelectorAll('.wakeSky,.wakeOrbit,.wakeDust,.wakeWords,.wakeSkip'))item.animate([{opacity:getComputedStyle(item).opacity},{opacity:0}],opts)
  if(!target||reduced){star.animate([{opacity:1},{opacity:0}],opts).onfinish=end;return}
  document.documentElement.classList.add('landingFlight')
  const a=star.getBoundingClientRect(),b=target.getBoundingClientRect(),scale=(target.offsetWidth*(+L.zoom||100)/100)/star.offsetWidth
  let x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2
  let face=el.querySelector('.lastFace');face.style.backgroundPosition=getComputedStyle(target).backgroundPosition
  face.animate([{opacity:0,offset:.35},{opacity:1,offset:.92}],opts)
  for(let t of star.querySelectorAll('.feather,.coreStar'))t.animate([{opacity:1,offset:.45},{opacity:0,offset:.93}],opts)
  star.animate([{transform:'none'},{transform:'translate('+x+'px,'+y+'px) rotate('+(+L.turn||0)+'deg) scale('+scale+')'}],opts).onfinish=end
 }
 function leave(){if(isReady)land();else exitTimer=setTimeout(end,2400)}
 active={el,end,ready(count,done){isReady=true;setState(count,done);if(!closed&&first)L.openDay=key;if(exitTimer){clearTimeout(exitTimer);land()}}}
 el.onclick=end
 document.documentElement.classList.add('waking');document.body.append(el)
 document.addEventListener('visibilitychange',visibility);window.addEventListener('resize',resizing)
 if(demo)el.focus({preventScroll:true})
 document.addEventListener('keydown',skipKey,true)
 if(p.sound)release=chime(el)
 clock=setTimeout(leave,reduced?1500:short?450:1790)
}
window.WishIntro={names,read,clean,birthday,address,greet,start,ready:(...a)=>{if(active)active.ready(...a);else if(read().on)L.openDay=[new Date().getFullYear(),new Date().getMonth()+1,new Date().getDate()].join('-')}}
start()
})()
