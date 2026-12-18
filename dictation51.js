// Compare written Korean syllables only. No speech recognition or grading.
const units=s=>[...s.normalize('NFC').replace(/[^가-힣ㄱ-ㅎㅏ-ㅣ]/g,'')].slice(0,500)
export function compare51(answer,heard){
 const a=units(answer),h=units(heard)
 if(!a.length||!h.length)return null
 const cost=Array.from({length:a.length+1},()=>new Uint16Array(h.length+1))
 for(let i=0;i<=a.length;i++)for(let j=0;j<=h.length;j++){
  cost[i][j]=!i||!j?i+j:Math.min(cost[i-1][j]+1,cost[i][j-1]+1,cost[i-1][j-1]+Number(a[i-1]!==h[j-1]))
 }
 let i=a.length,j=h.length,changes=[]
 while(i||j){
  if(i&&j&&cost[i][j]===cost[i-1][j-1]+Number(a[i-1]!==h[j-1]))changes.push([a[--i],h[--j]])
  else if(i&&cost[i][j]===cost[i-1][j]+1)changes.push([a[--i],''])
  else changes.push(['',h[--j]])
 }
 return {distance:cost[a.length][h.length],changes:changes.reverse()}
}
export function compareView51(el,answer,heard){
 el.replaceChildren()
 const result=compare51(answer,heard)
 if(!result){el.textContent=units(answer).length?'先写下你听到的韩文。':'这段没有可核对的韩语字幕。';return}
 const {distance,changes}=result
 const title=document.createElement('b')
 title.textContent=distance?'有 '+distance+' 个音节需要再听':'韩语音节全部吻合'
 el.append(title)
 for(const n of [1,0]){
  const line=document.createElement('p')
  line.lang='ko'
  line.append(n?'听写　':'字幕　')
  for(const pair of changes){
   if(pair[0]===pair[1])line.append(pair[n])
   else{let mark=document.createElement('mark');mark.textContent=pair[n]||'＿';line.append(mark)}
  }
  el.append(line)
 }
 const tip=document.createElement('small')
 tip.textContent='只比对韩语音节，忽略空格、数字、外语和标点。下划线表示缺位。字幕可能有误，结果不自动计分。'
 el.append(tip)
}
