const vm=require('vm'),fs=require('fs'),assert=require('assert'),path=require('path')
const src=p=>fs.readFileSync(path.join(__dirname,'..','site',p),'utf8')
let num=0,handlers=0,all=new Map(),Q=[],timers=0,storage={},raf
class Mock{
 constructor(){this.style={};this.dataset={};this.open=false;this.classList={toggle(){},add(){},remove(){}};this.clientWidth=420;this.clientHeight=290;this.html='';this.value=''}
 set innerHTML(v){this.html=v;for(let [,attr] of v.matchAll(/(?:onclick|oninput|onpointerdown|onpointerup|onpointerleave)="([^"]+)"/g)){let code=attr.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>');new Function(code);handlers++}}
 get innerHTML(){return this.html}
 setAttribute(a,v){this[a]=v} close(){this.open=false}showModal(){this.open=true}append(){}replaceWith(){}remove(){}click(){}getContext(){return {fillRect(){},createRadialGradient(){return {addColorStop(){}}}}}toDataURL(){return 'data:'}cloneNode(){return new Mock()}
}
let get=s=>{if(!all.has(s))all.set(s,new Mock());return all.get(s)}
const c={getComputedStyle:()=>({backgroundImage:''}),console,document:{querySelector:s=>s==='iframe'||s==='#groupList'?null:get(s),body:new Mock(),addEventListener(){},createElement:()=>new Mock()},localStorage:{setItem(k,v){storage[k]=v},getItem(k){return storage[k]}},Image:Mock,requestAnimationFrame:cb=>raf=cb,cancelAnimationFrame(){},addEventListener(){},innerWidth:1366,innerHeight:768,devicePixelRatio:1,matchMedia:()=>({matches:false}),setInterval(){},setTimeout(fn,t){Q.push([++timers,fn]);return timers},clearTimeout(n){Q=Q.filter(([i])=>i!==n)},crypto,performance,FormData:class{constructor(f){return Object.entries(f.values)}},assert,drain:()=>{for(let i=0;Q.length&&i<100;i++)Q.shift()[1]()},renderframe:(t=320)=>raf(t),validate(){num++}}
c.window=c;c.self=c;vm.createContext(c)
const run=(s,f='check')=>vm.runInContext(s,c,{filename:f})
for(let f of ['config.js','assets/three.js','content.js','scene.js','network.js','museum.js','activities.js','avatar.js','village.js','story.js','folds.js','paper.js','arcade.js','walk.js','play.js','visit.js'])run(src(f),f)
run(`renderer=el=>({domElement:el,render(s,c){s.updateMatrixWorld(true);c.updateMatrixWorld(true);s.traverse(o=>{if(!o.geometry)return;assert(o.matrixWorld.elements.every(Number.isFinite));if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();assert(Number.isFinite(o.geometry.boundingBox.min.x));validate()})},setSize(){},dispose(){},forceContextLoss(){}})
$('#magic').hidden=true;start();assert(stage.innerHTML.includes('จารึกรัก'));cast();drain();assert(stage.innerHTML.includes('ลงทะเบียน'));register();
let mock={values:{name:'Test',org:'TEST'},dataset:{},querySelector(){return {}}}
checkin(mock,false)
`)
run(`assert(visitor&&visitor.done.length===0);assert.equal(db.get('ledger').length,1)

let spoken=[],notes=0
window.SpeechSynthesisUtterance=class {constructor(text){this.text=text}}
window.speechSynthesis={getVoices(){return [{lang:'th-TH',name:'Thai'}]},speak(u){spoken.push(u);u.onstart?.()},cancel(){}}
function param(){return {value:0,setValueAtTime(x){this.value=x},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(x){this.value=x}}}
window.AudioContext=class {
 constructor(){this.currentTime=0;this.state='running'}
 createGain(){return {gain:param(),connect(){}}}
 createBiquadFilter(){return {frequency:param(),connect(){}}}
 createDelay(){return {delayTime:param(),connect(){}}}
 createOscillator(){return {frequency:param(),connect(){},start(){notes++},stop(){}}}
 suspend(){this.state='suspended'}resume(){this.state='running'}
}
startTune();assert(tune&&notes>0);let baseVolume=tune.bus.gain.value
for(let i=0;i<160;i++){audioCtx.currentTime+=.25;tickTune()}
assert(tune.n>128&&notes>320)
toggleTune();assert.equal(tune.bus.gain.value,0);toggleTune();assert.equal(tune.bus.gain.value,baseVolume)
assert(fitting);for(let j=0;j<3;j++){switchDress(j);changeDress(j,0);renderframe(1600+j*200)}
for(let j=0;j<7;j++){trial=dressOptions.map(([,v])=>j%v.length);dressMenu();renderframe(2200+j*100)}
let testedLook=trial.slice();wear();assert.equal(world.town,true);assert.deepEqual(world.player.look,testedLook);assert.deepEqual(db.get('active').look,testedLook)
renderframe(520);walkTo(0);for(let t=620;t<6000&&world.town;t+=52)renderframe(t)
assert.equal(zone,0);assert(story);assert(speaking);assert.equal(spoken.at(-1).lang,'th-TH');assert(tune.bus.gain.value<baseVolume);replayStory(true);assert.equal(spoken.at(-1).rate,.7);spoken.at(-1).onend();assert(spoken.at(-1).text.includes('สี่ภารกิจ'));silenceStory();assert(!speaking);replayStory();assert.deepEqual(world.player.look,testedLook);renderframe(6400);leaveStory();renderframe(6500);mapBox();closeBox();focusAt(0);renderframe(6650);assert(!modal.open);assert(story.line.includes('สวรรคต'));otherWords();assert(story.line.includes('หม่อมเจ้า'));activity(0);assert.equal(lesson.target,0);matchWord(1,0);assert(!lesson.match.length);wordGame();wordHint();wordGame()
for(let i of [0,2,3,1]){assert.equal(lesson.target,i);matchWord(i,i);if(i===0){readOne(0);assert.equal(spoken.at(-1).rate,.7);wordMore(0);exampleLine(0);leaveStory();focusAt(0);assert.equal(lesson.target,2)}wordGame()}assert(visitor.done.includes(0));windowWord();nextPoint();startTask(1);for(let i of [0,1,2,3,4])cosTab(i);for(let i=0;i<6;i++){skyLevel(i);lesson.action=true;cosmos()}Mat.sky();Mat.drop(1,0);cosTab(5);place(2);assert(!lesson.build);for(let i=0;i<4;i++)place(i);compareMeru(40);finish(1,parts.join(" • "));assert(visitor.done.includes(1));nextPoint();startTask(2);for(let i=0;i<6;i++){lesson.window=i;religion()}finish(2,'ok');nextPoint();startTask(3);for(let k=1;k<=4;k++){lesson.craft=k;craft()}lesson.spell=true;craft();finish(3,'ok');finish(3,'ok');assert.equal(visitor.done.length,4);journal();glossary();bag();closeBox();lobby();walkTo(1);for(let t=600;t<6000&&world.town;t+=52)renderframe(t);assert.equal(zone,1);assert(spoken.at(-1).text.includes("กลองตะโพน"));assert.deepEqual(world.player.look,testedLook);renderframe(6900);leaveStory();renderframe(7100);focusAt(0);startTask(4);assert.equal(tune.bus.gain.value,0);guessSound([0,1,4][lesson.challenge]);hear(0);hear(1);hear(2);lesson.picked=true;instruments();finish(4,'ok');nextPoint();startTask(5);for(let i=9;i<=21;i+=3){setHand(i);roundTime()}assert.equal(lesson.times,6);lesson.step=1;clockGame();sequence();drain();answerBand(0);answerBand(2);nextPoint();startTask(6);assert(arc);arcHit(2);assert.equal(arc.index,0);for(let i=0;i<8;i++)arcHit(arc.seq[i]);assert(lesson.played);for(let i of [1,2,3]){chooseSeat(i);assert(arc);arcBegin(true);for(let n=0;n<8;n++)arcKey('Key'+arc.letters[arc.seq[n]]);assert(lesson.played)}advancedRehearse();for(let i=0;i<4;i++){chooseSeat(i);strike(0);useScore()}runPractice();drain();assert(lesson.played);compare(3);drain();assert(visitor.done.includes(6));nextPoint();startTask(7);direction(1);stageChoice(lesson.stage);assert.equal(visitor.done.length,8);assert.equal(db.get('active').done.length,8);assert.equal(db.get('ledger')[0][5],4);assert.equal(db.get('ledger')[0][6],4);journal();mediaList();for(let i=0;i<7;i++){watch(i);assert(modal.innerHTML.includes(clips[i][4]));assert.equal(modal.innerHTML.split('<iframe').length,2)}closeBox();lobby();home();admin();dashboard(db.get('ledger'));closeBox();resumeVisit();assert.deepEqual(world.player.look,testedLook);assert.equal(visitor.done.length,8);console.log('progress',counts(visitor.done));settings();closeBox();assert.equal(db.get('ledger').length,1)`)
console.log('validated',num,'mesh checks and',handlers,'inline handlers')

run(`
walkTo(2)
for(let t=220;t<19500&&zone!==2;t+=58)renderframe(t)
assert.equal(zone,2);assert(P.active&&world.paper)
let time=19600
function draw(){renderframe(time+=118)}
function tap(...names){
 for(let name of names){let at=P.actions.findIndex(a=>a[1]===name);assert(at>=0,name+' not available: '+JSON.stringify(P.actions));Mat.close();P.pick(at)}
 draw()
}
function arrive(i){for(let k=0;k<250&&!P.active;k++)renderframe(time+=66);assert.equal(P.index,i);assert(P.active);draw()}
draw();P.notes();closeBox();P.map();closeBox();P.intro();tap('made','pair');assert(Mat.opened);Mat.drop(0,0);assert.equal(P.d.pairs,0)
Mat.drop(1,0);assert.equal(P.d.pairs,1);Mat.drop(0,1);assert.equal(P.d.pairs,2)
Mat.stroke([[60,130],[320,130],[533,130]]);assert(P.d.join);assert(!visitor.done.includes(8))
Mat.drop(0,2);Mat.drop(2,0);Mat.close();Mat.kong();assert.equal(P.d.kit.props[2],0)
Mat.drop(1,0);Mat.drop(2,1);assert(visitor.done.includes(8));assert.equal(purse().wins[8],10)
tap('extra','royal','pin','pair','buildGo')
arrive(1)
tap('check','turn','turn','check','demo','early','fold','roof','lift','note','tool0','desk','glass','front','dogs','gate','inside')
arrive(2)
tap('sport','dine','jazz')
assert.equal(P.line,paperLines[119])
tap('note','chair','desk','rack','search','band','cat','music','jazz0','score','search','route','water')
arrive(4)
tap('opt0','opt2','test','compare','compare','why','resetFarm','opt2','test')
assert.equal(P.d.done.length,1);assert.equal(visitor.done.length,11)
for(let j of [2,0,3,4,5,6]){P.open(j+3);let correct=experiments[j][1][0];tap('opt'+(correct?0:1),'opt'+correct,'test','compare','compare')}
assert.deepEqual(P.d.done,[1,2,0,3,4,5,6]);assert.equal(visitor.done.length,12);assert.deepEqual(counts(visitor.done),[4,4,4]);assert.deepEqual(db.get('ledger')[0].slice(5),[4,4,4])
journal();assert(modal.innerHTML.includes('certificate()'));closeBox();console.log('final',counts(visitor.done))
tap('more','keep1','wisdom','final','memory-1','finish','heart')
assert.equal(P.d.memory,'สมุดโน้ต');assert.equal(db.get('active').flags.folds.done.length,7)
P.notes();closeBox()
let noThai=speechSynthesis.getVoices;speechSynthesis.getVoices=()=>[{lang:'en-US'}];P.d.hide=true;P.replay();assert.equal(P.d.hide,false);speechSynthesis.getVoices=noThai
tap('out');assert(world.town);home();resumeVisit();assert.equal(visitor.flags.folds.memory,'สมุดโน้ต')
enter(1);onward(1);draw();assert.equal(zone,2);assert.equal(P.d.done.length,7)
endVisit();assert(!db.get('active'));checkin(mock,true);wear();enter(2);P.go(2);arrive(2);tap('jazz');assert.equal(P.line,paperLines[118]);tap('note','rack','search','cat');assert(visitor.done.includes(10))
console.log('All four folds, seven experiments, both notebook paths, automatic walks and resume passed')
`)
run(`{ 
home();mock.dataset={};mock.values={name:'ดอกแก้ว',general:'yes'};checkin(mock);wear()
assert.equal(db.get('ledger').at(-1)[4],'บุคคลทั่วไป')
assert(!('grade' in db.get('active')))
let clockTest=30000
function simulate(frames){for(let i=0;i<frames;i++)renderframe(clockTest+=61)}
townMap();assert(modal.innerHTML.includes('ร้านค้า'));closeBox()
assert.equal(world.people.length,3)
for(let i=0;i<6;i++){
 wanderTo(i)
 for(let j=0;j<400&&!modal.open;j++)simulate(1)
 assert(modal.open,'side stop '+i+' '+[world.x,world.z])
 assert(visitor.flags.sights.includes(i),'detour '+i)
 closeBox()
}
toShop()
for(let j=0;j<400&&!world.boutique;j++)simulate(1)
assert(world.boutique);assert(!modal.open);assert.equal(zone,-2);simulate(2)
let baseline=visitor.look.slice()
Boutique.tryOn(0);simulate(1);assert.equal(world.player.look[4],8);assert.deepEqual(visitor.look,baseline)
trade(0,'buy');assert.equal(purse().coins,0);assert(!unlocked(4,8));Boutique.original();assert.deepEqual(world.player.look,baseline)
Boutique.finish();assert.deepEqual(world.player.look,baseline)
win(0);assert.equal(purse().coins,30);win(0);assert.equal(purse().coins,30)
Boutique.tryOn(0);trade(0,'buy');assert.equal(purse().coins,10);assert.equal(world.player.look[4],8)
trade(0,'buy');assert.equal(purse().coins,10);trade(0,'sell');assert.equal(purse().coins,20)
assert(!unlocked(4,8));assert.equal(world.player.look[4],defaultLook[4])
for(let i=1;i<=10;i++)win(i)
for(let j=0;j<stock.length;j++){Boutique.tryOn(j);trade(j,'buy');assert.equal(world.player.look[stock[j][1]],stock[j][2]);simulate(1)}
Boutique.finish();Boutique.leave();simulate(1);assert(world.town);assert.equal(world.x,gates[3][0]);assert.deepEqual(world.player.look,visitor.look)
let total=purse().coins;home();resumeVisit();assert.equal(total,purse().coins);assert.equal(purse().owned.length,6)
innerWidth=390;innerHeight=844;enter(2);simulate(2);P.intro();P.apply('pair')
let el=Mat.el,point=(x,y)=>({pointerId:11,button:0,clientX:x,clientY:y,preventDefault(){},target:{closest:()=>({dataset:{piece:'1'},cloneNode:()=>({style:{},removeAttribute(){},remove(){}}),focus(){}})}})
el.setPointerCapture=()=>{}
el.querySelectorAll=()=>[{classList:el.classList,getBoundingClientRect:()=>({left:20,right:160,top:20,bottom:140})}]
el.onpointerdown(point(66,365));el.onpointerup(point(66,365));assert.equal(P.d.pairs,0)
el.onpointerdown(point(66,365));el.onpointermove(point(82,220));el.onpointerup(point(85,65));assert.equal(P.d.pairs,1)
Mat.drop(0,1);assert(!P.d.join)
let ink=$('#inkArea');ink.getBoundingClientRect=()=>({left:0,top:0,width:300,height:130});ink.setAttribute=()=>{}
let drawEvent=x=>({...point(x,65),target:{closest:()=>ink}})
el.onpointerdown(drawEvent(30));for(let x=31;x<270;x+=6)el.onpointermove(drawEvent(x));el.onpointerup(drawEvent(270))
assert(P.d.join);assert(!P.d.returned)
Mat.drop(1,0);Mat.drop(2,1);Mat.drop(0,2);assert(P.d.returned)
assert.equal(purse().wins[8],30);projectBoard();assert(modal.innerHTML.includes('ฝนหลวง'));closeBox()
simulate(1);let fixed=world.actor.position.clone();P.open(6);Mat.drop(1,0);P.do('test');simulate(3)
assert(fixed.distanceTo(world.actor.position)<.01);assert.equal(purse().wins[15],15)
lobby();Mat.sketch(0);el.onpointerdown(drawEvent(32));el.onpointerup(drawEvent(225));Mat.keep()
assert.equal(db.get('active').flags.drawings[0].length,1);closeBox()
home();mock.dataset={};checkin(mock);wear();enter(0);activity(0);Mat.drop(0,0);assert.equal(purse().faults[0],1);Mat.help();assert.equal(purse().faults[0],2)
for(let j=0;j<4;j++){Mat.drop([2,0,1,3].findIndex(i=>(i+j)%4===lesson.target),0);wordGame()}
assert.equal(purse().wins[0],10)
activity(1);cosTab(4);Mat.sky();Mat.drop(1,0);cosTab(5);for(let i=0;i<4;i++){Mat.drop(Mat.task.from.indexOf(['ฐานชาลา','องค์ประธาน','อาคารรายรอบ','ภูมิทัศน์'][i]),0)}
assert.equal(lesson.build,4)
activity(2);lesson.window=1;religion();Mat.faithTask();Mat.drop(0,0);assert(visitor.done.includes(2))
activity(3);Mat.drop(0,0);Mat.stroke([[65,130],[532,130]]);Mat.drop(0,0);Mat.drop(0,0);Mat.drop(1,0);Mat.drop(0,0);assert(visitor.done.includes(3))
enter(1);tourMode(true);assert(story.line.includes('ตาชื่อคุณตาตะโพน'));startTask(4);Mat.music();Mat.drop(lesson.challenge,0);hear(0);hear(1);hear(2);Mat.music();Mat.drop(0,0);Mat.music();Mat.drop(1,0);assert(visitor.done.includes(4))
activity(5);for(let h=9;h<=21;h+=3){setHand(h);roundTime()}
Mat.clock();Mat.drop(0,1);Mat.clock();Mat.drop(0,0);Mat.clock();Mat.drop(2,0);assert(visitor.done.includes(5))
activity(7);direction(0);Mat.stage();Mat.drop(0,lesson.stage);assert(visitor.done.includes(7))
journal();mode='cloud';writeNote('แรก');writeNote('สรุป');assert.equal(outbox.filter(a=>a.op==='note').length,1);assert.equal(outbox.at(-1).text,'สรุป')
assert.equal(db.get('active').notes,'สรุป')
console.log('Verified detours, merchant, inventory, drawing, touch events, projects, fixed guide, registration, draggable activities and note queue')
}`)
run(`{
 home()
 assert(stage.innerHTML.includes('id="cover"'))
 assert(!stage.innerHTML.includes(frontMatter));assert(!stage.innerHTML.includes('cast()'))
 openFolio();drain()
 assert($('#spread').innerHTML.includes(frontMatter));assert($('#folioSteps').innerHTML.includes('ดูคู่มือการเข้าชมนิทรรศการ'))
 assert(!$('#folioSteps').innerHTML.includes('cast()'))
 bookPage(2);assert($('#spread').innerHTML.includes('Enter'));assert($('#folioSteps').innerHTML.includes('cast()'))
 mode='local';checkin(mock,true)
 function key4(code){let evt={code,target:{matches:()=>false},preventDefault(){this.defaultPrevented=true}};controlMuseum(evt);delete keys[code]}
 key4('Enter');assert(world.town)
 let t=0;function tick(){renderframe(t+=90)}
 innerWidth=1366;innerHeight=768;world.el.clientWidth=1366;world.el.clientHeight=768;world.size();tick()
 let buildings=world.s.children.filter(a=>a.userData.gate!=null);assert.equal(buildings.length,4)
 let signs=buildings.map(a=>a.children.find(c=>c.name.startsWith('ป้าย ')));assert(signs.every(Boolean))
 let anchors=signs.map(o=>o.getWorldPosition(new T.Vector3()))
 world.x=-3.83;world.z=4.1;world.angle=.68;tick()
 for(let i=0;i<4;i++)assert(anchors[i].distanceTo(signs[i].getWorldPosition(new T.Vector3()))<.00001)
 assert(world.talk?.who==='มะลิ');key4('KeyE');assert(!modal.open);key4('Enter');assert(modal.innerHTML.includes('มะลิ'));closeBox()
 world.x=0;world.z=8;tick();assert(!world.talk)
 for(let z of [0,1]){
 enter(z);leaveStory();world.x=world.targets[4][0]+1;world.z=world.targets[4][1];tick();assert(world.talk);key4('NumpadEnter');assert(story?.station===4)
 leaveStory();world.x=world.targets[0][0]+1.6;world.z=world.targets[0][1];tick();assert(!world.talk);key4('Enter');assert(story?.station===0)
 }
 enter(2);P.walk();world.x=-2;world.z=5.3;tick();assert(world.talk?.who==='อากงชุน');key4('Enter');assert(P.active&&P.line.includes('กงเต๊ก'))
 lobby();world.x=gates[3][0];world.z=gates[3][1]+2;tick();key4('Enter');assert(world.boutique)
 world.x=0;world.z=-2.3;tick();assert(world.talk?.who==='แม่ค้าพิกุล');key4('Enter');assert(modal.innerHTML.includes('แม่ค้าพิกุล'));closeBox()
 world.x=-3.3;world.z=3.35;tick();assert(world.near===0);let original=visitor.look.slice();key4('Enter');assert(world.trying)
 for(let [wi,hi] of [[390,844],[844,390],[1366,768]]){
 innerWidth=wi;innerHeight=hi;world.el.clientWidth=wi;world.el.clientHeight=hi;world.size()
 Boutique.tryOn(4);tick();assert.equal(world.player.look[8],4)
 let center=new T.Vector3(0,1.42,0).project(world.camera)
 assert(wi>hi?center.x<-.18:center.y>.1)
 assert.deepEqual(visitor.look,original);assert.equal(purse().coins,0)
 }
 key4('Escape');assert(!world.trying);assert.deepEqual(world.player.look,original)
 key4('Escape');tick();assert(world.town&&world.z>gates[3][1]+1.5);assert(canStroll(world.x,world.z))
 console.log('Cover and guide sequence, anchored signs, NPC prompts, Enter and keypad, desktop and portrait fitting cameras passed')
}`)
