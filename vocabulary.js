// Keep the learner's glossary separate from graded cards and API credentials.
export const tokens=s=>[...new Set(String(s).normalize('NFC').match(/[가-힣ㄱ-ㅎㅏ-ㅣ]+/gu)||[])]
export const validKo=s=>typeof s==='string'&&/^[가-힣ㄱ-ㅎㅏ-ㅣ]{1,64}$/u.test(s)
const clean=(x,n)=>typeof x==='string'?x.trim().replace(/[<>\u0000-\u001f]/g,'').slice(0,n):''
function parse(s){
 if(typeof s!=='string')return s
 let raw=s.trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim()
 try{return JSON.parse(raw)}catch{}
 try{return JSON.parse(raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1))}catch{return null}
}
export function unpack(s){
 let a=parse(s)
 if(!a||typeof a.reply!=='string'||!a.reply.trim())return {text:s,words:[]}
 return {text:[a.reply,typeof a.correction==='string'?a.correction:''].filter(Boolean).join('\n'),words:a.words}
}
export const formatWords='words 为数组，每项为 [原文中含助词或词尾的完整词形,韩语原形,准确简短的中文释义,中文拆解说明,原形的中文义]。逐个覆盖出现的韩语词形，包括敬语、网络缩写及专名。不要捏造。'
export function glossary(storage,known,ask){
 const read=k=>JSON.parse(storage.getItem(k)||'{}')
 const write=(k,d)=>storage.setItem(k,JSON.stringify(d))
 let saved=read('myTerms')
 const mine=()=>saved
 const pending=()=>Object.keys(read('termQueue')).filter(w=>!known(w)&&!saved[w]&&validKo(w))
 function commit(data,manual=false){
  let d=read('myTerms'),count=0
  for(let [w,a] of Object.entries(data||{})){
   if(!validKo(w)||!Array.isArray(a)||(!manual&&d[w]))continue
   let [root,zh,note,source]=a
   if(!validKo(root)||!clean(zh,110)||(!manual&&!/[一-鿿]/.test(zh)&&source!=='自定义'))continue
   d[w]=[root,clean(zh,110),clean(note,200),manual||source==='自定义'?'自定义':'AI'];count++
  }
  if(count){write('myTerms',d);saved=d}
  return count
 }
 function insert(rows,requested){
  if(!Array.isArray(rows))return 0
  let d={}
  for(let row of rows){
   if(!Array.isArray(row))continue
   let [w,r,z,n,base]=row
   if(!validKo(w)||!requested.includes(w)||!validKo(r)||!/[一-鿿]/.test(clean(z,110))||known(w)||saved[w])continue
   if(/无法确定|不清楚|未知|暂无释义|查不到|没有对应|未找到|https?:|[<>]/i.test(z))continue
   d[w]=[r,z,n]
   if(w!==r&&!known(r)&&!saved[r]&&/[一-鿿]/.test(clean(base,110))&&!d[r])d[r]=[r,base,'']
  }
  return commit(d)
 }
 let running=null
 async function flush(){
  if(running){await running;return}
  running=(async()=>{
   let list=pending()
   for(let i=0;i<list.length;i+=14){
    let chunk=list.slice(i,i+14)
    let result=parse(await ask('仅返回 JSON 对象，字段为 words。'+formatWords+' 仅处理以下韩语词形：'+JSON.stringify(chunk)))
    insert(result?.words||result,chunk)
   }
  })()
  try{await running}finally{running=null;write('termQueue',Object.fromEntries(pending().map(w=>[w,true])))}
 }
 async function collect(text,rows=[]){
  let list=tokens(text).filter(w=>validKo(w)&&!known(w)&&!saved[w])
  insert(rows,list)
  let q=read('termQueue')
  for(let w of list)if(!saved[w])q[w]=true
  write('termQueue',q)
  if(running)await running
  if(pending().length)await flush()
  else if(Object.keys(q).length)write('termQueue',{})
  return list.filter(w=>saved[w]).length
 }
 return {mine,pending,collect,flush,commit,refresh(){saved=read('myTerms')}}
}
