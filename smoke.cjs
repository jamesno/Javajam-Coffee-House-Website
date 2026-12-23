const vm=require('vm'),fs=require('fs'),assert=require('assert')
const els={};for(let id of ['main','modal','cards','count','query','temp','base','taste','add','size','milk','opt0','notice','apply'])els[id]={value:'',showModal(){},selectedIndex:0}
const context=vm.createContext({window:{},document:{getElementById:id=>els[id],querySelectorAll:()=>[]},location:{hash:'#menu'},localStorage:{getItem(){return null},setItem(){}}})
for(const file of ['model.js','app.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context)
assert.match(els.cards.innerHTML,/Honey Latte/)
els.temp.value='Hot';els.base.value='Creamy';els.taste.value='Honey'
vm.runInContext('quiz();recommend()',context)
assert.match(els.modal.innerHTML,/Honey Latte/)
els.size.selectedIndex=1;els.milk.selectedIndex=1
vm.runInContext('add(0);change(0,1)',context)
assert.match(els.modal.innerHTML,/13.20/)
vm.runInContext('pay();insights()',context)
assert.match(els.main.innerHTML,/1 demo orders/)
vm.runInContext('music();jobs()',context)
assert.match(els.main.innerHTML,/Join our team/)
console.log('UI logic OK')
