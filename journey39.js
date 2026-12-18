export const tracks=[
 ['WISH','初见与心愿','从自我介绍到说出想去的演出。'],
 ['Sail Away','出发去旅行','规划周末、约时间，听懂换乘提示。'],
 ['On & On','把话接下去','解释变化、比较选择，用理由把句子连起来。'],
 ['Steady','有条理地表达','读趋势、权衡利弊，写出有依据的结论。'],
 ['3 Minutes','短暂的见面','用简短的问候开启签售，聊聊喜欢的歌。'],
 ['Songbird','传递心意','相约看直播、换小卡，用留言把心意传出去。'],
 ['Tears Are Falling','感受与共鸣','从巡演回忆聊到遗憾，练习安慰和鼓励。'],
 ['1000','从喜欢到思考','从音乐评论到粉丝文化，为自己的看法找到论据。']
].map(([title,theme,description],i)=>({title,theme,description,level:i%4+1,units:Array.from({length:i<4?8:4},(_,k)=>i<4?8*i+k:32+4*(i-4)+k)}))
export function ticket(t,rows){
 const seen=new Set(),end=t.units.length*8
 let sec=0
 for(const e of rows){
  if(!t.units.includes(e.i>>3)||e.i<0||e.i>=384||e.i>=272&&e.i<296&&!e.unitRev)continue
  sec+=e.sec||0
  if(e.r===3)seen.add(e.i)
  if(seen.size===end)return {day:e.day,sec,end}
 }
}
export function signals(rows){
 const slow=new Set(),difficult=new Map(),pairs=new Map()
 for(let e of rows){
  let i=e.i
  if(i<384&&[0,1,2,3,6].includes(i%8)||i>=1000&&i<6000){
   if(e.r===3&&e.sec>=14&&e.sec<60)slow.add(i)
   else slow.delete(i)
  }
  if(i>=0&&i<384&&[2,5].includes(i%8)){
   if(e.r===1)difficult.set(i,8*(i>>3))
   else difficult.delete(i)
  }
  if(e.r===1&&typeof e.confused==="string"&&i>=0&&i<384&&[0,1].includes(i%8))pairs.set(i,e.confused)
  if(e.r===3)pairs.delete(i)
 }
 return {slow,difficult,pairs}
}
