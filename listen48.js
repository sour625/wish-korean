import {corpus} from './corpus50.js'
import {level80} from './levels80.js'
import {shadow60,controls60} from './shadow60.js'
import {extra51} from './slots51.js'
import {compareView51} from './dictation51.js'
import {kind49,part49,pack49,source49} from './film49.js'
import {tracks} from './tracks48.js'
export const trackPath=key=>{
 const m=/^(\d-\d+)-(\d+)$/.exec(key)
 return m&&tracks[m[1]]?.some(t=>String(t)===m[2])?'./voices48/'+m[1]+'/'+key+'.mp3':''
}
export function time48(t){
 return [Math.floor(t/3600),Math.floor(t/60)%60,Math.floor(t)%60].slice(t>=3600?0:1).map(v=>String(v).padStart(2,'0')).join(':')
}
export function blocks48(lines){
 let all=[]
 for(let n=0;n<lines.length;n++){
  let first=n,a=lines[n][0],b=lines[n][1]
  while(n+1<lines.length&&lines[n+1][0]-b<1.6&&lines[n+1][1]-a<12&&b-a<8)b=Math.max(b,lines[++n][1])
  all.push([Math.max(0,a-.15),b+.15,[first,n]])
 }
 return all
}
export async function listen48({page,read,put,esc,notify,cleanup,define},diary,[id,date,title],by,initial=0,inside=false,back="realLive.open()",fresh=false){
 const entries=corpus.filter(r=>r[0]===id)
 const firstEntry=entries.findIndex(r=>r[1]===initial)
 const ordered=firstEntry<1?entries:entries.slice(firstEntry).concat(entries.slice(0,firstEntry))
 page('分段精听','<section class="panel"><small>'+esc(date)+' · '+esc(by)+'</small><h2>'+esc(title)+'</h2><p>公开版不托管直播音视频。打开官方回放，按时间定位，再返回核对字幕。若无法打开回放，可展开字幕使用设备韩语朗读。</p><a class="primary wide" target="_blank" rel="noopener noreferrer" href="https://weverse.io/nctwish/live/'+encodeURIComponent(id)+'">打开 Weverse 官方回放</a>'+ordered.map(([,j,,ko,zh])=>'<details><summary>'+time48(tracks[id][j]/1000)+' · 第 '+(j+1)+' 段</summary><p lang="ko">'+esc(ko||'无字幕')+'</p><p>'+esc(zh||'')+'</p>'+(ko?'<button class="soft wide" data-speak="'+j+'">设备朗读 · 合成音</button>':'')+'</details>').join('')+'<button class="soft wide" id="ownTrack">用自己的素材创建听力日记</button></section>',inside?'go(0)':back)
 for(const b of document.querySelectorAll('main [data-speak]'))b.onclick=()=>window.say(ordered.find(x=>x[1]===Number(b.dataset.speak))[3],true)
 document.getElementById('ownTrack').onclick=()=>diary.create((date+' · '+title).slice(0,60))
 return
}
