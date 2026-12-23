const items=[
 ['Honey Latte',525,'Hot coffee','Espresso, steamed milk and wildflower honey','hot sweet creamy smooth honey espresso',24],
 ['Iced Caramel Latte',575,'Cold coffee','Espresso, milk and caramel over ice','cold sweet creamy caramel espresso',17],
 ['Butter Croissant',375,'Bakery','Flaky layers of golden butter pastry','',6],
 ['Iced Matcha',550,'Tea','Stone-ground green tea shaken with milk','cold earthy creamy tea smooth',20],
 ['Just Java',300,'Hot coffee','Our signature medium roast, brewed fresh','hot bold black classic smooth',35],
 ['Cold Brew',450,'Cold coffee','Slow-steeped coffee with a cocoa finish','cold bold black smooth chocolate',28],
 ['Chocolate Chip Cookie',325,'Bakery','Dark chocolate chunks and sea salt','',8],
 ['Cappuccino',475,'Hot coffee','Double espresso with a cap of milk foam','hot bold creamy espresso classic',19],
 ['Blueberry Muffin',350,'Bakery','Wild blueberries and a crunchy sugar top','',5]
].map(([name,price,category,desc,tags,stock],id)=>({id,name,price,category,desc,tags:tags.split(' ').filter(Boolean),stock}))
function match(prefs,history,stock){
 const drinks=items.filter(x=>x.tags.length)
 const pool=drinks.filter(x=>stock[x.id]>0 && x.tags.includes(prefs[0]) && (prefs[1]=='any'||x.tags.includes(prefs[1])))
 // Compare preference and product vectors with inverse document frequency.
 const weight=t=>Math.log(1+drinks.length/(drinks.filter(d=>d.tags.includes(t)).length||1))**2
 const norm=v=>Math.sqrt(v.reduce((s,t)=>s+weight(t),0))
 const cosine=(a,b)=>a.reduce((s,t)=>s+(b.includes(t)?weight(t):0),0)/(norm(a)*norm(b))
 const past=history.flatMap(o=>o.lines.map(l=>items[l.id].tags)).filter(a=>a.length).slice(-10)
 const score=x=>cosine(prefs.filter(t=>t!='any'),x.tags)+.16*past.reduce((s,a)=>s+cosine(a,x.tags),0)/(past.length||1)
 return pool.sort((x,y)=>score(y)-score(x))[0]
}
function dateKey(offset=0){
 const d=new Date();d.setDate(d.getDate()+offset)
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function samples(){
 let seed=47
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const data=[]
 for(let i=-28;i<=0;i++){
  const day=dateKey(i),weekend=[0,6].includes(new Date(day+'T12:00').getDay())
  const n=i===0?14:Math.round(24+rand()*14+(weekend?16:0))
  for(let j=0;j<n;j++){
   const lines=[rand()<.3?0:[1,3,4,5,7][Math.floor(rand()*5)]]
   if(rand()<.43)lines.push([2,6,8][Math.floor(rand()*3)])
   data.push({day,lines:lines.map(id=>({id,qty:1,price:items[id].price}))})
  }
 }
 return data
}
function total(lines){return lines.reduce((sum,l)=>sum+l.price*l.qty,0)}
function checkout(s){
 const stock=s.stock.slice()
 if(!s.cart.length)throw Error('Empty bag')
 for(const l of s.cart){
  if(!Number.isInteger(l.qty)||l.qty<1||!(stock[l.id]>=l.qty))throw Error('Check available stock')
  stock[l.id]-=l.qty
 }
 return {stock,cart:[],orders:s.orders.concat({day:dateKey(),lines:s.cart})}
}
function report(data,days){
 const selected=data.filter(o=>o.day>=dateKey(1-days)&&o.day<=dateKey())
 const sales=items.map(()=>0),units=sales.slice()
 for(const o of selected)for(const l of o.lines){sales[l.id]+=l.price*l.qty;units[l.id]+=l.qty}
 const trend=Array.from({length:days},(_,i)=>{
  const day=dateKey(i-days+1),orders=selected.filter(o=>o.day===day)
  return {day,n:orders.length,revenue:orders.reduce((s,o)=>s+total(o.lines),0)}
 })
 const forecast=Array.from({length:7},(_,i)=>{
  const history=[7,14,21,28].map(k=>dateKey(i+1-k-(i===6?7:0)))
  return {day:dateKey(i+1),n:Math.round(data.filter(o=>history.includes(o.day)).length/4)}
 })
 return {sales,units,trend,forecast,n:selected.length,revenue:sales.reduce((a,b)=>a+b,0)}
}
if(typeof module!='undefined')module.exports={items,match,dateKey,samples,total,checkout,report}
