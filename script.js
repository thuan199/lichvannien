(() => {'use strict';
const $=id=>document.getElementById(id), now=new Date(), today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
let selected=new Date(today), viewed=new Date(today.getFullYear(),today.getMonth(),1), editing=null, notes=[];
const storageKey='lichvannien-notes-v1';
try{const raw=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(raw))notes=raw.filter(validNote);}catch(e){alert('Không đọc được ghi chú đã lưu. Vui lòng thử nhập lại bản sao lưu.');}
function validNote(n){return n&&typeof n.id==='string'&&typeof n.title==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(n.date)&&typeof n.repeat==='boolean'&&['solar','lunar'].includes(n.repeatType)&&(!n.lunar||Number.isInteger(n.lunar.day)&&Number.isInteger(n.lunar.month));}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(notes));return true;}catch(e){alert('Không thể lưu ghi chú. Thiết bị có thể đã hết dung lượng lưu trữ.');return false;}}
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fromIso=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const ld=d=>Lunar.convert(d.getDate(),d.getMonth()+1,d.getFullYear());
const fmt=d=>`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
const weekdays=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
function matching(n,d,l){if(!n.repeat)return n.date===iso(d);if(n.repeatType==='solar'){let a=fromIso(n.date);return a.getMonth()===d.getMonth()&&a.getDate()===d.getDate();}let original=n.lunar||ld(fromIso(n.date));return original.day===l.day&&original.month===l.month&&!!original.leap===!!l.leap;}
function notesOn(d,l){return notes.filter(n=>matching(n,d,l));}
function makeDay(d,outside){let l=ld(d),hol=Holidays.get(d,l),n=notesOn(d,l);let btn=document.createElement('button');btn.type='button';btn.className='day'+(outside?' outside':'')+([0,6].includes(d.getDay())?' weekend':'')+(iso(d)===iso(selected)?' selected':'')+(iso(d)===iso(today)?' today':'');btn.setAttribute('role','gridcell');btn.setAttribute('aria-label',`${fmt(d)}, âm lịch ${l.day}/${l.month}${hol.length?', '+hol.join(', '):''}${n.length?', '+n.length+' ghi chú':''}`);let sol=document.createElement('span');sol.className='solar';sol.textContent=d.getDate();let lun=document.createElement('span');lun.className='lunar';lun.textContent=l.day===1?`1/${l.month}${l.leap?'N':''}`:String(l.day);let dots=document.createElement('span');dots.className='markers';if(hol.length){let x=document.createElement('i');x.className='dot holiday-dot';dots.append(x);}if(n.length){let x=document.createElement('i');x.className='dot note-dot';dots.append(x);}btn.append(sol,lun,dots);btn.addEventListener('click',()=>{selected=new Date(d);viewed=new Date(d.getFullYear(),d.getMonth(),1);render();});return btn;}
function render(){let y=viewed.getFullYear(),m=viewed.getMonth();$('monthLabel').textContent=`Tháng ${m+1}, ${y}`;let l=ld(selected);$('selectedSummary').textContent=`${weekdays[selected.getDay()]}, ${fmt(selected)}  •  ${l.day}/${l.month}${l.leap?' nhuận':''} âm lịch, năm ${l.year}`;let first=new Date(y,m,1),offset=(first.getDay()+6)%7,last=new Date(y,m+1,0).getDate(),cells=Math.ceil((offset+last)/7)*7;let frag=document.createDocumentFragment();for(let i=0;i<cells;i++){let d=new Date(y,m,1-offset+i);frag.append(makeDay(d,d.getMonth()!==m));}$('days').replaceChildren(frag);renderDetails();}
function renderDetails(){let l=ld(selected),hol=Holidays.get(selected,l);$('detailTitle').textContent=`${weekdays[selected.getDay()]}, ${fmt(selected)}`;$('detailLunar').textContent=`Âm lịch: ${l.day}/${l.month}${l.leap?' (tháng nhuận)':''}/${l.year}`;let h=$('holidayList');h.replaceChildren();hol.forEach(name=>{let el=document.createElement('span');el.className='holiday-pill';el.textContent='✦ '+name;h.append(el);});let box=$('noteList');box.replaceChildren();let list=notesOn(selected,l);if(!list.length){let p=document.createElement('p');p.className='empty';p.textContent='Chưa có ghi chú cho ngày này.';box.append(p);return;}list.forEach(n=>{let card=document.createElement('div');card.className='note-card';let content=document.createElement('div'),title=document.createElement('strong');title.textContent=n.title;content.append(title);if(n.content){let p=document.createElement('p');p.textContent=n.content;content.append(p);}if(n.repeat){let sm=document.createElement('small');sm.textContent=`↻ Hằng năm theo lịch ${n.repeatType==='lunar'?'âm':'dương'}`;content.append(sm);}let actions=document.createElement('div');actions.className='note-actions';let edit=document.createElement('button');edit.textContent='✎';edit.title='Sửa';edit.setAttribute('aria-label','Sửa ghi chú');edit.onclick=()=>openNote(n);let del=document.createElement('button');del.textContent='×';del.title='Xóa';del.setAttribute('aria-label','Xóa ghi chú');del.onclick=()=>{if(confirm(`Xóa ghi chú “${n.title}”?`)){notes=notes.filter(v=>v.id!==n.id);save();render();renderSearch();}};actions.append(edit,del);card.append(content,actions);box.append(card);});}
function shiftMonth(n){viewed=new Date(viewed.getFullYear(),viewed.getMonth()+n,1);let day=Math.min(selected.getDate(),new Date(viewed.getFullYear(),viewed.getMonth()+1,0).getDate());selected=new Date(viewed.getFullYear(),viewed.getMonth(),day);render();}
$('prev').onclick=()=>shiftMonth(-1);$('next').onclick=()=>shiftMonth(1);$('todayBtn').onclick=()=>{selected=new Date(today);viewed=new Date(today.getFullYear(),today.getMonth(),1);render();};
let touchX=null;const grid=$('days');grid.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;},{passive:true});grid.addEventListener('touchend',e=>{if(touchX===null)return;let diff=e.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(diff)>65)shiftMonth(diff<0?1:-1);},{passive:true});
function openNote(n=null){editing=n?.id||null;$('noteHeading').textContent=n?'Sửa ghi chú':'Thêm ghi chú';$('noteTitle').value=n?.title||'';$('noteContent').value=n?.content||'';$('noteRepeat').checked=!!n?.repeat;$('repeatType').value=n?.repeatType||'solar';$('reminderDays').value=String([0,1,3,7].includes(n?.reminderDays)?n.reminderDays:0);$('noteDialog').showModal();$('noteDialog').scrollTop=0;}
$('addNote').onclick=()=>openNote();document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());
$('noteForm').onsubmit=e=>{e.preventDefault();let title=$('noteTitle').value.trim();if(!title)return;let existing=notes.find(n=>n.id===editing),date=existing?.date||iso(selected),base=fromIso(date);let n={id:editing||((globalThis.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now())+'-'+Math.random().toString(36).slice(2)),date,title,content:$('noteContent').value.trim(),repeat:$('noteRepeat').checked,repeatType:$('repeatType').value,lunar:ld(base),reminderDays:Number($('reminderDays').value)};if(editing)notes=notes.map(x=>x.id===editing?n:x);else notes.push(n);if(save()){$('noteDialog').close();render();renderSearch();}};
$('settingsBtn').onclick=()=>$('settingsDialog').showModal();$('exportBtn').onclick=()=>{let payload={app:'lichvannien',version:1,exportedAt:new Date().toISOString(),notes,appearance:{theme,accent,bgMode,bgOpacity}};let blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`lichvannien-backup-${iso(today)}.json`;document.body.append(a);a.click();a.remove();setStored('lichvannien-last-backup-v1',new Date().toISOString());updateBackupLabel();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$('importFile').onchange=async e=>{let file=e.target.files?.[0];if(!file)return;try{if(file.size>5*1024*1024)throw Error('File vượt quá 5 MB');let obj=JSON.parse(await file.text());if(obj.app!=='lichvannien'||obj.version!==1||!Array.isArray(obj.notes)||!obj.notes.every(validNote))throw Error('Tệp không đúng định dạng');if(!confirm(`Nhập ${obj.notes.length} ghi chú? Ghi chú đã có sẽ được cập nhật.`))return;let merged=new Map(notes.map(n=>[n.id,n]));obj.notes.forEach(n=>merged.set(n.id,n));notes=[...merged.values()];if(save()){
  if(obj.appearance && typeof obj.appearance==='object'){
   const a=obj.appearance;
   if(['light','dark','auto'].includes(a.theme)){theme=a.theme;setStored(themeKey,theme);}
   if(colors.some(c=>c[0]===a.accent)){accent=a.accent;setStored(accentKey,accent);}
   if((a.bgMode==='scenery'||a.bgMode==='plain'||a.bgMode==='custom'||(typeof a.bgMode==='string'&&a.bgMode.startsWith('wallpaper:')))){bgMode=a.bgMode;setStored(bgKey,bgMode);}
   if(Number.isFinite(a.bgOpacity)){bgOpacity=Math.max(0,Math.min(100,a.bgOpacity));setStored(opacityKey,String(bgOpacity));}
   applyAppearance();
  }
  render();renderSearch();$('settingsDialog').close();alert('Đã khôi phục ghi chú'+(obj.appearance?' và giao diện':'')+' thành công.');
 }}catch(err){alert('Không thể nhập: '+err.message);}finally{e.target.value='';}};
for(let i=1;i<=12;i++){let opt=document.createElement('option');opt.value=i-1;opt.textContent='Tháng '+i;$('monthPick').append(opt);}
$('monthLabel').onclick=()=>{$('monthPick').value=viewed.getMonth();$('yearPick').value=viewed.getFullYear();$('monthDialog').showModal();};$('applyMonth').onclick=()=>{let y=Number($('yearPick').value),m=Number($('monthPick').value);if(!Number.isInteger(y)||y<1900||y>2100)return alert('Vui lòng chọn năm từ 1900 đến 2100');viewed=new Date(y,m,1);selected=new Date(y,m,1);$('monthDialog').close();render();};
render();
const themeKey='lichvannien-theme-v1', accentKey='lichvannien-accent-v1', bgKey='lichvannien-background-v1', opacityKey='lichvannien-opacity-v1';
const colors=[['#2677f5','Xanh biển'],['#168be2','Xanh trời'],['#00a8c7','Xanh cyan'],['#0eaa99','Xanh ngọc'],['#17a76a','Xanh lá'],['#74b83d','Xanh non'],['#b1b92f','Chanh'],['#d6a328','Vàng'],['#ed8c32','Cam'],['#e86a48','Cam san hô'],['#e34e62','Đỏ hồng'],['#dc6390','Hồng'],['#be4c8c','Hồng đậm'],['#a05ad4','Tím nhạt'],['#8253dc','Tím'],['#6a4db5','Tím than'],['#627eac','Xanh xám'],['#64748b','Xám'],['#9a7154','Nâu'],['#3c8a84','Xanh rêu']];

// Danh sach hinh nen duoc tao tu thu muc wallpapers khi deploy.
let wallpaperFiles=[];
const wallpaperNames=[];
function wallpaperUrl(name){return './wallpapers/'+encodeURIComponent(name);}
function drawWallpapers(){
 const gallery=$('wallpaperGallery');gallery.replaceChildren();
 if(!wallpaperFiles.length){const p=document.createElement('p');p.className='setting-description';p.textContent='Chưa có ảnh nền. Hãy thêm ảnh vào thư mục wallpapers.';gallery.append(p);}
 wallpaperFiles.forEach(name=>{
  const button=document.createElement('button');button.type='button';button.className='wallpaper-choice';button.dataset.wallpaper=name;
  button.setAttribute('aria-label','Chọn hình nền '+name);button.setAttribute('aria-pressed','false');
  const img=document.createElement('img');img.alt='';img.loading='lazy';img.decoding='async';img.width=160;img.height=110;img.src='./wallpapers/thumbs/'+encodeURIComponent(name.replace(/\.(?:jpe?g|png|webp)$/i,'.webp'));img.onerror=()=>{if(!img.dataset.fallback){img.dataset.fallback='1';img.src=wallpaperUrl(name);}else{img.alt='Không tải được ảnh '+name;}};
  const span=document.createElement('span');span.textContent='Ảnh '+name.replace(/\.(jpg|jpeg|png|webp)$/i,'');button.append(img,span);
  button.onclick=()=>{bgMode='wallpaper:'+name;setStored(bgKey,bgMode);applyAppearance();};gallery.append(button);
 });
 applyAppearance();
}
async function loadWallpapers(){
 try{
  const response=await fetch('./wallpapers/manifest.json?v=1532',{cache:'no-store'});
  if(!response.ok)throw Error('manifest');
  const list=await response.json();
  if(!Array.isArray(list))throw Error('format');
  wallpaperFiles=list.filter(x=>typeof x==='string'&&/^\d+\.(?:jpe?g|png|webp)$/i.test(x)).sort((a,b)=>Number(a.split('.')[0])-Number(b.split('.')[0]));
  wallpaperNames.splice(0,wallpaperNames.length,...wallpaperFiles);
 }catch(e){console.warn('Không tải được danh sách hình nền',e);const gallery=$('wallpaperGallery');if(gallery){gallery.textContent='Không tải được danh sách hình nền. Hãy tải lại trang hoặc kiểm tra kết nối mạng.';}return;}
 drawWallpapers();
}
const safeGet=(key,def)=>{try{return localStorage.getItem(key)||def;}catch{return def;}};
let theme=safeGet(themeKey,'auto'),accent=safeGet(accentKey,'#2677f5'),bgMode=safeGet(bgKey,'scenery'),bgOpacity=Number(safeGet(opacityKey,'90'));
function setStored(k,v){try{localStorage.setItem(k,v);}catch{alert('Không thể lưu thiết lập trên thiết bị này.');}}
const prefersDark=matchMedia('(prefers-color-scheme: dark)');
function applyAppearance(){let dark=theme==='dark'||theme==='auto'&&prefersDark.matches;document.documentElement.dataset.theme=dark?'dark':'light';document.documentElement.style.setProperty('--accent',accent);document.documentElement.style.setProperty('--accent-rgb',parseInt(accent.slice(1,3),16)+','+parseInt(accent.slice(3,5),16)+','+parseInt(accent.slice(5,7),16));document.documentElement.style.setProperty('--bg-opacity',bgOpacity/100);const wallpaperName=bgMode.startsWith('wallpaper:')?bgMode.slice(10):'';document.documentElement.style.setProperty('--wallpaper-background',wallpaperNames.includes(wallpaperName)?'url("'+wallpaperUrl(wallpaperName)+'")':'none');document.documentElement.dataset.background=wallpaperName&&!wallpaperNames.includes(wallpaperName)?'scenery':bgMode;document.querySelectorAll('[data-wallpaper]').forEach(b=>{const active=bgMode==='wallpaper:'+b.dataset.wallpaper;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});document.querySelectorAll('[data-theme]').forEach(b=>b.classList.toggle('active',b.dataset.theme===theme));document.querySelectorAll('[data-bg]').forEach(b=>b.classList.toggle('active',b.dataset.bg===bgMode));document.querySelectorAll('[data-color]').forEach(b=>b.classList.toggle('active',b.dataset.color===accent));$('colorName').textContent=colors.find(c=>c[0]===accent)?.[1]||'';$('bgOpacity').value=bgOpacity;$('bgOpacityValue').textContent=bgOpacity+'%';}
for(let [hex,name] of colors){let b=document.createElement('button');b.type='button';b.className='color-swatch';b.dataset.color=hex;b.style.backgroundColor=hex;b.title=name;b.setAttribute('aria-label','Chọn màu '+name);b.onclick=()=>{accent=hex;setStored(accentKey,hex);applyAppearance();};$('colorPalette').append(b);}
document.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{theme=b.dataset.theme;setStored(themeKey,theme);applyAppearance();});
document.querySelectorAll('[data-bg]').forEach(b=>b.onclick=()=>{bgMode=b.dataset.bg;setStored(bgKey,bgMode);applyAppearance();});
$('bgOpacity').oninput=e=>{bgOpacity=Number(e.target.value);setStored(opacityKey,String(bgOpacity));applyAppearance();};
const bgDb=()=>new Promise((resolve,reject)=>{let req=indexedDB.open('lichvannien-media',1);req.onupgradeneeded=()=>req.result.createObjectStore('media');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
async function mediaSet(key,val){let db=await bgDb();return new Promise((resolve,reject)=>{let tx=db.transaction('media','readwrite');tx.objectStore('media').put(val,key);tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>reject(tx.error);});}
async function mediaGet(key){let db=await bgDb();return new Promise((resolve,reject)=>{let tx=db.transaction('media');let req=tx.objectStore('media').get(key);req.onsuccess=()=>{db.close();resolve(req.result);};req.onerror=()=>reject(req.error);});}
async function mediaDelete(key){let db=await bgDb();return new Promise((resolve,reject)=>{let tx=db.transaction('media','readwrite');tx.objectStore('media').delete(key);tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>reject(tx.error);});}
let bgObjectUrl=null;
async function refreshBackground(){try{let blob=await mediaGet('background');if(bgObjectUrl)URL.revokeObjectURL(bgObjectUrl);bgObjectUrl=blob?URL.createObjectURL(blob):null;document.documentElement.style.setProperty('--custom-background',bgObjectUrl?'url("'+bgObjectUrl+'")':'none');if(bgMode==='custom'&&!blob){bgMode='scenery';applyAppearance();}}catch(err){console.warn('Không tải được ảnh nền:',err);}}
$('backgroundFile').onchange=async e=>{let file=e.target.files?.[0];if(!file)return;try{if(file.size>6*1024*1024)throw Error('Ảnh vượt quá 6 MB');if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Chỉ hỗ trợ PNG, JPEG, WebP');let bitmap=await createImageBitmap(file);let scale=Math.min(1,2560/Math.max(bitmap.width,bitmap.height));let canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);let ctx=canvas.getContext('2d');ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();let blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.93));if(!blob)throw Error('Không xử lý được ảnh');await mediaSet('background',blob);bgMode='custom';setStored(bgKey,bgMode);await refreshBackground();applyAppearance();}catch(err){alert('Không thể lưu ảnh nền: '+err.message);}finally{e.target.value='';}};
$('clearBackground').onclick=async()=>{try{await mediaDelete('background');bgMode='scenery';setStored(bgKey,bgMode);await refreshBackground();applyAppearance();}catch(err){alert('Không thể xóa ảnh nền: '+err.message);}};
if(prefersDark.addEventListener)prefersDark.addEventListener('change',applyAppearance);
$('navSettings').onclick=()=>$('settingsDialog').showModal();$('quickAdd').onclick=()=>openNote();
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.tab).scrollIntoView({behavior:'smooth',block:'start'});});
function renderUpcoming(){
 const box=$('upcomingList');box.replaceChildren();const found=[];
 for(let i=0;i<37;i++){
  const d=new Date(today.getFullYear(),today.getMonth(),today.getDate()+i),l=ld(d);
  for(const n of notesOn(d,l)){
   const remind=[0,1,3,7].includes(n.reminderDays)?n.reminderDays:0;
   if(i<30 || i-remind<30)found.push({d,n,daysAway:i,remind});
  }
 }
 found.sort((a,b)=>a.daysAway-b.daysAway);
 if(!found.length){const p=document.createElement('p');p.className='empty';p.textContent='Chưa có sự kiện cá nhân trong 30 ngày tới.';box.append(p);return;}
 for(const {d,n,daysAway,remind} of found.filter(x=>x.daysAway<30 || x.daysAway-x.remind<30).slice(0,20)){
  const b=document.createElement('button');b.className='upcoming-item';b.type='button';
  const badge=document.createElement('span');badge.className='upcoming-date';badge.textContent=d.getDate()+'/'+(d.getMonth()+1);
  const label=document.createElement('span');label.className='upcoming-name';const strong=document.createElement('strong');strong.textContent=n.title;
  const sm=document.createElement('small');sm.textContent=(daysAway===0?'Hôm nay':`Còn ${daysAway} ngày`)+(remind?' · Nhắc trước '+remind+' ngày':'')+' · '+(n.repeat?'Lặp theo lịch '+(n.repeatType==='lunar'?'âm':'dương'):'Ghi chú');
  label.append(strong,sm);const arrow=document.createElement('span');arrow.textContent='›';b.append(badge,label,arrow);
  b.onclick=()=>{selected=new Date(d);viewed=new Date(d.getFullYear(),d.getMonth(),1);render();$('detailsSection').scrollIntoView({behavior:'smooth'});};box.append(b);
 }
}
function renderSearch(){
 const q=$('searchNotes').value.trim().toLocaleLowerCase('vi');const box=$('searchResults');box.replaceChildren();if(!q)return;
 const hits=notes.filter(n=>(n.title+' '+n.content).toLocaleLowerCase('vi').includes(q)).slice(0,60);
 if(!hits.length){const p=document.createElement('p');p.className='empty';p.textContent='Không tìm thấy ghi chú phù hợp.';box.append(p);return;}
 for(const n of hits){const b=document.createElement('button');b.type='button';b.className='search-hit';const title=document.createElement('strong');title.textContent=n.title;const date=document.createElement('small');date.textContent=fmt(fromIso(n.date))+(n.repeat?' · Lặp hằng năm':'');b.append(title,date);b.onclick=()=>{const d=fromIso(n.date);selected=d;viewed=new Date(d.getFullYear(),d.getMonth(),1);render();$('detailsSection').scrollIntoView({behavior:'smooth'});};box.append(b);}
}
$('searchNotes').addEventListener('input',renderSearch);
const backupKey='lichvannien-last-backup-v1';
function updateBackupLabel(){const raw=safeGet(backupKey,'');const d=new Date(raw);$('lastBackup').textContent=raw&&!isNaN(d.getTime())?'Lần xuất ghi chú gần nhất: '+d.toLocaleString('vi-VN'):'Bạn chưa xuất bản sao ghi chú trên thiết bị này.';}
$('shareDay').onclick=async()=>{
 const d=selected,l=ld(d),hol=Holidays.get(d,l);
 const message=`Lịch Vạn Niên\n${weekdays[d.getDay()]}, ${fmt(d)}\nÂm lịch: ${l.day}/${l.month}${l.leap?' nhuận':''}/${l.year}${hol.length?'\nNgày lễ: '+hol.join(', '):''}\n${location.origin+location.pathname}`;
 try{if(navigator.share)await navigator.share({title:'Lịch Vạn Niên - '+fmt(d),text:message});else if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(message);alert('Đã sao chép thông tin ngày để chia sẻ.');}else prompt('Sao chép thông tin để chia sẻ:',message);}catch(e){if(e.name!=='AbortError')alert('Không thể chia sẻ. Vui lòng thử lại.');}
};
let deferredInstall=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;});
window.addEventListener('appinstalled',()=>{deferredInstall=null;updateInstallStatus();});
const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function updateInstallStatus(){$('installStatus').textContent=isStandalone()?'Bạn đang sử dụng lịch như một ứng dụng.':'';$('installApp').textContent=isStandalone()?'✓ Đã mở dưới dạng ứng dụng':'＋ Cài lịch lên điện thoại';}
$('installApp').onclick=async()=>{
 if(isStandalone()){updateInstallStatus();return;}
 if(deferredInstall){const event=deferredInstall;deferredInstall=null;try{await event.prompt();await event.userChoice;}catch(e){}updateInstallStatus();return;}
 const help=$('installInlineHelp');const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);const android=/Android/.test(navigator.userAgent);
 if(!help.hidden){help.hidden=true;return;}
 help.replaceChildren();const heading=document.createElement('strong');heading.textContent=ios?'Thêm lịch vào iPhone':android?'Thêm lịch vào Android':'Cài lịch lên thiết bị';help.append(heading);
 const p=document.createElement('p');p.textContent=ios?'Trên iPhone, Apple yêu cầu bạn xác nhận qua menu Chia sẻ của Safari.':android?'Nếu trình duyệt chưa hiện nút cài, bạn có thể thêm thủ công:':'Bạn có thể thêm website vào màn hình chính từ menu trình duyệt.';help.append(p);
 const ol=document.createElement('ol');(ios?['Mở trang này bằng Safari.','Nhấn Chia sẻ (biểu tượng ô vuông có mũi tên hướng lên).','Chọn Thêm vào Màn hình chính, rồi nhấn Thêm.']:android?['Mở bằng Chrome.','Nhấn menu ⋮ ở góc trên.','Chọn Cài đặt ứng dụng hoặc Thêm vào màn hình chính.']:['Mở menu trình duyệt.','Chọn Thêm vào màn hình chính nếu có.']).forEach(t=>{const li=document.createElement('li');li.textContent=t;ol.append(li);});help.append(ol);help.hidden=false;help.scrollIntoView({behavior:'smooth',block:'nearest'});
};
// Date converter: reverse conversion by checking exact lunar dates in the target lunar year.
$('openConverter').onclick=()=>{const d=selected;$('convertDay').value=d.getDate();$('convertMonth').value=d.getMonth()+1;$('convertYear').value=d.getFullYear();document.querySelector('input[name="convertType"][value="solar"]').checked=true;$('convertLeapWrap').hidden=true;$('convertResult').textContent='';$('convertGo').hidden=true;$('converterDialog').showModal();};
let convertedDate=null;
const convertRadios=document.querySelectorAll('input[name="convertType"]');
convertRadios.forEach(r=>r.addEventListener('change',()=>{$('convertLeapWrap').hidden=r.value!=='lunar'||!r.checked;$('convertResult').textContent='';$('convertGo').hidden=true;}));
$('convertButton').onclick=()=>{
 const day=Number($('convertDay').value),month=Number($('convertMonth').value),year=Number($('convertYear').value);
 const mode=document.querySelector('input[name="convertType"]:checked').value;
 const result=$('convertResult');convertedDate=null;$('convertGo').hidden=true;
 if(!Number.isInteger(day)||!Number.isInteger(month)||!Number.isInteger(year)||year<1900||year>2100||month<1||month>12||day<1||day>31){result.textContent='Vui lòng nhập ngày, tháng, năm hợp lệ (1900–2100).';return;}
 if(mode==='solar'){
  const d=new Date(year,month-1,day);if(d.getFullYear()!==year||d.getMonth()!==month-1||d.getDate()!==day){result.textContent='Ngày dương không hợp lệ.';return;}
  const l=ld(d);convertedDate=d;result.textContent=`${fmt(d)} dương lịch = ${l.day}/${l.month}${l.leap?' nhuận':''}/${l.year} âm lịch.`;
 }else{
  const leap=$('convertLeap').checked;let matches=[];
  for(let d=new Date(year-1,10,1);d<=new Date(year+1,3,30);d.setDate(d.getDate()+1)){
   const l=ld(d);if(l.year===year&&l.month===month&&l.day===day&&!!l.leap===leap)matches.push(new Date(d));
  }
  if(matches.length!==1){result.textContent='Không tìm thấy ngày âm hợp lệ. Hãy kiểm tra ngày, tháng và lựa chọn tháng nhuận.';return;}
  convertedDate=matches[0];result.textContent=`${day}/${month}${leap?' nhuận':''}/${year} âm lịch = ${fmt(convertedDate)} dương lịch.`;
 }
 $('convertGo').hidden=false;
};
$('convertGo').onclick=()=>{if(!convertedDate)return;selected=new Date(convertedDate);viewed=new Date(selected.getFullYear(),selected.getMonth(),1);$('converterDialog').close();render();$('calendarSection').scrollIntoView({behavior:'smooth'});};
// Close by tapping outside the settings panel; keep the X visible while scrolling.
['settingsDialog','converterDialog'].forEach(id=>$(id).addEventListener('click',e=>{if(e.target===$('settingsDialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}}));
const oldRender=render;render=function(){oldRender();renderUpcoming();};renderUpcoming();renderSearch();updateBackupLabel();updateInstallStatus();applyAppearance();refreshBackground();
loadWallpapers();
if('serviceWorker' in navigator && location.protocol==='https:')navigator.serviceWorker.register('./sw.js?v=1532').catch(()=>{});
})();
