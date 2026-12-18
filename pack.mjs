import fs from 'node:fs'
import {createHash} from 'node:crypto'
const read=f=>fs.readFileSync(f,'utf8')
const names=['lessons.txt','grammar.json','lex.json','forms.json','dialogues.txt','human/lessons.json']
const data=Object.fromEntries(names.map(f=>[f,f.endsWith('json')?JSON.parse(read(f)):read(f)]))
// Encode repeated stem/translation pairs and suffixes without changing lookup order.
function expandForms([roots,endings,entries]){
 return Object.fromEntries(entries.map(([word,i,j])=>{
  const [root,meaning]=roots[i]
  return [word,[root,meaning,j<0?endings[~j]:root+'（'+meaning+'）'+endings[j]]]
 }))
}
const roots=new Map(), endings=new Map()
function itemId(map,key){if(!map.has(key))map.set(key,map.size);return map.get(key)}
const rows=Object.entries(data['forms.json']).map(([word,[root,meaning,note]])=>{
 const prefix=root+'（'+meaning+'）'
 const j=note.startsWith(prefix)?itemId(endings,note.slice(prefix.length)):~itemId(endings,note)
 return [word,itemId(roots,JSON.stringify([root,meaning])),j]
})
const formsPack=[[...roots.keys()].map(s=>JSON.parse(s)),[...endings.keys()],rows]
if(JSON.stringify(expandForms(formsPack))!==JSON.stringify(data['forms.json']))throw Error('Form check failed')
data['forms.json']=formsPack
const script=read('course.js')
const pack=expandForms.toString()+';const payloadWish='+JSON.stringify(data)+';window.courseData=async k=>{const value=payloadWish[k];delete payloadWish[k];return k==="forms.json"?expandForms(value):value};\n'+script
const hash=s=>createHash('sha256').update(s).digest('hex').slice(0,12)
const id=hash(pack), file='start-'+id+'.js'
const html=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#f5fbe9">
<title>Wish Korean · 每日韩语</title>
<link rel="modulepreload" href="${file}" fetchpriority="high">
<link rel="apple-touch-icon" href="192.png"><link rel="icon" href="192.png"><link rel="manifest" href="manifest.webmanifest">
<style>${read('course.css')}</style><body>
<header></header>
<main><section style="max-width:26rem;margin:16vh auto;padding:24px;text-align:center">
<strong style="font-size:1.45rem;font-style:italic">Wish Korean</strong>
<p role="status" id="loadingLabel">正在打开课程…</p>
<progress id="bootProgress" aria-label="课程加载中" style="width:80%;accent-color:#397a39"></progress>
<p hidden id="recover100"><a class="soft wide" href="./?repair60=1">重新加载课程</a><small>保留本机学习记录</small></p>
</section></main>
<script>${read('intro.js')}</script>
<script type="module">
const notice=document.getElementById('loadingLabel'),retry=document.getElementById('recover100')
function status(s){if(notice.isConnected){notice.textContent=s;retry.hidden=false}}
if ('serviceWorker' in navigator)navigator.serviceWorker.ready.then(r=>r.active?.postMessage('warm'))
const timer=setTimeout(()=>status('网络较慢，仍在加载课程…'),5500)
try{await import('./${file}')}catch(e){
 if(notice.isConnected&&navigator.onLine&&/fetch|load|network/i.test(e.message)){
  status('正在重试连接…')
  try{await import('./${file}?retry=1')}catch{status('暂时无法下载课程，请检查网络后重试。')}
 }else status('暂时无法打开课程，请重新加载。')
}finally{clearTimeout(timer)}
</script></body></html>`
fs.writeFileSync(file,pack)
fs.writeFileSync('index.html',html)
let sw=read('sw.js')
sw=sw.replace(/^const version='[^']+'/,"const version='wish-625-glass-"+hash(html)+"'").replace(/^const assets=.*$/m,"const assets=['./"+file+"']")
fs.writeFileSync('sw.js',sw)
console.log(file)
