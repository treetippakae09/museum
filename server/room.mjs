import { WebSocketServer } from 'ws'
import {randomUUID} from 'node:crypto'
const rooms=new Map(),allowed=process.env.ORIGIN
if(!allowed)throw Error('Set ORIGIN to the HTTPS origin of your museum')
const server=new WebSocketServer({port:Number(process.env.PORT||8080),maxPayload:1800,verifyClient:({origin})=>origin===allowed})
const emit=(ws,msg)=>{if(ws.readyState===1&&ws.bufferedAmount<128000)ws.send(JSON.stringify(msg))}
function broadcast(r,m,skip){for(let p of r.clients)if(p!==skip)emit(p,m)}
function snapshot(r){const peers=Object.fromEntries([...r.clients].map(p=>[p.id,p.info]))
 for(let p of r.clients){const others={...peers};delete others[p.id];emit(p,{op:'state',peers:others,room:r.name,id:p.id,shared:{seats:r.seats.map(s=>s?.id||null)},seat:r.seats.indexOf(p)})}}
function dropPaper(p){let r=p.room;if(!r)return;for(let [i,t] of r.held)if(t.who===p)r.held.delete(i)}
function release(p){dropPaper(p);let r=p.room;if(!r)return;let i=r.seats.indexOf(p);if(i>=0){r.seats[i]=null;delete r.tracks[i]}}
function detach(p){let r=p.room;if(!r)return;release(p);r.clients.delete(p);p.room=null;if(!r.clients.size){clearTimeout(r.timer);rooms.delete(r.name)}else snapshot(r)}
function filtered(a){let limits=[5,6,7,4,10,3,7,8,5];return Array.isArray(a)&&a.length===9&&a.every((v,i)=>Number.isInteger(v)&&v>=0&&v<limits[i])?a:undefined}
function join(p,m){
 if(p.room||!/^([A-Z0-9]{5,12})$/.test(m.room)||typeof m.room!=='string'||typeof m.nick!=='string'||![-2,-1,0,1,2].includes(m.zone))return
 if(!rooms.has(m.room))rooms.set(m.room,{name:m.room,clients:new Set(),seats:Array(4).fill(null),tracks:{},held:new Map()})
 let r=rooms.get(m.room);if(r.clients.size>=16)return p.close(1008)
 p.room=r;r.clients.add(p);p.info={look:filtered(m.look),nick:m.nick.slice(0,22),zone:m.zone,x:0,z:6.7,angle:0,color:[0x198e88,0xab333d,0x445eb5].includes(m.color)?m.color:0x198e88}
 snapshot(r)
}
server.on('connection',p=>{
 p.id=randomUUID();p.alive=true;p.count=0;p.on('pong',()=>p.alive=true);p.on('error',()=>detach(p));p.on('close',()=>detach(p))
 p.on('message',raw=>{
 let m;try{m=JSON.parse(String(raw))}catch{return}
 if(++p.count>35||!m||typeof m.op!=='string')return
 if(m.op==='join')return join(p,m)
 const r=p.room;if(!r)return
 if(m.op==='chat'&&typeof m.text==='string'&&m.text.length<=180){
   if(Date.now()-(p.chatAt||0)<650)return emit(p,{op:'notice',text:'ส่งเร็วไปนิด รอสักครู่แล้วลองอีกครั้ง'})
   let text=m.text.replace(/[\x00-\x1f\x7f]/g,' ').trim()
   if(text){p.chatAt=Date.now();broadcast(r,{op:'chat',nick:p.info.nick,from:p.id,text,to:[0,1,2].includes(m.to)?m.to:-1})}
   return
 }
 if(m.op==='look'&&filtered(m.look)){p.info.look=m.look;r.dirty=true}
 if(m.op==='move'&&[-2,-1,0,1,2].includes(m.zone)&&[m.x,m.z,m.angle].every(Number.isFinite)&&Math.abs(m.x)<(m.zone===-1?16:12)&&Math.abs(m.z)<(m.zone===2||m.zone===-1?41:13)){
 if(p.info.zone!==m.zone)release(p)
 Object.assign(p.info,{zone:m.zone,x:m.x,z:m.z,angle:m.angle,wave:!!m.wave});r.dirty=true}
 if(m.op==='drop')dropPaper(p)
 if(p.info.zone===2&&Number.isInteger(m.i)&&m.i>=0&&m.i<10){
  if(m.op==='point')broadcast(r,{op:'point',from:p.id,i:m.i},p)
  if(typeof m.k==='string'&&/^(turn|check|fold|demo|roof|lift|tool[012]|desk|dogs|note|rack|cat|opt[012]|test)$/.test(m.k)){
   let t=r.held.get(m.i)
   if(m.op==='take'){
    if(t&&t.until>Date.now()&&t.who!==p)return emit(p,{op:'busy'})
    dropPaper(p);r.held.set(m.i,{who:p,k:m.k,until:Date.now()+1800});emit(p,{op:'permit',i:m.i,k:m.k})
   }
   if(m.op==='lay'&&t?.who===p&&t.k===m.k&&t.until>Date.now()){
    r.held.delete(m.i);broadcast(r,{op:'lay',i:m.i,k:m.k,from:p.id})
   }
  }
 }
 if(m.op==='action'&&Object.hasOwn({word:3,build:4,flower:4,window:5},m.key)&&Number.isInteger(m.val)&&m.val>=0&&m.val<=({word:3,build:4,flower:4,window:5})[m.key])broadcast(r,{op:'action',key:m.key,val:m.val,from:p.id},p)
 if(m.op==='invite'&&Number.isInteger(m.clip)&&m.clip>=0&&m.clip<=6)broadcast(r,{op:'invite',clip:m.clip,from:p.id},p)
 if(m.op==='report'&&[...r.clients].some(q=>q.id===m.id)){console.warn(JSON.stringify({time:new Date(),from:p.id,reported:m.id,room:r.name}));emit(p,{op:'notice',text:'บันทึกรายงานที่เซิร์ฟเวอร์แล้ว'})}
 if(m.op==='release'){release(p);snapshot(r)}
 if(m.op==='seat'&&Number.isInteger(m.i)&&m.i>=0&&m.i<4&&p.info.zone===1){
 if(r.seats[m.i]&&r.seats[m.i]!==p)return emit(p,{op:'notice',text:'มีเพื่อนจองไว้แล้ว'})
 release(p);r.seats[m.i]=p;snapshot(r)}
 if(m.op==='score'){let i=r.seats.indexOf(p)
 if(i<0||!m.pattern||!Object.keys(m.pattern).length||!Object.entries(m.pattern).every(([k,v])=>/^[0-7]$/.test(k)&&Number.isInteger(v)&&v>=0&&v<(i<2?4:2)))return
 r.tracks[i]=m.pattern
 if(!r.timer){broadcast(r,{op:'notice',text:'วงจะเริ่มใน 4 วินาที • ส่งจังหวะของคุณได้เลย'});r.timer=setTimeout(()=>{broadcast(r,{op:'play',tracks:r.tracks,delay:600});r.timer=null;r.tracks={}},4000)}
 }
 })
})
setInterval(()=>{for(let p of server.clients)p.count=0},1000)
setInterval(()=>{for(let r of rooms.values())if(r.dirty){r.dirty=false;snapshot(r)}},180)
setInterval(()=>{for(let p of server.clients){if(!p.alive||!p.room){p.terminate();continue}p.alive=false;p.ping()}},30000)
