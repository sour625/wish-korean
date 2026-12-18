import {listen40,read40,parts40} from './scenes40.js'
export const labels=['词汇','语法','听力','阅读','对话','易混词','写作']
export const media40=Array.from({length:200},(_,n)=>'./exam40/'+Math.floor(n/10)+'-'+n%10+'.mp3')
const scenes=[listen40,read40].map(a=>a.map(parts40))
const formNames=['现在礼貌体','过去礼貌体','将来或推测','正式陈述体','非敬语口语','否定式','条件式']
const tips=['词干接 아요 或 어요，하다 通常缩为 해요。','过去标记 았/었 加 어요，하다 变为 했어요。','修饰词尾 (으)ㄹ 后与 거예요 分写。','元音或 ㄹ 收尾常用 ㅂ니다，其余收音常用 습니다。','해 体省去礼貌结尾 요。','词干后接 지 않아요。','条件用 (으)면，注意收音和不规则变形。']
const bounds=[0,800,1600,3000,5000]
function mix(a,seed){
 a=a.slice()
 for(let k=a.length-1;k>0;k--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(k+1);[a[j],a[k]]=[a[k],a[j]]}
 return a
}
function scene(kind,level,n){
 let mode=kind===4?4:Math.floor(n/125),u=n%125,s=(level-1)*5+Math.floor(u/25),a=Math.floor(u/5)%5,b=u%5
 let {topic,A,B,q,r,note}=scenes[+(kind===3)][s],x=A[a],y=B[b]
 let ko=x[0]+'\n'+y[0],zh=x[1]+'\n'+y[1],audio=kind===3?null:[s*10+a,s*10+5+b]
 let options,answer,prompt
 if(mode<2){
  let set=mode?B:A,index=mode?b:a
  prompt=mode?r:q
  let option=w=>[w[2],w[2]+' · '+w[3]]
  options=[option(set[index]),...mix(set.filter((_,i)=>i!==index),n+1).slice(0,3).map(option)]
 }else if(mode===2){
  prompt='내용과 일치하는 것을 고르세요.'
  options=[[0,0],[1,0],[0,2],[1,2]].map(([i,j])=>{
   let h=A[(a+i)%5],k=B[(b+j)%5]
   return [h[2]+'  /  '+k[2],h[3]+' · '+k[3]+(i&&j?'，两项都与原文不符':i?'，第一项与原文不符':j?'，第二项与原文不符':'，两项一致')]
  })
 }else if(mode===3){
  prompt=kind===3?'选择最符合两句信息的中文摘要。':'选择与录音完全一致的第二句话。'
  options=[0,1,2,3].map(i=>{let z=B[(b+i)%5],h=A[(a+(i===2?1:0))%5]
   return [kind===3?h[3]+' · '+z[3]:z[0],z[1]+(i?' 对照原句中的「'+y[2]+'」。':'')]})
 }else{
  prompt=x[0]+'\n选择本段对话的回应，提示为「'+y[3]+'」。'
  options=[0,1,2,3].map(i=>{let z=B[(b+i)%5];return [z[0],z[1]]})
 }
 answer=options[0][0]
 return {topic,ko,zh,audio,prompt:(kind===3?ko+'\n\n':'')+prompt,answer,options,note,point:topic+' · '+(mode===0?x[2]:y[2])}
}
const writingTopics=['학교 도서관','지역 축제','대중교통','온라인 수업','공공 체육 시설','문화 센터','전자책','자전거','배달 서비스','공유 공간']
const groups=['대학생','직장인','지역 주민','청소년','학부모','대학원생','교사','유학생','자영업자','은퇴자']
const issues=['재택근무','온라인 교육','인공 지능 활용','대중교통 이용','환경 보호','청소년의 스마트폰 사용','지역 문화 보존','평생 교육','자원봉사','외국어 학습']
const aspects=['사회에 미치는 영향','세대에 따른 인식 차이','경제적 측면','교육의 역할','지역별 차이','정부의 역할','개인의 책임','기술 발전과의 관계','미래의 변화','공동체의 역할']
function writing(n){
 let j=Math.floor(n/100),k=n%100,a=Math.floor(k/10),b=k%10
 let prompt,answer,note
 if(j===0){
 let event=['사진전','독서 모임','한국어 수업','영화제','취업 설명회','공예 교실','음악회','요리 교실','작가 강연','문화 체험 행사'][a]
 let [v,ans]=['시간/시작합니까','장소/열립니까','신청/신청하면 됩니까','비용/얼마입니까','준비물/준비해야 합니까','신청 기한/신청해야 합니까','교통/가면 됩니까','주차/가능합니까','인원/참여할 수 있습니까','문의/연락하면 됩니까'][b].split('/')
 let stem=['몇 시에','어디에서','어떻게','참가비는','무엇을','언제까지','버스로 어떻게','주차가','몇 명까지','어디로'][b]
 prompt='안녕하세요? '+event+'에 참가하고 싶어서 ( ㉠ ). '+v+'에 대해 궁금합니다. '+stem+' ( ㉡ )? 답변 부탁드립니다.'
 answer='㉠ 문의드립니다　㉡ '+ans;note='第一空交代来信目的，第二空根据「'+v+'」使用正式疑问句。'
 }else if(j===1){
 let s=scenes[1][10+a],x=s.A[b%5],y=s.B[(b*2+Math.floor(b/5))%5]
 let gap=(u,g)=>u.replace(/([가-힣]+)\.$/,'( '+g+' ).')
 prompt=gap(x[0],'㉠')+' '+gap(y[0],'㉡')
 answer='㉠ '+x[0].split(' ').at(-1).slice(0,-1)+'　㉡ '+y[0].split(' ').at(-1).slice(0,-1)
 note=x[1]+y[1]+' '+s.note
 }else if(j===2){
 let p=40+a*2,q=21+b,r=12-a
 prompt=groups[b]+' 1,000명을 대상으로 '+writingTopics[a]+' 이용 빈도를 조사했다. 조사 결과를 200~300자로 쓰십시오.\n주 3회 이상 '+p+'% · 주 1~2회 '+q+'% · 월 1~3회 '+r+'% · 월 1회 미만 '+(100-p-q-r)+'%'
 answer=groups[b]+' 1,000명을 대상으로 '+writingTopics[a]+' 이용 빈도를 조사한 결과, 주 3회 이상 이용한다는 응답이 '+p+'%로 가장 높았다.'
 note='开头示例。前两项相差 '+(p-q)+' 个百分点。写明对象、频率、占比和对比，避免虚构原因。'
 }else{
 prompt=issues[a]+'에 대하여 다음 내용을 중심으로 600~700자로 쓰십시오.\n① 이 주제가 중요한 이유는 무엇인가?\n② '+aspects[b]+'에 대해 어떻게 생각하는가?\n③ 더 나은 방향으로 나아가기 위해 어떤 노력이 필요한가?'
 answer='① 배경과 중요성 → ② '+aspects[b]+'에 관한 주장과 구체적 사례 → ③ 실천 방안과 기대 효과'
 note='结构提纲。用一个实例支持第二问，最后给出行动主体、做法和预期影响。全文统一使用书面语。'
 }
 return {topic:'写作 '+(51+j),prompt,answer,note,ko:prompt,zh:note,points:[10,10,30,50][j]}
}
export function makeBank(bank,g){
 let translated=new Map
 for(let w of bank){
  let key=w[1]+'|'+w[2]
  let set=translated.get(key)||[];set.push(w[0]);translated.set(key,set)
 }
 function clue(w){
  let group=translated.get(w[1]+'|'+w[2])
  if(group.length===1)return ''
  let hint=s=>[...s].map(c=>'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor((c.charCodeAt(0)-44032)/588)]||c).join('')
  let same=group.filter(v=>hint(v)===hint(w[0]))
  return ' · 初声 '+hint(w[0])+(same.length>1?' · 元音 '+[...w[0].normalize('NFD')].filter(c=>/[ᅡ-ᅵ]/.test(c)).join(' '):'')
 }
 let levels=bounds.slice(0,4).map((start,i)=>{
  let words=bank.slice(start,bounds[i+1]),verbs=words.filter(x=>g[x[0]]&&new Set(g[x[0]].slice(0,7)).size===7)
  let nouns=words.filter(x=>x[2]==='名词'&&/^[가-힣]{2,}$/.test(x[0]))
  let near=nouns.filter(w=>nouns.some(x=>x!==w&&(w[0][0]===x[0][0]||w[0].at(-1)===x[0].at(-1))&&x[1]!==w[1]))
  return {words,verbs,near}
 })
 function sizes(l){let {words,verbs,near}=levels[l-1];return [2*words.length,verbs.length*4,500,500,125,Math.min(250,near.length),l>=3?400:0]}
 function get([k,l,n]){
  if(!Number.isInteger(l)||l<1||l>4||!Number.isInteger(n)||n<0||!(n<sizes(l)[k]))throw Error('无效题号')
  let {words,verbs,near}=levels[l-1],id=100000+k*20000+(k===6?0:l*4000)+n
  let item
  if(k===6)item=writing(n)
  else if(k>=2&&k<=4)item=scene(k,l,n)
  else if(k===1){
   let w=verbs[Math.floor(n/4)],a=g[w[0]],m=[0,1,3,6][n%4]
   let options=[m,...mix([0,1,2,3,5,6].filter(i=>i!==m),id).slice(0,3)].map(i=>[a[i],formNames[i]+' · '+tips[i]])
   item={topic:formNames[m],ko:w[0],zh:w[1],answer:a[m],options,prompt:w[0]+'　'+w[1]+'\n选择'+formNames[m]+'。',note:tips[m]}
  }else{
   let w=k===5?near[n]:words[Math.floor(n/2)],rev=k===5||n%2,key=rev?0:1
   let candidates=words.filter(x=>x!==w&&x[1]!==w[1]&&!x[1].split(/[，、；]/).some(s=>w[1].includes(s)))
   let conf=k===5?candidates.filter(x=>x[2]===w[2]&&(w[0][0]===x[0][0]||w[0].at(-1)===x[0].at(-1))):[]
   let pool=[w],used=new Set([w[1]])
   for(let v of [...mix(conf,id),...mix(candidates,id)]){if(!used.has(v[1])){pool.push(v);used.add(v[1])}if(pool.length===4)break}
   let options=pool.map(x=>[x[key],x[0]+' · '+x[1]+'（'+x[2]+'）'])
   let prompt=rev?w[1]+' · '+w[2]+clue(w)+'\n选择对应的韩语词。':w[0]+'\n选择对应的中文释义。'
   if(k===5)prompt='辨析近形词 · '+w[0].length+' 音节\n'+prompt
   item={prompt,options,answer:w[key],topic:w[2],ko:w[0],zh:w[1],note:[w[4],w[7],w[5],w[2]].filter(Boolean).join(' · ')}
  }
  if(item.options)item.options=mix(item.options,id*17)
  return {...item,id,ref:[k,l,n],label:labels[k]}
 }
 return {get,sizes}
}
// 20 forms. Rotate all 250 texts before reusing one in a different task.
export function paper(t,num){
 let size=t===1?30:50,base=t===1?1:3
 const group=(k,count)=>Array.from({length:count},(_,j)=>{
  const seq=(num-1)*count+j,idx=(seq*37+11)%250
  return [k,base+Math.floor(idx/125),idx%125+125*((idx+Math.floor(seq/250))%4)]
 }).sort((a,b)=>a[1]-b[1])
 return [{name:'听力',min:t===1?40:60,refs:group(2,size)},...t===2?[{name:'写作',min:50,refs:[0,1,2,3].map(j=>[6,4,j*100+((num-1)*37)%100])}]:[],{name:'阅读',min:t===1?60:70,refs:group(3,t===1?40:50)}]
}
