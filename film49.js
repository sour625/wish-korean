import {extra51} from './slots51.js'
import {lengths} from './lengths49.js'
import {tracks} from './tracks48.js'
export const oldVoice=k=>['holiday','talk','bring'].includes(k)
export function kind49(id){
 const a=lengths[id]
 return !a?'待确认':!a.some(Boolean)?'语音直播':a.includes(0)?'视频＋语音':'视频直播'
}
export function part49(key){
 const m=/^(\d-\d+)-(\d+)$/.exec(key)
 if(!m)return null
 const id=m[1],i=tracks[id]?.indexOf(+m[2]),n=lengths[id]?.[i]
 if(!n)return null
 const extra=!!extra51[id]?.includes(i)
 const pos=lengths[id].slice(0,i).reduce((a,b,j)=>a+(!!extra51[id]?.includes(j)===extra?b:0),0)
 return {id,pos,n,extra}
}
export async function pack49(id,extra=false){
 const path=(extra?'film51/':'film49/')+id+'.bin'
 const r=await fetch('./'+path)
 if(!r.ok)throw Error('media')
 const blob=await r.blob(),bytes=lengths[id].reduce((a,b,j)=>a+(!!extra51[id]?.includes(j)===extra?b:0),0)
 if(blob.size===bytes)return blob
 if(blob.size!==bytes+30+('public/'+path).length)throw Error('size')
 return blob.slice(blob.size-bytes)
}
export function source49(pack,part){
 return URL.createObjectURL(pack.slice(part.pos,part.pos+part.n,'video/mp4'))
}
export function mediaLabel49(k){
 return oldVoice(k)?'语音直播':part49(k)?'视频片段':/^(\d-\d+)-(\d+)$/.test(k)?'语音直播':'视频片段'
}
export const movies49=Object.keys(lengths).filter(id=>lengths[id].some(Boolean))
