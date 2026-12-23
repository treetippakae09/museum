const vm=require('vm'),fs=require('fs'),assert=require('assert'),crypto=require('crypto'),events=require('events')
let sheets={},props={},sharing='open',count=0
class Sheet{
 data=[];appendRow(r){this.data.push(r)}
 getLastRow(){return this.data.length}
 setColumnWidths(){}setFrozenRows(){}
 getRange(i,j,m=1,n=1){let data=this.data,range=()=>data.slice(i-1,i-1+m).map(r=>r.slice(j-1,j-1+n))
 return {getValues:range,getDisplayValues:range,getValue:()=>range()[0][0],setValues:v=>v.forEach((row,l)=>row.forEach((x,k)=>data[l+i-1][k+j-1]=x)),createTextFinder:id=>({matchEntireCell(){return this},matchCase(){return this},findNext(){let k=range().findIndex(([s])=>s===id);return k<0?null:{getRow:()=>k+i}}})}}
}
const c={PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k],setProperty:(k,v)=>props[k]=v})},SpreadsheetApp:{openById:()=>({getSheetByName:k=>sheets[k],insertSheet:k=>sheets[k]=new Sheet()}),flush(){}},DriveApp:{Access:{PRIVATE:'private'},getFileById:()=>({getSharingAccess:()=>sharing})},Utilities:{getUuid:crypto.randomUUID,formatDate:()=>new Date().toISOString(),DigestAlgorithm:{SHA_256:1},computeDigest:(a,s)=>Array.from(crypto.createHash('sha256').update(s).digest())},ContentService:{MimeType:{JSON:1},createTextOutput:s=>({setMimeType:()=>JSON.parse(s)})},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})}}
vm.runInNewContext(fs.readFileSync(__dirname+'/../server/Code.gs','utf8')+'\nsetupMuseum();setupMuseum()',c)
let post=p=>c.doPost({postData:{contents:JSON.stringify(p)}})
let p={op:'join',id:'1'.repeat(32),token:'c'.repeat(32),name:'=X',org:'test',grade:'test'}
assert(!post(p).ok);sharing='private';assert(post(p).ok);assert(post(p).ok);let [v,log]=Object.values(sheets);assert.equal(v.data.length,2);assert.equal(v.data[1][2],"'=X")
let ev={...p,op:'event',event:'a'.repeat(32),type:'ผ่านกิจกรรม',zone:1,done:[1,2,3,0,5]}
assert(post(ev).ok);assert(post(ev).ok);assert.equal(log.data.length,2);assert(!post({...ev,token:'8'.repeat(32)}).ok);assert(post({...ev,event:'b'.repeat(32),done:[]}).ok)
let login={op:'list',user:'admin',pass:'admin'};assert(!post(login).ok);login.key=props.ADMIN_KEY;let rows=post(login).rows;assert.equal(rows[0][5],4);assert.equal(rows[0][6],1)
v.data[0].pop();v.data[1].pop();c.setupMuseum()
assert(post({...ev,zone:3,event:'3'.repeat(32),done:[8,9,10,11]}).ok)
assert(post({...ev,zone:1,event:'4'.repeat(32),done:[0]}).ok)
assert.deepEqual(post(login).rows[0].slice(5),[4,1,4]);console.log('Apps Script mocks passed')
let server=new events.EventEmitter(),later=[]
class Client extends events.EventEmitter{constructor(room){super();this.data=[];this.readyState=1;this.bufferedAmount=0;server.emit('connection',this);this.req({op:'join',room,zone:1,nick:'test'})}send(s){this.data.push(JSON.parse(s))}req(p){this.emit('message',JSON.stringify(p))}}
vm.runInNewContext(fs.readFileSync(__dirname+'/../server/room.mjs','utf8').replace(/^import .*$/mg,''),{WebSocketServer:class{constructor(){return server}},randomUUID:crypto.randomUUID,process:{env:{ORIGIN:'test'}},setInterval(){},setTimeout(fn){later.push(fn);return 1},clearTimeout(){}})
let [a,b,d,e,f,g]=['ABCDE','ABCDE','ABCDE','ABCDE','ABCDE','OTHER'].map(n=>new Client(n))
;[a,b,d,e].forEach((p,i)=>p.req({op:'seat',i}));f.req({op:'seat',i:1});assert.equal(f.data.at(-1).op,'notice');b.emit('close');f.req({op:'seat',i:1});assert.equal(f.data.at(-1).seat,1)
a.req({op:'action',key:'word',val:3});assert.equal(f.data.at(-1).op,'action');assert.notEqual(g.data.at(-1).op,'action')
a.req({op:'score',pattern:{2:3}});f.req({op:'score',pattern:{3:1}});later[0]();assert.deepEqual(d.data.at(-1).tracks,{0:{2:3},1:{3:1}});assert.notEqual(g.data.at(-1).op,'play');console.log('Room logic mocks passed')

let p1=new Client('CRAFT'),p2=new Client('CRAFT'),p3=new Client('ELSES')
for(let u of [p1,p2,p3])u.req({op:'move',zone:2,x:1,z:-23,angle:0})
let take={op:'take',i:5,k:'opt0'}
p1.req(take);assert.equal(p1.data.at(-1).op,'permit')
p2.req(take);assert.equal(p2.data.at(-1).op,'busy')
p3.req(take);assert.equal(p3.data.at(-1).op,'permit')
p1.emit('close');p2.req(take);assert.equal(p2.data.at(-1).op,'permit')
p2.req({...take,op:'lay'});assert.equal(p2.data.at(-1).op,'lay');assert.notEqual(p3.data.at(-1).op,'lay')
let p4=new Client('CRAFT');p4.req({op:'move',zone:2,x:1,z:-23,angle:0});p4.req({op:'point',i:5});assert.equal(p2.data.at(-1).op,'point')
p2.req(take);p2.req({op:'move',zone:1,x:1,z:1,angle:0});p4.req(take);assert.equal(p4.data.at(-1).op,'permit')
console.log('Workshop claims, disconnect, point and room boundaries passed')

let note={op:'note',id:p.id,token:p.token,text:'=ABC',rev:1}
assert(post(note).ok);let book=sheets['สมุดบันทึก'];assert.equal(book.data.length,2);assert.equal(book.data[1][3],"'=ABC")
assert(post({...note,text:'ใหม่',rev:3}).ok);assert(post({...note,text:'เก่า',rev:2}).ok);assert.equal(book.data[1][3],'ใหม่');assert.equal(book.data.length,2)
assert(!post({...note,text:'x'.repeat(1001)}).ok);assert(!post({...note,token:'0'.repeat(32)}).ok)
assert(post({...p,id:'7'.repeat(32),name:'ผู้ชม',general:true,org:''}).ok);assert.equal(v.data.at(-1)[4],'บุคคลทั่วไป')
a.req({op:'chat',text:'ชวนไปชมเรือนช่าง',to:2,nick:'fake'})
assert.equal(f.data.at(-1).op,'chat');assert.equal(f.data.at(-1).to,2);assert.notEqual(f.data.at(-1).nick,'fake')
assert.notEqual(g.data.at(-1).op,'chat');a.req({op:'chat',text:'repeat'});assert.equal(a.data.at(-1).op,'notice')
console.log('Notes, name/type and chat mocks passed')
let shopper=new Client('SHOP4')
shopper.req({op:'move',zone:-2,x:-3.3,z:3.4,angle:0});assert.equal(shopper.info.zone,-2)
shopper.req({op:'move',zone:-1,x:-11,z:-11,angle:0});assert.equal(shopper.info.zone,-1)
console.log('Store and town presence passed')
