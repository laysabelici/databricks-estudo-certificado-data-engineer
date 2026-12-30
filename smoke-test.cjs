const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8'), scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
const elements={},handlers={},storage=new Map();
function el(id){
 return elements[id] ??= {id, textContent:'', innerHTML:'',className:'',style:{},classList:{states:new Set(['hidden']),add(x){this.states.add(x)},remove(x){this.states.delete(x)},contains(x){return this.states.has(x)},toggle(x,force){if(force)this.states.add(x);else this.states.delete(x)}},setAttribute(){},removeAttribute(){},focus(){},isConnected:true,click(){},dataset:{}};
}
const doc={getElementById:el,querySelectorAll:()=>[],querySelector:()=>null,addEventListener:(event,fn)=>{handlers[event]=fn},createElement:()=>el('download'),activeElement:el('body')};
const context=vm.createContext({console,document:doc,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},setTimeout:()=>1,clearTimeout:()=>{},setInterval:fn=>{context.tick=fn},window:{scrollTo(){},innerWidth:1440},Blob,URL,Date,Math});
scripts.forEach(s=>vm.runInContext(s,context));const run=s=>vm.runInContext(s,context);
assert.equal(run('QUESTIONS.length'),135);
assert.equal(run('new Set([1,2,3].flatMap(examIds)).size'),135);
assert.equal(run('[1,2,3].every(n=>examIds(n).length===45)'),true);
assert.match(el('main').innerHTML,/Simulado 01/);
function click(action,value){handlers.click({target:{closest:()=>({disabled:false,dataset:{action,value}})}})}
click('mock','1');assert.match(el('main').innerHTML,/Tempo restante/);assert.equal(run('store.active.items.length'),45);
click('answer','0');assert.equal(run('store.active.items[0].answer'),0);assert.doesNotMatch(el('main').innerHTML,/class="explanation/);
click('flag');click('next');click('answer','1');assert.equal(run('store.active.items[0].flag'),true);
click('home');assert.match(el('main').innerHTML,/Retomar sessão/);click('resume');assert.equal(run('store.active.index'),1);
click('finish');el('modal-confirm').onclick();assert.equal(run('store.history.length'),1);assert.equal(run('stats(store.history[0]).correct'),1);assert.equal(run('stats(store.history[0]).blank'),43);assert.match(el('main').innerHTML,/2%/);
click('filter','wrong');assert.equal((el('main').innerHTML.match(/<details class="review-item"/g)||[]).length,1);
click('home');el('train-domain').value='C';el('train-count').value='5';click('train');assert.equal(run('store.active.items.length'),5);
click('answer','1');click('confirm-answer');assert.match(el('main').innerHTML,/class="option correct"/);assert.match(el('main').innerHTML,/class="option incorrect"/);assert.equal(run('store.active.items[0].confirmed'),true);click('answer','0');assert.equal(run('store.active.items[0].answer'),1);
click('next');click('answer','0');click('confirm-answer');click('finish');el('modal-confirm').onclick();assert.equal(run('stats(store.history[0]).score'),20);
run('navigate("history")');assert.equal((el('main').innerHTML.match(/class="history-row"/g)||[]).length,2);
run('navigate("guide")');assert.equal((el('main').innerHTML.match(/class="card guide-domain"/g)||[]).length,7);
run('navigate("home")');click('mock','2');run('store.active.deadline=Date.now()-1000');context.tick();assert.equal(run('store.active'),null);assert.equal(run('store.history[0].expired'),true);
assert.equal(JSON.parse(storage.get('lakehouse-lab-associate-v1')).history.length,3);
console.log("PASS bank partition, UI renders, actions, selection, flags, delayed feedback, persistence, navigation, grading, practice locking, result filter, history, guide, timer auto-finish");
