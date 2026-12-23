// Standalone Google Apps Script. Never deploy this file on GitHub Pages.
const ID='1HAaBfi6KBS9Ad2pLAKbq3kFYcYaoUBSWiQvdcxjyBXs';
const SCHEMA=[["ผู้เข้าชม",["รหัสการเข้าชม","ลงทะเบียนเมื่อ","ชื่อผู้ใช้","องค์กร","ประเภทผู้ชม","โซน 1 (เต็ม 4)","โซน 2 (เต็ม 4)","ปรับปรุงล่าสุด","กิจกรรมที่ผ่าน","โซน 3 (เต็ม 4)"]],["ประวัติโซน",["รหัสเหตุการณ์","รหัสการเข้าชม","วันและเวลา","โซน","เหตุการณ์","กิจกรรมที่ผ่าน"]],["สมุดบันทึก",["รหัสการเข้าชม","ชื่อผู้ใช้","เวลาบันทึก","สรุปความรู้","ลำดับแก้ไข"]]];
function setupMuseum(){
  const props=PropertiesService.getScriptProperties();
  const ss=SpreadsheetApp.openById(ID);
  SCHEMA.forEach(([name,h])=>{
    let s=ss.getSheetByName(name);
    if(!s)s=ss.insertSheet(name);
    if(s.getLastRow()===0){s.appendRow(h);s.setFrozenRows(1);s.setColumnWidths(1,h.length,186);}
    if(name===SCHEMA[0][0]){
      const old=h.slice(0,9);old.splice(2,3,'ชื่อผู้เข้าชม','หน่วยงาน / โรงเรียน','ระดับชั้น');
      if(s.getRange(1,1,1,9).getValues()[0].join('|')===old.join('|'))s.getRange(1,3,1,3).setValues([h.slice(2,5)]);
    }
    if(name===SCHEMA[0][0]&&s.getRange(1,1,1,9).getValues()[0].join('|')===h.slice(0,9).join('|')&&!s.getRange(1,10).getValue()){
      if(s.getLastRow()>1&&s.getRange(2,10,s.getLastRow()-1,1).getValues().some(r=>r[0]!==''&&r[0]!=null))throw Error('ตรวจคอลัมน์ J ก่อนขยายทะเบียน');
      s.getRange(1,10,1,1).setValues([[h[9]]]);
    }
    if(s.getRange(1,1,1,h.length).getValues()[0].join('|')!==h.join('|'))throw Error('ตรวจหัวตาราง '+name);
  });
  if(!props.getProperty('ADMIN_KEY'))props.setProperty('ADMIN_KEY',Utilities.getUuid()+Utilities.getUuid());
  if(!props.getProperty('ADMIN_PASSWORD'))props.setProperty('ADMIN_PASSWORD','admin');
  DriveApp.getFileById(ID).getSharingAccess();
  console.log('ตั้งค่าแล้ว ดู ADMIN_KEY ใน Project Settings > Script Properties');
}
function json_(v){return ContentService.createTextOutput(JSON.stringify(v)).setMimeType(ContentService.MimeType.JSON)}
function fail_(message){return json_({ok:false,message:message})}
function text_(v,n){
 if(typeof v!=='string'||!v.trim()||v.length>n)throw Error('invalid');
 let a=v.trim().replace(/[\u0000-\u001f]/g,' ');
 return /^[=+@\-]/.test(a)?"'"+a:a;
}
function row_(s,id){
 if(s.getLastRow()<2)return 0;
 let c=s.getRange(2,1,s.getLastRow()-1,1).createTextFinder(id).matchEntireCell(true).matchCase(true).findNext();
 return c?c.getRow():0;
}
function doPost(e){
 let lock=LockService.getScriptLock(),held=false;
 try{
  if(!e.postData||e.postData.contents.length>5000)return fail_('ข้อมูลไม่ถูกต้อง');
  const p=JSON.parse(e.postData.contents),props=PropertiesService.getScriptProperties();
  const key=props.getProperty('ADMIN_KEY');
  if(!key)return fail_('กรุณารัน setupMuseum ก่อน');
  if(p.op==='list'){
   if(p.user!=='admin'||p.pass!==props.getProperty('ADMIN_PASSWORD')||p.key!==key)return fail_('บัญชีหรือกุญแจไม่ถูกต้อง');
  }else if(!['join','event','note'].includes(p.op)||![p.id,p.token].every(v=>typeof v==='string'&&/^[a-f0-9]{32}$/.test(v)))return fail_('ข้อมูลไม่ถูกต้อง');
  if(DriveApp.getFileById(ID).getSharingAccess()!==DriveApp.Access.PRIVATE)
   return fail_('ชีตยังเปิดแชร์ทั่วไป กรุณาให้เจ้าของตั้งค่าเป็นจำกัดก่อนเก็บข้อมูล หรือเลือกเข้าชมแบบแขก');
  const ss=SpreadsheetApp.openById(ID),s=ss.getSheetByName(SCHEMA[0][0]),events=ss.getSheetByName(SCHEMA[1][0]);
  if(p.op==='list'){
    let rows=s.getLastRow()<2?[]:s.getRange(2,1,s.getLastRow()-1,10).getDisplayValues().map(r=>r.slice(0,7).concat(r[9]||0)).reverse();
    return json_({ok:true,rows:rows});
  }
  // Use a per-visit unguessable lookup value. Never return this value to the public.
  const record=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,p.id+'|'+p.token+'|'+key).map(b=>('0'+(b&255).toString(16)).slice(-2)).join('').slice(0,24);
  held=lock.tryLock(12000);if(!held)return fail_('มีผู้เข้าชมพร้อมกัน กรุณาลองอีกครั้ง');
  let n=row_(s,record),now=Utilities.formatDate(new Date(),'Asia/Bangkok','dd/MM/yyyy HH:mm:ss');
  if(p.op==='join'){
    if(!n)s.appendRow([record,now,text_(p.name,90),p.general===true?'—':text_(p.org,120),p.general===true?'บุคคลทั่วไป':'องค์กร',0,0,now,'',0]);
  }else if(p.op==='note'){
    if(!n||typeof p.text!=='string'||p.text.length>1000||!Number.isSafeInteger(p.rev)||p.rev<1)return fail_('ตรวจสอบข้อมูลสมุด');
    const notes=ss.getSheetByName(SCHEMA[2][0]);
    if(!notes)return fail_('กรุณารัน setupMuseum เพื่อเพิ่มสมุดบันทึก');
    let r=row_(notes,record),name=text_(String(s.getRange(n,3).getValue()),100);
    let data=[record,name,now,p.text.trim()?text_(p.text,1000):'',p.rev];
    if(!r)notes.appendRow(data);
    else if(Number(notes.getRange(r,5).getValue())<p.rev)notes.getRange(r,1,1,5).setValues([data]);
  }else{
    if(!n||typeof p.event!=='string'||!/^[a-f0-9]{32}$/.test(p.event)||![1,2,3].includes(p.zone)||!['เข้า','ออก','ผ่านกิจกรรม'].includes(p.type)||!Array.isArray(p.done)||p.done.some(k=>!Number.isInteger(k)||k<0||k>11))return fail_('ตรวจสอบรหัสการเข้าชม');
    if(!row_(events,p.event)){
      const prev=String(s.getRange(n,9).getValue()).match(/A(?:1[0-2]|[1-9])\b/g)||[];
      let all=Array.from(new Set(prev.concat(p.done.map(i=>'A'+(i+1))))).sort(),one=all.filter(a=>+a.slice(1)<=4).length,three=all.filter(a=>+a.slice(1)>8).length;
      s.getRange(n,6,1,5).setValues([[one,all.length-one-three,now,all.join(' '),three]]);
      events.appendRow([p.event,record,now,p.zone,p.type,all.join(' ')]);
    }
  }
  SpreadsheetApp.flush();return json_({ok:true});
 }catch(error){return fail_('ตรวจการติดตั้ง สิทธิ์ และข้อมูลที่กรอก แล้วลองอีกครั้ง')}
 finally{if(held)lock.releaseLock()}
}
