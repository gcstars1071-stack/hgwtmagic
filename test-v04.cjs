const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const js=fs.readFileSync('index.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const storage=new Map(),nodes=new Map(),events={},ctx=new Proxy({createLinearGradient(){return{addColorStop(){}}},measureText(s){return{width:s.length*8}}},{get(o,k){return o[k]??(()=>{})}});
function node(id){if(!nodes.has(id))nodes.set(id,{id,style:{},classList:{add(){},remove(){}},getContext:()=>ctx,clientWidth:900,clientHeight:480,getBoundingClientRect:()=>({left:0,top:0,width:100,height:100}),addEventListener(){},setPointerCapture(){},click(){this.onclick?.()},value:''});return nodes.get(id)}
const env={console,Math,Date,devicePixelRatio:1,performance:{now:()=>1000},document:{getElementById:node,querySelectorAll:()=>[],createElement:()=>node('new')},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},window:{addEventListener:(e,f)=>events[e]=f},requestAnimationFrame:()=>{},setTimeout:()=>1,clearTimeout:()=>{},confirm:()=>true,alert:()=>{}};
vm.createContext(env);vm.runInContext(js,env);const run=x=>vm.runInContext(x,env);
run('s=fresh("Test");begin();persist();frame(1000)');
assert.equal(run('s.story'),0);run('keys.add("w");frame(1050);keys.clear()');assert(run('s.pos.z')>3);run('stick.onpointerdown({pointerId:1,clientX:50,clientY:10});frame(1100);stick.onpointerup?.({pointerId:1});resetInput()');assert(run('s.pos.z')>3.4);
for(let i=0;i<9;i++){run('s.pos={x:story[s.story][3],z:story[s.story][4]};frame(1200);advance()');assert.equal(run('s.story'),i+1)}
assert.equal(run('s.xp'),100);assert(run('s.house>=0&&s.house<4'));assert.equal(run('s.items.length'),2);run('closeModal();lesson(0);practice(0)');assert.equal(run('s.xp'),170);run('duel();cast(0);cast(0);cast(0);cast(0);cast(0)');assert.equal(run('s.w'),1);assert.equal(run('s.xp'),210);
run('closeModal();persist();s=null;load()');assert.equal(run('s.story'),9);assert.equal(run('s.xp'),210);
storage.set('crh.star.02',JSON.stringify({name:'Legacy',day:8,xp:750,g:90,w:4,m:5,h:3,hp:73,done:[true,false,true],fight:null,stage:'done',house:2}));run('load()');assert.equal(run('s.story'),9);assert.equal(run('s.xp'),750);assert.equal(run('s.house'),2);assert.equal(run('s.hp'),73);assert.equal(JSON.parse(storage.get('crh.star.02.v03.backup')).xp,750);
for(let i=0;i<10;i++)run('s.story='+i+';renderWorld()');console.log('PASS: JS VM simulated DOM/canvas, movement, joystick, 9 story stages, house, XP, lesson, practice, duel, save/reload and legacy migration; render path executed for all 10 states.');
