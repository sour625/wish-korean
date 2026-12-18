import {lines39} from './moods39.js'
import {names34,sticker} from './friends.js'
import {lines37} from './lines37.js'

// The MP3s already include the character timbre. These pitch and rate pairs are for live speech only.
export const profiles37=[
 ['轻柔安静','慢慢带你读',.99,.97],
 ['明亮利落','节奏轻快',1.04,1.035],
 ['轻声慵懒','停顿稍长',1.01,.95],
 ['温暖圆润','声音舒展',1.00,1.00],
 ['清透细致','咬字轻巧',1.03,1.015],
 ['轻盈俏皮','带一点上扬',1.06,.99]]
export const files37=lines37.flatMap((a,i)=>a.map((_,j)=>'./doll37/'+i+'-'+j+'.mp3'))
export function clip37(i,text){
 let j=lines37[i]?.indexOf(text.trim())
 return j>=0?'./doll37/'+i+'-'+j+'.mp3':''
}
export function speaker37(item,fallback){
 if(Number.isInteger(item?.i)&&profiles37[item.i])return item.i
 const group=item?.group??item?.detail?.split('/')[1]?.split(',').map(Number)
 return group?.find?.(v=>Number.isInteger(v)&&profiles37[v])??fallback
}
export function dynamic37(i,voices){
 let [, ,pitch,rate]=profiles37[i]
 let local=voices.filter(v=>/^ko([-_]|$)/i.test(v.lang))
 let available=local.filter(v=>v.localService)
 if(available.length)local=available
 local.sort((a,b)=>Number(/premium|enhanced|增强|高品质/i.test(b.name))-Number(/premium|enhanced|增强|高品质/i.test(a.name))||a.name.localeCompare(b.name))
 const enhanced=local.filter(v=>/premium|enhanced|增强|高品质/i.test(v.name)),pool=enhanced.length?enhanced:local
 return {voice:pool[(i===5&&enhanced.length?0:i)%pool.length],pitch,rate}
}
export function voiceRoom37({modal,play,stop,read,put}){
 let d=modal('WISHDOLL 声音',`<div class="voice37"><strong lang="ko">${lines37[0][0]}</strong><small>今天也一起学习吧！</small>
 <small>五只伙伴已更新轻柔童声 · Sakupang 保留原版</small><label><input id="fixed61" type="checkbox"> 试听内置配音，暂时忽略设备音源和调音</label>
 <button class="soft wide" id="phrase38">换一句试听</button>
 <div class="samples37">${names34.map((name,i)=>`<button aria-label="试听 ${name}" aria-pressed="false">${sticker(i)}<span><b>${name}</b><small>${profiles37[i][0]} · ${profiles37[i][1]}</small></span><span class="listen37">试听</span></button>`).join('')}</div>
 <details class="tune39"><summary>单独调音与情绪试听</summary>
 <label>伙伴<select id="who39">${names34.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')}</select></label>
 <label>语气<select id="tone39">${['开心','困倦','安慰','惊喜','教学'].map((n,i)=>'<option value="'+(2*i)+'">'+n+'</option>').join('')}</select></label>
 ${[['pitch','音高',90,110],['rate','语速',80,120],['volume','音量',0,100]].map(([k,n,a,b])=>'<label>'+n+'<input type="range" data-tune="'+k+'" min="'+a+'" max="'+b+'"><output></output></label>').join('')}
 <small>固定配音调高音调时语速也会略快。部分设备只支持系统音量。</small>
 <div class="mid wrap"><button class="white" id="raw39">内置配音</button><button class="soft" id="test39">调整后</button><button class="white" id="clear39">重置这只</button></div>
 <p id="caption39" aria-live="polite"></p></details>
 <label>教学朗读<select id="teach50"><option value="">自动选择优质韩语语音</option></select></label><small>用于没有录音的韩语内容，保留直播原声。</small><label>声音来源<select id="source46"><option value="auto">伙伴配音优先</option><option value="system">设备韩语 · 原调</option></select></label><label>角色语速<select aria-label="角色语速"><option value="0.85">0.85×</option><option value="1">原速</option><option value="1.1">1.1×</option></select></label>
 <label><input id="touch37" type="checkbox"> 轻点房间里的伙伴时朗读</label><small>设备原调模式关闭角色升调，优先使用增强韩语语音。伙伴配音为合成，直播始终播放视频原声。此处设置只影响伙伴。</small></div>`)
 let buttons=[...d.querySelectorAll('.samples37 button')],speed=d.querySelector('[aria-label=角色语速]'),touch=d.querySelector('#touch37'),current=-1
 const phrases=[[0,'今天也一起学习吧！'],[16,'今天做什么？'],[24,'你喜欢什么歌？']]
 let phrase=0
 d.querySelector('#phrase38').onclick=()=>{
  phrase=(phrase+1)%phrases.length
  const [line,meaning]=phrases[phrase]
  d.querySelector('.voice37>strong').textContent=lines37[0][line]
  d.querySelector('.voice37>small').textContent=meaning
  if(current>=0){let i=current;reset();preview(i)}
 }
 const who=d.querySelector('#who39'),tone=d.querySelector('#tone39'),ranges=[...d.querySelectorAll('[data-tune]')]
 const mute=document.createElement('button')
 mute.className='white wide'
 who.parentElement.after(mute)
 mute.onclick=()=>{const m=new Set(read('mute50',[])),id=+who.value;if(m.has(id))m.delete(id);else m.add(id);put('mute50',[...m]);stop();refresh()}
 const custom=document.createElement('select');custom.ariaLabel='当前伙伴的系统韩语声音'
 const label=document.createElement('label');label.textContent='这只伙伴的声音';label.append(custom);who.parentElement.after(label)
 const populate=()=>{custom.replaceChildren(new Option('沿用默认音源',''));for(const v of window.speechSynthesis?.getVoices()||[])if(/^ko/i.test(v.lang))custom.add(new Option(v.name,v.name));custom.value=read('voices60',{})[+who.value]||''}
 custom.onchange=()=>{put('voices60',{...read('voices60',{}),[+who.value]:custom.value});stop();reset();preview(+who.value)}
 const teach=d.querySelector('#teach50')
 const fill=()=>{populate();teach.length=1;for(let v of window.speechSynthesis?.getVoices()||[])if(/^ko/i.test(v.lang))teach.add(new Option(v.name,v.name));teach.value=read('teachVoice50','');if(teach.selectedIndex<0)teach.selectedIndex=0}
 fill();window.speechSynthesis?.addEventListener?.('voiceschanged',fill);d.addEventListener('close',()=>window.speechSynthesis?.removeEventListener?.('voiceschanged',fill),{once:true})
 teach.onchange=()=>{put('teachVoice50',teach.value);let u=new SpeechSynthesisUtterance(lines37[0][0]);u.lang='ko-KR';let v=speechSynthesis.getVoices().find(v=>v.name===teach.value);if(v)u.voice=v;stop();speechSynthesis.speak(u)}
 const refresh=()=>{populate();mute.textContent=read('mute50',[]).includes(+who.value)?'恢复这只伙伴的声音':'将这只伙伴静音';let mix=tuning39(read,who.value);for(let r of ranges){r.value=Math.round(100*mix[r.dataset.tune]);r.nextElementSibling.value=r.value+'%'}}
 who.onchange=()=>{stop();reset();refresh()};refresh()
 for(let r of ranges)r.oninput=()=>{let i=who.value;put('mix39',{...read('mix39',{}),[i]:{...tuning39(read,i),[r.dataset.tune]:+r.value/100}});refresh()}
 d.querySelector('#clear39').onclick=()=>{put('mix39',{...read('mix39',{}),[who.value]:{}});refresh()}
 let source=d.querySelector('#source46')
 source.value=read('source46','auto')
 source.onchange=()=>{stop();reset();put('source46',source.value);preview(+who.value)}
 let variant=0
 for(let id of ['raw39','test39'])d.querySelector('#'+id).onclick=()=>{
  reset();let [ko,zh]=lines39[+tone.value+variant]
  d.querySelector('#caption39').textContent=ko+' · '+zh
  play(ko,+who.value,reset,id==='raw39')
 }
 tone.onchange=()=>{variant=0}
 d.querySelector('#caption39').after(Object.assign(document.createElement('button'),{className:'white wide',textContent:'换一条同语气台词',onclick:()=>{variant=1-variant;d.querySelector('#test39').click()}}))
 function reset(){current=-1;buttons.forEach(b=>{b.setAttribute('aria-pressed','false');b.lastElementChild.textContent='试听'})}
 function preview(i){
  let cancel=current===i;stop();reset();if(cancel)return
  who.value=String(i);refresh();current=i;buttons[i].setAttribute('aria-pressed','true');buttons[i].lastElementChild.textContent='停止'
  play(lines37[i][phrases[phrase][0]],i,reset,d.querySelector('#fixed61').checked)
 }
 d.querySelector('#fixed61').onchange=()=>{
  stop();reset();preview(+who.value)
 }
 buttons.forEach((b,i)=>b.onclick=()=>preview(i))
 speed.value=String(read('speed37',1));touch.checked=read('touch37',false)===true
 speed.onchange=()=>{put('speed37',Number(speed.value));if(current>=0){let i=current;reset();preview(i)}}
 touch.onchange=()=>put('touch37',touch.checked)
 d.addEventListener('close',()=>{stop()},{once:true})
}

export function tuning39(read,i){
 const a=read('mix39',{})?.[i]||{}
 const bound=(v,min,max)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):1
 return {pitch:bound(a.pitch,.9,1.1),rate:bound(a.rate,.8,1.2),volume:bound(a.volume,0,1)}
}
