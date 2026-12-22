(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ArduinoManager=api;})(globalThis,function(){
'use strict';
const fail=code=>{throw Error(code);}, copy=v=>JSON.parse(JSON.stringify(v));
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
const blank=()=>({version:1,components:[],boxes:[],projects:[],history:[]});
function str(v,max=200,required=false){if(typeof v!=='string'||v.length>max||(required&&!v.trim()))fail('invalidText');return v.trim();}
function quantity(v,min=0){if(typeof v==='string'&&!/^\d+$/.test(v.trim()))fail('invalidQuantity');if(typeof v!=='string'&&typeof v!=='number')fail('invalidQuantity');const n=Number(v);if(!Number.isSafeInteger(n)||n<min||n>1000000000)fail('invalidQuantity');return n;}
function ident(v){if(typeof v!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(v))fail('invalidId');return v;}
function find(list,id){const item=list.find(x=>x.id===id);if(!item)fail('notFound');return item;}
function componentData(s,x,id=uid()){
 const boxId=x.boxId?ident(x.boxId):'';if(boxId)find(s.boxes,boxId);
 return {id:ident(id),name:str(x.name,200,true),category:str(x.category||'',100),partNumber:str(x.partNumber||'',150),quantity:quantity(x.quantity),minimum:quantity(x.minimum??0),boxId,notes:str(x.notes||'',2000)};
}
function boxData(x,id=uid()){return {id:ident(id),name:str(x.name,120,true),location:str(x.location||'',200),notes:str(x.notes||'',2000)};}
function projectData(s,x,id=uid()){
 if(!Array.isArray(x.materials)||x.materials.length>10000)fail('invalidProject');
 const seen=new Set();const materials=x.materials.map(m=>{const componentId=ident(m.componentId);find(s.components,componentId);if(seen.has(componentId))fail('duplicateMaterial');seen.add(componentId);return {componentId,quantity:quantity(m.quantity,1)};});
 return {id:ident(id),name:str(x.name,200,true),notes:str(x.notes||'',2000),materials,issued:!!x.issued};
}
function record(s,c,delta,reason){
 if(!delta)return;
 s.history.unshift({id:uid(),date:new Date().toISOString(),componentId:c.id,name:c.name,delta,after:c.quantity,reason:str(reason||'',300)});
 if(s.history.length>2000)s.history.length=2000;
}
function putComponent(s,x,id){
 const old=id?find(s.components,id):null;const item=componentData(s,x,id);
 if(old){s.components[s.components.indexOf(old)]=item;record(s,item,item.quantity-old.quantity,'edit');}
 else{if(s.components.length>=10000)fail('limit');s.components.push(item);record(s,item,item.quantity,'initial');}
 return item;
}
function removeComponent(s,id){if(s.projects.some(p=>p.materials.some(m=>m.componentId===id)))fail('componentUsed');const c=find(s.components,id);if(c.quantity){const prev=c.quantity;c.quantity=0;record(s,c,-prev,'delete');}s.components=s.components.filter(x=>x.id!==id);}
function putBox(s,x,id){const old=id?find(s.boxes,id):null,item=boxData(x,id);if(s.boxes.some(b=>b.id!==item.id&&b.name.toLowerCase()===item.name.toLowerCase()))fail('duplicateBox');if(old)s.boxes[s.boxes.indexOf(old)]=item;else{if(s.boxes.length>=10000)fail('limit');s.boxes.push(item);}return item;}
function removeBox(s,id){find(s.boxes,id);if(s.components.some(c=>c.boxId===id))fail('boxUsed');s.boxes=s.boxes.filter(b=>b.id!==id);}
function putProject(s,x,id){const old=id?find(s.projects,id):null;if(old?.issued)fail('alreadyIssued');const p=projectData(s,{...x,issued:false},id);if(old)s.projects[s.projects.indexOf(old)]=p;else{if(s.projects.length>=10000)fail('limit');s.projects.push(p);}return p;}
function removeProject(s,id){find(s.projects,id);s.projects=s.projects.filter(p=>p.id!==id);}
function availability(s,p){return p.materials.map(m=>{const c=find(s.components,m.componentId);return {componentId:c.id,name:c.name,needed:m.quantity,available:c.quantity,missing:Math.max(0,m.quantity-c.quantity)};});}
function issueProject(s,id){const p=find(s.projects,id);if(p.issued)fail('alreadyIssued');if(!p.materials.length)fail('emptyMaterials');const lines=availability(s,p);if(lines.some(x=>x.missing))fail('insufficient');for(const m of p.materials){const c=find(s.components,m.componentId);c.quantity-=m.quantity;record(s,c,-m.quantity,'project: '+p.name);}p.issued=true;}
function adjust(s,id,delta,reason){const c=find(s.components,id);if(typeof delta!=='number'||!Number.isSafeInteger(delta)||delta===0)fail('invalidQuantity');const next=c.quantity+delta;quantity(next);const r=str(reason,300,true);c.quantity=next;record(s,c,delta,r);}
function validate(raw){
 if(!raw||raw.version!==1||!['components','boxes','projects','history'].every(k=>Array.isArray(raw[k])&&raw[k].length<= (k==='history'?2000:10000)))fail('invalidBackup');
 const s=blank(),unique=(list)=>{if(new Set(list.map(x=>x.id)).size!==list.length)fail('invalidBackup');};
 s.boxes=raw.boxes.map(x=>boxData(x,ident(x.id)));unique(s.boxes);if(new Set(s.boxes.map(b=>b.name.toLowerCase())).size!==s.boxes.length)fail('duplicateBox');
 s.components=raw.components.map(x=>componentData(s,x,ident(x.id)));unique(s.components);
 s.projects=raw.projects.map(x=>{if(typeof x.issued!=='boolean')fail('invalidProject');return projectData(s,x,ident(x.id));});unique(s.projects);
 s.history=raw.history.map(x=>{if(!Number.isSafeInteger(x.delta)||!x.delta||Math.abs(x.delta)>1000000000||typeof x.date!=='string'||!Number.isFinite(Date.parse(x.date)))fail('invalidBackup');return {id:ident(x.id),date:new Date(x.date).toISOString(),componentId:ident(x.componentId),name:str(x.name,200,true),delta:x.delta,after:quantity(x.after),reason:str(x.reason,300)};});unique(s.history);
 return s;
}
const headers=['name','category','partNumber','quantity','minimum','box','notes'];
const aliases={name:['name','bezeichnung','komponente','bauteil','artikel'],category:['category','kategorie'],partNumber:['partnumber','teilenummer','artikelnummer','typ'],quantity:['quantity','menge','anzahl','stückzahl','bestand'],minimum:['minimum','mindestbestand','min'],box:['box','lagerbox','lagerort','location'],notes:['notes','notizen','bemerkung','beschreibung']};
function csvCell(v){let s=String(v??'');if(/^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function csv(rows){return '\uFEFF'+rows.map(r=>r.map(csvCell).join(';')).join('\r\n')+'\r\n';}
function parseCSV(text){
 text=String(text).replace(/^\uFEFF/,'');if(text.length>5*1024*1024)fail('fileTooLarge');
 // Detect delimiter outside quoted fields on the first record.
 let quoted=false,semi=0,comma=0;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){i++;continue;}quoted=!quoted;}else if(!quoted){if(c==='\n'||c==='\r')break;if(c===';')semi++;if(c===',')comma++;}}
 const delimiter=semi>=comma?';':',';const rows=[];let row=[],cell='',inQuotes=false,closed=false;
 const finish=()=>{row.push(cell);if(row.some(v=>v.trim()!==''))rows.push(row);if(rows.length>10001)fail('limit');row=[];cell='';closed=false;};
 for(let i=0;i<text.length;i++){
  const c=text[i];if(inQuotes){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++;}else{inQuotes=false;closed=true;}}else cell+=c;continue;}
  if(c===delimiter){row.push(cell);cell='';closed=false;continue;}
  if(c==='\r'||c==='\n'){if(c==='\r'&&text[i+1]==='\n')i++;finish();continue;}
  if(closed)fail('invalidCSV');
  if(c==='"'){if(cell)fail('invalidCSV');inQuotes=true;}else cell+=c;
 }
 if(inQuotes)fail('invalidCSV');if(cell||row.length||closed)finish();if(!rows.length)fail('invalidCSV');return rows;
}
function exportComponents(s){return csv([headers,...s.components.map(c=>[c.name,c.category,c.partNumber,c.quantity,c.minimum,s.boxes.find(b=>b.id===c.boxId)?.name||'',c.notes])]);}
function importComponents(s,text){
 const rows=parseCSV(text),head=rows.shift().map(x=>x.trim().toLowerCase());
 const idx=Object.fromEntries(headers.map(k=>[k,head.findIndex(col=>aliases[k].includes(col))]));if(idx.name<0||idx.quantity<0||head.length!==new Set(head).size)fail('invalidCSV');
 const staged=copy(s);
 for(const row of rows){if(row.length!==head.length)fail('invalidCSV');const get=k=>idx[k]<0?'':row[idx[k]];const boxName=get('box').trim();let boxId='';if(boxName){boxId=staged.boxes.find(b=>b.name.toLowerCase()===boxName.toLowerCase())?.id||putBox(staged,{name:boxName}).id;}
 putComponent(staged,{name:get('name'),category:get('category'),partNumber:get('partNumber'),quantity:get('quantity'),minimum:get('minimum')||0,boxId,notes:get('notes')});
 }
 Object.assign(s,staged);return rows.length;
}
function exportProject(s,id){const p=find(s.projects,id);return csv([['project','component','partNumber','needed','available','missing','issued'],...availability(s,p).map(m=>[p.name,m.name,find(s.components,m.componentId).partNumber,m.needed,p.issued?'':m.available,p.issued?'':m.missing,p.issued?'yes':'no'])]);}
return {copy,blank,validate,putComponent,removeComponent,putBox,removeBox,putProject,removeProject,availability,issueProject,adjust,exportComponents,importComponents,exportProject,csv,parseCSV};
});
