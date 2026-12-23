const $=id=>document.getElementById(id),main=$('main'),modal=$('modal')
const money=n=>'$'+(n/100).toFixed(2)
const seed=samples(),key='javajam-v2'
let state={cart:[],orders:[],stock:items.map(x=>x.stock)},category='All',days=7,volatile=false
try{state=JSON.parse(localStorage.getItem(key))||state}catch{volatile=true}
function save(){
 try{localStorage.setItem(key,JSON.stringify(state))}catch{volatile=true}
 render()
}
function pop(html){
 modal.innerHTML='<button aria-label="Close" class="close" onclick="modal.close()">×</button>'+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
const photo=i=>`<div class="photo" style="background-position:${i%3*50}% ${Math.floor(i/3)*50}%"></div>`
const available=i=>state.stock[i]-state.cart.filter(l=>l.id==i).reduce((s,l)=>s+l.qty,0)
function menu(){
 main.innerHTML=`<section class="hero"><div><small>✦ &nbsp; AI BARISTA</small><h1>Find your<br>perfect cup.</h1><p>Tell us what you like and get a coffee or tea<br class="wide"> matched to your taste.</p><button class="dark" onclick="quiz()">Find my drink <span>→</span></button></div></section>
 <div class="row title"><h2>Our menu</h2><label class="search"><svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input id="query" type="search" placeholder="Search menu" aria-label="Search menu" oninput="cards()"></label></div>
 <div class="filters">${['All','Hot coffee','Cold coffee','Tea','Bakery'].map(c=>`<button aria-pressed="${category==c}" onclick="category='${c}';cards()">${c}</button>`).join('')}</div>
 <div id="cards" class="grid"></div>`
 cards()
}
function cards(){
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent==category))
 $('cards').innerHTML=items.filter(x=>(category=='All'||category==x.category)&&(x.name+' '+x.desc).toLowerCase().includes($('query').value.trim().toLowerCase())).map(x=>`<button class="card" onclick="custom(${x.id})" ${available(x.id)<=0?'disabled':''}>${photo(x.id)}<div class="pad"><div class="row"><h3>${x.name}</h3><b class="plus">+</b></div><p>${x.desc}</p><strong>${available(x.id)>0?money(x.price):'Unavailable'}</strong></div></button>`).join('')||'<p>No matches. Try another search or category.</p>'
}
function select(label,id,options){
 return `<label>${label}<select id="${id}">${options.map(s=>`<option>${s}</option>`).join('')}</select></label>`
}
function quiz(){
 pop(`<small>✦ AI BARISTA</small><h2>What sounds good?</h2>${select('Temperature','temp',['Hot','Cold'])}${select('Base','base',['Any','Creamy','Black'])}${select('Favorite flavor','taste',['Smooth','Bold','Sweet','Classic','Earthy','Chocolate','Caramel','Honey'])}<p>Your answers and recent demo orders on this device guide the match.</p><button class="dark" onclick="recommend()">Show my match →</button>`)
}
function recommend(){
 const prefs=['temp','base','taste'].map(id=>$(id).value.toLowerCase())
 const x=match(prefs,state.orders,items.map(x=>available(x.id)))
 if(!x)return pop('<h2>No match in stock</h2><button onclick="quiz()">Try other preferences</button>')
 custom(x.id,'Closest match · '+prefs.filter(t=>x.tags.includes(t)).join(' · '))
}
function custom(i,reason=''){
 const x=items[i]
 pop(`${photo(i)}<small>${reason||x.category}</small><h2>${x.name}</h2><p>${x.desc}</p>
 ${x.tags.length?select('Size','size',['Regular','Large (+$0.75)']):''}
 ${x.tags.includes('creamy')?select('Milk','milk',['Whole milk','Oat milk (+$0.60)','Almond milk (+$0.60)']):''}
 <button class="dark" id="add" onclick="add(${i})"></button> ${reason?'<button onclick="quiz()">Try again</button>':''}`)
 modal.onchange=()=>{if($('add'))$('add').textContent='Add to bag · '+money(line(i).price)}
 modal.onchange()
}
function line(i){
 const opts=['size','milk'].map(id=>$(id)).filter(Boolean)
 return {id:i,qty:1,options:opts.map(el=>el.value.split(' (')[0]).join(' · '),price:items[i].price+($('size')?.selectedIndex?75:0)+($('milk')?.selectedIndex?60:0)}
}
function add(i){
 if(available(i)<1)return basket()
 state.cart.push(line(i));save();basket()
}
function change(k,n){
 const l=state.cart[k]
 if(n>0&&available(l.id)<1)return
 l.qty+=n;if(!l.qty)state.cart.splice(k,1)
 save();basket()
}
function basket(){
 const c=state.cart
 pop(`<h2>Your bag</h2>${c.map((l,k)=>`<div class="entry"><div class="row"><b>${items[l.id].name}</b>${money(l.qty*l.price)}</div><p id="opt${k}"></p><button aria-label="Remove one" onclick="change(${k},-1)">−</button> ${l.qty} <button aria-label="Add one" onclick="change(${k},1)" ${available(l.id)<1?'disabled':''}>+</button></div>`).join('')}
 ${c.length?`<h3>Total &nbsp; ${money(total(c))}</h3><p>Simulated pickup only. No payment or real order.</p><button class="dark" onclick="pay()">Place demo order</button>`:'<p>Your bag is empty.</p>'} <a href="#menu" onclick="modal.close()">Browse menu</a>`)
 c.forEach((l,k)=>$('opt'+k).textContent=l.options)
}
function pay(){
 const amount=money(total(state.cart))
 state=checkout(state);save()
 pop(`<h2>Demo order #${state.orders.length}</h2><p>${amount} added to today’s sales. Inventory updated.</p><a href="#insights" onclick="modal.close()">See business insights →</a>`)
}
function bars(rows,field){
 const max=Math.max(1,...rows.map(r=>r[field]))
 return `<div class="bars">${rows.map((r,i)=>`<div><i tabindex="0" data-label="${r.day.slice(5)} • ${field=='n'?r.n+' orders':money(r.revenue)}" style="height:${Math.max(1,r[field]/max*78)}%"></i>${rows.length<=7||i%5==0?r.day.slice(5).replace('-','/'):'&nbsp;'}</div>`).join('')}</div>`
}
function insights(){
 const r=report(seed.concat(state.orders),days)
 const ranked=items.slice().sort((a,b)=>r.sales[b.id]-r.sales[a.id])
 main.innerHTML=`<section class="page"><small>JAVA JAM / OPERATIONS</small><div class="row"><h2>Business insights</h2><select aria-label="Period" onchange="days=Number(this.value);insights()">${[1,7,28].map(n=>`<option value="${n}" ${days==n?'selected':''}>${n==1?'Today':'Last '+n+' days'}</option>`).join('')}</select></div>
 <p>Sample sales plus ${state.orders.length} demo orders on this device. <button onclick="csv()">Export CSV ↓</button></p>
 <div class="grid">${[['Sales',money(r.revenue)],['Orders',r.n],['Average order',money(r.revenue/r.n)]].map(([label,v])=>`<article><small>${label}</small><h2>${v}</h2></article>`).join('')}</div>
 <div class="split"><article><h3>Daily sales</h3>${bars(r.trend,'revenue')}<p>${ranked[0].name} leads with ${Math.round(100*r.sales[ranked[0].id]/r.revenue)}% of sales.</p></article>
 <article><h3>Next 7 days · expected orders</h3>${bars(r.forecast,'n')}<p>Each estimate averages the previous four matching weekdays, excluding today.</p></article></div>
 <article><h3>Product sales & inventory</h3><p>Stock counts sellable servings. Restock at 6 or fewer. Only demo orders reduce the opening stock.</p><div style="overflow:auto"><table><thead><tr><th>Product</th><th>Sold</th><th>Sales</th><th>On hand</th><th>Restock</th></tr></thead><tbody>${ranked.map(x=>`<tr><td>${x.name}</td><td>${r.units[x.id]}</td><td>${money(r.sales[x.id])}</td><td>${state.stock[x.id]} ${state.stock[x.id]<=6?'<small>Low</small>':''}</td><td><button onclick="state.stock[${x.id}]+=10;save()">+10</button></td></tr>`).join('')}</tbody></table></div></article></section>`
}
function csv(){
 const data=report(seed.concat(state.orders),days)
 const a=document.createElement('a')
 a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(['Product,Units,Sales USD,Stock',...items.map(x=>[x.name,data.units[x.id],(data.sales[x.id]/100).toFixed(2),state.stock[x.id]].join(','))].join('\r\n'))
 a.download='javajam-'+dateKey()+'-'+days+'days.csv';a.click()
}
function music(){
 main.innerHTML=`<section class="page"><small>FIRST FRIDAYS · 8–11 PM</small><h1>Live at JavaJam</h1><p>Sample winter lineup at our Route 42 coffee house.</p><div class="split"><article><small>January</small><h2>Melanie Morris</h2><p>Acoustic guitar and melodic folk songs.</p></article><article><small>February</small><h2>Tahoe Greg</h2><p>New songs and stories from the road.</p></article></div><a href="#menu">Browse the drinks menu →</a></section>`
}
async function jobs(){
 main.innerHTML=`<section class="page"><small>CAREERS</small><h1>Join our team</h1><article><h3>Barista · Ellison Bay</h3><p>Prepare drinks, welcome guests and help with music nights.</p><form id="apply"><label>Name<input required maxlength="80" name="name" pattern=".*\\S.*"></label><label>Email<input type="email" required name="email" maxlength="200" pattern=".+@.+\\..+"></label><label>Experience<textarea required maxlength="1500" name="experience"></textarea></label><p id="notice" role="status">Practice mode. Use fictional details. Nothing will be sent.</p><button class="dark">Check application</button></form></article></section>`
 const f=$('apply'),note=$('notice')
 let local=false
 f.onsubmit=async e=>{
  e.preventDefault()
  const data=Object.fromEntries(new FormData(f))
  if(Object.values(data).some(v=>!v.trim()))return note.textContent='Please complete all fields.'
  if(!local)return note.textContent='Practice application looks complete. Nothing was sent.'
  f.querySelector('button').disabled=true
  try{
   const res=await fetch('/applications',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
   if(res.status!==201)throw Error()
   f.reset();note.textContent='Saved on the local demo server only.'
  }catch{note.textContent='Unable to confirm receipt. Check the local server.'}
  finally{f.querySelector('button').disabled=false}
 }
 if(location.hostname==='127.0.0.1'){
  try{
   if((await (await fetch('/mode')).text())==='javajam-local'&&!f.matches(':focus-within')){
    local=true;note.textContent='Local demo only. Use fictional details. Entries are stored on this computer.'
    f.querySelector('button').textContent='Save local application'
   }
  }catch{}
 }
}
function render(){
 const hash=location.hash.slice(1),view=['music','jobs','insights'].includes(hash)?hash:'menu'
 $('count').textContent=state.cart.reduce((s,l)=>s+l.qty,0)
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+view))
 const q=$('query')?.value
 ;({menu,music,jobs,insights})[view]()
 if(q&&view==='menu'){$('query').value=q;cards()}
 if(volatile)main.insertAdjacentHTML('beforeend','<p>Storage unavailable. Changes last for this session only.</p>')
}
window.onhashchange=()=>{render();window.scrollTo(0,0)}
render()
