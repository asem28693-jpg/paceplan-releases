'use strict';
// iOS web app integration. Training data remains in app.js's local storage.
let iosRegistration=null,iosWaiting=null,iosUpdateState='idle',iosReloadRequested=false,iosWorkerBooted=false,iosUpdateMessage='';
function iosStandalone(){
 return typeof navigator!=='undefined'&&(navigator.standalone===true||(typeof window.matchMedia==='function'&&window.matchMedia('(display-mode: standalone)').matches));
}
function iosInstallMarkup(){
 if(iosStandalone())return '';
 return '<div class="ios-install-card"><img class="ios-appicon" src="./icons/icon-180.png" alt=""><div class="ios-install-copy"><b>Pasang PacePlan di iPhone</b><p>Buka langsung dari layar utama.</p></div><button type="button" class="btn" data-action="iosInstall">Cara pasang</button></div>';
}
function iosInstallGuide(){
 openModal('Pasang di iPhone','<div class="ios-guide"><div class="ios-guide-head"><img src="./icons/icon-180.png" alt="Logo PacePlan"><div><b>PacePlan untuk iPhone</b><p>Tanpa App Store dan tanpa akun.</p></div></div><ol class="ios-steps"><li><span class="round-icon">1</span><span>Buka halaman ini menggunakan <b>Safari</b>.</span></li><li><span class="round-icon">2</span><span>Ketuk menu Bagikan (ikon kotak dengan panah ke atas).</span></li><li><span class="round-icon">3</span><span>Pilih <b>Tambah ke Layar Utama</b>.</span></li><li><span class="round-icon">4</span><span>Aktifkan Buka sebagai App Web jika tersedia, lalu ketuk Tambah.</span></li></ol><p class="note">Buka PacePlan dari ikon baru untuk menggunakan mode aplikasi. Data di Safari dan app yang dipasang mungkin terpisah; buat cadangan JSON sebelum pindah.</p><div class="sheet-actions"><button class="btn" data-action="iosCopyLink">Salin link</button><button class="btn primary" data-action="close">Mengerti</button></div></div>',false);
}
async function iosCopyLink(){
 try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(new URL('./',location.href).href);toast('Link PacePlan disalin')}catch(e){toast('Salin alamat halaman dari menu Bagikan Safari.')}
}
function iosUpcoming(){
 if(!state.configured)return [];
 const out=[];
 state.weeks.forEach((week,w)=>week.forEach((s,d)=>{
  const date=weekDate(w,d),l=logAt(w,d);
  if(date<today()||s.type==='Istirahat'||l?.status==='Selesai'||l?.status==='Dilewati')return;
  out.push({date,type:s.type,km:+s.km||0});
 }));
 return out;
}
function iosCalendarSettings(){
 const count=iosUpcoming().length;
 return '<div class="card reminder-card"><div class="preference-row"><span class="preference-icon">'+ico('bell')+'</span><div class="preference-copy"><b>Pengingat Kalender iPhone</b><p class="reminder-label">'+count+' sesi mendatang</p></div><button class="btn slim" data-action="iosCalendar">Atur</button></div><p class="reminder-description">Tambahkan jadwal latihan dan alarm ke Kalender iPhone. PacePlan belum memiliki push notification saat web app tertutup.</p></div>';
}
function iosCalendarModal(){
 const count=iosUpcoming().length;
 openModal('Pengingat Kalender','<div class="ios-calendar-details"><div class="metric"><div class="label">Jadwal yang belum selesai</div><div class="value">'+count+' <span class="unit">sesi</span></div></div><form id="iosCalendarForm"><div class="field"><label for="iosReminderTime">Jam pengingat (waktu setempat)</label><input name="iosReminderTime" id="iosReminderTime" type="time" required value="'+esc(state.iosReminderTime||'06:00')+'"></div><p class="note">File Kalender berisi jenis latihan, tanggal dan jarak target saja, tanpa nama atau data kesehatan.</p><button class="btn primary" type="submit" '+(count?'':'disabled')+'>'+ico('download')+' Simpan file Kalender</button></form><details open><summary>Cara mengaktifkan pengingat</summary><ol><li>Simpan file .ics menggunakan menu berbagi atau File.</li><li>Buka file di iPhone dan tambahkan ke Kalender; bila tidak tersedia, impor lewat Kalender di komputer yang tersinkron dengan iPhone.</li><li>Izinkan notifikasi Kalender. Hapus kalender pengingat lama sebelum mengimpor ulang agar tidak ganda.</li></ol></details><p class="note">Perubahan rencana di PacePlan tidak mengubah event Kalender yang sudah diimpor. Matikan/hapus pengingat dari Kalender iPhone jika tidak diperlukan. Pengimporan dan alarm di iPhone asli belum diuji.</p></div>',false); 
}
function iosICSescape(s){return String(s??'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,')}
function iosCalendarText(items,time,stamp=new Date()){
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error('Jam pengingat tidak valid');
 const now=stamp.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const clock=time.replace(':','')+'00',rows=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//PacePlan//Latihan iPhone//ID','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:PacePlan Latihan'];
 for(const item of items){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(item.date))continue;
  const dt=item.date.replace(/-/g,'')+'T'+clock;
  const label='PacePlan · '+item.type+(item.km>0?' '+num(item.km)+' km':'');
  rows.push('BEGIN:VEVENT','UID:paceplan-'+item.date+'@paceplan.local','DTSTAMP:'+now,'DTSTART:'+dt,'DURATION:PT15M','SUMMARY:'+iosICSescape(label),'DESCRIPTION:'+iosICSescape('Cek jadwal di PacePlan sebelum latihan. Sesuaikan dengan kondisi dan pemulihan.'),'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0M','DESCRIPTION:'+iosICSescape(label),'END:VALARM','END:VEVENT');
 }
 rows.push('END:VCALENDAR');return rows.join('\r\n')+'\r\n';
}
function iosSaveFile(name,data,mime){
 const blob=new Blob([data],{type:mime});
 const fallback=()=>{let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),12000)};
 if(typeof navigator!=='undefined'&&typeof File==='function'&&typeof navigator.share==='function'){
  try{const file=new File([blob],name,{type:mime.split(';')[0]});if(navigator.canShare?.({files:[file]})){
   navigator.share({files:[file],title:name}).then(()=>toast('Menu berbagi selesai')).catch(e=>{if(e?.name!=='AbortError')fallback()});return false;
  }}catch(e){}
 }
 fallback();return true;
}
function iosExportCalendar(x){
 const time=String(x.iosReminderTime||'');
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return toast('Pilih jam pengingat yang valid.');
 const dates=iosUpcoming();if(!dates.length)return toast('Tidak ada jadwal mendatang.');
 state.iosReminderTime=time;persist();
 if(iosSaveFile('paceplan-jadwal-latihan.ics',iosCalendarText(dates,time),'text/calendar;charset=utf-8'))toast('File Kalender disiapkan');
}
function iosOfflineLabel(){
 if(typeof navigator==='undefined'||!('serviceWorker' in navigator))return 'Mode offline belum tersedia di browser ini';
 if(navigator.onLine===false)return 'Offline · data lokal';
 if(iosUpdateState==='error')return 'Mode offline belum siap';
 return iosRegistration?.active?'Siap digunakan offline':'Menyiapkan mode offline';
}
function iosUpdateContent(banner=false){
 if(iosWaiting)return '<div class="ios-update-notice"><div class="update-line"><div><b>Pembaruan PacePlan tersedia</b><p>Muat ulang ketika tidak sedang mengisi form.</p></div><button class="btn primary slim" data-action="iosApplyUpdate">Perbarui</button></div></div>';
 if(banner)return '';
 if(iosUpdateState==='checking')return '<p>Memeriksa versi web…</p>';
 if(iosUpdateState==='installing')return '<p>Menyiapkan pembaruan…</p>';
 return '<p>'+esc(iosUpdateMessage||iosOfflineLabel())+'</p>';
}
function iosRefreshUpdate(){
 const banner=document.querySelector('#update-banner'),box=document.querySelector('#update-result');if(banner)banner.innerHTML=iosUpdateContent(true);if(box)box.innerHTML=iosUpdateContent(false);
}
function iosUpdateCard(){
 return '<div class="card update-card"><div class="row between"><div><b>PacePlan iPhone '+APP_VERSION+'</b><p>Versi web · tanpa APK</p></div><button class="btn slim" data-action="iosCheckUpdate">Cek versi</button></div><div id="update-result" class="update-result">'+iosUpdateContent()+'</div><div class="listrow"><div><b>Pemasangan iPhone</b><p>'+ (iosStandalone()?'Mode app web':'Tambahkan ke layar utama')+'</p></div><button class="btn" data-action="iosInstall">Panduan</button></div></div>';
}
function iosObserveWorker(worker){
 if(!worker)return;
 const handle=()=>{
  if(worker.state==='installing'){iosUpdateState='installing';iosRefreshUpdate()}
  if(worker.state==='installed'){
   if(navigator.serviceWorker.controller)iosWaiting=worker;
   iosUpdateState='idle';iosUpdateMessage='Cache aplikasi siap';iosRefreshUpdate();
  }
  if(worker.state==='redundant'&&!iosWaiting){iosUpdateState='error';iosUpdateMessage='Pembaruan tidak selesai. Coba lagi saat online.';iosRefreshUpdate()}
 };
 worker.addEventListener('statechange',handle);handle();
}
async function iosBoot(){
 if(iosWorkerBooted||typeof navigator==='undefined'||!navigator.serviceWorker)return;
 iosWorkerBooted=true;
 try{
  iosRegistration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
  iosWaiting=iosRegistration.waiting||null;
  if(iosRegistration.installing)iosObserveWorker(iosRegistration.installing);
  iosRegistration.addEventListener('updatefound',()=>iosObserveWorker(iosRegistration.installing));
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(iosReloadRequested)location.reload();else iosRefreshUpdate()});
  iosRefreshUpdate();
 }catch(e){iosWorkerBooted=false;iosUpdateState='error';iosUpdateMessage='Mode offline belum dapat diaktifkan. Data latihan tetap lokal.';iosRefreshUpdate()}
}
async function iosCheckUpdates(manual=true){
 if(typeof navigator==='undefined'||!navigator.serviceWorker){if(manual)toast('Browser tidak mendukung pembaruan offline.');return}
 if(navigator.onLine===false){iosUpdateMessage='Sedang offline. Coba lagi saat terhubung.';iosRefreshUpdate();return}
 if(!iosRegistration){await iosBoot();if(!iosRegistration)return}
 if(iosWaiting){iosRefreshUpdate();return}
 try{iosUpdateState='checking';iosUpdateMessage='';iosRefreshUpdate();await iosRegistration.update();iosWaiting=iosRegistration.waiting||iosWaiting;if(iosRegistration.installing)iosUpdateState='installing';else{iosUpdateState='idle';iosUpdateMessage='Pemeriksaan versi selesai.'}iosRefreshUpdate();}catch(e){iosUpdateState='error';iosUpdateMessage='Pembaruan tidak dapat diperiksa. Coba lagi saat online.';iosRefreshUpdate()}
}
function iosApplyUpdate(){
 if(!iosWaiting){iosCheckUpdates(true);return}
 if(!confirm('Muat ulang PacePlan? Perubahan pada form yang belum disimpan akan hilang.'))return;
 iosReloadRequested=true;iosWaiting.postMessage({type:'PACEPLAN_ACTIVATE_UPDATE'});
}
