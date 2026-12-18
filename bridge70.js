import {merge70} from './studio70.js'
export const skins70=[
 ['WISH',0,'#bdf985','#95e6c4','#f5fced','#3b711b'],
 ['Songbird',2,'#98dcff','#c6f5f4','#eef8ff','#22639c'],
 ['Steady',1,'#ffd3dd','#fce9c7','#fff5f0','#a44958'],
 ['WISHFUL',4,'#a8ccff','#dbedff','#f1f5ff','#475692'],
 ['poppop',1,'#ff95b0','#ffc1c7','#fff0f3','#ac2547'],
 ['COLOR',3,'#b7a4ff','#ffd697','#f6f2ff','#694191'],
 ['Ode to Love',5,'#f2bfa6','#ffcbd8','#fff3ea','#844849'],
 ['I SPY',6,'#a5b5cf','#c4e7eb','#f1f5f9','#335475'],
 ['Midnight',7,'#bfc1ff','#b3a4fc','#202046','#53448b'],
 ['Paper',6,'#dfdbca','#f3eedf','#faf8f0','#53544b']]
export function paint70(L){
 const a=skins70[L.album70],root=document.documentElement
 if(!a){delete root.dataset.album70;return}
 root.dataset.album70=L.album70
 const [,n,l,m,p,c]=a
 for(const [k,v] of Object.entries({lime:l,mist:m,paper:p,accent:c,action:root.classList.contains('dark')||n===7?l:c,sky70:'radial-gradient(ellipse at 82% 30%,'+l+',transparent 56%),linear-gradient(123deg,'+p+','+m+')'}))root.style.setProperty('--'+k,v)
}
export function journal70({L,read,put,api22,syncURL22,checkpoint,backupNow}){
 let busy=false,again=false
 return async function share(manual=false){
 const status=s=>{L.status70=s;const el=document.querySelector('#status70');if(el)el.textContent=s}
 if(busy){again=true;return}
 const kinds=read('sync70',[]),url=L.sync,token=L.token
 if(!kinds.length){if(manual)status('手账仅保存在本机');return}
 if(!url||!token){if(manual)status('请先在设置连接私网服务');return}
 busy=true
 try{
 const incoming=await api22(syncURL22(url)+'/journal',token,{kinds,items:merge70(read('personal70',[]),[]).filter(x=>kinds.includes(x.kind))})
 if(url!==L.sync||token!==L.token||JSON.stringify(kinds)!==JSON.stringify(read('sync70',[])))return
 const out=merge70([],incoming.items).filter(x=>kinds.includes(x.kind))
 const cur=read('personal70',[]),fresh=new Map(out.map(x=>[x.id,x]))
 const conflicts=cur.filter(x=>fresh.get(x.id)?.t>x.t)
 if(conflicts.length)await checkpoint('手账合并前')
 put('personal70',merge70(read('personal70',[]),out))
 status('已核对 '+out.length+' 条 · '+conflicts.length+' 条更新 · '+new Date().toLocaleString());backupNow()
 }catch(e){status('手账仍保存在本机 · '+e.message)}
 finally{busy=false;if(again){again=false;queueMicrotask(()=>share())}}
 }
}
const pending=new Set()
export function cancel70(){for(const c of pending)c.abort()}
export async function request70(url,options){
 const c=new AbortController;pending.add(c)
 const timer=setTimeout(()=>c.abort(),60000)
 let el=document.querySelector('#aiStop70')
 if(!el){el=document.createElement('button');el.id='aiStop70';el.className='white';el.textContent='取消 AI 请求';el.onclick=cancel70;document.body.append(el)}
 try{const response=await fetch(url,{...options,signal:c.signal});if(!response.ok)return response;const data=await response.json();return {ok:true,json:async()=>data}}
 finally{clearTimeout(timer);pending.delete(c);if(!pending.size)el.remove()}
}
