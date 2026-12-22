(()=>{
'use strict';
const C=window.ArduinoManager,$=id=>document.getElementById(id),KEY='arduino-manager-v1';
const D={
 skip:['Zum Inhalt','Skip to content'],local:['Lokal & offline','Local & offline'],privacy:['Deine Bestandsdaten bleiben auf diesem Gerät.','Your inventory data stays on this device.'],
 overview:['Übersicht','Overview'],overviewDesc:['Bestand, Lager und offene Projekte auf einen Blick.','Inventory, storage and active projects at a glance.'],
 components:['Komponenten','Components'],componentsDesc:['Bauteile, Platinen und Module erfassen und nach Lagerort finden.','Catalogue parts, boards and modules and find them by storage location.'],
 boxes:['Lagerboxen','Storage boxes'],boxesDesc:['Boxen, Fächer und Lagerorte organisieren und beschriften.','Organise and label boxes, bins and storage locations.'],
 projects:['Projekte','Projects'],projectsDesc:['Stücklisten planen, fehlendes Material erkennen und Bestand ausbuchen.','Plan bills of materials, find missing parts and issue stock.'],
 history:['Verlauf','History'],historyDesc:['Die letzten 2’000 Bestandsänderungen nachvollziehen.','Review the latest 2,000 stock changes.'],
 data:['Datensicherung','Data & backup'],dataDesc:['Deine Daten sichern, wiederherstellen und aus Tabellen übernehmen.','Back up, restore and import data from spreadsheets.'],
 addComponent:['+ Komponente','+ Component'],addBox:['+ Lagerbox','+ Storage box'],addProject:['+ Projekt','+ Project'],editComponent:['Komponente bearbeiten','Edit component'],editBox:['Lagerbox bearbeiten','Edit box'],editProject:['Projekt bearbeiten','Edit project'],
 totalComponents:['Komponentenarten','Component types'],totalStock:['Teile im Bestand','Parts in stock'],lowStock:['Unter Mindestbestand','Below minimum'],activeProjects:['Offene Projekte','Active projects'],stockAlerts:['Niedriger Bestand','Low stock'],recentProjects:['Aktuelle Projekte','Recent projects'],noAlerts:['Alle Mindestbestände sind erreicht.','All minimum stock levels are met.'],
 emptyComponents:['Noch keine Komponenten erfasst.','No components yet.'],emptyBoxes:['Noch keine Lagerboxen erfasst.','No storage boxes yet.'],emptyProjects:['Noch keine Projekte erfasst.','No projects yet.'],emptyHistory:['Noch keine Bestandsänderungen.','No stock changes yet.'],emptyMaterials:['Noch kein Material in dieser Stückliste.','No materials in this bill of materials.'],
 search:['Name, Teilenummer, Notiz suchen …','Search name, part number, note …'],allCategories:['Alle Kategorien','All categories'],allBoxes:['Alle Lagerorte','All locations'],noBox:['Ohne Lagerort','No location'],onlyLow:['Nur niedriger Bestand','Low stock only'],noResults:['Keine passenden Komponenten.','No matching components.'],
 name:['Bezeichnung','Name'],category:['Kategorie','Category'],partNumber:['Teilenummer','Part number'],quantity:['Bestand','Stock'],minimum:['Mindestbestand','Minimum stock'],box:['Lagerbox','Storage box'],location:['Standort / Fach','Location / bin'],notes:['Notizen','Notes'],actions:['Aktionen','Actions'],edit:['Bearbeiten','Edit'],adjust:['± Bestand','± Stock'],remove:['Löschen','Delete'],save:['Speichern','Save'],cancel:['Abbrechen','Cancel'],confirm:['Bestätigen','Confirm'],close:['Schliessen','Close'],
 newComponent:['Neue Komponente','New component'],newBox:['Neue Lagerbox','New storage box'],newProject:['Neues Projekt','New project'],allStocks:['Bestandsliste','Inventory list'],
 componentHint:['Beispiel: Arduino Nano Every, Widerstand 220 Ω oder DHT22.','Example: Arduino Nano Every, 220 Ω resistor or DHT22.'],
 delta:['Mengenänderung','Quantity change'],reason:['Grund','Reason'],adjustHint:['Positive Zahl = Eingang; negative Zahl = Entnahme.','Positive number = receipt; negative number = issue.'],
 date:['Datum','Date'],change:['Änderung','Change'],after:['Bestand danach','Stock afterwards'],initial:['Ersterfassung','Initial entry'],delete:['Löschung','Deletion'],
 parts:['Komponenten','Components'],pieces:['Stück','pcs'],ready:['Material verfügbar','Materials available'],missing:['Material fehlt','Materials missing'],issued:['Material entnommen','Materials issued'],planned:['Geplant','Planned'],needed:['Benötigt','Required'],available:['Verfügbar','Available'],shortage:['Fehlt','Missing'],materials:['Stückliste','Bill of materials'],addMaterial:['+ Material','+ Material'],chooseComponent:['Komponente auswählen','Select component'],issue:['Material entnehmen','Issue materials'],issueConfirm:['Alle benötigten Mengen werden einmalig vom Bestand abgezogen. Dies lässt sich nur durch eine neue Bestandskorrektur rückgängig machen. Fortfahren?','All required quantities will be deducted from stock once. Reversal requires new stock adjustments. Continue?'],projectLocked:['Entnommene Projekte sind schreibgeschützt; der Verlauf bleibt erhalten.','Issued projects are read-only; their stock history is retained.'],exportBOM:['Stückliste CSV','BOM CSV'],print:['Boxetikett drucken','Print box label'],printAll:['Alle Boxetiketten','All box labels'],noLocation:['Kein Standort','No location'],
 backup:['JSON-Sicherung','JSON backup'],backupDesc:['Komponenten, Boxen, Projekte und Verlauf gemeinsam exportieren. Bewahre diese Datei an einem sicheren Ort auf.','Export components, boxes, projects and history together. Keep this file in a safe place.'],downloadJSON:['Sicherung herunterladen','Download backup'],restoreJSON:['Sicherung wiederherstellen','Restore backup'],restoreConfirm:['Die Sicherung ersetzt alle aktuell angezeigten Daten. Zuerst eine Sicherung des aktuellen Bestands speichern? Abbrechen und Export wählen. Jetzt ersetzen?','The backup replaces all currently displayed data. To save current data first, cancel and export it. Replace now?'],
 csvFiles:['CSV-Tabellen','CSV spreadsheets'],csvDesc:['Komponenten als CSV exportieren oder aus einer Tabelle importieren. Der Import fügt neue Einträge hinzu; vorhandene werden nicht überschrieben.','Export components to CSV or import from a spreadsheet. Import adds entries without overwriting existing ones.'],
 exportCSV:['Bestand CSV exportieren','Export inventory CSV'],importCSV:['Komponenten CSV importieren','Import components CSV'],templateCSV:['CSV-Vorlage','CSV template'],csvHint:['CSV mit Kopfzeile, Komma oder Semikolon, UTF-8. Bezeichnung/Name und Menge/Quantity sind Pflicht; unbekannte Lagerboxen werden angelegt. Für vollständige, exakte Sicherungen JSON verwenden.','UTF-8 CSV with comma or semicolon and headers. Name and quantity are required; unknown boxes are created. Use JSON for complete, exact backups.'],
 importConfirm:['Neue Komponenten werden hinzugefügt. Fortfahren?','New components will be added. Continue?'],imported:['Import abgeschlossen.','Import complete.'],saved:['Gespeichert.','Saved.'],deleted:['Gelöscht.','Deleted.'],issuedToast:['Material erfolgreich entnommen.','Materials issued successfully.'],deleteConfirm:['Diesen Eintrag wirklich löschen?','Delete this entry?'],deleteProjectConfirm:['Projekt wirklich löschen? Bereits entnommenes Material wird nicht zurückgebucht; der Verlauf bleibt.','Delete this project? Previously issued material is not returned; history remains.'],
 invalidText:['Bitte einen gültigen Namen und zulässige Textlängen eingeben.','Please enter a valid name and text lengths.'],invalidQuantity:['Bitte gültige ganze Mengen eingeben (0 bis 1’000’000’000); der Bestand darf nicht negativ werden.','Enter valid whole quantities (0 to 1,000,000,000); stock cannot become negative.'],invalidId:['Ungültige ID.','Invalid ID.'],notFound:['Eintrag nicht gefunden.','Entry not found.'],invalidProject:['Ungültige Stückliste.','Invalid bill of materials.'],duplicateMaterial:['Jede Komponente darf nur einmal in der Stückliste vorkommen.','Each component may occur only once in the bill of materials.'],duplicateBox:['Eine Lagerbox mit diesem Namen existiert bereits.','A storage box with this name already exists.'],componentUsed:['Komponente wird in einer Stückliste verwendet. Entferne zuerst die Projektverknüpfung bzw. das Projekt.','Component is used in a bill of materials. Remove the project link or project first.'],boxUsed:['Diese Box enthält Komponenten. Weise sie zuerst einem anderen Lagerort zu.','This box contains components. Move them to another location first.'],alreadyIssued:['Material wurde schon entnommen.','Materials have already been issued.'],insufficient:['Nicht genügend Material vorhanden.','Insufficient stock.'],limit:['Maximale Anzahl von Einträgen erreicht.','Entry limit reached.'],invalidBackup:['Ungültige oder nicht unterstützte Sicherungsdatei.','Invalid or unsupported backup file.'],invalidCSV:['Ungültige CSV-Datei oder fehlende Spalten.','Invalid CSV file or missing columns.'],fileTooLarge:['Datei ist zu gross.','File is too large.'],storageFail:['Lokaler Speicher nicht verfügbar oder voll. Änderungen sind nur im Arbeitsspeicher. Bitte jetzt eine JSON-Sicherung erstellen.','Local storage is unavailable or full. Changes are only in memory. Create a JSON backup now.'],storageConflict:['Daten wurden in einem anderen Tab geändert. Bitte diese Seite neu laden und deine Sicherung bereithalten.','Data changed in another tab. Reload this page and keep your backup available.'],corrupt:['Gespeicherte Daten sind beschädigt oder inkompatibel. Lade die Rohdatei herunter und stelle eine gültige Sicherung wieder her.','Stored data is corrupt or incompatible. Download the raw file and restore a valid backup.'],rawBackup:['Rohdaten herunterladen','Download raw data'],restoreRequired:['Bitte zuerst eine gültige JSON-Sicherung wiederherstellen.','Restore a valid JSON backup first.'],generic:['Vorgang fehlgeschlagen. Eingaben prüfen.','Operation failed. Check your inputs.'],
 info:['Lokale Speicherung','Local storage'],infoDesc:['Ohne Benutzerkonto oder Cloud. Der Bestand wird in diesem Browserprofil gespeichert. Browserdaten löschen, Privatmodus oder ein Gerätewechsel können Datenverlust verursachen. Regelmässig JSON sichern.','No account or cloud. Inventory is stored in this browser profile. Clearing browser data, private browsing or changing devices can cause data loss. Back up JSON regularly.'],light:['☀ Hell','☀ Light'],dark:['☾ Dunkel','☾ Dark']
};
let lang='de',theme='dark',active='overview',state=C.blank(),persisted=null,warning='',corruptRaw=null;
try{lang=localStorage.getItem('arduino-language')==='en'?'en':'de';theme=localStorage.getItem('arduino-theme')==='light'?'light':'dark';persisted=localStorage.getItem(KEY);if(persisted){try{state=C.validate(JSON.parse(persisted));}catch{corruptRaw=persisted;warning='corrupt';}}}catch{warning='storageFail';}
const t=k=>D[k]?.[lang==='en'?1:0]||k;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=v=>esc(t(v));
const pages=[['overview','01'],['components','IC'],['boxes','BX'],['projects','PR'],['history','↔'],['data','⇩']];
const button=(key,action,id='',kind='')=>'<button type="button" class="'+kind+'" data-action="'+action+'"'+(id?' data-id="'+esc(id)+'"':'')+'>'+text(key)+'</button>';
const field=(id,key,content)=>'<div class="field"><label for="'+id+'">'+text(key)+'</label>'+content+'</div>';
const input=(id,value='',type='text',max=200,extra='')=>'<input id="'+id+'" name="'+id+'" type="'+type+'" value="'+esc(value)+'" '+(type==='text'?'maxlength="'+max+'"':'')+' '+extra+'>';
const textarea=(id,value='')=>'<textarea id="'+id+'" name="'+id+'" maxlength="2000">'+esc(value)+'</textarea>';
const option=(value,name,selected)=>'<option value="'+esc(value)+'"'+(value===selected?' selected':'')+'>'+esc(name)+'</option>';
const empty=(key)=>'<div class="empty"><strong>'+text(key)+'</strong></div>';
const fmt=n=>Number(n).toLocaleString(lang==='de'?'de-CH':'en-US');
const boxName=id=>state.boxes.find(b=>b.id===id)?.name||t('noBox');
const low=c=>c.quantity<c.minimum;
const find=(list,id)=>list.find(v=>v.id===id);
let filter={search:'',category:'',box:'',low:false};
function errorMessage(e){return t(D[e?.message]?e.message:'generic');}
function notify(key){$('toast').textContent=t(key);$('toast').classList.add('show');clearTimeout(notify.timer);notify.timer=setTimeout(()=>$('toast').classList.remove('show'),2400);}
function updateWarning(){
 const w=$('warning');w.hidden=!warning;w.textContent=warning?t(warning):'';
 if(corruptRaw!==null){const b=document.createElement('button');b.type='button';b.textContent=t('rawBackup');b.style.marginLeft='8px';b.addEventListener('click',()=>download('arduino-manager-recovery.json',corruptRaw,'application/json'));w.append(b);}
}
function persist(next,restoring=false){
 if(corruptRaw!==null&&!restoring)throw Error('restoreRequired');
 const validated=C.validate(next),raw=JSON.stringify(validated);
 try{
   const current=localStorage.getItem(KEY);
   if(current!==persisted){warning='storageConflict';updateWarning();throw Error('storageConflict');}
   localStorage.setItem(KEY,raw);persisted=raw;warning='';
 }catch(e){if(e.message==='storageConflict')throw e;warning='storageFail';}
 state=validated;if(restoring)corruptRaw=null;updateWarning();
}
function mutate(fn){const next=C.copy(state);fn(next);persist(next);render();}
function translate(){
 document.documentElement.lang=lang;document.documentElement.dataset.theme=theme;$('lang').value=lang;
 document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));$('theme').textContent=t(theme==='dark'?'light':'dark');
 $('navigation').innerHTML=pages.map(([k,i])=>'<button class="nav-btn" type="button" data-page="'+k+'"'+(active===k?' aria-current="page"':'')+'><span class="nav-icon" aria-hidden="true">'+i+'</span>'+text(k)+'</button>').join('');
 $('breadcrumb').textContent='Arduino Manager / '+t(active);$('heading').textContent=t(active);$('description').textContent=t(active+'Desc');updateWarning();
}
function setPage(page){active=page;render();}
function render(){
 translate();const mainActions={components:['addComponent','new-component'],boxes:['addBox','new-box'],projects:['addProject','new-project']};
 const a=mainActions[active];$('primary-action').innerHTML=a?button(a[0],a[1],'','primary'):'';
 $('view').innerHTML=({overview,components,boxes,projects,history,data})[active]();
 if(active==='components')renderComponentRows();
}
function statsCard(label,n,warn=false){return '<div class="stat'+(warn?' warn':'')+'"><span class="label">'+text(label)+'</span><span class="value">'+fmt(n)+'</span></div>';}
function overview(){
 const alerts=state.components.filter(low).sort((a,b)=>(b.minimum-b.quantity)-(a.minimum-a.quantity));
 const ps=state.projects.slice(-6).reverse();
 return '<div class="stats">'+statsCard('totalComponents',state.components.length)+statsCard('totalStock',state.components.reduce((n,c)=>n+c.quantity,0))+statsCard('lowStock',alerts.length,true)+statsCard('activeProjects',state.projects.filter(p=>!p.issued).length)+'</div><div class="grid"><div class="panel"><h2>'+text('stockAlerts')+'</h2>'+(alerts.length?alerts.slice(0,8).map(c=>'<div class="list-item"><div><strong>'+esc(c.name)+'</strong><span class="sub">'+esc(boxName(c.boxId))+'</span></div><span class="number warn">'+fmt(c.quantity)+' / '+fmt(c.minimum)+'</span></div>').join(''):'<p>'+text('noAlerts')+'</p>')+'<div class="actions">'+button('components','go-components')+'</div></div><div class="panel"><h2>'+text('recentProjects')+'</h2>'+(ps.length?ps.map(p=>'<div class="list-item"><strong>'+esc(p.name)+'</strong>'+projectTag(p)+'</div>').join(''):'<p>'+text('emptyProjects')+'</p>')+'<div class="actions">'+button('projects','go-projects')+'</div></div></div>';
}
function components(){
 const cats=[...new Set(state.components.map(c=>c.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,lang));if(!cats.includes(filter.category))filter.category='';if(filter.box&&filter.box!=='none'&&!find(state.boxes,filter.box))filter.box='';
 return '<div class="panel"><div class="toolbar"><label class="sr-only" for="search">'+text('search')+'</label><input id="search" placeholder="'+text('search')+'" value="'+esc(filter.search)+'"><label class="sr-only" for="category-filter">'+text('category')+'</label><select id="category-filter">'+option('',t('allCategories'),filter.category)+cats.map(c=>option(c,c,filter.category)).join('')+'</select><label class="sr-only" for="box-filter">'+text('box')+'</label><select id="box-filter">'+option('',t('allBoxes'),filter.box)+option('none',t('noBox'),filter.box)+state.boxes.map(b=>option(b.id,b.name,filter.box)).join('')+'</select><label class="switch"><input type="checkbox" id="low-filter"'+(filter.low?' checked':'')+'> '+text('onlyLow')+'</label></div><div id="component-rows"></div><div class="file-actions">'+button('exportCSV','csv-export')+button('importCSV','csv-import')+'</div></div>';
}
function renderComponentRows(){
 const q=filter.search.trim().toLocaleLowerCase();const items=state.components.filter(c=>(!q||[c.name,c.category,c.partNumber,c.notes,boxName(c.boxId)].some(v=>v.toLocaleLowerCase().includes(q)))&&(!filter.category||c.category===filter.category)&&(!filter.box||(filter.box==='none'?!c.boxId:c.boxId===filter.box))&&(!filter.low||low(c))).sort((a,b)=>a.name.localeCompare(b.name,lang));
 $('component-rows').innerHTML=items.length?table(['name','category','box','quantity','minimum','actions'],items.map(c=>'<tr><td><span class="name">'+esc(c.name)+'</span><span class="sub">'+esc(c.partNumber)+'</span></td><td>'+esc(c.category||'—')+'</td><td>'+esc(boxName(c.boxId))+'</td><td class="number'+(low(c)?' warn':'')+'">'+fmt(c.quantity)+'</td><td class="number">'+fmt(c.minimum)+'</td><td><div class="actions">'+button('adjust','adjust',c.id)+button('edit','edit-component',c.id)+button('remove','delete-component',c.id,'danger')+'</div></td></tr>')):empty(state.components.length?'noResults':'emptyComponents');
}
function table(headers,rows){return '<div class="table-wrap"><table><thead><tr>'+headers.map(k=>'<th scope="col">'+text(k)+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';}
function boxes(){
 return '<div class="file-actions" style="margin:0 0 12px">'+button('printAll','print-all')+'</div>'+(state.boxes.length?'<div class="cards">'+state.boxes.map(b=>{
 const cs=state.components.filter(c=>c.boxId===b.id),stock=cs.reduce((n,c)=>n+c.quantity,0);
 return '<article class="item-card"><div class="card-header"><h2>'+esc(b.name)+'</h2><span class="tag">'+fmt(cs.length)+' '+text('parts')+'</span></div><div class="muted">'+esc(b.location||t('noLocation'))+' · '+fmt(stock)+' '+text('pieces')+'</div><p>'+esc(b.notes)+'</p>'+cs.slice(0,5).map(c=>'<div class="list-item"><strong>'+esc(c.name)+'</strong><span class="number">'+fmt(c.quantity)+'</span></div>').join('')+(cs.length>5?'<p>+'+(cs.length-5)+'</p>':'')+'<div class="actions">'+button('components','box-components',b.id)+button('print','print-box',b.id)+button('edit','edit-box',b.id)+button('remove','delete-box',b.id,'danger')+'</div></article>';
 }).join('')+'</div>':'<div class="panel">'+empty('emptyBoxes')+'</div>');
}
function projectTag(p){let key=p.issued?'issued':!p.materials.length?'planned':C.availability(state,p).some(x=>x.missing)?'missing':'ready';return '<span class="tag '+(key==='missing'?'warn':key==='ready'||key==='issued'?'good':'')+'">'+text(key)+'</span>';}
function projects(){
 return state.projects.length?'<div class="cards">'+state.projects.slice().reverse().map(p=>{
 const av=C.availability(state,p),canIssue=!p.issued&&av.length&&!av.some(x=>x.missing);
 return '<article class="item-card"><div class="card-header"><h2>'+esc(p.name)+'</h2>'+projectTag(p)+'</div><p>'+esc(p.notes)+'</p>'+(av.length?table(p.issued?['name','needed']:['name','needed','available','shortage'],av.map(m=>'<tr><td>'+esc(m.name)+'</td><td class="number">'+fmt(m.needed)+'</td>'+(p.issued?'':'<td class="number">'+fmt(m.available)+'</td><td class="number'+(m.missing?' warn':'')+'">'+fmt(m.missing)+'</td>')+'</tr>')):'<p>'+text('emptyMaterials')+'</p>')+'<div class="actions">'+(!p.issued?button('edit','edit-project',p.id)+(canIssue?button('issue','issue-project',p.id,'primary'):''):'')+button('exportBOM','bom-export',p.id)+button('remove','delete-project',p.id,'danger')+'</div>'+(p.issued?'<p class="hint">'+text('projectLocked')+'</p>':'')+'</article>';
 }).join('')+'</div>':'<div class="panel">'+empty('emptyProjects')+'</div>';
}
function history(){return '<div class="panel">'+(state.history.length?table(['date','name','change','after','reason'],state.history.map(h=>'<tr><td>'+esc(new Date(h.date).toLocaleString(lang==='de'?'de-CH':'en-US'))+'</td><td>'+esc(h.name)+'</td><td class="number '+(h.delta>0?'good':'warn')+'">'+(h.delta>0?'+':'')+fmt(h.delta)+'</td><td class="number">'+fmt(h.after)+'</td><td>'+esc(h.reason==='edit'?t('edit'):h.reason==='initial'?t('initial'):h.reason==='delete'?t('delete'):h.reason)+'</td></tr>')):empty('emptyHistory'))+'</div>';}
function data(){return '<div class="grid"><div class="panel"><h2>'+text('backup')+'</h2><p>'+text('backupDesc')+'</p><div class="file-actions">'+button('downloadJSON','json-export','','primary')+button('restoreJSON','json-import')+'</div></div><div class="panel"><h2>'+text('csvFiles')+'</h2><p>'+text('csvDesc')+'</p><p class="hint">'+text('csvHint')+'</p><div class="file-actions">'+button('exportCSV','csv-export')+button('importCSV','csv-import')+button('templateCSV','csv-template')+'</div></div><div class="panel"><h2>'+text('info')+'</h2><p>'+text('infoDesc')+'</p></div></div>';}
const dialog=$('dialog');
function open(title,body,onSave){
 dialog.innerHTML='<h2 id="dialog-title">'+text(title)+'</h2><form id="edit-form" class="stack" novalidate>'+body+'<p class="error" role="alert"></p><div class="dialog-actions">'+button('cancel','cancel-dialog')+'<button class="primary" type="submit">'+text('save')+'</button></div></form>';
 $('edit-form').addEventListener('submit',e=>{e.preventDefault();try{onSave();dialog.close();notify('saved');}catch(err){dialog.querySelector('.error').textContent=errorMessage(err);}});
 dialog.showModal();
}
const val=id=>$(id).value;
function editComponent(id){
 const c=id?find(state.components,id):{name:'',category:'',partNumber:'',quantity:0,minimum:0,boxId:'',notes:''};
 const categories=[...new Set(state.components.map(x=>x.category).filter(Boolean))].sort();
 open(id?'editComponent':'newComponent',field('name','name',input('name',c.name,'text',200,'required'))+'<p class="hint">'+text('componentHint')+'</p><div class="pair">'+field('category','category',input('category',c.category,'text',100,'list="categories"')+'<datalist id="categories">'+categories.map(x=>'<option value="'+esc(x)+'"></option>').join('')+'</datalist>')+field('part-number','partNumber',input('part-number',c.partNumber,'text',150))+'</div><div class="pair">'+field('quantity','quantity',input('quantity',c.quantity,'number',0,'min="0" step="1"'))+field('minimum','minimum',input('minimum',c.minimum,'number',0,'min="0" step="1"'))+'</div>'+field('box-id','box','<select id="box-id">'+option('',t('noBox'),c.boxId)+state.boxes.map(b=>option(b.id,b.name,c.boxId)).join('')+'</select>')+field('notes','notes',textarea('notes',c.notes)),()=>mutate(s=>C.putComponent(s,{name:val('name'),category:val('category'),partNumber:val('part-number'),quantity:val('quantity'),minimum:val('minimum'),boxId:val('box-id'),notes:val('notes')},id)));
}
function editBox(id){const b=id?find(state.boxes,id):{name:'',location:'',notes:''};open(id?'editBox':'newBox',field('name','name',input('name',b.name,'text',120,'required'))+field('location','location',input('location',b.location))+field('notes','notes',textarea('notes',b.notes)),()=>mutate(s=>C.putBox(s,{name:val('name'),location:val('location'),notes:val('notes')},id)));}
function adjust(id){open('adjust','<strong>'+esc(find(state.components,id).name)+'</strong>'+field('delta','delta',input('delta','','number',0,'step="1"'))+'<p class="hint">'+text('adjustHint')+'</p>'+field('reason','reason',input('reason','','text',300,'required')),()=>mutate(s=>{const v=val('delta').trim();if(!/^[+-]?\d+$/.test(v))throw Error('invalidQuantity');C.adjust(s,id,Number(v),val('reason'));}));}
let materialSeq=0;
function addMaterial(m={componentId:'',quantity:1}){
 const row=document.createElement('div');row.className='material-row';const id=++materialSeq;
 row.innerHTML='<label class="sr-only" for="material-'+id+'">'+text('chooseComponent')+'</label><select id="material-'+id+'" class="material-component">'+option('',t('chooseComponent'),m.componentId)+state.components.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(c=>option(c.id,c.name+' ('+c.quantity+')',m.componentId)).join('')+'</select><label class="sr-only" for="material-qty-'+id+'">'+text('needed')+'</label><input id="material-qty-'+id+'" class="material-qty" type="number" min="1" step="1" value="'+esc(m.quantity)+'"><button type="button" data-action="remove-material" aria-label="'+text('remove')+'">×</button>';
 $('material-list').append(row);
}
function editProject(id){const p=id?find(state.projects,id):{name:'',notes:'',materials:[]};if(p.issued)throw Error('alreadyIssued');open(id?'editProject':'newProject',field('name','name',input('name',p.name,'text',200,'required'))+field('notes','notes',textarea('notes',p.notes))+'<div class="material-label">'+text('materials')+'</div><div id="material-list"></div>'+button('addMaterial','add-material'),()=>mutate(s=>C.putProject(s,{name:val('name'),notes:val('notes'),materials:[...dialog.querySelectorAll('.material-row')].map(row=>({componentId:row.querySelector('.material-component').value,quantity:row.querySelector('.material-qty').value}))},id)));p.materials.forEach(addMaterial);}
function download(name,content,type='text/csv'){
 const url=URL.createObjectURL(new Blob([content],{type:type+';charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function printBoxes(id){
 const bs=id?state.boxes.filter(b=>b.id===id):state.boxes;if(!bs.length){notify('emptyBoxes');return;}
 $('print-area').innerHTML=bs.map(b=>'<section class="print-label"><h2>'+esc(b.name)+'</h2><p>'+esc(b.location)+'</p><ul>'+state.components.filter(c=>c.boxId===b.id).map(c=>'<li>'+esc(c.name)+' — '+fmt(c.quantity)+' '+text('pieces')+'</li>').join('')+'</ul></section>').join('');window.print();
}
const handlers={
 'go-components':()=>setPage('components'),'go-projects':()=>setPage('projects'),'box-components':id=>{filter={search:'',category:'',box:id,low:false};setPage('components');},
 'new-component':()=>editComponent(),'edit-component':editComponent,'adjust':adjust,'new-box':()=>editBox(),'edit-box':editBox,'new-project':()=>editProject(),'edit-project':editProject,
 'delete-component':id=>{if(confirm(t('deleteConfirm'))){mutate(s=>C.removeComponent(s,id));notify('deleted');}},
 'delete-box':id=>{if(confirm(t('deleteConfirm'))){mutate(s=>C.removeBox(s,id));notify('deleted');}},
 'delete-project':id=>{if(confirm(t('deleteProjectConfirm'))){mutate(s=>C.removeProject(s,id));notify('deleted');}},
 'issue-project':id=>{if(confirm(t('issueConfirm'))){mutate(s=>C.issueProject(s,id));notify('issuedToast');}},
 'cancel-dialog':()=>dialog.close(),'add-material':()=>addMaterial(),'remove-material':(_,b)=>b.closest('.material-row').remove(),
 'print-box':printBoxes,'print-all':()=>printBoxes(),
 'json-export':()=>download('arduino-manager-backup.json',JSON.stringify(state,null,2),'application/json'),
 'json-import':()=>$('import-json').click(),'csv-import':()=>$('import-csv').click(),
 'csv-export':()=>download('arduino-manager-components.csv',C.exportComponents(state)),
 'csv-template':()=>download('arduino-manager-template.csv',C.csv([['name','category','partNumber','quantity','minimum','box','notes'],['Arduino Nano Every','Boards','ABX00028','1','0','Box A','Example']])),
 'bom-export':id=>download('arduino-manager-bom.csv',C.exportProject(state,id))
};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.page){setPage(b.dataset.page);return;}if(b.dataset.action){try{handlers[b.dataset.action]?.(b.dataset.id,b);}catch(err){alert(errorMessage(err));}}});
function filterChange(e){if(active!=='components')return;const id=e.target.id;if(id==='search')filter.search=e.target.value;else if(id==='category-filter')filter.category=e.target.value;else if(id==='box-filter')filter.box=e.target.value;else if(id==='low-filter')filter.low=e.target.checked;else return;renderComponentRows();}
$('view').addEventListener('input',filterChange);$('view').addEventListener('change',filterChange);
async function readFile(input,max){const file=input.files[0];input.value='';if(!file)return null;if(file.size>max)throw Error('fileTooLarge');return await file.text();}
$('import-json').addEventListener('change',async()=>{try{const raw=await readFile($('import-json'),25*1024*1024);if(raw===null)return;const next=C.validate(JSON.parse(raw));if(confirm(t('restoreConfirm'))){persist(next,true);render();notify('imported');}}catch(e){alert(errorMessage(e));}});
$('import-csv').addEventListener('change',async()=>{try{const raw=await readFile($('import-csv'),5*1024*1024);if(raw===null)return;const next=C.copy(state),n=C.importComponents(next,raw);if(n&&confirm(t('importConfirm')+' ('+n+')')){persist(next);render();notify('imported');}}catch(e){alert(errorMessage(e));}});
$('lang').addEventListener('change',()=>{lang=$('lang').value;try{localStorage.setItem('arduino-language',lang);}catch{}render();});
$('theme').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';try{localStorage.setItem('arduino-theme',theme);}catch{}translate();});
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue!==persisted){warning='storageConflict';updateWarning();}});
render();
})();
