'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
alert:'<path d="M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3z"/><path d="M12 9v4m0 4h.01"/>',
home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
plan:'<path d="M4 20V10m6 10V4m6 16v-7m5 7H2"/>',
progress:'<path d="m3 16 6-6 4 4 7-8m-6 0h6v6"/>',
settings:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
flag:'<path d="M5 21V4m0 1c5-5 9 4 15-1v11c-6 5-10-4-15 1"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
check:'<path d="m5 12 4 4L19 6"/>',
left:'<path d="m15 5-7 7 7 7"/>',
right:'<path d="m9 5 7 7-7 7"/>',
moon:'<path d="M20 15a9 9 0 0 1-11-11A9 9 0 1 0 20 15z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/>',
run:'<circle cx="15" cy="4.5" r="2"/><path d="m12 8-4 4 4 3-3 6m3-13 4 5h4m-8 1 4 3 4 4M4 9h5"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
search:'<circle cx="10.7" cy="10.7" r="6.7"/><path d="m16 16 4 4"/>',
 tune:'<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="8" cy="17" r="2" fill="currentColor"/>',
 location:'<path d="M20 9c0 5-8 12-8 12S4 14 4 9a8 8 0 1 1 16 0z"/><circle cx="12" cy="9" r="2.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',
 heart:'<path d="M12 21 4 13C-2 7 5 1 12 8c7-7 14-1 8 5z"/>'
};
function ico(n){return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||'')+'</svg>'}
// Six purpose-built, rounded navigation glyphs; other app icons remain unchanged.
const navIcons={
 home:'<rect class="nav-fill" x="3.25" y="3.25" width="7.25" height="7.25" rx="2.1"/><rect x="13.5" y="3.25" width="7.25" height="7.25" rx="2.1"/><rect x="3.25" y="13.5" width="7.25" height="7.25" rx="2.1"/><rect class="nav-fill" x="13.5" y="13.5" width="7.25" height="7.25" rx="2.1"/>',
 calendar:'<rect class="nav-fill" x="3.5" y="5.5" width="17" height="15.5" rx="3"/><path d="M3.5 10.2h17M8 3.2v4.4m8-4.4v4.4"/><path d="m8.6 15.1 2.2 2.1 4.8-4.4" stroke-width="2.1"/>',
 plan:'<rect class="nav-fill" x="4.5" y="4" width="15" height="17" rx="3"/><rect x="8.5" y="2.5" width="7" height="4.5" rx="1.6" class="nav-paper"/><circle cx="8.7" cy="11.2" r=".65" fill="currentColor"/><circle cx="8.7" cy="15.7" r=".65" fill="currentColor"/><path d="M12 11.2h4m-4 4.5h4"/>',
 races:'<path class="nav-fill" d="M7.5 3.6h9v6.1c0 3-2 5.5-4.5 5.5s-4.5-2.5-4.5-5.5z"/><path d="M7.5 5.5H3.9v2.8c0 2.2 1.6 3.9 4 4.2m8.6-7h3.6v2.8c0 2.2-1.6 3.9-4 4.2M12 15.2v4.7m-4 0h8"/><path d="m10.1 9.1 1.5 1.5 2.5-2.7" stroke-width="1.7"/>',
 progress:'<path d="M4 4.5v15.2a.8.8 0 0 0 .8.8H20"/><path class="nav-fill" d="M7 17v-3.5l4-3.3 3.3 2.5 5-6.2V17Z" stroke="none"/><path d="m7 13.5 4-3.3 3.3 2.5 5-6.2" stroke-width="2.1"/><path d="M15.7 6.5h3.6v3.7"/>',
 settings:'<path class="nav-fill" d="m10.3 3.4 3.4 0 .8 2.4 1.8 1 2.4-.5 1.7 2.9-1.6 1.8v2l1.6 1.8-1.7 2.9-2.4-.5-1.8 1-.8 2.4h-3.4l-.8-2.4-1.8-1-2.4.5-1.7-2.9 1.6-1.8v-2L3.6 9.2l1.7-2.9 2.4.5 1.8-1z"/><circle cx="12" cy="12" r="3.1"/>'
};
function navIcon(id){return '<span class="nav-icon-wrap" aria-hidden="true"><svg class="icon nav-glyph" viewBox="0 0 24 24" data-glyph="'+id+'"><g>'+navIcons[id]+'</g></svg></span>'}

const tabs=[['home','Beranda'],['calendar','Jadwal'],['plan','Rencana'],['races','Race'],['progress','Progres'],['settings','Lainnya']];
const KEY='paceplan.v1',SETUP_DRAFT_KEY='paceplan.setupDraft.v1',RECOVERY_KEY='paceplan.recovery.v1';
const APP_VERSION='2.2.0',DEFAULT_UPDATE_REPO='asem28693-jpg/paceplan-releases';
function localISO(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function dateObj(s){return new Date(s+'T12:00:00')}
function dayAdd(s,n){let d=dateObj(s);d.setDate(d.getDate()+n);return localISO(d)}
function diff(a,b){return Math.round((Date.UTC(...a.split('-').map((v,i)=>+v-(i===1?1:0)))-Date.UTC(...b.split('-').map((v,i)=>+v-(i===1?1:0))))/86400000)}
function fmt(s,opts={day:'numeric',month:'short'}){return dateObj(s).toLocaleDateString('id-ID',opts)}
function num(n,dec=1){return (+n||0).toLocaleString('id-ID',{maximumFractionDigits:dec})}
function today(){return localISO()}
function phase(i,n){const rw=state.weeks.findIndex(w=>w.some(s=>s.type==='Race'));if(rw>=0&&i===rw)return 'Pekan race';if(rw>=0&&i>rw)return 'Pemulihan';let p=i/n;return i===n-1?'Pemulihan':p<.34?'Fondasi':p<.67?'Membangun':p<.84?'Puncak':'Taper'}
const TYPES=['Easy run','Long run','Tempo','Intervals','MAF / aerobik','Recovery run','Race','Strength','Mobilitas','Istirahat'];
const SAMPLE=[[3,3,3,6],[3,4,3,6],[4,4,3,7],[3,3,3,6],[4,4,4,8],[4,5,4,9],[5,5,4,10],[4,4,4,8],[5,5,5,11],[5,6,5,12],[4,4,3,9],[2,2,0,21.1]];
function template(){return SAMPLE.map((v,w)=>[0,1,2,3,4,5,6].map(d=>{let idx=[0,2,4,5].indexOf(d);let km=idx<0?0:v[idx];return {type:km===0?'Istirahat':idx===3?(w===11?'Race':'Long run'):'Easy run',km,notes:''}}))}
function defaults(){return {profile:{name:'',goal:'Half Marathon',target:'Finish > 3 jam',start:'2027-01-05',hr:'',base:15,long:6},race:null,weeks:template(),logs:{},theme:'dark',configured:false,hrZoneConfig:null,trainingNotificationsEnabled:true,archives:[]}}
function validLocalDate(v){return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(+dateObj(v))&&localISO(dateObj(v))===v}
function validLocalShape(v){return !!(v&&v.profile&&validLocalDate(v.profile.start)&&Array.isArray(v.weeks)&&v.weeks.length>=1&&v.weeks.length<=24&&v.weeks.every(w=>Array.isArray(w)&&w.length===7&&w.every(x=>x&&TYPES.includes(x.type)&&Number.isFinite(x.km)&&x.km>=0))&&v.logs&&typeof v.logs==='object'&&!Array.isArray(v.logs)&&Object.entries(v.logs).every(([k,l])=>/^\d+-[0-6]$/.test(k)&&+k.split('-')[0]<v.weeks.length&&l&&typeof l==='object')&&(!v.race||(validLocalDate(v.race.date)&&typeof v.race.name==='string')))}
let state=defaults(),recoveryRaw=null;
try{
 recoveryRaw=localStorage.getItem(RECOVERY_KEY);const raw=localStorage.getItem(KEY);
 if(raw){let saved=null;try{saved=JSON.parse(raw)}catch(e){}
 if(validLocalShape(saved))state={...state,...saved,profile:{...state.profile,...saved.profile},theme:saved.theme==='light'?'light':'dark',configured:saved.configured!==false};
 else{recoveryRaw=raw;try{if(!localStorage.getItem(RECOVERY_KEY))localStorage.setItem(RECOVERY_KEY,raw);else if(localStorage.getItem(RECOVERY_KEY)!==raw)localStorage.setItem(RECOVERY_KEY+'.'+Date.now(),raw)}catch(e){}}}
}catch(e){}
let view='home', week=weekCurrent(), toastTimer;
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){toast('Penyimpanan aplikasi tidak tersedia. Ekspor cadangan untuk menyimpan data.');}syncReminders();maybeAskReminderPermission()}
function weekCurrent(){return Math.max(0,Math.min(state.weeks.length-1,Math.floor(diff(today(),state.profile.start)/7)))}
function weekDate(w,d=0){return dayAdd(state.profile.start,w*7+d)}
function wkRange(w){return fmt(weekDate(w))+' – '+fmt(weekDate(w,6))}
function targetKm(w){return state.weeks[w].reduce((s,d)=>s+(+d.km||0),0)}
function logAt(w,d){return state.logs[w+'-'+d]}
function weekLogs(w){return state.weeks[w].map((_,d)=>logAt(w,d)).filter(Boolean)}
function actualKm(w){return logStats(weekLogs(w)).km}
function weekStats(w){const planned=state.weeks[w].map((s,d)=>({s,l:logAt(w,d)})).filter(x=>x.s.type!=='Istirahat');return [planned.filter(x=>x.l?.status==='Selesai').length,planned.length]}
function totalActual(){return logStats(Object.values(state.logs)).km}
function allLogs(){return Object.entries(state.logs).filter(([k,v])=>v && (v.km>0||v.status)).map(([k,l])=>{const [w,d]=k.split('-').map(Number);return {...l,w,d,date:weekDate(w,d)}}).sort((a,b)=>b.date.localeCompare(a.date))}
function pace(km,mins){if(!(km>0&&mins>0))return '—';let p=Math.round(mins*60/km);return Math.floor(p/60)+':'+String(p%60).padStart(2,'0')}
function dismissToast(){clearTimeout(toastTimer);const n=$('#notification');if(n)n.innerHTML=''}
function toast(msg){dismissToast();$('#notification').innerHTML='<div class="toast">'+esc(msg)+'</div>';toastTimer=setTimeout(dismissToast,String(msg).length>70?3400:2000)}
function nav(tab,w){view=tab;if(Number.isInteger(w))week=w;render();window.scrollTo({top:0,behavior:'instant'})}
function navMarkup(){return tabs.map(([id,label])=>'<button data-nav="'+id+'" class="'+(view===id?'active':'')+'" '+(view===id?'aria-current="page"':'')+'>'+navIcon(id)+'<span class="nav-label">'+label+'</span></button>').join('')}
function render(){if(setupOpen){renderSetup();return}document.body.classList.remove('setup-active');document.documentElement.dataset.theme=state.theme;document.querySelectorAll('.nav,.mobile-nav').forEach(x=>x.innerHTML=navMarkup());const titles={home:state.profile.name?'Halo, '+esc(state.profile.name):'Beranda',calendar:'Jadwal latihan',plan:'Rencana latihan',progress:'Progres lari',races:'Race Indonesia',settings:'Pengaturan'};$('#main').innerHTML='<header class="topbar"><div class="topbar-top"><div class="brand"><span class="logo" aria-hidden="true"></span>PacePlan</div><div class="actions"><button class="btn iconbtn" data-action="theme" aria-label="Ganti tema">'+ico(state.theme==='dark'?'sun':'moon')+'</button><button class="btn primary top-log" data-action="quicklog">'+ico('plus')+' Catat</button></div></div><div class="topbar-heading"><div class="date">'+fmt(today(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</div><h1>'+titles[view]+'</h1></div></header>'+updateBannerMarkup()+(view==='home'?iosInstallMarkup():'')+({home,calendar,plan,races,progress:progressPage,settings})[view]();if(view==='races')catalogList();}

function raceCard(){const r=state.race;if(!r)return '<div class="card target-card target-empty"><div class="target-heading"><div class="round-icon">'+ico('flag')+'</div><div><h3>Belum ada race</h3><p>Pilih dari kalender lari Indonesia.</p></div></div><button class="btn primary" data-nav="races">Temukan race '+ico('right')+'</button></div>';
 const left=diff(r.date,today()),tentative=raceUncertain(r);
 return '<div class="card target-card"><div class="target-top"><div class="target-heading"><div class="round-icon">'+ico('flag')+'</div><div>'+((r?.eventId)?raceStatusBadge(r):'')+'<h3>'+esc(r.name)+'</h3><p>'+esc(r.category||r.distance)+'</p></div></div><div class="race-count-big"><strong>'+(left<0?'—':left)+'</strong><span>'+(left<0?'Sudah lewat':tentative?'hari ke acuan':'hari lagi')+'</span></div></div><div class="target-meta"><span>'+ico('calendar')+(tentative?'Acuan: ':'')+fmt(r.date,{day:'numeric',month:'long',year:'numeric'})+'</span>'+(r.city?'<span>'+ico('location')+esc(r.city)+'</span>':'')+'</div><div class="target-actions"><button class="btn slim" data-action="race">Edit target</button>'+(r.source?'<button class="btn slim" data-action="activeRaceSource">Sumber</button>':'')+'<button class="btn slim primary" data-nav="races">Cari race '+ico('right')+'</button></div></div>'}

function metric(label,v,unit,sub=''){return '<div class="metric"><div class="label">'+label+'</div><div class="value">'+v+' <span class="unit">'+unit+'</span></div>'+(sub?'<div class="sub">'+sub+'</div>':'')+'</div>'}
function dayRow(w,d){const s=state.weeks[w][d],l=logAt(w,d),dt=weekDate(w,d),isToday=dt===today(),extra=s.type==='Istirahat'&&includedLog(l),type=extra?l.type:s.type;const tone=type==='Istirahat'?'rest':type==='Long run'||type==='Race'?'long':type==='Tempo'||type==='Intervals'?'fast':type==='MAF / aerobik'?'aerobic':'easy';return '<button class="workout workout-'+tone+(l?.status==='Selesai'?' workout-done':'')+(isToday?' workout-today':'')+'" data-action="session" data-w="'+w+'" data-d="'+d+'"><div class="daybox '+(isToday?'today':'')+'">'+fmt(dt,{weekday:'short'})+'<b>'+dateObj(dt).getDate()+'</b></div><div><div class="session-title">'+esc(type)+(extra?' <span class="extra-label">Tambahan</span>':'')+'</div><div class="session-sub">'+(l?.status?'<span class="status '+(l.status==='Dilewati'?'skip':'')+'">'+esc(l.status)+'</span> · ':'')+(runLog(l)?num(l.km)+' km aktual'+(l.minutes>0?' · '+pace(l.km,l.minutes)+'/km':''):extra?'Latihan di hari istirahat':s.type==='Istirahat'?'Hari pemulihan':esc(s.notes||'Rencana latihan'))+'</div></div><div class="workout-end"><div class="distance">'+(extra&&runLog(l)?num(l.km)+' km':s.type==='Race'?'Agenda':s.km?num(s.km)+' km':'—')+'</div>'+ico('right')+'</div></button>'}
function ring(percent,label){
 const raw=Math.max(0,Math.round(percent)),p=Math.min(100,raw);
 return '<div class="progress-ring" style="--pct:'+p+'%"><div class="ring-inner"><strong>'+(raw>999?'999+':raw)+'%</strong><span>'+esc(label)+'</span></div></div>'
}
function weekStrip(w){
 return '<div class="week-strip">'+state.weeks[w].map((s,d)=>{const day=weekDate(w,d),l=logAt(w,d),cl=(s.type!=='Istirahat'?'planned':'rest')+(l?.status==='Selesai'?' completed':'')+(day===today()?' today':'');return '<button class="mini-day '+cl+'" data-action="session" data-w="'+w+'" data-d="'+d+'" aria-label="'+fmt(day,{weekday:'long',day:'numeric',month:'long'})+', '+esc(s.type)+'"><span>'+fmt(day,{weekday:'short'})+'</span><b>'+dateObj(day).getDate()+'</b><i>'+ (l?.status==='Selesai'?ico('check'):s.type==='Istirahat'?'–':s.type==='Long run'?'L':'•')+'</i></button>'}).join('')+'</div>'
}
function todayFocus(w,wd,before,after){
 if(before||after)return '';
 const d=wd%7,s=state.weeks[w][d],l=logAt(w,d),done=l?.status==='Selesai',skipped=l?.status==='Dilewati',rest=s.type==='Istirahat',extra=rest&&includedLog(l);
 const label=done?'Selesai':skipped?'Dilewati':rest?'Pemulihan':s.km?num(s.km)+' km':s.type==='Strength'?'Latihan kekuatan':'Latihan';
 const detail=done?'Catatan latihan sudah tersimpan.':skipped?'Sesi ini dilewati.':extra?'Latihan tambahan tercatat pada hari pemulihan.':rest?'Waktunya beristirahat.':s.notes?esc(s.notes):'Ikuti sesi sesuai kemampuanmu.';
 return '<section class="card today-focus"><div class="focus-head"><span class="focus-icon">'+ico(done?'check':rest?'heart':'run')+'</span><div><div class="focus-caption">LATIHAN HARI INI</div><h2>'+esc(extra?l.type:s.type)+(extra?' · tambahan':'')+'</h2></div><span class="focus-pill '+(done?'complete':'')+'">'+esc(label)+'</span></div><p>'+detail+'</p><button class="btn '+(!rest&&!done&&!skipped?'primary':'')+'" data-action="'+(done||skipped?'analysis':'session')+'" data-w="'+w+'" data-d="'+d+'">'+(done||skipped?'Lihat analisis':rest?'Lihat sesi':'Buka latihan')+' '+ico('right')+'</button></section>';
}
function home(){
 const w=weekCurrent(),wd=diff(today(),state.profile.start),before=wd<0,after=wd>=state.weeks.length*7,[done,count]=weekStats(w),planned=targetKm(w),actual=actualKm(w),percent=planned?actual/planned*100:count?done/count*100:0;
 const next=nextScheduledSession(),p=state.profile;
 return todayFocus(w,wd,before,after)+'<section class="card hero dashboard-hero goal-feature"><div class="hero-copy"><span class="hero-kicker">'+ico('flag')+esc(p.goal)+'</span><h2>'+esc(p.target||'Finish nyaman')+'</h2><p>'+(before?'Mulai '+fmt(p.start,{weekday:'long',day:'numeric',month:'long'}):after?'Rencana selesai':'Minggu '+(w+1)+' dari '+state.weeks.length+' · '+phase(w,state.weeks.length))+'</p></div><div class="hero-bottom"><button class="btn primary" data-nav="calendar" data-w="'+w+'">'+(before?'Jadwal minggu 1':'Lihat jadwal')+' '+ico('right')+'</button><span class="hero-week">'+(before?(-wd)+' hari lagi':after?'Selesai':wkRange(w))+'</span></div></section>'+quickActions()+latestAnalysisCard()+
 '<section class="section weekly-section"><div class="section-head"><h2>'+(before?'Minggu pertama':after?'Minggu terakhir':'Latihan minggu ini')+'</h2><button class="btn slim text-btn" data-nav="calendar" data-w="'+w+'">Jadwal '+ico('right')+'</button></div><div class="card weekly-summary"><div class="weekly-top"><div><div class="eyebrow">Jarak tercatat</div><div class="weekly-distance">'+num(actual)+' <span>km</span></div><p>dari '+num(planned)+' km target</p></div>'+ring(percent,'Target')+'</div><div class="mini-stats"><div><span>'+ico('check')+' Sesi selesai</span><strong>'+done+'<small> / '+count+'</small></strong></div><div><span>'+ico('run')+' Total lari</span><strong>'+num(totalActual())+'<small> km</small></strong></div></div><div class="weekly-divider"></div>'+weekStrip(w)+'<div class="panel-foot"><span class="legend-dot"><i></i>Latihan</span><span class="legend-dot done"><i></i>Selesai</span><span class="legend-dot rest"><i></i>Istirahat</span></div></div></section>'+
 '<section class="section"><div class="section-head"><h2>Latihan selanjutnya</h2></div><div class="card next-workout">'+(next?dayRow(next.w,next.d):'<p>Belum ada sesi mendatang dalam rencana.</p>')+'</div></section>'+
 '<section class="section"><div class="section-head"><h2>Race target</h2></div>'+raceCard()+'</section>'+
 '<section class="section"><div class="section-head"><h2>Volume latihan</h2><button class="btn slim text-btn" data-nav="progress">Progres '+ico('right')+'</button></div><div class="card">'+chart()+'</div></section>'
}

function calendar(){const [d,n]=weekStats(week),a=actualKm(week),t=targetKm(week);return '<div class="weekbar"><button class="btn iconbtn" data-action="prevweek" '+(week===0?'disabled':'')+' aria-label="Minggu sebelumnya">'+ico('left')+'</button><div><b>Minggu '+(week+1)+' dari '+state.weeks.length+'</b><span>'+wkRange(week)+' · '+phase(week,state.weeks.length)+'</span></div><button class="btn iconbtn" data-action="nextweek" '+(week===state.weeks.length-1?'disabled':'')+' aria-label="Minggu berikutnya">'+ico('right')+'</button></div><div class="card schedule-summary"><div class="row between"><div><div class="eyebrow">Progres minggu ini</div><h2 style="font-size:32px;line-height:1.2;margin:7px 0">'+num(a)+' <span class="unit">/ '+num(t)+' km</span></h2></div><span class="pill">'+d+'/'+n+' sesi</span></div><div class="progress"><i style="width:'+Math.min(100,t?a/t*100:0)+'%"></i></div><div class="schedule-strip">'+weekStrip(week)+'</div><small>Ketuk latihan untuk mengubah rencana atau mencatat hasil.</small></div><div class="section"><div class="section-head"><h2>Jadwal harian</h2><div class="actions"><button class="btn slim" data-action="editweek">Edit minggu</button><button class="btn slim" data-action="thisweek">Minggu ini</button></div></div><div class="card">'+state.weeks[week].map((_,i)=>dayRow(week,i)).join('')+'</div></div><div class="note">Sesuaikan sesi dengan kemampuanmu. Jika sakit, cedera, atau belum pulih, utamakan istirahat.</div>'}
function chart(){const max=Math.max(1,...state.weeks.map((_,i)=>Math.max(targetKm(i),actualKm(i))));return '<div class="chart" style="grid-template-columns:repeat('+state.weeks.length+',minmax(24px,1fr))">'+state.weeks.map((_,i)=>'<div class="chart-col '+(i===weekCurrent()?'current':'')+'" title="Minggu '+(i+1)+': '+num(targetKm(i))+' km target, '+num(actualKm(i))+' km aktual"><div class="barspace"><div class="bar goal" style="height:'+targetKm(i)/max*100+'%"></div><div class="bar actual" style="height:'+actualKm(i)/max*100+'%"></div></div><span>'+ (i+1)+'</span></div>').join('')+'</div><div class="legend"><span><i></i>Rencana (km)</span><span><i class="actual"></i>Aktual (km)</span></div>'}
function plan(){return '<div class="card plan-summary"><div class="row between"><div><div class="eyebrow">Target latihan</div><h2 style="margin:6px 0">'+esc(state.profile.goal)+'</h2><p>'+esc(state.profile.target)+' · '+state.weeks.length+' minggu</p></div><button class="btn" data-action="newsetup">Buat ulang</button></div><div class="section">'+chart()+'</div><p class="note">Jadwal awal berupa contoh yang dapat diedit seluruhnya, bukan jaminan waktu finis atau resep latihan pribadi.</p></div><div class="section"><div class="section-head"><h2>Semua minggu</h2><span class="pill">'+state.weeks.length+' minggu</span></div><div class="weekgrid">'+state.weeks.map((s,i)=>{let t=targetKm(i),a=actualKm(i),[d,n]=weekStats(i);return '<button class="weekcard '+(i===weekCurrent()?'current':'')+'" data-nav="calendar" data-w="'+i+'"><div class="row"><span class="phase">'+phase(i,state.weeks.length)+'</span><span class="weekdate">'+wkRange(i)+'</span></div><strong>Minggu '+(i+1)+'</strong><div class="vol">'+num(t)+' km · '+n+' sesi</div><div class="progress"><i style="width:'+Math.min(100,t?a/t*100:0)+'%"></i></div><small>'+num(a)+' km aktual · '+d+' selesai</small></button>'}).join('')+'</div></div>'}
function progressPage(){return redesignedProgress()}
function settings(){let p=state.profile;return '<div class="card profile-feature"><div class="row between"><div><div class="eyebrow">Profil pelari</div><h2>'+esc(p.name||'Pelari')+'</h2><p>'+esc(p.goal)+' · '+esc(p.target)+'</p></div><button class="btn" data-action="profile">Edit profil</button></div><button class="btn primary" data-action="newsetup" style="width:100%;margin-top:16px">Buat rencana baru</button><div class="listrow" style="margin-top:16px"><div><b>Mulai rencana</b><p>'+fmt(p.start,{day:'numeric',month:'long',year:'numeric'})+'</p></div></div><div class="listrow"><div><b>Jarak mingguan acuan</b><p>'+num(p.base)+' km · long run '+num(p.long)+' km</p></div></div><div class="listrow"><div><b>Target HR pribadi</b><p>'+(p.hr?esc(p.hr)+' bpm':'Belum diatur')+'</p></div></div></div><div class="section"><div class="section-head"><h2>Zona latihan</h2></div>'+hrZoneSettingsCard()+'</div><div class="section"><div class="section-head"><h2>Pengingat &amp; pembaruan</h2></div>'+reminderSettingsMarkup()+updateCardMarkup()+'</div><div class="section"><div class="section-head"><h2>Race</h2></div>'+raceCard()+'</div><div class="section"><div class="section-head"><h2>Alat pelari</h2></div><div class="card import-settings"><div><b>Impor hasil latihan</b><p>FIT, TCX, atau GPX · tanpa koneksi akun</p></div>'+importButton()+'</div><div class="card pace-tool-card"><div><b>Kalkulator pace</b><p>Hitung pace dari jarak dan waktu target.</p></div><button class="btn" data-action="pacetool">Buka</button></div></div><div class="section"><div class="section-head"><h2>Data & tampilan</h2></div><div class="card"><div class="listrow"><div><b>Tema aplikasi</b><p>'+ (state.theme==='dark'?'Gelap':'Terang')+'</p></div><button class="btn" data-action="theme">Ganti</button></div><div class="listrow"><div><b>Cadangan data</b><p>Ekspor seluruh rencana dan catatan.</p></div><button class="btn" data-action="backup">Ekspor</button></div><div class="listrow"><div><b>Impor cadangan</b><p>Pulihkan data dari JSON PacePlan.</p></div><button class="btn" data-action="import">Impor</button><input type="file" id="backupInput" accept=".json,application/json" hidden style="display:none"></div><div class="listrow"><div><b>Riwayat CSV</b><p>Ekspor untuk spreadsheet.</p></div><button class="btn" data-action="csv">CSV</button></div><div class="listrow"><div><b>Arsip rencana</b><p>Rencana dan catatan latihan lama.</p></div><button class="btn" data-action="archives">Buka</button></div><div class="listrow"><div><b>Reset rencana</b><p>Hapus rencana dan log dari perangkat ini.</p></div><button class="btn danger" data-action="reset">Reset</button></div></div><p class="note">PacePlan Android Web v2.1.3 · Semua fitur terbuka. Data tersimpan di HP ini. Ekspor cadangan sebelum mengganti perangkat atau menghapus data aplikasi.</p></div>'}
function openModal(title,body,focus=true){$('#modal').innerHTML='<div class="sheet-overlay"><section class="sheet" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="sheet-head"><h2>'+esc(title)+'</h2><button data-action="close" aria-label="Tutup">×</button></div>'+body+'</section></div>';document.body.style.overflow='hidden';let el=$('#modal input, #modal select');if(focus&&el)setTimeout(()=>el.focus({preventScroll:true}),80)}
function closeModal(){ $('#modal').innerHTML='';document.body.style.overflow=''}
function field(label,id,type,value,attrs=''){return '<div class="field"><label for="'+id+'">'+label+'</label><input id="'+id+'" name="'+id+'" type="'+type+'" value="'+esc(value)+'" '+attrs+'></div>'}
function select(label,id,opts,value){return '<div class="field"><label for="'+id+'">'+label+'</label><select id="'+id+'" name="'+id+'">'+opts.map(x=>'<option '+(x===value?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></div>'}
function session(w,d){
 let s=state.weeks[w][d],l=logAt(w,d)||{};
 openModal('Catat latihan','<form id="sessionform" data-w="'+w+'" data-d="'+d+'"><div class="log-hero"><span class="focus-icon">'+ico('run')+'</span><div><span>'+fmt(weekDate(w,d),{weekday:'long',day:'numeric',month:'long'})+'</span><h2>'+esc(s.type)+'</h2></div><strong>'+(s.km>0?num(s.km,2)+' km':'—')+'</strong></div>'+
 (logAt(w,d)?'<button type="button" class="btn analysis-shortcut" data-action="analysis" data-w="'+w+'" data-d="'+d+'">'+ico('progress')+' Lihat analisis tersimpan '+ico('right')+'</button>':'')+
 importButton(w,d,'Impor dari file')+'<div class="log-section-title">Hasil latihan</div>'+select('Status','status',['Belum dicatat','Selesai','Sebagian','Dilewati'],l.status||'Belum dicatat')+
 '<div class="log-inputs">'+field('Jarak aktual (km)','km','number',l.km??'','min="0" max="1000" step="any" inputmode="decimal"')+field('Durasi (menit)','minutes','number',l.minutes??'','min="0" max="10000" step="any" inputmode="decimal"')+'</div>'+
 '<div class="live-pace">'+ico('progress')+'<span id="pacepreview">Pace: '+pace(l.km,l.minutes)+' /km</span><small>Otomatis</small></div>'+
 '<div class="formgrid">'+field('HR rata-rata (bpm)','hr','number',l.hr||'','min="1" max="300" step="1" inputmode="numeric"')+select('Kondisi','feel',['Tidak dicatat','Segar','Normal','Lelah','Nyeri'],l.feel||'Tidak dicatat')+'</div>'+effortOptions(l.effort)+
 '<div class="field"><label for="lnote">Catatan latihan</label><textarea id="lnote" name="lnote" maxlength="1000" placeholder="Rute, cuaca, atau bagaimana rasanya?">'+esc(l.notes||'')+'</textarea></div>'+
 '<details class="plan-edit"><summary>'+ico('calendar')+' Edit rencana sesi '+ico('right')+'</summary><div class="formgrid">'+select('Jenis latihan','stype',TYPES,s.type)+field('Target jarak (km)','skm','number',s.km,'min="0" max="1000" step="any" required')+'</div><div class="field"><label for="snote">Catatan rencana</label><textarea id="snote" name="snote" maxlength="1000">'+esc(s.notes)+'</textarea></div><button class="btn" type="submit" name="intent" value="plan">Simpan rencana</button></details><div class="sheet-actions log-actions">'+(logAt(w,d)?'<button type="button" class="btn danger" data-action="deletelog" data-w="'+w+'" data-d="'+d+'">Hapus</button>':'')+'<button class="btn primary" type="submit" name="intent" value="log">Simpan &amp; lihat analisis '+ico('right')+'</button></div></form>',false);
}

function profile(){let p=state.profile;openModal('Atur profil & rencana','<form id="profileform">'+field('Nama pelari','name','text',p.name,'placeholder="Nama panggilan" maxlength="80"')+select('Target jarak','goal',['5K','10K','Half Marathon','Marathon','Trail Run','Lainnya'],p.goal)+field('Target waktu / tujuan','target','text',p.target,'maxlength="80" required')+field('Tanggal mulai','start','date',p.start,'required')+'<div class="formgrid">'+field('Mingguan acuan (km)','base','number',p.base,'min="0" max="300" step="0.1"')+field('Long run acuan (km)','long','number',p.long,'min="0" max="100" step="0.1"')+field('Target HR pribadi (bpm, opsional)','hr','number',p.hr,'min="1" max="300"')+field('Jumlah minggu','weeks','number',state.weeks.length,'min="1" max="24" required')+'</div><p class="note">Gunakan Buat rencana baru untuk menyusun jadwal otomatis dari profil. Perubahan profil tidak otomatis menentukan intensitas. Rencana tiap sesi tetap dapat diedit di Jadwal. Jika menambah minggu, minggu baru berupa jadwal kosong.</p><div class="sheet-actions"><button class="btn primary" type="submit">Simpan profil</button></div></form>')}
function raceModal(){let r=state.race||{};openModal('Target race','<form id="raceform">'+field('Nama race','name','text',r.name||'','required maxlength="100" placeholder="Nama event"')+select('Jarak','distance',['5K','10K','Half Marathon','Marathon','Trail Run','Lainnya'],r.distance||state.profile.goal)+field('Tanggal race','date','date',r.date||'','required')+field('Target finis','time','text',r.time||state.profile.target,'maxlength="80"')+(r.eventId?'<p class="hint">Mengubah target di sini tidak menggeser rencana latihan. Buat ulang rencana dari Race jika jadwal berubah.</p>':'')+'<div class="sheet-actions">'+(state.race?'<button type="button" class="btn danger" data-action="deleterace">Hapus race</button>':'')+'<button type="submit" class="btn primary">Simpan race</button></div></form>')}
function download(file,data,mime){return iosSaveFile(file,data,mime)}
function csv(){const rows=[['Tanggal','Minggu','Jenis','Status','Jarak km','Target km','Durasi menit','Pace min/km','HR bpm','Patokan HR bpm','Zona HR rata-rata','Usaha 1-10','Sumber file','Waktu asli aktivitas','HR tertinggi bpm','Elevation gain m','Cadence file','Kondisi','Catatan'],...allLogs().map(l=>[l.date,l.w+1,l.type,l.status,l.km,l.targetKm??state.weeks[l.w]?.[l.d]?.km??'',l.minutes,pace(l.km,l.minutes),l.hr,l.hrReference||'',zoneCsv(l),l.effort??'',l.importInfo?.format||'',l.importInfo?.startedAt||'',l.importInfo?.maxHr??'',l.importInfo?.ascent??'',l.importInfo?.cadence??'',l.feel,l.notes])];let cell=v=>{let t=String(v??'');if(typeof v==='string'&&/^[\s]*[=+@-]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};if(download('paceplan-riwayat.csv','\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n'),'text/csv;charset=utf-8'))toast('Riwayat diekspor')}
function quicklog(){const first=state.profile.start,last=weekDate(state.weeks.length-1,6),date=today()<first?first:today()>last?last:today();openModal('Pilih tanggal latihan',importButton()+'<form id="quickform">'+field('Tanggal latihan','date','date',date,'required min="'+first+'" max="'+last+'"')+'<p class="note">Pilih salah satu tanggal di rencana aktif. Kamu bisa mengubah tanggal mulai di profil.</p><div class="sheet-actions"><button type="submit" class="btn primary">Lanjutkan</button></div></form>')}
function editWeek(){openModal('Edit minggu '+(week+1),'<form id="weekform" data-w="'+week+'"><p class="intro">'+wkRange(week)+' · Atur setiap sesi sekaligus.</p>'+state.weeks[week].map((s,d)=>'<div style="padding:12px 0;border-top:1px solid var(--line)"><h3 style="margin-bottom:8px">'+fmt(weekDate(week,d),{weekday:'long',day:'numeric',month:'short'})+'</h3><div class="formgrid">'+select('Jenis latihan','t'+d,TYPES,s.type)+field('Jarak (km)','k'+d,'number',s.km,'min="0" max="1000" step="0.1" required')+'</div></div>').join('')+'<div class="sheet-actions"><button class="btn primary" type="submit">Simpan minggu</button></div></form>')}
function paceTool(){
 const km=state.race?.km||state.profile.distance||GOALS[state.profile.goal]?.[0]||21.0975;
 const t=/^(\d{1,3}):([0-5]\d)(?::([0-5]\d))?$/.exec(state.profile.target||'');const h=t?+t[1]:3,m=t?+t[2]:0,sec=t?+(t[3]||0):0;
 openModal('Kalkulator pace','<form id="paceform"><p class="intro">Hitung pace rata-rata dari jarak dan waktu finis.</p>'+field('Jarak (km)','pdist','number',km,'min="0.001" max="1000" step="any" inputmode="decimal" required')+'<div class="formgrid pace-time-grid">'+field('Jam','phour','number',h,'min="0" max="100" step="1" required')+field('Menit','pmin','number',m,'min="0" max="59" step="1" required')+field('Detik','psec','number',sec,'min="0" max="59" step="1" required')+'</div><div class="metric"><div class="label">Pace rata-rata target</div><div class="value" id="paceresult">'+pace(km,h*60+m+sec/60)+' <span class="unit">/km</span></div></div><p class="note">Ini kalkulasi matematika untuk target waktu, bukan rekomendasi intensitas latihan.</p><div class="sheet-actions"><button class="btn primary" type="submit">Hitung pace</button></div></form>')
}

function blankWeek(){return Array.from({length:7},()=>({type:'Istirahat',km:0,notes:''}))}
// PacePlan v1.1 — new-runner setup and conservative editable planning templates.
const GOALS={'5K':[5,8],'10K':[10,10],'Half Marathon':[21.1,12],'Marathon':[42.195,20],'Trail Run':[null,12],'Lainnya':[null,12]};
const WEEKDAYS=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const WD_ORDER=[1,2,3,4,5,6,0];
let setupOpen=!state.configured,setupStep=0,draft=null,previewPlan=null;
function freshDraft(existing=false){
 const p=existing?state.profile:{},goal=p.goal||'Half Marathon', days=Array.isArray(p.days)&&p.days.length>=2&&p.days.length<=6&&new Set(p.days).size===p.days.length&&p.days.every(x=>Number.isInteger(x)&&x>=0&&x<=6)?p.days:[2,4,6,0];
 return {name:p.name||'',goal,distance:p.distance||GOALS[goal]?.[0]||21.1,target:existing?p.target||'':'',start:existing?(p.start<today()?today():p.start):today(),
  raceDate:existing?state.race?.date||'':'',raceName:existing?state.race?.name||'':'',selectedRace:existing&&state.race?.eventId?state.race:null,weeks:existing?state.weeks.length:GOALS[goal]?.[1]||12,
  base:existing?p.base:'',long:existing?p.long:'',days:days.slice(),longday:days.includes(p.longday)?p.longday:days.includes(0)?0:days[days.length-1],
  hr:p.hr||'',mode:p.mode||'Easy run',growth:p.growth||'Bertahap',strength:p.strength===true,peakCap:p.peakCap||''}
}
function beginSetup(existing=false){setupOpen=true;setupStep=0;draft=freshDraft(existing);previewPlan=null;closeModal();render();window.scrollTo(0,0)}
function shortGoal(g){return g==='Half Marathon'?'Half Marathon':g}
function setupFieldGroup(title,body){return '<div class="setup-group"><h3>'+title+'</h3>'+body+'</div>'}
function clearSetupDraft(){try{localStorage.removeItem(SETUP_DRAFT_KEY)}catch(e){}}
function saveSetupDraft(){if(!setupOpen||!draft)return;try{localStorage.setItem(SETUP_DRAFT_KEY,JSON.stringify({step:setupStep,draft,theme:state.theme}))}catch(e){}}
function resumeSetupDraft(){
 try{const a=JSON.parse(localStorage.getItem(SETUP_DRAFT_KEY));if(!a||!a.draft||![0,1,2].includes(a.step))return;
 const d=a.draft;if(!Object.prototype.hasOwnProperty.call(GOALS,d.goal)||!['name','target','start','raceDate','raceName'].every(k=>typeof d[k]==='string')||!Array.isArray(d.days)||!d.days.every(x=>Number.isInteger(x)&&x>=0&&x<=6))return;
 let step=a.step;const safeTarget=validLocalDate(d.start)&&Number.isFinite(d.distance)&&d.distance>0&&d.distance<=200&&Number.isInteger(d.weeks)&&d.weeks>=1&&d.weeks<=24&&(!d.raceDate||(validLocalDate(d.raceDate)&&d.raceDate>=d.start));
 if(step>0&&!safeTarget)step=0;
 if(step===2&&(!Number.isFinite(d.base)||!Number.isFinite(d.long)||d.base<0||d.long<0||d.long>d.base||new Set(d.days).size<2||d.days.length>6))step=1;
 const next={...freshDraft(state.configured),...d};
 const plan=step===2?generatePlan(next):null;
 setupOpen=true;setupStep=step;draft=next;previewPlan=plan;if(['light','dark'].includes(a.theme))state.theme=a.theme;
 }catch(e){}
}
function captureSetupForm(e){if(!setupOpen||setupStep>=2||e.target.form?.id!=='setupform')return;try{draftFromForm(e.target.form);saveSetupDraft()}catch(e){}}
function renderSetup(){
 if(!draft)draft=freshDraft(false);
 saveSetupDraft();
 document.body.classList.add('setup-active');document.documentElement.dataset.theme=state.theme;
 const titles=['Tentukan tujuanmu','Ceritakan kebiasaan larimu','Rencana latihanmu sudah siap'];
 const subtitles=['Buat rencana yang sesuai dengan target dan waktu yang kamu punya.','Isi jarak yang sudah biasa kamu lakukan, bukan jarak yang ingin dicapai.','Periksa jadwal contoh yang sudah disusun dari pilihanmu sebelum mengaktifkannya.'];
 let content='';
 if(setupStep===0){
   const goals=Object.keys(GOALS).map(g=>'<label class="goalchoice"><input type="radio" name="goal" value="'+esc(g)+'" '+(draft.goal===g?'checked':'')+'><span><small>'+(GOALS[g][0]===null?'Jarak sendiri':num(GOALS[g][0],3)+' km')+'</small><b>'+esc(g)+'</b></span></label>').join('');
   content='<div class="setup-race-picker"><div class="round-icon">'+ico('flag')+'</div><div><b>'+(draft.selectedRace?esc(draft.selectedRace.name):'Punya target race?')+'</b><p'+(draft.selectedRace?' class="race-filled"':'')+'>'+(draft.selectedRace?'<span class="race-filled-check" role="img" aria-label="Tanggal dan kategori terisi">'+ico('check')+'</span><span>'+esc(draft.selectedRace.category)+' · '+(raceUncertain(draft.selectedRace)?'Acuan: ':'')+fmt(draft.selectedRace.date)+'</span>':'Pilih event dan kategori dari kalender Indonesia.')+'</p>'+(draft.selectedRace?raceStatusBadge(draft.selectedRace):'')+'</div><button type="button" class="btn slim" data-action="setupRaceCatalog">'+(draft.selectedRace?'Ganti':'Pilih')+'</button></div>'+setupFieldGroup('Target jarak','<div class="goal-grid">'+goals+'</div><div id="custom-distance" '+(GOALS[draft.goal]?.[0]===null?'':'hidden')+'>'+field('Jarak target (km)','distance','number',draft.distance,'min="0.1" max="200" step="0.001"')+'</div>')+
   setupFieldGroup('Tujuan & jadwal',(draft.selectedRace&&(raceUncertain(draft.selectedRace)||raceCategoryUncertain(draft.selectedRace))?'<div class="race-alert"><b>Target sementara</b><p>Jadwal atau kategori belum final. Tanggal race di bawah dapat disesuaikan setelah pengumuman resmi.</p></div>':'')+field('Nama / panggilan (opsional)','name','text',draft.name,'maxlength="80" placeholder="Nama kamu"')+
   field('Target waktu (opsional)','target','text',draft.target,'placeholder="Mis. 02:30 atau finish nyaman" maxlength="80"')+
   '<div class="formgrid">'+field('Tanggal mulai','start','date',draft.start,'required')+field('Durasi rencana (minggu)','weeks','number',draft.weeks,'required min="'+(draft.raceDate?1:4)+'" max="24" step="1"')+'</div>'+
   field('Tanggal race (opsional)','raceDate','date',draft.raceDate)+field('Nama event (opsional)','raceName','text',draft.raceName,'maxlength="100" placeholder="Nama race"')+(draft.selectedRace?'<button class="btn slim text-btn remove-race" type="button" data-action="setupRemoveRace">Hapus pilihan race</button>':''));
 }else if(setupStep===1){
   const days=WD_ORDER.map(n=>'<label class="daychoice"><input type="checkbox" name="days" value="'+n+'" '+(draft.days.includes(n)?'checked':'')+'><span>'+WEEKDAYS[n].slice(0,3)+'</span></label>').join('');
   const longOpts=WD_ORDER.filter(n=>draft.days.includes(n)).map(n=>'<option value="'+n+'" '+(n===draft.longday?'selected':'')+'>'+WEEKDAYS[n]+'</option>').join('');
   content=setupFieldGroup('Kondisi awal','<div class="formgrid">'+field('Jarak rutin (km/minggu)','base','number',draft.base,'required min="0" max="300" step="0.1" placeholder="0 jika belum rutin"')+field('Long run nyaman (km)','long','number',draft.long,'required min="0" max="100" step="0.1" placeholder="0 jika belum pernah"')+'</div><p class="hint">Gunakan angka yang sudah biasa dan nyaman dilakukan belakangan ini.</p>')+
   setupFieldGroup('Hari latihan (pilih 2–6)','<div class="day-choices">'+days+'</div><div class="field" style="margin-top:12px"><label for="longday">Hari long run</label><select name="longday" id="longday">'+longOpts+'</select></div>'+
   '<label class="checkline"><input name="strength" type="checkbox" '+(draft.strength?'checked':'')+'><span>Tambahkan sesi strength training ringan (opsional)</span></label>')+
   setupFieldGroup('Preferensi latihan','<div class="formgrid">'+select('Jenis utama','mode',['Easy run','MAF / aerobik'],draft.mode)+select('Volume latihan','growth',['Bertahap','Tetap'],draft.growth)+'</div>'+
   field('Batas volume mingguan pilihanmu (km, opsional)','peakCap','number',draft.peakCap,'min="0" max="300" step="0.1" placeholder="Kosongkan untuk batas otomatis"')+
   field('Target HR milikmu (bpm, opsional)','hr','number',draft.hr,'min="1" max="300" step="1" placeholder="Isi jika sudah punya patokan"')+
   '<p class="hint">Patokan HR digunakan untuk membandingkan hasil latihan. Kamu dapat mengatur zona HR di Pengaturan setelah rencana dibuat; hasilnya bukan penilaian medis.</p>');
 }else{
   const z=previewPlan||generatePlan(draft), w=z.weeks[0],peak=Math.max(...z.weeks.map(sumWeek)), maxLong=Math.max(...z.weeks.flat().filter(s=>s.type==='Long run').map(s=>s.km),0);
   content='<div class="card hero setup-preview"><div class="eyebrow">'+esc(draft.goal)+' · '+draft.weeks+' minggu</div><h2>'+esc(draft.target||'Finish sesuai kemampuan')+'</h2><p>Mulai '+fmt(draft.start,{day:'numeric',month:'long',year:'numeric'})+' · '+draft.days.length+' hari per minggu</p><div class="hero-bottom"><span class="pill">Contoh jadwal · bisa diedit</span></div></div>'+
   '<div class="metrics">'+metric('Minggu awal',num(sumWeek(w)),'km')+metric('Volume puncak',num(peak),'km')+metric('Long run puncak',num(maxLong),'km')+'</div>'+
   (z.warnings.length?'<div class="setup-warning"><div class="warning-head">'+ico('alert')+'<h3>Perhatikan kesiapan</h3></div><ul>'+z.warnings.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><div class="warning-actions"><button type="button" class="btn slim" data-action="setupEditTarget">Ubah target</button><button type="button" class="btn slim" data-action="setupback">Ubah kondisi awal</button></div></div>':'')+
   '<div class="setup-group"><h3>Minggu pertama</h3><div class="card flat">'+w.map((s,d)=>'<div class="workout preview-row"><div class="daybox">'+fmt(dayAdd(draft.start,d),{weekday:'short'})+'<b>'+dateObj(dayAdd(draft.start,d)).getDate()+'</b></div><div><div class="session-title">'+esc(s.type)+'</div><div class="session-sub">'+esc(s.notes||'Hari pemulihan')+'</div></div><div class="distance">'+(s.type==='Race'?'Agenda':s.km?num(s.km)+' km':'—')+'</div></div>').join('')+'</div></div>'+
   (draft.selectedRace&&(raceUncertain(draft.selectedRace)||raceCategoryUncertain(draft.selectedRace))?'<div class="race-alert"><b>Rencana berdasarkan race sementara</b><p>Perbarui dan susun ulang rencana bila jadwal resmi berubah.</p></div>':'')+
   '<p class="note">Ini rencana awal yang dibuat dari pilihanmu, bukan jaminan mencapai waktu finis. Sesuaikan berdasarkan pemulihan; jangan mengejar target saat sakit atau cedera.</p>'+
   (state.configured?'<p class="note">Rencana aktif sebelumnya akan disimpan ke Arsip, termasuk catatan latihannya.</p>':'');
 }
 $('#main').innerHTML='<div class="setup-shell"><div class="setup-brand"><div class="brand"><span class="logo" aria-hidden="true"></span>PacePlan</div><div class="actions"><button class="btn iconbtn" data-action="setuptheme" aria-label="Ganti tema">'+ico(state.theme==='dark'?'sun':'moon')+'</button>'+(state.configured?'<button class="btn" data-action="cancelsetup">Batal</button>':'')+'</div></div><div class="setup-steps">'+[0,1,2].map(i=>'<span class="'+(i<=setupStep?'on':'')+'"></span>').join('')+'</div><span class="step-number">Langkah '+(setupStep+1)+' dari 3</span><h1>'+titles[setupStep]+'</h1><p class="setup-intro">'+subtitles[setupStep]+'</p>'+(setupStep===0?iosInstallMarkup():'')+(recoveryRaw&&setupStep===0?'<div class="setup-warning"><h3>Data lama perlu dipulihkan</h3><p>Data yang tidak dapat dibaca disimpan sebagai salinan pemulihan. Unduh dahulu sebelum membuat rencana baru.</p><button class="btn" data-action="exportRecovery">Unduh data pemulihan</button></div>':'')+updateBannerMarkup()+'<form id="setupform">'+content+'<div class="setup-footer">'+(setupStep>0?'<button type="button" class="btn" data-action="setupback">Kembali</button>':'')+'<button type="submit" class="btn primary">'+(setupStep===2?'Aktifkan rencana':'Lanjutkan')+'</button></div><p class="setup-error" id="setupError" role="alert"></p></form>'+
 (!state.configured&&setupStep===0?'<div class="setup-restore"><p>Sudah punya cadangan PacePlan?</p><button class="btn" data-action="import">Impor data</button><input type="file" id="backupInput" accept=".json,application/json" hidden style="display:none"></div>':'')+'</div>';
}
function draftFromForm(form){
 const f=new FormData(form),x=Object.fromEntries(f);
 if(setupStep===0){
  const chosen=draft.selectedRace&&draft.selectedRace.name===x.raceName.trim()&&draft.selectedRace.distance===x.goal&&(GOALS[x.goal]?.[0]!=null||Math.abs(+x.distance-draft.selectedRace.km)<0.000001)?draft.selectedRace:null;
  const chosenDate=x.raceDate||chosen?.date||'';
  draft={...draft,name:x.name.trim(),goal:x.goal,distance:chosen?.km??GOALS[x.goal]?.[0]??+x.distance,target:x.target.trim(),start:x.start,weeks:+x.weeks,raceDate:chosenDate,raceName:x.raceName.trim(),selectedRace:chosen&&chosenDate?{...chosen,date:chosenDate,dateEstimated:!!chosen.dateEstimated||chosen.date!==chosenDate}:null};
 }else if(setupStep===1){
  const days=f.getAll('days').map(Number);draft={...draft,base:x.base===''?'':+x.base,long:x.long===''?'':+x.long,days,longday:+x.longday,mode:x.mode,growth:x.growth,strength:x.strength==='on',peakCap:x.peakCap===''?'':+x.peakCap,hr:x.hr===''?'':+x.hr};
 }
}
function setupError(m){const el=$('#setupError');if(el)el.textContent=m}
function sumWeek(w){return Math.round(w.reduce((s,d)=>s+Number(d.km||0),0)*10)/10}
function generatePlan(d){
 const warnings=[],weeks=[],n=d.weeks,base=Number(d.base)||0,currentLong=Number(d.long)||0,cap=d.peakCap===''?base*(d.distance<=5?1.15:d.distance<=10?1.25:1.4):Math.max(base,Number(d.peakCap)||0),days=d.days.slice(),longday=days.includes(d.longday)?d.longday:days.at(-1),startDay=dateObj(d.start).getDay(),step=d.growth==='Tetap'?0:.05;
 const raceOffset=d.raceDate?diff(d.raceDate,d.start):-1,raceWeek=raceOffset>=0&&raceOffset<n*7?Math.floor(raceOffset/7):-1;
 const shortPrep=raceWeek>=0&&raceOffset<28,endWeek=raceWeek>=0?raceWeek:n-1;
 let built=0;
 for(let i=0;i<n;i++){
   const recovery=i>0&&i%4===3, closing=(raceWeek>=0||endWeek>=3)&&i>=Math.max(0,endWeek-1);
   const light=closing?(i>=endWeek?.7:.85):recovery?.82:1;
   const grow=shortPrep?1:Math.pow(1+step,built),total=Math.max(0,Math.round(Math.min(cap,base*grow)*light*10));
   const week=Array.from({length:7},()=>({type:'Istirahat',km:0,notes:''}));
   const offsets=days.map(k=>(k-startDay+7)%7).sort((a,b)=>a-b),li=(longday-startDay+7)%7;
   if(base===0){
     for(const j of offsets)week[j]={type:d.mode,km:0,notes:'Jalan atau lari-jalan ringan dengan durasi nyaman; tidak perlu mengejar jarak.'};
   }else if(total>0){
     let long=Math.min(Math.round(currentLong*grow*light*10),Math.floor(total*(d.distance<=5?.38:d.distance<=10?.42:.5)));
     if(currentLong===0)long=Math.floor(total/offsets.length);
     long=Math.max(0,long);
     const others=offsets.filter(j=>j!==li),rest=total-long,share=Math.floor(rest/others.length),extra=rest%others.length;
     week[li]={type:'Long run',km:long/10,notes:'Jarak contoh; lari santai sesuai kemampuan.'};
     others.forEach((j,k)=>{week[j]={type:d.mode,km:(share+(k<extra?1:0))/10,notes:recovery||closing?'Minggu lebih ringan; utamakan pemulihan.':d.mode==='MAF / aerobik'?'Lari aerobik nyaman; ikuti patokan HR pribadimu jika sudah ditetapkan.':'Lari ringan pada usaha yang terasa nyaman.'}});
   }
   if(d.strength&&days.length<=5&&!closing){
     const rest=week.findIndex((s,j)=>s.type==='Istirahat'&&j!==(li+6)%7);
     if(rest>=0)week[rest]={type:'Strength',km:0,notes:'Opsional: latihan kekuatan ringan dengan gerakan yang sudah dikenal, mis. squat, glute bridge, calf raise, atau core. Lewati jika perlu istirahat.'};
   }
   if(raceWeek>=0&&i===raceWeek){
     const rd=raceOffset%7;
     for(let j=0;j<rd;j++){
       if(j>=rd-2||week[j].type==='Long run'||week[j].type==='Mobilitas'||week[j].type==='Strength')week[j]={type:'Istirahat',km:0,notes:'Utamakan pemulihan sebelum race.'};
       else if(week[j].type!=='Istirahat')week[j]={...week[j],notes:'Sesi ringan opsional; lewati bila belum pulih.'};
     }
     for(let j=rd+1;j<7;j++)week[j]={type:'Istirahat',km:0,notes:'Pemulihan setelah agenda race.'};
     week[rd]={type:'Race',km:0,notes:(d.raceName||d.goal)+' · '+num(d.distance,3)+' km. Agenda, bukan kewajiban berlari atau target volume.'};
   }
   if(raceWeek>=0&&i>raceWeek)for(let j=0;j<7;j++)week[j]={type:'Istirahat',km:0,notes:'Pilih kembali latihan berdasarkan pemulihan setelah race.'};
   weeks.push(week);if(!recovery&&!closing)built++;
 }
 const peakLong=Math.max(0,...weeks.flat().filter(s=>s.type==='Long run').map(s=>s.km));
 if(shortPrep)warnings.push((raceOffset===0?'Race pada hari mulai.':'Waktu sebelum race: '+raceOffset+' hari.')+' Jadwal dibuat ringan tanpa mengejar peningkatan jarak. Race hanya agenda, bukan penilaian kesiapan.');
 if(base===0)warnings.push('Belum ada jarak rutin. Mulai tanpa target kilometer; bangun kebiasaan terlebih dahulu.');
 const referenceLong=shortPrep?currentLong:Math.max(currentLong,peakLong);
 if(d.distance>0&&base>0&&d.distance>referenceLong*1.7)warnings.push('Target '+num(d.distance,3)+' km · long run '+(shortPrep?'nyaman':'acuan')+' '+num(referenceLong)+' km. Pertimbangkan kategori atau tanggal lain; jangan memaksakan finis.');
 if(d.raceDate&&raceOffset>=n*7)warnings.push('Race berada di luar durasi rencana. Ubah tanggal mulai atau jumlah minggu agar race tercatat dalam jadwal.');
 if(raceWeek>=0&&n>raceWeek+1)warnings.push('Minggu setelah race diisi pemulihan. Sesuaikan lagi sesuai kondisi.');
 if(days.length>=5)warnings.push('Hari latihan cukup banyak. Sisakan waktu pemulihan dan kurangi sesi jika belum pulih.');
 if(d.strength&&!weeks.some(w=>w.some(x=>x.type==='Strength')))warnings.push('Strength tidak ditambahkan pada rencana ini agar hari pemulihan tetap tersedia. Kamu bisa mengubah hari latihan atau membuat jadwal lain.');
 return {weeks,warnings}
}
function setupSubmit(form){
 if(setupStep<2)draftFromForm(form);
 if(setupStep===0){
   if(!draft.goal||!Number.isFinite(draft.distance)||draft.distance<=0||draft.distance>200)return setupError('Masukkan jarak target yang valid.');
   if(!draft.start||draft.weeks<(draft.raceDate?1:4)||draft.weeks>24||!Number.isInteger(draft.weeks))return setupError('Isi tanggal mulai dan durasi '+(draft.raceDate?'1–24':'4–24')+' minggu.');
   if(draft.raceDate&&draft.raceDate<draft.start)return setupError('Tanggal race tidak boleh sebelum tanggal mulai.');
   setupStep=1;
 }else if(setupStep===1){
   if(draft.base===''||draft.long===''||draft.base<0||draft.long<0||draft.long>draft.base)return setupError('Isi jarak rutin dan long run nyaman. Long run tidak boleh lebih besar dari jarak mingguan.');
   if(draft.days.length<2||draft.days.length>6)return setupError('Pilih 2 sampai 6 hari latihan.');
   if(!draft.days.includes(draft.longday))draft.longday=draft.days.at(-1);
   if(draft.peakCap!==''&&draft.peakCap<draft.base)return setupError('Batas volume mingguan harus setidaknya sama dengan jarak rutin, atau kosongkan.');
   previewPlan=generatePlan(draft);setupStep=2;
 }else{
   const old=state;const archives=Array.isArray(old.archives)?old.archives.slice():[];
   if(old.configured)archives.unshift({profile:old.profile,weeks:old.weeks,race:old.race,logs:old.logs,theme:old.theme,archivedAt:localISO(),configured:true});
   const p={name:draft.name,goal:draft.goal,distance:draft.distance,target:draft.target||'Finish nyaman',start:draft.start,base:+draft.base,long:+draft.long,hr:draft.hr,days:draft.days.slice(),longday:draft.longday,mode:draft.mode,growth:draft.growth,strength:draft.strength,peakCap:draft.peakCap};
   state={hrZoneConfig:copyHRZoneConfig(old.hrZoneConfig),trainingNotificationsEnabled:old.trainingNotificationsEnabled!==false,autoReminderPermissionRequested:old.autoReminderPermissionRequested,updateRepo:old.updateRepo,profile:p,weeks:previewPlan.weeks,race:draft.raceDate?{...(draft.selectedRace||{}),name:draft.raceName||draft.goal+' target',distance:draft.goal,date:draft.raceDate,time:p.target}:null,logs:{},theme:old.theme,configured:true,archives};
   clearSetupDraft();setupOpen=false;draft=null;previewPlan=null;week=weekCurrent();persist();nav('home');toast('Rencana latihan berhasil dibuat');return;
 }
 render();window.scrollTo({top:0,behavior:'instant'});
}
function setupBack(){if(setupStep<=0)return;if(setupStep===1)draftFromForm($('#setupform'));setupStep--;render();window.scrollTo(0,0)}
function archiveModal(){
 const list=Array.isArray(state.archives)?state.archives:[];
 openModal('Arsip rencana',list.length?'<div>'+list.map((a,i)=>{const km=logStats(Object.values(a.logs||{})).km;return '<div class="listrow"><div><h3>'+esc(a.profile.goal)+'</h3><p>'+fmt(a.profile.start)+' · '+a.weeks.length+' minggu · '+num(km)+' km dicatat</p><p>'+esc(a.profile.target)+'</p></div><button class="btn slim" data-action="archivedetail" data-i="'+i+'">Lihat</button></div>'}).join('')+'</div>':'<div class="empty"><h3>Belum ada arsip</h3><p>Rencana aktif disimpan di sini ketika kamu membuat rencana baru.</p></div>');
}
function archiveDetail(i){
 const a=state.archives?.[i];if(!a)return;
 const logs=Object.entries(a.logs||{}).map(([k,l])=>{const [w,d]=k.split('-').map(Number);return {...l,date:dayAdd(a.profile.start,w*7+d)}}).sort((a,b)=>b.date.localeCompare(a.date));
 const km=logStats(logs).km;
 openModal('Arsip '+a.profile.goal,'<div class="card"><div class="eyebrow">Rencana lama</div><h2>'+esc(a.profile.target)+'</h2><p>'+fmt(a.profile.start,{day:'numeric',month:'long',year:'numeric'})+' · '+a.weeks.length+' minggu</p><div class="metrics" style="grid-template-columns:1fr 1fr">'+metric('Jarak aktual',num(km),'km')+metric('Catatan',logs.length,'sesi')+'</div></div><div class="sheet-actions"><button class="btn" data-action="archives">Kembali</button><button class="btn primary" data-action="restorearchive" data-i="'+i+'">Aktifkan kembali</button></div><h3 style="margin:18px 0 10px">Riwayat</h3>'+(logs.length?logs.map(l=>'<div class="listrow"><div><b>'+esc(l.type)+'</b><p>'+fmt(l.date)+' · '+esc(l.status)+' · '+(l.hr?l.hr+' bpm':'—')+'</p></div><b>'+num(l.km)+' km</b></div>').join(''):'<p>Belum ada catatan.</p>'));
}
function restoreArchive(i){
 const a=state.archives?.[i];if(!a||!confirm('Aktifkan rencana lama ini? Rencana aktif saat ini akan masuk arsip.'))return;
 const remaining=state.archives.filter((_,n)=>n!==i);
 remaining.unshift({profile:state.profile,weeks:state.weeks,race:state.race,logs:state.logs,theme:state.theme,archivedAt:localISO(),configured:true});
 state={...a,hrZoneConfig:copyHRZoneConfig(state.hrZoneConfig),trainingNotificationsEnabled:state.trainingNotificationsEnabled!==false,autoReminderPermissionRequested:state.autoReminderPermissionRequested,updateRepo:state.updateRepo,theme:state.theme,configured:true,archives:remaining};week=weekCurrent();persist();closeModal();nav('home');toast('Rencana arsip diaktifkan')
}
window.paceBack=function(){
 if($('#modal').innerHTML)closeModal();
 else if(setupOpen){if(setupStep>0)setupBack();else if(state.configured){clearSetupDraft();setupOpen=false;draft=null;render()}else if(window.PacePlanAndroid)window.PacePlanAndroid.exitApp()}
 else if(view!=='home')nav('home');else if(window.PacePlanAndroid)window.PacePlanAndroid.exitApp();
};

// Race calendar. Public event facts are bundled locally; links open the original source.
const CATALOG_KEY='paceplan.races.v1';
const BASE_CATALOG=window.PACE_RACE_DATA||{schema:'paceplan-races-v1',updated:'2026-12-28',events:[]};
let catalog=BASE_CATALOG,fileMode='backup',catalogContext='page',activeRaceId=null,activeCategory=null;
const FILTER_DEFAULT={q:'',province:'',terrain:'',distance:'',month:'',status:''};let raceFilters={...FILTER_DEFAULT};
function validCalendar(v){
 const txt=(x,n)=>typeof x==='string'&&x.length>0&&x.length<=n;
 const date=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!isNaN(dateObj(x))&&localISO(dateObj(x))===x;
 const url=x=>typeof x==='string'&&x.length<=1000&&/^https:\/\/[a-z0-9.-]+(?::443)?(?:[/?#]|$)/i.test(x);
 return !!v&&v.schema==='paceplan-races-v1'&&date(v.updated)&&(v.revision===undefined||(Number.isInteger(v.revision)&&v.revision>=0&&v.revision<=100000))&&Array.isArray(v.events)&&v.events.length>0&&v.events.length<=2000&&new Set(v.events.map(e=>e?.id)).size===v.events.length&&v.events.every(e=>e&&txt(e.id,100)&&/^[a-z0-9-]+$/.test(e.id)&&txt(e.name,180)&&txt(e.city,100)&&txt(e.province,100)&&['Road','Trail','Mixed'].includes(e.terrain)&&date(e.date)&&date(e.end)&&e.end>=e.date&&url(e.source)&&['Penyelenggara','Direktori'].includes(e.sourceType)&&(e.status===undefined||['official','listed','estimated'].includes(e.status))&&(e.lastEdition===undefined||txt(e.lastEdition,100))&&(e.categoriesEstimated===undefined||typeof e.categoriesEstimated==='boolean')&&(typeof e.note==='string'&&e.note.length<=400)&&Array.isArray(e.categories)&&e.categories.length>0&&e.categories.length<=30&&e.categories.every(c=>c&&txt(c.label,60)&&typeof c.km==='number'&&Number.isFinite(c.km)&&c.km>0&&c.km<=200&&date(c.date)&&(c.dateEstimated===undefined||typeof c.dateEstimated==='boolean')&&c.date>=e.date&&c.date<=e.end))
}
function compareCatalog(a,b){return a.updated.localeCompare(b.updated)||((a.revision||0)-(b.revision||0))}
function upgradedCatalog(cached){const fresh=compareCatalog(cached,BASE_CATALOG)>=0?cached:BASE_CATALOG,old=fresh===cached?BASE_CATALOG:cached,ids=new Set(fresh.events.map(e=>e.id));return {...fresh,events:[...fresh.events,...old.events.filter(e=>!ids.has(e.id))]}}
try{const cached=JSON.parse(localStorage.getItem(CATALOG_KEY));if(validCalendar(cached)){catalog=upgradedCatalog(cached);localStorage.setItem(CATALOG_KEY,JSON.stringify(catalog))}}catch{}
function eventStatus(e){return ['official','listed','estimated'].includes(e?.status)?e.status:e?.sourceType==='Penyelenggara'?'official':e?.sourceType==='Direktori'?'listed':'manual'}
const RACE_STATUS={official:'Resmi 2027',listed:'Info kalender publik',estimated:'Perkiraan 2027',manual:'Tanggal manual'};
function raceStatusBadge(e){const status=eventStatus(e);return '<span class="race-status '+status+'">'+(e?.dateEstimated&&status!=='estimated'?'Tanggal acuan':RACE_STATUS[status])+'</span>'}
function raceUncertain(e,c){return eventStatus(e)==='estimated'||!!(e?.dateEstimated||c?.dateEstimated)}
function raceCategoryUncertain(e){return eventStatus(e)==='estimated'||!!e?.categoriesEstimated}
function categoryDateText(e,c){return (raceUncertain(e,c)?'Acuan: ':'')+fmt(c.date,{weekday:'short',day:'numeric',month:'short'})}
function raceBasis(e){return e.lastEdition?'<div class="race-basis">Edisi 2026: '+esc(e.lastEdition.replace(/2026-(\d\d)-(\d\d)/g,(_,m,d)=>d+'/'+m+'/2026'))+'</div>':''}
function raceCaution(e,c){if(eventStatus(e)==='estimated')return '<div class="race-alert"><b>Belum ada tanggal resmi 2027 yang terverifikasi</b><p>Tanggal acuan diproyeksikan dari edisi 2026 (pekan setara, atau pertengahan bulan bila hanya bulan diketahui). Kategori meniru edisi sebelumnya. Gunakan untuk latihan sementara, bukan untuk pemesanan tiket atau perjalanan.</p>'+raceBasis(e)+'</div>';if(raceUncertain(e,c)||raceCategoryUncertain(e))return '<div class="race-alert"><b>Detail masih perlu dikonfirmasi</b><p>'+(raceUncertain(e,c)?'Tanggal kategori ini hanya acuan; tanggal start belum dikonfirmasi. ':'')+(raceCategoryUncertain(e)?'Kategori mengikuti edisi sebelumnya. ':'')+'Periksa kanal resmi sebelum mengunci target.</p>'+raceBasis(e)+'</div>';if(eventStatus(e)==='listed')return '<div class="race-info">Jadwal tercantum pada kalender publik, direktori atau asosiasi. Belum kami verifikasi langsung ke penyelenggara.</div>';return ''}

function availableCategories(e){return e.categories.filter(c=>c.date>=today())}
function distMatches(km,filter){
 if(!filter)return true;
 if(filter==='5')return Math.abs(km-5)<.15;
 if(filter==='10')return Math.abs(km-10)<.15;
 if(filter==='21')return km>=20.5&&km<=21.2;
 if(filter==='42')return km>=41.8&&km<=42.3;
 if(filter==='ultra')return km>42.3;
 if(filter==='other')return !['5','10','21','42','ultra'].some(f=>distMatches(km,f));
 return true;
}
function raceGoal(e,c){
 if(e.terrain!=='Road')return 'Trail Run';
 if(distMatches(c.km,'5'))return '5K';if(distMatches(c.km,'10'))return '10K';if(distMatches(c.km,'21'))return 'Half Marathon';if(distMatches(c.km,'42'))return 'Marathon';return 'Lainnya';
}
function currentEvents(){
 const q=raceFilters.q.trim().toLocaleLowerCase('id-ID');
 return catalog.events.filter(e=>{
   const cats=availableCategories(e);
   return cats.some(c=>distMatches(c.km,raceFilters.distance)&&(!raceFilters.month||c.date.startsWith(raceFilters.month)))&&(!raceFilters.province||e.province===raceFilters.province)&&(!raceFilters.terrain||e.terrain===raceFilters.terrain)&&(!raceFilters.status||eventStatus(e)===raceFilters.status)&&(!q||(e.name+' '+e.city+' '+e.province).toLocaleLowerCase('id-ID').includes(q));
 }).sort((a,b)=>availableCategories(a).filter(c=>distMatches(c.km,raceFilters.distance)&&(!raceFilters.month||c.date.startsWith(raceFilters.month))).map(c=>c.date).sort()[0].localeCompare(availableCategories(b).filter(c=>distMatches(c.km,raceFilters.distance)&&(!raceFilters.month||c.date.startsWith(raceFilters.month))).map(c=>c.date).sort()[0])||a.name.localeCompare(b.name,'id'))
}
function eDates(e){if(eventStatus(e)==='estimated')return 'Perkiraan: '+fmt(e.date,{month:'long',year:'numeric'});return e.date===e.end?fmt(e.date,{day:'numeric',month:'long',year:'numeric'}):fmt(e.date)+' – '+fmt(e.end,{day:'numeric',month:'long',year:'numeric'})}
function catLabel(c){return c.label+' · '+num(c.km,4)+' km'}
function raceSourceLink(e){return '<button class="btn slim" data-action="raceSource" data-id="'+esc(e.id)+'">'+(eventStatus(e)==='estimated'?'Sumber edisi 2026':e.sourceType==='Penyelenggara'?'Situs penyelenggara':'Sumber jadwal')+'</button>'}
function filterSelect(label,id,choices,value){
 return '<div class="race-filter"><label for="'+id+'">'+label+'</label><select id="'+id+'" data-filter="'+id.slice(5)+'">'+choices.map(([v,t])=>'<option value="'+esc(v)+'" '+(v===value?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></div>'
}
const QUICK_DISTANCES=[['','Semua'],['5','5K'],['10','10K'],['21','21K'],['42','42K'],['ultra','Ultra'],['other','Lainnya']];
function quickDistanceMarkup(){return '<div class="quick-filters" aria-label="Filter kategori">'+QUICK_DISTANCES.map(([v,t])=>'<button type="button" class="filter-chip '+(raceFilters.distance===v?'selected':'')+'" data-action="raceQuickDistance" data-value="'+v+'" aria-pressed="'+(raceFilters.distance===v)+'">'+t+'</button>').join('')+'</div>'}
function quickStatusMarkup(official,listed,estimated){return '<div class="catalog-statuses">'+[['official',official,'Resmi'],['listed',listed,'Publik'],['estimated',estimated,'Perkiraan']].map(([v,n,t])=>'<button type="button" class="status-filter '+v+' '+(raceFilters.status===v?'selected':'')+'" data-action="raceQuickStatus" data-value="'+v+'" aria-pressed="'+(raceFilters.status===v)+'"><strong>'+n+'</strong><span>'+t+'</span></button>').join('')+'</div>'}
function catalogMarkup(){
 const upcoming=catalog.events.filter(e=>availableCategories(e).length),provs=[...new Set(upcoming.map(e=>e.province))].sort((a,b)=>a.localeCompare(b,'id'));
 const months=[...new Set(upcoming.flatMap(e=>availableCategories(e).map(c=>c.date.slice(0,7))))].sort(),official=upcoming.filter(e=>eventStatus(e)==='official').length,listed=upcoming.filter(e=>eventStatus(e)==='listed').length,estimated=upcoming.filter(e=>eventStatus(e)==='estimated').length;
 return '<div class="race-catalogue"><div class="card catalog-hero"><div class="catalog-hero-top"><div><div class="catalog-count"><strong>'+upcoming.length+'</strong> race</div><h2>'+provs.length+' provinsi di Indonesia</h2><p>Data '+fmt(catalog.updated,{day:'numeric',month:'short',year:'numeric'})+'</p></div><div class="catalog-hero-icon">'+ico('flag')+'</div></div>'+quickStatusMarkup(official,listed,estimated)+'</div>'+
 '<div class="race-info compact-info"><b>Perkiraan</b> menggunakan edisi 2026. Cek jadwal resmi sebelum mendaftar.</div>'+
 '<div class="card filter-card"><label class="search-field" for="race-search">'+ico('search')+'<input id="race-search" aria-label="Cari race atau kota" type="search" data-filter="q" placeholder="Cari race, kota, provinsi..." value="'+esc(raceFilters.q)+'"></label><div id="race-quick">'+quickDistanceMarkup()+'</div>'+
 '<details class="advanced-filters" '+(raceFilters.province||raceFilters.terrain||raceFilters.month||raceFilters.status?'open':'')+'><summary>'+ico('tune')+' Filter lanjutan <span>Provinsi, bulan, jenis, status</span></summary><div class="race-filter-grid">'+
 filterSelect('Provinsi','race-province',[['','Semua provinsi'],...provs.map(x=>[x,x])],raceFilters.province)+
 filterSelect('Bulan','race-month',[['','Kapan saja'],...months.map(m=>[m,fmt(m+'-01',{month:'long',year:'numeric'})])],raceFilters.month)+
 filterSelect('Jenis','race-terrain',[['','Semua jenis'],['Road','Road'],['Trail','Trail'],['Mixed','Mixed terrain']],raceFilters.terrain)+
 filterSelect('Jarak','race-distance',[['','Semua kategori'],['5','5K'],['10','10K'],['21','21K / Half Marathon'],['42','42K / Marathon'],['ultra','Ultra (>42K)'],['other','Jarak lainnya']],raceFilters.distance)+
 filterSelect('Status jadwal','race-status',[['','Semua status'],['official','Resmi 2027'],['listed','Kalender publik / AIMS'],['estimated','Perkiraan 2027 (edisi 2026)']],raceFilters.status)+'</div></details><div class="filter-foot"><b id="race-count"></b><button class="btn slim text-btn" data-action="clearRaceFilter">Reset filter</button></div></div>'+
 '<div id="race-results"></div><div class="card catalog-more"><h3>Race belum ada?</h3><p class="muted">Cek kalender online, impor pembaruan, atau tambahkan race manual.</p><div class="sheet-actions"><button class="btn" data-action="calendarOnline">Kalender online</button><button class="btn" data-action="calendarImport">Impor katalog</button>'+(catalogContext==='page'?'<button class="btn" data-action="race">Tambah manual</button>':'')+'</div><input id="calendarInput" type="file" accept=".json,application/json" hidden><p class="note">Jadwal, kategori dan pendaftaran dapat berubah. Periksa sumber penyelenggara.</p></div></div>'
}
function updateQuickFilters(){
 const quick=$('#race-quick');if(quick)quick.innerHTML=quickDistanceMarkup();
 document.querySelectorAll('[data-action="raceQuickStatus"]').forEach(b=>{const active=b.dataset.value===raceFilters.status;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))})
}
function setQuickFilter(key,value){raceFilters[key]=value;const el=$('#race-'+key);if(el)el.value=value;catalogList()}
function catalogList(){
 const list=currentEvents(),results=$('#race-results'),count=$('#race-count');if(!results)return;if(count)count.textContent=list.length+' event ditemukan';updateQuickFilters();
 let lastMonth='';
 results.innerHTML=list.length?list.map(e=>{
 const cats=availableCategories(e).filter(c=>distMatches(c.km,raceFilters.distance)&&(!raceFilters.month||c.date.startsWith(raceFilters.month))),start=cats.map(c=>c.date).sort()[0],day=fmt(start,{day:'numeric'}),month=fmt(start,{month:'short'}),uncertain=cats.some(c=>raceUncertain(e,c)),key=start.slice(0,7);
 let header='';if(lastMonth!==key){lastMonth=key;header='<div class="month-heading"><h3>'+fmt(start,{month:'long',year:'numeric'})+'</h3><span></span></div>'}
 return header+'<button class="race-event-card '+(eventStatus(e)==='estimated'?'estimate-card':'')+'" data-action="raceDetails" data-id="'+esc(e.id)+'"><div class="race-date-tile '+(uncertain?'tentative':'')+'"><strong>'+(uncertain?'~'+day:day)+'</strong><span>'+month+'</span></div><div class="race-event-main"><div class="race-event-tags"><span class="terrain-pill '+e.terrain.toLowerCase()+'">'+esc(e.terrain)+'</span>'+raceStatusBadge(e)+'</div><h3>'+esc(e.name)+'</h3><p>'+ico('location')+esc(e.city)+' · '+esc(e.province)+'</p><div class="category-chips">'+cats.map(c=>'<span>'+esc(c.label)+'</span>').join('')+'</div><div class="race-event-bottom"><span>'+ico('clock')+(uncertain?'Tanggal acuan sementara':diff(start,today())+' hari lagi')+'</span><b>Pilih '+ico('right')+'</b></div></div></button>';
 }).join(''):'<div class="card empty"><div class="round-icon">'+ico('flag')+'</div><h3>Belum ada race yang cocok</h3><p>Coba hapus filter atau cek kalender online.</p></div>'
}

function races(){catalogContext='page';return catalogMarkup()}
function openCatalog(ctx='setup'){
 catalogContext=ctx;activeRaceId=null;activeCategory=null;
 if(ctx==='setup'){if(setupOpen&&setupStep===0&&$('#setupform'))draftFromForm($('#setupform'));openModal('Kalender Race Indonesia',catalogMarkup(),false);catalogList()}
 else{closeModal();nav('races')}
}
function findEvent(id){return catalog.events.find(x=>x.id===id)}
function raceDetails(id,category=null){
 const e=findEvent(id);if(!e)return;activeRaceId=e.id;
 const available=availableCategories(e);if(!available.length){toast('Tanggal race ini sudah lewat');return}
 const selected=Number.isInteger(category)&&e.categories[category]?.date>=today()?category:e.categories.indexOf(available.find(c=>distMatches(c.km,raceFilters.distance)&&(!raceFilters.month||c.date.startsWith(raceFilters.month)))||available[0]);activeCategory=selected;const c=e.categories[selected];
 openModal(e.name,'<div class="race-detail-meta race-detail-hero"><span class="terrain-pill '+e.terrain.toLowerCase()+'">'+esc(e.terrain)+'</span>'+raceStatusBadge(e)+'<p>'+esc(e.city)+' · '+esc(e.province)+'</p><p>'+eDates(e)+'</p></div>'+raceCaution(e,c)+'<div class="section-head" style="margin-top:18px"><h2>Pilih kategori</h2></div><div class="race-category-grid">'+e.categories.map((x,i)=>'<button class="race-category '+(selected===i?'selected':'')+'" data-action="raceCategory" data-c="'+i+'" '+(x.date<today()?'disabled':'')+'><b>'+esc(x.label)+'</b><strong>'+num(x.km,4)+' km</strong><small>'+categoryDateText(e,x)+'</small></button>').join('')+'</div><div class="card chosen-race"><div><div class="eyebrow">'+(raceUncertain(e,c)?'Tanggal acuan latihan':'Kategori dipilih')+'</div><h3>'+esc(c.label)+'</h3><p>'+fmt(c.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</p></div><div class="countdown-chip"><strong>'+diff(c.date,today())+'</strong><span>'+(raceUncertain(e,c)?'hari ke acuan':'hari lagi')+'</span></div></div><p class="note">'+(e.note?esc(e.note)+' ':'')+'Konfirmasi jadwal, persyaratan peserta, dan ketersediaan tiket di sumber asli. Memilih race di sini bukan pendaftaran.</p><div class="sheet-actions">'+raceSourceLink(e)+'<button class="btn" data-action="catalogBack">Kembali</button></div><div class="sheet-actions race-commit"><button class="btn primary" data-action="useRace">'+(raceUncertain(e,c)?'Pakai tanggal acuan':catalogContext==='setup'?'Gunakan kategori ini':'Buat rencana dari race')+'</button>'+(catalogContext==='page'&&state.configured?'<button class="btn" data-action="saveRaceOnly">Simpan race saja</button>':'')+'</div>',false);
}
function raceMetadata(e,c,goal,target){
 return {name:e.name,distance:goal,date:c.date,time:target||'Finish nyaman',category:c.label,km:c.km,city:e.city,province:e.province,terrain:e.terrain,eventId:e.id,source:e.source,sourceType:e.sourceType,status:eventStatus(e),dateEstimated:raceUncertain(e,c),categoriesEstimated:raceCategoryUncertain(e),lastEdition:e.lastEdition||''}
}
function applyRaceSelection(only=false){
 const e=findEvent(activeRaceId),c=e?.categories[activeCategory];if(!e||!c||c.date<today())return toast('Pilih kategori race yang masih mendatang');
 const goal=raceGoal(e,c);
 if(only){state.race=raceMetadata(e,c,goal,state.profile.target);persist();closeModal();nav('home');toast('Race target disimpan');return}
 if(!setupOpen){draft=freshDraft(state.configured);setupOpen=true;setupStep=0;previewPlan=null}
 const preferred=goal==='Trail Run'?(c.km>42?20:c.km>25?16:12):GOALS[goal][1];
 const daysLeft=diff(c.date,today()),start=daysLeft+1>preferred*7?dayAdd(c.date,1-preferred*7):today();
 draft={...draft,goal,distance:c.km,raceName:e.name,raceDate:c.date,start,weeks:Math.max(1,Math.min(24,Math.ceil((diff(c.date,start)+1)/7))),target:draft.target,selectedRace:raceMetadata(e,c,goal,draft.target)};
 setupStep=0;closeModal();dismissToast();render();window.scrollTo(0,0)
}
function extLink(url){
 if(typeof url!=='string'||!/^https:\/\/[a-z0-9.-]+(?::443)?(?:[/?#]|$)/i.test(url)){toast('Tautan sumber tidak valid');return}
 if(window.PacePlanAndroid&&typeof window.PacePlanAndroid.openLink==='function')window.PacePlanAndroid.openLink(url);
 else window.open(url,'_blank','noopener,noreferrer');
}
function importCatalog(v){
 if(!validCalendar(v)){toast('File katalog tidak valid. Gunakan format PacePlan Race Calendar.');return false}
 if(compareCatalog(v,catalog)<0&&!confirm('Katalog ini lebih lama; data terbaru bawaan tetap diprioritaskan. Lanjutkan?'))return false;
 catalog=upgradedCatalog(v);raceFilters={...FILTER_DEFAULT};
 try{localStorage.setItem(CATALOG_KEY,JSON.stringify(catalog))}catch(e){toast('Tidak dapat menyimpan katalog di perangkat.');return false}
 if(catalogContext==='setup'&&setupOpen)openCatalog('setup');else if(view==='races')render();else{closeModal();nav('races')}
 toast('Katalog diperbarui: '+catalog.events.length+' event');return true;
}
function calendarFile(){fileMode='calendar';if(window.PacePlanAndroid)window.PacePlanAndroid.openBackup();else $('#calendarInput')?.click()}
function showCatalogFromSetup(){openCatalog('setup')}

document.addEventListener('click',e=>{let b=e.target.closest('[data-action],[data-nav]');if(!b){if(e.target.classList.contains('sheet-overlay'))closeModal();return}if(b.dataset.nav){nav(b.dataset.nav,b.dataset.w===undefined?undefined:+b.dataset.w);return}const a=b.dataset.action,w=+b.dataset.w,d=+b.dataset.d;switch(a){case'iosInstall':iosInstallGuide();break;case'iosCopyLink':iosCopyLink();break;case'iosCalendar':iosCalendarModal();break;case'iosCheckUpdate':iosCheckUpdates(true);break;case'iosApplyUpdate':iosApplyUpdate();break;case'progressScope':setProgressScope(b.dataset.value);break;case'historyFilter':setHistoryFilter(b.dataset.value);break;case'setupRaceCatalog':showCatalogFromSetup();break;case'raceDetails':raceDetails(b.dataset.id);break;case'raceCategory':raceDetails(activeRaceId,+b.dataset.c);break;case'useRace':applyRaceSelection(false);break;case'saveRaceOnly':applyRaceSelection(true);break;case'raceSource':{const e=findEvent(b.dataset.id);if(e)extLink(e.source);break}case'activeRaceSource':if(state.race?.source)extLink(state.race.source);break;case'catalogBack':if(catalogContext==='setup')openCatalog('setup');else closeModal();break;case'calendarOnline':extLink('https://runningevent.id/');break;case'calendarImport':calendarFile();break;case'raceQuickDistance':setQuickFilter('distance',b.dataset.value);break;case'raceQuickStatus':setQuickFilter('status',raceFilters.status===b.dataset.value?'':b.dataset.value);break;case'clearRaceFilter':raceFilters={...FILTER_DEFAULT};if(catalogContext==='setup')openCatalog('setup');else render();break;case'newsetup':beginSetup(true);break;case'allowReminder':requestReminder();break;case'toggleReminder':toggleReminder();break;case'checkUpdate':checkUpdate(true);break;case'downloadUpdate':downloadAvailableUpdate();break;case'installUpdate':installDownloadedUpdate();break;case'setupback':setupBack();break;case'setupEditTarget':setupStep=0;previewPlan=null;render();window.scrollTo(0,0);break;case'setupRemoveRace':if(setupOpen&&setupStep===0){draftFromForm($('#setupform'));draft={...draft,selectedRace:null,raceDate:'',raceName:'',weeks:Math.max(4,draft.weeks)};render()}break;case'exportRecovery':if(recoveryRaw)download('paceplan-pemulihan.json',recoveryRaw,'application/json');break;case'cancelsetup':clearSetupDraft();setupOpen=false;draft=null;render();break;case'setuptheme':if(setupStep<2)draftFromForm($('#setupform'));state.theme=state.theme==='dark'?'light':'dark';if(state.configured)persist();render();break;case'archives':archiveModal();break;case'archivedetail':archiveDetail(+b.dataset.i);break;case'restorearchive':restoreArchive(+b.dataset.i);break;case'theme':state.theme=state.theme==='dark'?'light':'dark';persist();render();break;case'quicklog':quicklog();break;case'editweek':editWeek();break;case'pacetool':paceTool();break;case'race':raceModal();break;case'profile':profile();break;case'session':session(w,d);break;case'analysis':openAnalysis(w,d);break;case'importActivity':openActivityImport(w,d);break;case'chooseActivityFile':chooseActivityFile();break;case'hrZones':openHRZones(w,d);break;case'close':closeModal();break;case'prevweek':if(week>0){week--;render()}break;case'nextweek':if(week<state.weeks.length-1){week++;render()}break;case'thisweek':week=weekCurrent();render();break;case'csv':csv();break;case'backup':if(download('paceplan-backup.json',JSON.stringify(state),'application/json'))toast('Cadangan diekspor');break;case'import':fileMode='backup';if(window.PacePlanAndroid)window.PacePlanAndroid.openBackup();else $('#backupInput')?.click();break;case'deleterace':if(confirm('Hapus race ini?')){state.race=null;persist();closeModal();render();toast('Race dihapus')}break;case'deletelog':if(confirm('Hapus catatan latihan ini?')){delete state.logs[w+'-'+d];persist();closeModal();render();toast('Catatan dihapus')}break;case'reset':if(confirm('Reset semua rencana dan seluruh catatan? Ekspor cadangan terlebih dulu jika diperlukan.')){state={...defaults(),hrZoneConfig:copyHRZoneConfig(state.hrZoneConfig),trainingNotificationsEnabled:state.trainingNotificationsEnabled!==false};week=weekCurrent();syncReminders();try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){};beginSetup(false);toast('Data direset')}break;}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.addEventListener('input',e=>{if(e.target.id==='zoneMode'||e.target.id==='zoneMax'||e.target.id?.startsWith('zoneStart')){refreshZoneForm();return}if(e.target.dataset?.filter==='q'){raceFilters.q=e.target.value;catalogList();return}if(['km','minutes'].includes(e.target.id)&&$('#pacepreview'))$('#pacepreview').textContent='Pace: '+pace(+$('#km').value,+$('#minutes').value)+' /km'});
document.addEventListener('submit',e=>{let f=e.target;if(f.id==='iosCalendarForm'){e.preventDefault();iosExportCalendar(Object.fromEntries(new FormData(f)));return}if(f.id==='setupform'){e.preventDefault();setupSubmit(f);return}if(f.id==='hrzoneform'){e.preventDefault();saveHRZones(f,Object.fromEntries(new FormData(f)));return}if(f.id==='activityImportForm'){e.preventDefault();saveImportedActivity(f,Object.fromEntries(new FormData(f)));return}if(!['sessionform','profileform','raceform','quickform','weekform','paceform'].includes(f.id))return;e.preventDefault();let x=Object.fromEntries(new FormData(f));if(f.id==='quickform'){const offset=diff(x.date,state.profile.start);if(offset<0||offset>=state.weeks.length*7){toast('Pilih tanggal dalam rencana.');return}closeModal();session(Math.floor(offset/7),offset%7);return}if(f.id==='paceform'){const km=+x.pdist,h=+x.phour,m=+x.pmin,sec=+(x.psec||0),total=h*3600+m*60+sec;if(!(km>0&&km<=1000&&Number.isFinite(km)&&[h,m,sec].every(Number.isInteger)&&h>=0&&h<=100&&m>=0&&m<60&&sec>=0&&sec<60&&total>0)){$('#paceresult').textContent='— /km';return toast('Isi jarak dan waktu finis yang valid.')}$('#paceresult').textContent=pace(km,total/60)+' /km';return}if(f.id==='weekform'){let w=+f.dataset.w;state.weeks[w]=state.weeks[w].map((s,d)=>({...s,type:x['t'+d],km:+x['k'+d]||0}));persist();closeModal();render();toast('Jadwal minggu disimpan');return}if(f.id==='sessionform'){saveSessionResult(+f.dataset.w,+f.dataset.d,x,e.submitter?.value||'log');return}else if(f.id==='profileform'){let n=+x.weeks;if(x.start!==state.profile.start&&Object.keys(state.logs).length&&!confirm('Mengubah tanggal mulai akan menggeser tanggal catatan yang sudah tersimpan. Lanjutkan?'))return;if(n<state.weeks.length&&Object.keys(state.logs).some(k=>+k.split('-')[0]>=n)){toast('Jumlah minggu tidak bisa dipangkas karena ada log di minggu akhir.');return}if(n<state.weeks.length&&!confirm('Pangkas minggu setelah minggu '+n+'?'))return;while(state.weeks.length<n)state.weeks.push(blankWeek());state.weeks=state.weeks.slice(0,n);state.profile={...state.profile,name:x.name,goal:x.goal,target:x.target,start:x.start,base:+x.base||0,long:+x.long||0,hr:x.hr?+x.hr:''};week=weekCurrent()}else state.race={...(state.race&&state.race.name===x.name&&state.race.distance===x.distance?{...state.race,dateEstimated:!!state.race.dateEstimated||state.race.date!==x.date}:{}),name:x.name,distance:x.distance,date:x.date,time:x.time};persist();closeModal();render();toast('Perubahan disimpan')});
function validateBackup(v){const text=(x,n=1000)=>typeof x==='string'&&x.length<=n, number=(x,max)=>typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=max, date=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!isNaN(dateObj(x))&&localISO(dateObj(x))===x, p=v?.profile;if(v?.hrZoneConfig!=null&&!validHRZoneConfig(v.hrZoneConfig))return false;if(v?.archives!==undefined&&(!Array.isArray(v.archives)||v.archives.length>100||!v.archives.every(a=>a&&a.archives===undefined&&validateBackup(a))))return false;if(!p||!text(p.name,80)||!text(p.goal,80)||!text(p.target,80)||!date(p.start)||!number(p.base,300)||!number(p.long,100)||!(p.hr===''||number(p.hr,300))||!['dark','light'].includes(v.theme)||!Array.isArray(v.weeks)||v.weeks.length<1||v.weeks.length>24||!v.weeks.every(w=>Array.isArray(w)&&w.length===7&&w.every(s=>s&&TYPES.includes(s.type)&&number(s.km,1000)&&text(s.notes)))||!v.logs||typeof v.logs!=='object'||Array.isArray(v.logs)||!Object.entries(v.logs).every(([k,l])=>{let [w,d]=k.split('-').map(Number);return /^\d+-[0-6]$/.test(k)&&w<v.weeks.length&&l&&text(l.type,80)&&['Selesai','Sebagian','Dilewati'].includes(l.status)&&number(l.km,1000)&&number(l.minutes,10000)&&number(l.hr,300)&&text(l.feel,80)&&text(l.notes)&&(l.effort===undefined||l.effort===null||(Number.isInteger(l.effort)&&l.effort>=1&&l.effort<=10))&&(l.targetKm===undefined||number(l.targetKm,1000))&&(l.hrReference===undefined||number(l.hrReference,300))&&(l.hrZoneConfig==null||validHRZoneConfig(l.hrZoneConfig))&&(l.importInfo==null||validImportedActivity(l.importInfo))}))return false;return v.race===null||(v.race&&text(v.race.name,100)&&text(v.race.distance,80)&&date(v.race.date)&&text(v.race.time,80))}
document.addEventListener('change',async e=>{if(e.target.id==='activityFileInput'){const file=e.target.files?.[0];if(!file)return;try{if(file.size>IMPORT_LIMIT)throw Error('File lebih dari 8 MB.');consumeActivityBytes(new Uint8Array(await file.arrayBuffer()))}catch(err){importError(err.message||'File tidak dapat dibaca.')}return}if(e.target.id==='zoneMode'){refreshZoneForm();return}
 if(e.target.dataset?.filter&&e.target.dataset.filter!=='q'){raceFilters[e.target.dataset.filter]=e.target.value;catalogList();return}
 if(e.target.id==='calendarInput'&&e.target.files?.[0]){try{const f=e.target.files[0];if(f.size>8388608)throw Error();importCatalog(JSON.parse(await f.text()))}catch{toast('File katalog tidak valid')}finally{if($('#calendarInput'))$('#calendarInput').value=''}return}
 if(e.target.name==='goal'&&setupOpen&&setupStep===0){draft.selectedRace=null;const g=e.target.value;const fixed=GOALS[g][0];$('#custom-distance').hidden=fixed!==null;$('#distance').value=fixed??draft.distance;$('#weeks').value=GOALS[g][1];return}
 if(['raceDate','start'].includes(e.target.name)&&setupOpen&&setupStep===0){const a=$('#start').value,b=$('#raceDate').value,el=$('#weeks');el.min=b||draft.selectedRace?'1':'4';if(a&&b&&b>=a){const n=Math.ceil((diff(b,a)+1)/7);if(n>=1&&n<=24)el.value=n;}else if(!b&&!draft.selectedRace&&+el.value<4)el.value=4;return}
 if(e.target.name==='days'&&setupOpen&&setupStep===1){const f=new FormData($('#setupform')),days=f.getAll('days').map(Number),sel=$('#longday'),old=+sel.value;sel.innerHTML=WD_ORDER.filter(n=>days.includes(n)).map(n=>'<option value="'+n+'">'+WEEKDAYS[n]+'</option>').join('');sel.value=days.includes(old)?old:days.includes(0)?0:days.at(-1);return}
 if(e.target.id!=='backupInput'||!e.target.files[0])return;try{if(e.target.files[0].size>8388608)throw new Error();let v=JSON.parse(await e.target.files[0].text());if(!validateBackup(v))throw new Error();if(confirm('Ganti rencana dan catatan saat ini dengan cadangan ini?')){state={...v,configured:true,archives:Array.isArray(v.archives)?v.archives:[]};clearSetupDraft();setupOpen=false;draft=null;week=weekCurrent();persist();nav('home');toast('Cadangan dipulihkan')}}catch{toast('Format cadangan tidak valid')}finally{if($('#backupInput'))$('#backupInput').value=''}});
function syncReminders(){}
function maybeAskReminderPermission(){}
function reminderSettingsMarkup(){return iosCalendarSettings()}
function requestReminder(){iosCalendarModal()}
function toggleReminder(){iosCalendarModal()}

// Local, transparent analysis of a saved session. No external AI or health service.
function paceSeconds(km,minutes){return km>0&&minutes>0?Math.round(minutes*60/km):null}
function durationText(minutes){
 if(!(minutes>0))return '—';
 const sec=Math.round(minutes*60),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;
 return h?h+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0'):m+':'+String(s).padStart(2,'0');
}
function effortOptions(value){
 return '<div class="field"><label for="effort">Tingkat usaha (opsional)</label><select id="effort" name="effort"><option value="">Belum dicatat</option>'+Array.from({length:10},(_,i)=>{const n=i+1;return '<option value="'+n+'" '+(+value===n?'selected':'')+'>'+n+'/10'+(n===1?' · Sangat ringan':n===5?' · Sedang':n===10?' · Usaha maksimal':'')+'</option>'}).join('')+'</select></div>';
}
// Heart-rate zones classify one value, not the time distribution of a session.
const HR_ZONE_LABELS=['Sangat ringan','Ringan','Sedang','Tinggi','Sangat tinggi'];
const HR_ZONE_COLORS=['#8da6c1','#62bce4','#76d5a4','#edc36b','#f08c82'];
function percentZoneStarts(maxHr){return [50,60,70,80,90].map(p=>Math.ceil(maxHr*p/100))}
function validHRZoneConfig(c){
 if(!c||!['percent','manual'].includes(c.mode)||!Number.isInteger(c.maxHr)||c.maxHr<50||c.maxHr>300)return false;
 if(c.mode==='percent')return true;
 return Array.isArray(c.starts)&&c.starts.length===5&&c.starts.every((n,i)=>Number.isInteger(n)&&n>=1&&n<=c.maxHr&&(i===0||n>c.starts[i-1]));
}
function copyHRZoneConfig(c){
 return validHRZoneConfig(c)?{mode:c.mode,maxHr:c.maxHr,starts:c.mode==='manual'?c.starts.slice():percentZoneStarts(c.maxHr)}:null;
}
function hrZoneRanges(c){
 if(!validHRZoneConfig(c))return [];
 const starts=c.mode==='manual'?c.starts:percentZoneStarts(c.maxHr);
 return starts.map((min,i)=>({n:i+1,min,max:i<4?starts[i+1]-1:c.maxHr,label:HR_ZONE_LABELS[i],color:HR_ZONE_COLORS[i]}));
}
function calculateHRZone(hr,c){
 if(!validHRZoneConfig(c)||!Number.isFinite(hr)||hr<=0)return null;
 const ranges=hrZoneRanges(c),pct=hr/c.maxHr*100;
 if(hr>c.maxHr)return {n:null,kind:'above',pct,ranges,config:c};
 if(hr<ranges[0].min)return {n:0,kind:'below',pct,ranges,config:c};
 const match=ranges.slice().reverse().find(z=>hr>=z.min);
 return match?{n:match.n,kind:'zone',pct,ranges,config:c,range:match}:null;
}
function analysisHRZones(a){
 if(a.skipped)return '';
 const saved=validHRZoneConfig(a.l.hrZoneConfig),config=saved?a.l.hrZoneConfig:state.hrZoneConfig;
 const zone=calculateHRZone(a.hr,config),source=saved?'Batas zona yang tersimpan untuk sesi ini.':'Menggunakan pengaturan zona HR saat ini.';
 const action='data-action="hrZones" data-w="'+a.w+'" data-d="'+a.d+'"';
 if(!validHRZoneConfig(config))return '<section class="recap-panel zone-panel"><div class="zone-heading"><span class="zone-heart">'+ico('heart')+'</span><div><h3>Zona HR</h3><p>Belum dikonfigurasi</p></div></div><p class="zone-explain">Masukkan HR maksimal yang kamu ketahui atau batas BPM dari smartwatch. HR target pribadi tidak dianggap HR maksimal.</p><button class="btn primary slim" '+action+'>Atur zona HR</button></section>';
 if(!a.hr||!zone)return '<section class="recap-panel zone-panel"><div class="zone-heading"><span class="zone-heart">'+ico('heart')+'</span><div><h3>Zona HR</h3><p>Belum ada HR rata-rata</p></div></div>'+zoneRangeGrid(hrZoneRanges(config),null)+'<p class="zone-explain">Isi HR rata-rata di catatan latihan untuk melihat indikator zona.</p><button class="btn slim" data-action="session" data-w="'+a.w+'" data-d="'+a.d+'">Edit catatan</button></section>';
 const current=zone.kind==='zone'?'Z'+zone.n:zone.kind==='below'?'Di bawah Z1':'Di atas HR maks';
 const accent=zone.kind==='zone'?zone.range.color:zone.kind==='above'?'#f08c82':'#8da6c1';
 const detail=zone.kind==='zone'?zone.range.label+' · '+zone.range.min+'–'+zone.range.max+' bpm':zone.kind==='below'?'Di bawah batas awal '+zone.ranges[0].min+' bpm':'Melebihi HR maksimal konfigurasi '+config.maxHr+' bpm. Periksa kembali catatan dan pengaturan.';
 return '<section class="recap-panel zone-panel"><div class="zone-heading"><span class="zone-heart">'+ico('heart')+'</span><div><h3>Zona HR rata-rata</h3><p>'+esc(config.mode==='manual'?'Batas khusus BPM':'Persentase HR maksimal')+'</p></div><button class="btn slim zone-edit" '+action+'>Atur</button></div><div class="zone-current" style="--zone-color:'+accent+'"><div><strong>'+current+'</strong><p>'+esc(detail)+'</p></div><div class="zone-stat"><b>'+num(a.hr)+' <small>bpm</small></b><span>'+num(zone.pct,0)+'% HR maks</span></div></div>'+zoneRangeGrid(zone.ranges,zone.n)+'<p class="zone-explain">'+source+' Zona rata-rata bukan distribusi durasi per zona.'+(a.l.importInfo?.hrCovered>0?' Lihat durasi berdasarkan sampel pada data file.':' Durasi per zona memerlukan data HR sepanjang sesi.')+'</p></section>';
}
function zoneRangeGrid(ranges,active){
 return '<div class="zone-grid">'+ranges.map(z=>'<div class="zone-tile '+(z.n===active?'selected':'')+'" style="--zone-color:'+z.color+'" '+(z.n===active?'aria-current="true"':'')+'><span class="zone-line"></span><b>Z'+z.n+'</b><small>'+z.min+'–'+z.max+'</small>'+(z.n===active?'<span class="zone-active">Aktual</span>':'<span class="zone-active empty"> </span>')+'</div>').join('')+'</div>';
}
function hrZoneSettingsCard(){
 const c=copyHRZoneConfig(state.hrZoneConfig);
 return '<div class="card zone-setting"><div class="preference-row"><span class="preference-icon">'+ico('heart')+'</span><div class="preference-copy"><b>Zona denyut jantung</b><p>'+(c?'HR maks '+c.maxHr+' bpm · '+(c.mode==='manual'?'Batas khusus':'5 zona otomatis'):'Atur berdasarkan HR maksimal atau batas dari jam.')+'</p></div><button class="btn slim" data-action="hrZones">Atur</button></div>'+(c?zoneRangeGrid(hrZoneRanges(c),null):'')+'</div>';
}
function openHRZones(w,d){
 const c=copyHRZoneConfig(state.hrZoneConfig),mode=c?.mode||'percent',max=c?.maxHr||'';
 const data=Number.isInteger(w)&&Number.isInteger(d)&&!!logAt(w,d)?' data-w="'+w+'" data-d="'+d+'"':'';
 openModal('Atur zona HR','<form id="hrzoneform"'+data+'><p class="intro">Gunakan HR maksimal yang diketahui atau samakan batas zona dengan smartwatch. Ini bukan pengukuran HR maksimal.</p>'+(data?'<p class="zone-explain">Perubahan berlaku untuk hasil ini dan latihan baru; hasil lama lain tetap memakai batas yang tersimpan.</p>':'')+
 '<div class="field"><label for="zoneMode">Metode zona</label><select id="zoneMode" name="mode"><option value="percent" '+(mode==='percent'?'selected':'')+'>Persentase HR maksimal</option><option value="manual" '+(mode==='manual'?'selected':'')+'>Batas BPM khusus</option></select></div>'+
 field('HR maksimal (bpm)','zoneMax','number',max,'min="50" max="300" step="1" inputmode="numeric" required placeholder="Contoh: hasil pengukuran"')+
 '<div id="manualZoneFields" '+(mode==='manual'?'':'hidden')+'><p class="zone-explain">Isi batas bawah setiap zona, dari Z1 hingga Z5. Batas atas Z5 adalah HR maksimal.</p><div class="zone-formgrid">'+Array.from({length:5},(_,i)=>field('Mulai Z'+(i+1)+' (bpm)','zoneStart'+i,'number',c?.starts?.[i]||'','min="1" max="300" step="1" inputmode="numeric"')).join('')+'</div></div>'+
 '<div id="zonePreview">'+(c?zoneRangeGrid(hrZoneRanges(c),null):'<p class="zone-explain">Rentang BPM akan muncul setelah HR maksimal diisi.</p>')+'</div><p class="zone-explain">Skema persentase: Z1 50–60%, Z2 60–70%, Z3 70–80%, Z4 80–90%, Z5 90–100%. Batas awal masuk zona yang lebih tinggi; skema dapat berbeda antar perangkat.</p><div id="zoneFormError" class="form-error" role="alert"></div><div class="sheet-actions"><button type="button" class="btn" data-action="'+(data?'analysis':'close')+'"'+data+'>Batal</button><button class="btn primary" type="submit">Simpan zona</button></div></form>',false);
}
function zoneConfigFromForm(x){
 const c={mode:x.mode,maxHr:+x.zoneMax,starts:x.mode==='manual'?Array.from({length:5},(_,i)=>+x['zoneStart'+i]):[]};
 return copyHRZoneConfig(c);
}
function refreshZoneForm(){
 const form=$('#hrzoneform');if(!form)return;
 const box=$('#manualZoneFields'),preview=$('#zonePreview'),mode=$('#zoneMode')?.value;
 if(box)box.hidden=mode!=='manual';
 const c=zoneConfigFromForm(Object.fromEntries(new FormData(form)));
 if(preview)preview.innerHTML=c?zoneRangeGrid(hrZoneRanges(c),null):'<p class="zone-explain">Isi batas yang valid untuk melihat rentang zona.</p>';
}
function saveHRZones(form,x){
 const c=zoneConfigFromForm(x);
 if(!c){const err=$('#zoneFormError');if(err)err.textContent='Isi HR maksimal dan, untuk metode khusus, batas awal Z1–Z5 secara berurutan tanpa tumpang tindih.';else toast('Batas zona belum valid');return}
 state.hrZoneConfig=c;
 const w=+form.dataset.w,d=+form.dataset.d,l=Number.isInteger(w)&&Number.isInteger(d)?logAt(w,d):null;
 // Opening the editor from an old report explicitly reapplies the new zones to that report.
 if(l)l.hrZoneConfig=copyHRZoneConfig(c);
 persist();closeModal();render();
 if(l)openAnalysis(w,d);else toast('Zona HR disimpan');
}

function zoneCsv(l){if(l.status==='Dilewati')return '';const z=calculateHRZone(l.hr,copyHRZoneConfig(l.hrZoneConfig)||state.hrZoneConfig);return z?.kind==='zone'?'Z'+z.n:z?.kind==='above'?'Di atas HR maks':z?.kind==='below'?'Di bawah Z1':''}
function analyzeSession(w,d){
 const l=logAt(w,d),s=state.weeks[w]?.[d];if(!l||!s)return null;
 const km=Math.max(0,+l.km||0),minutes=Math.max(0,+l.minutes||0),hr=Math.max(0,+l.hr||0),effort=Number.isInteger(+l.effort)&&+l.effort>=1&&+l.effort<=10?+l.effort:null;
 const type=l.type||s.type, target=Number.isFinite(l.targetKm)&&l.targetKm>=0?l.targetKm:Math.max(0,+s.km||0),snapshot=Number.isFinite(l.targetKm)&&l.targetKm>=0;
 const completed=l.status==='Selesai',skipped=l.status==='Dilewati',isRun=!['Strength','Mobilitas','Istirahat'].includes(type);
 const ps=isRun?paceSeconds(km,minutes):null,ratio=isRun&&target>0&&!skipped&&km>0?km/target:null,delta=ratio!==null?km-target:null;
 const hrRef=Number.isFinite(l.hrReference)&&l.hrReference>0?l.hrReference:(!Object.prototype.hasOwnProperty.call(l,'hrReference')?+state.profile.hr||0:0);
 const dt=weekDate(w,d),comparables=ps!==null&&!skipped?allLogs().filter(x=>x.date<dt&&x.type===type&&x.status==='Selesai'&&x.km>=km*.7&&x.km<=km*1.3&&x.minutes>0).slice(0,3):[];
 const base= comparables.length?paceSeconds(comparables.reduce((a,x)=>a+x.km,0),comparables.reduce((a,x)=>a+x.minutes,0)):null;
 const findings=[];
 if(skipped)findings.push({heading:'Sesi dilewati',text:'Status tercatat. Sesi ini tidak dinilai terhadap target jarak.'});
 else if(ratio!==null){
   const diffKm= Math.abs(delta);
   findings.push({heading:diffKm<.05?'Jarak sesuai target':delta>0?'Jarak di atas rencana':'Jarak di bawah rencana',text:diffKm<.05?'Jarak aktual hampir sama dengan target.':num(diffKm,2)+' km '+(delta>0?'lebih jauh':'lebih pendek')+' dari '+num(target,2)+' km yang direncanakan. Angka ini menunjukkan selisih, bukan nilai kualitas latihan.'});
 }else if(isRun&&km===0)findings.push({heading:'Data jarak belum tersedia',text:'Isi jarak aktual dan durasi untuk menghitung pace serta membandingkan target.'});
 else if(!isRun)findings.push({heading:'Sesi '+(completed?'tercatat selesai':l.status==='Sebagian'?'tercatat sebagian':'tercatat'),text:minutes>0?'Durasi '+durationText(minutes)+'. Latihan ini tidak dinilai berdasarkan pace.':'Durasi dapat ditambahkan untuk melengkapi catatan.'});
 else findings.push({heading:'Target jarak tidak ditetapkan',text:'Ringkasan menggunakan data aktual yang kamu isi.'});
 if(!skipped&&isRun&&km>0&&ps===null)findings.push({heading:'Durasi belum tersedia',text:'Tambahkan durasi untuk menghitung pace rata-rata.'});
 if(ps!==null&&base!==null){
   const difference=ps-base,abs=Math.abs(difference);
   findings.push({heading:'Pace dibanding sesi sejenis',text:abs<=1?'Pace hampir sama dengan rata-rata '+comparables.length+' sesi pembanding.':abs+' dtk/km '+(difference<0?'lebih cepat':'lebih lambat')+' dari rata-rata '+comparables.length+' sesi sebelumnya dengan jarak serupa. Rute, cuaca, dan usaha bisa berbeda; ini bukan bukti perubahan kebugaran.'});
 }else if(isRun&&ps!==null&&!skipped)findings.push({heading:'Pace pembanding',text:'Belum ada sesi sebelumnya dengan jenis dan jarak serupa. Pace hari ini menjadi catatan awal.'});
 if(!skipped&&hr>0&&hrRef>0)findings.push({heading:'Denyut jantung tercatat',text:num(hr)+' bpm dibanding patokan pribadi '+num(hrRef)+' bpm'+(hr===hrRef?' (sama).':', selisih '+Math.abs(hr-hrRef)+' bpm '+(hr>hrRef?'di atas.':'di bawah.'))+' Rata-rata tidak menunjukkan seluruh perubahan denyut selama sesi.'});
 if(!skipped&&(l.feel==='Nyeri'||l.feel==='Lelah'))findings.push({heading:'Catatan kondisi',text:l.feel==='Nyeri'?'Kamu mencatat nyeri. Catatan ini bukan diagnosis. Jangan jadikan angka pencapaian sebagai alasan untuk memaksakan aktivitas.':'Kamu mencatat lelah. Pertimbangkan kondisi tubuh ketika meninjau sesi berikutnya; tidak perlu mengejar selisih target.',caution:true});
 else if(!skipped&&(l.feel&&l.feel!=='Tidak dicatat'||effort))findings.push({heading:'Persepsi latihan',text:(l.feel&&l.feel!=='Tidak dicatat'?'Kondisi: '+l.feel+'. ':'')+(effort?'Tingkat usaha '+effort+'/10. ':'')+'Berdasarkan penilaianmu sendiri, bukan pengukuran kebugaran.'});
 return {w,d,dt,l,type,km,minutes,hr,effort,target,snapshot,completed,skipped,isRun,ps,ratio,delta,base,comparables,findings};
}
function analysisMetric(icon,label,val,unit=''){
 return '<div class="recap-stat"><span>'+ico(icon)+esc(label)+'</span><strong>'+esc(val)+(unit?'<small> '+esc(unit)+'</small>':'')+'</strong></div>';
}
function analysisMarkup(a){
 const title=a.skipped?'Sesi dilewati':a.completed?'Latihan tercatat':'Latihan sebagian';
 return '<div class="recap"><div class="recap-hero"><div class="recap-top"><span class="recap-icon">'+ico(a.skipped?'calendar':'check')+'</span><span class="recap-tag">'+esc(a.l.status||'Dicatat')+'</span></div><div class="recap-title">'+title+'</div><h2>'+esc(a.type)+'</h2><p>'+fmt(a.dt,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</p></div>'+
 '<div class="recap-grid">'+(a.isRun?analysisMetric('run','Jarak aktual',a.km>0?num(a.km,2):'—','km'):'')+analysisMetric('clock','Durasi',durationText(a.minutes))+(a.isRun?analysisMetric('progress','Pace rata-rata',a.ps!==null?pace(a.km,a.minutes):'—','/km'):'')+analysisMetric('heart','HR rata-rata',a.hr>0?num(a.hr):'—','bpm')+(a.effort?analysisMetric('tune','Tingkat usaha',a.effort,'/10'):'')+'</div>'+
 analysisHRZones(a)+importedAnalysisMarkup(a)+
 (a.ratio!==null?'<section class="recap-panel"><div class="row between"><h3>Target jarak</h3><strong class="recap-percent">'+num(a.ratio*100,0)+'%</strong></div><div class="recap-track"><i style="width:'+Math.min(100,Math.max(0,a.ratio*100))+'%"></i></div><div class="recap-target"><span>'+num(a.km,2)+' km aktual</span><span>'+num(a.target,2)+' km rencana</span></div>'+(!a.snapshot?'<p class="recap-foot">Menggunakan target rencana saat ini (catatan lama).</p>':'')+'</section>':'')+
 '<div class="recap-findings"><h3>Evaluasi sesi</h3>'+a.findings.map(f=>'<article class="recap-finding '+(f.caution?'caution':'')+'"><span class="finding-icon">'+ico(f.caution?'alert':'check')+'</span><div><b>'+esc(f.heading)+'</b><p>'+esc(f.text)+'</p></div></article>').join('')+'</div>'+
 '<p class="recap-foot">Analisis berdasarkan catatanmu, bukan diagnosis medis atau rekomendasi untuk menambah beban latihan.</p></div>';
}
function openAnalysis(w,d){
 const a=analyzeSession(w,d);if(!a){session(w,d);return}
 openModal('Analisis latihan',analysisMarkup(a)+'<div class="recap-actions"><button class="btn" data-action="session" data-w="'+w+'" data-d="'+d+'">Edit catatan</button><button class="btn primary" data-action="close">Selesai</button></div>',false);
}
function latestAnalysisCard(){
 const l=allLogs().find(l=>l.status==='Selesai'||l.status==='Sebagian');if(!l)return '';
 const a=analyzeSession(l.w,l.d);if(!a)return '';
 return '<section class="section latest-analysis"><div class="section-head"><h2>Latihan terakhir</h2></div><button class="card report-link" data-action="analysis" data-w="'+a.w+'" data-d="'+a.d+'"><span class="report-mark">'+ico('progress')+'</span><div><span class="report-meta">'+fmt(a.dt,{day:'numeric',month:'short'})+' · '+esc(a.type)+'</span><strong>'+(a.isRun&&a.km>0?num(a.km,2)+' km':durationText(a.minutes))+(a.ps!==null?' <small>'+pace(a.km,a.minutes)+'/km</small>':'')+'</strong><span class="report-cta">Lihat analisis latihan</span></div>'+ico('right')+'</button></section>';
}
function saveSessionResult(w,d,x,intent){
 const old=logAt(w,d);
 const target= Math.max(0,+x.skm||0);
 state.weeks[w][d]={type:x.stype,km:target,notes:x.snote};
 if(intent!=='log'){persist();closeModal();render();toast('Rencana disimpan');return}
 const status=x.status==='Belum dicatat'?'Selesai':x.status;
 state.logs[w+'-'+d]={type:old?.importInfo?old.type:x.stype,status,km:+x.km||0,minutes:+x.minutes||0,hr:+x.hr||0,feel:x.feel,notes:x.lnote,effort:Number.isInteger(+x.effort)&&+x.effort>=1&&+x.effort<=10?+x.effort:null,targetKm:Number.isFinite(old?.targetKm)?old.targetKm:target,hrReference:Object.prototype.hasOwnProperty.call(old||{},'hrReference')?old.hrReference:(+state.profile.hr||0),hrZoneConfig:copyHRZoneConfig(old?.hrZoneConfig)||copyHRZoneConfig(state.hrZoneConfig),...(old?.importInfo?{importInfo:old.importInfo}:{})};
 persist();closeModal();render();openAnalysis(w,d);
}

// Offline FIT / TCX / GPX activity reader. Coordinates are used only for GPX distance;
// never persisted. HR intervals are aggregated per BPM, with bounded chart samples.
const IMPORT_LIMIT=8*1024*1024;
let pendingActivity=null,importTarget=null;
function finiteNum(v){return typeof v==='number'&&Number.isFinite(v)?v:null}
function positive(v){return finiteNum(v)!==null&&v>0?v:null}
function rounded(v,n=1){return finiteNum(v)!==null?Math.round(v*10**n)/10**n:null}
function timestamp(v){const t=Date.parse(v);return Number.isFinite(t)?t:null}
function validActivityTime(v){return Number.isFinite(v)&&v>=Date.UTC(1990,0,1)&&v<=Date.now()+86400000}
function average(values){const usable=values.filter(v=>finiteNum(v)!==null);return usable.length?usable.reduce((a,v)=>a+v,0)/usable.length:null}
function maxValue(values){let out=null;for(const v of values)if(finiteNum(v)!==null&&(out===null||v>out))out=v;return out}
function fitCRC(bytes,start,end){let crc=0;for(let i=start;i<end;i++){crc^=bytes[i];for(let b=0;b<8;b++)crc=(crc&1)?(crc>>>1)^0xA001:crc>>>1}return crc&65535}
function activityFingerprint(bytes){
 let h1=2166136261,h2=0x9e3779b9;
 for(let i=0;i<bytes.length;i++){h1=Math.imul(h1^bytes[i],16777619);h2=Math.imul(h2^bytes[i],0x85ebca6b)^(h2>>>13)}
 return bytes.length.toString(36)+'-'+(h1>>>0).toString(36)+'-'+(h2>>>0).toString(36);
}
function haversine(a,b){
 if(![a.lat,a.lon,b.lat,b.lon].every(Number.isFinite)||Math.abs(a.lat)>90||Math.abs(b.lat)>90||Math.abs(a.lon)>180||Math.abs(b.lon)>180)return null;
 const rad=Math.PI/180,dlat=(b.lat-a.lat)*rad,dlon=(b.lon-a.lon)*rad;
 const q=Math.sin(dlat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dlon/2)**2;
 return 6371008.8*2*Math.asin(Math.sqrt(Math.max(0,Math.min(1,q))));
}
function summarizePoints(points){
 const hrs=[],cad=[],buckets=new Map(),chart=[],paceChart=[];let hrSec=0,hrWeighted=0,distance=0,hasCoords=false,ascent=0,hasAlt=false,altAnchor=null,prev=null,first=null,last=null,maxDist=null;
 for(const p of points){
   if(validActivityTime(p.t)){if(first===null||p.t<first)first=p.t;if(last===null||p.t>last)last=p.t}
   if(positive(p.hr)!==null&&p.hr<=300){hrs.push(p.hr);if(validActivityTime(p.t))chart.push([p.t,p.hr])}
   if(positive(p.cad)!==null&&p.cad<=500)cad.push(p.cad);
   if(finiteNum(p.distance)!==null&&p.distance>=0)maxDist=maxDist===null?p.distance:Math.max(maxDist,p.distance);
   if(prev&&prev.segment===p.segment){
     const dt=(p.t-prev.t)/1000;
     const dist=haversine(prev,p);if(dist!==null){hasCoords=true;distance+=dist}
     if(Number.isFinite(dt)&&dt>0&&dt<=30&&positive(prev.hr)!==null&&prev.hr<=300){
       const key=Math.round(prev.hr);buckets.set(key,(buckets.get(key)||0)+dt);hrSec+=dt;hrWeighted+=prev.hr*dt;
     }
     if(Number.isFinite(dt)&&dt>=1&&dt<=30){
       let meters=Number.isFinite(prev.distance)&&Number.isFinite(p.distance)?p.distance-prev.distance:dist;
       const speed=positive(p.speed)||((meters!==null&&meters>0)?meters/dt:null);
       if(speed!==null&&speed>=.5&&speed<=15)paceChart.push([p.t,60/(speed*3.6)]);
     }
   }else altAnchor=null;
   if(finiteNum(p.alt)!==null){hasAlt=true;if(altAnchor===null)altAnchor=p.alt;else if(Math.abs(p.alt-altAnchor)>=3){if(p.alt>altAnchor)ascent+=p.alt-altAnchor;altAnchor=p.alt}}
   prev=p;
 }
 const compact=arr=>{const stride=Math.max(1,Math.ceil(arr.length/90));return arr.filter((_,i)=>i%stride===0||i===arr.length-1).map(([t,v])=>[rounded(Math.max(0,(t-(first??t))/1000),1),rounded(v,2)])};
 return {first,last,distance:hasCoords?distance:null,maxDist,ascent:hasAlt?ascent:null,avgHr:hrSec>0?hrWeighted/hrSec:average(hrs),maxHr:maxValue(hrs),cadence:average(cad),hrSeconds:[...buckets.entries()].map(([h,s])=>[h,rounded(s,2)]).sort((a,b)=>a[0]-b[0]),hrCovered:rounded(hrSec,2),hrChart:compact(chart),paceChart:compact(paceChart)};
}
function normalizedActivity(raw,points,bytes){
 const p=summarizePoints(points),start=validActivityTime(raw.start)?raw.start:p.first;
 if(!validActivityTime(start))throw Error('File tidak mempunyai tanggal aktivitas yang valid.');
 const elapsed=p.first!==null&&p.last!==null&&p.last>p.first?(p.last-p.first)/1000:null;
 const seconds=positive(raw.seconds)??positive(elapsed);
 if(seconds===null||seconds>600000)throw Error('Durasi aktivitas tidak ditemukan atau tidak valid.');
 const meters=finiteNum(raw.distance)??p.maxDist??p.distance;
 if(meters!==null&&(meters<0||meters>1000000))throw Error('Jarak aktivitas tidak valid.');
 const avgHr=positive(raw.avgHr)??p.avgHr,peak=positive(raw.maxHr)??p.maxHr,cad=positive(raw.cadence)??p.cadence;
 const ascent=finiteNum(raw.ascent)??p.ascent;
 const result={format:raw.format,fingerprint:activityFingerprint(bytes),startedAt:new Date(start).toISOString(),sport:raw.sport||'unknown',km:meters===null?null:rounded(meters/1000,3),seconds:rounded(seconds,1),durationKind:raw.durationKind||'elapsed',avgHr:avgHr&&avgHr<=300?Math.round(avgHr):null,maxHr:peak&&peak<=300?Math.round(peak):null,cadence:cad&&cad<=500?rounded(cad,1):null,ascent:ascent!==null&&ascent>=0&&ascent<100000?Math.round(ascent):null,ascentEstimated:finiteNum(raw.ascent)===null,hrSeconds:p.hrSeconds,hrCovered:p.hrCovered,hrChart:p.hrChart,paceChart:p.paceChart,samples:points.length};
 return result;
}
function parseFIT(bytes){
 if(bytes.length<14)throw Error('Header FIT tidak lengkap.');
 const dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),head=bytes[0],size=dv.getUint32(4,true),end=head+size;
 if(head<12||head>64||end>bytes.length||String.fromCharCode(...bytes.slice(8,12))!=='.FIT')throw Error('File FIT rusak atau bukan aktivitas FIT.');
 if(bytes.length!==end&&bytes.length!==end+2)throw Error('Ukuran data FIT tidak sesuai header.');
 if(bytes.length===end+2){const stored=dv.getUint16(end,true);if(stored!==0&&fitCRC(bytes,0,end)!==stored)throw Error('Checksum FIT tidak cocok; ekspor ulang file.')}
 if(head===14){const crc=dv.getUint16(12,true);if(crc&&fitCRC(bytes,0,12)!==crc)throw Error('Header FIT rusak.')}
 let i=head,lastTime=null,fileType=null;const definitions=new Map(),sessions=[],points=[];
 const need=n=>{if(i+n>end)throw Error('File FIT terpotong.');};
 const read=(offset,size,type,le)=>{
   const base=type&31;
   if(base===0||base===2||base===10||base===13){if(size<1)return null;const v=dv.getUint8(offset);return v===(base===10?0:255)?null:v}
   if(base===1){if(size<1)return null;const v=dv.getInt8(offset);return v===127?null:v}
   if(base===3||base===4||base===11){if(size<2)return null;const v=base===3?dv.getInt16(offset,le):dv.getUint16(offset,le);return v===(base===3?32767:base===11?0:65535)?null:v}
   if(base===5||base===6||base===12){if(size<4)return null;const v=base===5?dv.getInt32(offset,le):dv.getUint32(offset,le);return v===(base===5?2147483647:base===12?0:4294967295)?null:v}
   if(base===8&&size>=4){const v=dv.getFloat32(offset,le);return finiteNum(v)}
   if(base===9&&size>=8){const v=dv.getFloat64(offset,le);return finiteNum(v)}
   return null;
 };
 const fitTime=v=>Number.isFinite(v)?(v+631065600)*1000:null;
 const sportName=v=>v===1?'run':v===11?'walk':v===5?'swim':v===2?'cycling':v===10?'training':'unknown';
 const scale=(v,s,offset=0)=>Number.isFinite(v)?v/s-offset:null;
 while(i<end){
   const h=bytes[i++],compressed=!!(h&128),local=compressed?(h>>5)&3:h&15;
   if(!compressed&&(h&64)){
     need(5);i++;const arch=bytes[i++];if(arch!==0&&arch!==1)throw Error('Arsitektur FIT tidak dikenali.');const le=!arch,global=dv.getUint16(i,le);i+=2;
     const count=bytes[i++],fields=[];need(count*3);
     for(let j=0;j<count;j++){const num=bytes[i++],len=bytes[i++],base=bytes[i++];fields.push({num,len,base})}
     let dev=0;if(h&32){need(1);const n=bytes[i++];need(n*3);for(let j=0;j<n;j++){i++;dev+=bytes[i++];i++}}
     definitions.set(local,{le,global,fields,dev});continue;
   }
   const def=definitions.get(local);if(!def)throw Error('Definisi pesan FIT tidak ditemukan.');
   const m={};
   if(compressed){
     if(lastTime===null||def.fields[0]?.num!==253||def.fields[0]?.len!==4)throw Error('Timestamp FIT terkompresi tidak didukung pada file ini.');
     let ts=lastTime-lastTime%32+(h&31);if(ts<lastTime)ts+=32;m[253]=ts;
   }
   for(let j=0;j<def.fields.length;j++){
     const f=def.fields[j];if(compressed&&j===0&&f.num===253)continue;
     need(f.len);
     if(def.global===0||def.global===18||def.global===20||f.num===253)m[f.num]=read(i,f.len,f.base,def.le);
     i+=f.len;
   }
   need(def.dev);i+=def.dev;
   if(Number.isFinite(m[253])){lastTime=m[253]}
   if(def.global===0&&Number.isFinite(m[0]))fileType=m[0];
   if(def.global===18)sessions.push(m);
   if(def.global===20){
     if(points.length>=250000)throw Error('Terlalu banyak sampel aktivitas.');
     points.push({t:fitTime(m[253]),segment:0,hr:m[3],cad:m[4],distance:scale(m[5],100),lat:scale(m[0],11930464.711111111),lon:scale(m[1],11930464.711111111),alt:scale(m[78]??m[2],5,500),speed:scale(m[73]??m[6],1000)});
   }
 }
 if(fileType!==null&&fileType!==4)throw Error('FIT ini bukan file aktivitas (mungkin rute atau workout).');
 if(sessions.length>1)throw Error('FIT berisi beberapa sesi; ekspor satu aktivitas terlebih dahulu.');
 if(!sessions.length&&!points.length)throw Error('Data aktivitas FIT tidak ditemukan.');
 const s=sessions[0]||{};
 return normalizedActivity({format:'FIT',start:fitTime(s[2]),sport:sportName(s[5]),seconds:scale(s[8]??s[7],1000),durationKind:positive(s[8])!==null?'timer':'elapsed',distance:scale(s[9],100),avgHr:s[16],maxHr:s[17],cadence:s[18],ascent:s[22]},points,bytes);
}
// XML: namespace-independent extraction. Reject DTDs/entities; parse as data only.
function xmlAll(el,name){return Array.from(el.getElementsByTagNameNS('*',name))}
function xmlChild(el,name){return Array.from(el.children||[]).find(c=>c.localName===name)||null}
function xmlText(el,name){const c=xmlChild(el,name);return c?String(c.textContent||'').trim():null}
function xmlNum(el,name){const t=xmlText(el,name);return t!==null&&t!==''&&Number.isFinite(+t)?+t:null}
function xmlDescNum(el,name){const c=xmlAll(el,name)[0];if(!c)return null;const t=String(c.textContent||'').trim();return t!==''&&Number.isFinite(+t)?+t:null}
function nodeAttributeNumber(el,name){const t=el.getAttribute(name);return t!==null&&String(t).trim()!==''&&Number.isFinite(+t)?+t:null}
function parseXMLActivity(bytes){
 const raw=new TextDecoder('utf-8',{fatal:true}).decode(bytes);
 if(/<!DOCTYPE|<!ENTITY/i.test(raw))throw Error('File XML dengan DTD tidak didukung.');
 const doc=new DOMParser().parseFromString(raw,'application/xml');
 if(doc.getElementsByTagName('parsererror').length||!doc.documentElement)throw Error('File XML rusak.');
 const root=doc.documentElement,points=[];
 if(root.localName==='TrainingCenterDatabase'){
   const acts=xmlAll(root,'Activity');if(acts.length!==1)throw Error('Pilih satu aktivitas TCX, bukan beberapa aktivitas atau rute.');
   const act=acts[0],laps=xmlAll(act,'Lap'),tracks=xmlAll(act,'Track');
   const lapSum=name=>{const vals=laps.map(x=>xmlNum(x,name));return vals.length&&vals.every(v=>v!==null&&v>=0)?vals.reduce((a,v)=>a+v,0):null};
   const hrContainer=(el,name)=>{const c=xmlChild(el,name);return c?xmlNum(c,'Value'):null};
   const lapHR=laps.map(l=>({hr:hrContainer(l,'AverageHeartRateBpm'),time:xmlNum(l,'TotalTimeSeconds')}));
   const allHR=lapHR.length&&lapHR.every(x=>positive(x.hr)!==null&&positive(x.time)!==null);
   const avgHr=allHR?lapHR.reduce((a,x)=>a+x.hr*x.time,0)/lapHR.reduce((a,x)=>a+x.time,0):null;
   for(let seg=0;seg<tracks.length;seg++)for(const t of xmlAll(tracks[seg],'Trackpoint')){
     if(points.length>=250000)throw Error('Terlalu banyak sampel aktivitas.');
     const pos=xmlChild(t,'Position'),ext=xmlChild(t,'Extensions');
     points.push({t:timestamp(xmlText(t,'Time')),segment:seg,hr:hrContainer(t,'HeartRateBpm'),cad:xmlNum(t,'Cadence')??(ext?xmlDescNum(ext,'RunCadence'):null),distance:xmlNum(t,'DistanceMeters'),alt:xmlNum(t,'AltitudeMeters'),lat:pos?xmlNum(pos,'LatitudeDegrees'):null,lon:pos?xmlNum(pos,'LongitudeDegrees'):null,speed:ext?xmlDescNum(ext,'Speed'):null});
   }
   const sport=String(act.getAttribute('Sport')||'').toLowerCase();
   const seconds=lapSum('TotalTimeSeconds');
   return normalizedActivity({format:'TCX',start:timestamp(xmlText(act,'Id'))??timestamp(laps[0]?.getAttribute('StartTime')),sport:sport.includes('run')?'run':sport.includes('bik')?'cycling':'unknown',seconds,durationKind:seconds!==null?'timer':'elapsed',distance:lapSum('DistanceMeters'),avgHr,maxHr:maxValue(laps.map(l=>hrContainer(l,'MaximumHeartRateBpm')))},points,bytes);
 }
 if(root.localName==='gpx'){
   const tracks=xmlAll(root,'trk');if(tracks.length!==1)throw Error('Pilih satu track aktivitas GPX, bukan beberapa track atau rute.');
   const track=tracks[0],segments=xmlAll(track,'trkseg');
   for(let seg=0;seg<segments.length;seg++)for(const t of xmlAll(segments[seg],'trkpt')){
     if(points.length>=250000)throw Error('Terlalu banyak sampel aktivitas.');
     const ext=xmlChild(t,'extensions');
     points.push({t:timestamp(xmlText(t,'time')),segment:seg,lat:nodeAttributeNumber(t,'lat'),lon:nodeAttributeNumber(t,'lon'),alt:xmlNum(t,'ele'),hr:ext?xmlDescNum(ext,'hr'):null,cad:ext?xmlDescNum(ext,'cad'):null});
   }
   const type=String(xmlText(track,'type')||'').toLowerCase();
   return normalizedActivity({format:'GPX',sport:type.includes('run')?'run':type.includes('cycl')||type.includes('bik')?'cycling':type.includes('walk')?'walk':'unknown',durationKind:'elapsed'},points,bytes);
 }
 throw Error('Pilih file aktivitas FIT, TCX, atau GPX.');
}
function parseActivityFile(bytes){
 if(!(bytes instanceof Uint8Array)||bytes.length<10||bytes.length>IMPORT_LIMIT)throw Error('File kosong, rusak, atau lebih dari 8 MB.');
 return bytes.length>=12&&String.fromCharCode(...bytes.slice(8,12))==='.FIT'?parseFIT(bytes):parseXMLActivity(bytes);
}
function importButton(w,d,label='Impor aktivitas'){
 const dest=Number.isInteger(w)&&Number.isInteger(d)?' data-w="'+w+'" data-d="'+d+'"':'';
 return '<button type="button" class="btn import-button" data-action="importActivity"'+dest+'>'+ico('download')+' '+esc(label)+'</button>';
}
function openActivityImport(w,d){
 importTarget=Number.isInteger(w)&&Number.isInteger(d)&&state.weeks[w]?.[d]?{w,d}:null;pendingActivity=null;
 openModal('Impor aktivitas','<div class="import-hero"><span class="focus-icon">'+ico('download')+'</span><h2>Masukkan hasil dari jam</h2><p>Pilih satu file aktivitas dari Huawei, COROS, Garmin, Strava, atau aplikasi olahraga lain.</p><div class="import-formats"><b>FIT</b><b>TCX</b><b>GPX</b></div></div><p class="zone-explain">File diproses di HP. FIT atau TCX biasanya menyertakan lebih banyak data. Maksimal 8 MB per file. Rute tanpa catatan waktu tidak dapat diimpor sebagai hasil latihan.</p><input type="file" id="activityFileInput" hidden><div id="importError" class="form-error" role="alert"></div><div class="sheet-actions"><button class="btn primary" data-action="chooseActivityFile">Pilih file aktivitas '+ico('right')+'</button></div>',false);
}
function chooseActivityFile(){
 fileMode='activity';
 const a=window.PacePlanAndroid;
 if(a&&typeof a.openActivityFile==='function'){try{a.openActivityFile();return}catch(e){}}
 const input=$('#activityFileInput');if(input)input.click();else toast('Pemilih file tidak tersedia.');
}
function importError(msg){
 const el=$('#importError');if(el)el.textContent=msg;else toast(msg);
}
function consumeActivityBytes(bytes){
 try{const a=parseActivityFile(bytes);
   if(['cycling','swim'].includes(a.sport))throw Error('Aktivitas ini bukan latihan lari. Pilih aktivitas lari, jalan, atau latihan kekuatan.');
   pendingActivity=a;previewImportedActivity();
 }catch(e){importError(e.message||'File aktivitas tidak dapat dibaca.')}
}
window.paceImportActivityReady=function(){
 const a=window.PacePlanAndroid;let chunks=[];
 try{
   if(!a||typeof a.activityImportChunk!=='function')throw Error();
   for(let offset=0;offset<=Math.ceil(IMPORT_LIMIT/3)*4;offset+=131072){
     const part=String(a.activityImportChunk(offset)||'');if(!part)break;chunks.push(part);
   }
   a.clearActivityImport();
   if(!chunks.length)throw Error();
   const binary=atob(chunks.join('')),bytes=new Uint8Array(binary.length);
   for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
   if(fileMode==='activity')consumeActivityBytes(bytes);else window.restoreFromAndroid(new TextDecoder().decode(bytes));
 }catch(e){try{a?.clearActivityImport()}catch{}importError('File tidak terbaca atau melebihi 8 MB.')}
};
function importDate(a){return localISO(new Date(a.startedAt))}
function initialImportedType(a,date){
 if(a.sport==='training')return 'Strength';
 const n=diff(date,state.profile.start),p=n>=0&&n<state.weeks.length*7?state.weeks[Math.floor(n/7)][n%7]:null;
 return p&&!['Istirahat','Strength','Mobilitas'].includes(p.type)?p.type:'Easy run';
}
function previewImportedActivity(){
 if(!pendingActivity)return;
 const a=pendingActivity,actualDate=importDate(a),first=state.profile.start,last=weekDate(state.weeks.length-1,6),inPlan=actualDate>=first&&actualDate<=last;
 const defaultDate=inPlan?actualDate:'',type=initialImportedType(a,defaultDate||actualDate);
 openModal('Pratinjau aktivitas','<div class="import-preview-head"><span class="recap-tag">'+esc(a.format)+'</span><h2>Aktivitas terbaca</h2><p>'+fmt(actualDate,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</p></div>'+
 '<div class="recap-grid">'+analysisMetric('run','Jarak',a.km===null?'—':num(a.km,2),'km')+analysisMetric('clock','Durasi',durationText(a.seconds/60))+analysisMetric('progress','Pace',a.km>0?pace(a.km,a.seconds/60):'—','/km')+analysisMetric('heart','HR rata-rata',a.avgHr??'—','bpm')+(a.maxHr?analysisMetric('heart','HR tertinggi',a.maxHr,'bpm'):'')+(a.ascent!==null?analysisMetric('progress','Elevation gain'+(a.ascentEstimated?'*':''),a.ascent,'m'):'')+(a.cadence?analysisMetric('tune','Cadence (file)',a.cadence):'')+'</div>'+
 '<p class="zone-explain">'+(a.durationKind==='elapsed'?'Durasi adalah selang waktu tercatat (termasuk jeda jika ada). ':'Durasi aktif sesuai ringkasan file. ')+(a.ascentEstimated&&a.ascent!==null?'* Elevasi merupakan estimasi dari sampel ketinggian. ':'')+(a.hrCovered>0?'Data HR sepanjang sesi tersedia.':'File tidak menyertakan interval HR yang cukup. Data kosong tidak ditebak.')+'</p>'+
 '<form id="activityImportForm"><div class="log-section-title">Cocokkan dengan rencana</div>'+field('Tanggal sesi rencana','importDate','date',defaultDate,'required min="'+esc(first)+'" max="'+esc(last)+'"')+(!inPlan?'<p class="zone-explain">Tanggal aktivitas berada di luar rencana aktif. Pilih sesi yang benar jika ingin mencocokkannya; tanggal asli file tetap disimpan.</p>':'')+
 select('Jenis hasil latihan','importType',TYPES.filter(t=>t!=='Istirahat'),type)+
 '<p class="zone-explain">Jadwal asli tidak diubah. Jika sesi sudah punya catatan, PacePlan akan meminta konfirmasi sebelum menggantinya.</p><div id="importError" role="alert" class="form-error"></div><div class="sheet-actions"><button class="btn" type="button" data-action="importActivity">Pilih ulang</button><button class="btn primary" type="submit">Simpan &amp; analisis</button></div></form>',false);
}
function saveImportedActivity(form,x){
 const a=pendingActivity;if(!a)return importError('Pilih file aktivitas terlebih dahulu.');
 if(['cycling','swim'].includes(a.sport))return importError('Aktivitas ini bukan latihan lari. Pilih aktivitas lari, jalan, atau latihan kekuatan.');
 const offset=diff(x.importDate||'',state.profile.start);
 if(!Number.isInteger(offset)||offset<0||offset>=state.weeks.length*7||!TYPES.includes(x.importType)||x.importType==='Istirahat')return importError('Pilih tanggal sesi dalam rencana dan jenis latihan.');
 const w=Math.floor(offset/7),d=offset%7,key=w+'-'+d,s=state.weeks[w][d],old=logAt(w,d);
 const duplicate=Object.entries(state.logs).find(([_,l])=>l.importInfo&&(l.importInfo.fingerprint===a.fingerprint||(l.importInfo.startedAt===a.startedAt&&Math.abs((l.importInfo.km??0)-(a.km??0))<=.05&&Math.abs(l.importInfo.seconds-a.seconds)<60)));
 if(duplicate){const [dw,dd]=duplicate[0].split('-').map(Number);pendingActivity=null;openAnalysis(dw,dd);toast('Aktivitas ini sudah pernah diimpor.');return}
 if(x.importDate!==importDate(a)&&!confirm('Tanggal file berbeda dari tanggal sesi. Simpan dengan tanggal asli file tetap tercatat?'))return;
 if(old&&!confirm('Sesi ini sudah memiliki catatan. Ganti hasil latihan dengan file yang dipilih?'))return;
 state.logs[key]={type:x.importType,status:'Selesai',km:a.km??0,minutes:rounded(a.seconds/60,4),hr:a.avgHr??0,feel:'Tidak dicatat',notes:'Diimpor dari '+a.format+' · '+fmt(importDate(a),{day:'numeric',month:'short',year:'numeric'}),effort:null,targetKm:Math.max(0,+s.km||0),hrReference:+state.profile.hr||0,hrZoneConfig:copyHRZoneConfig(state.hrZoneConfig),importInfo:a};
 pendingActivity=null;persist();closeModal();render();openAnalysis(w,d);
}
function validImportedActivity(a){
 if(!a||!['FIT','TCX','GPX'].includes(a.format)||typeof a.fingerprint!=='string'||!/^[-a-z0-9]{1,80}$/.test(a.fingerprint)||!validActivityTime(timestamp(a.startedAt)))return false;
 const bounded=(n,max)=>n===null||(Number.isFinite(n)&&n>=0&&n<=max);
 const series=(v,max,maxY)=>Array.isArray(v)&&v.length<=max&&v.every(x=>Array.isArray(x)&&x.length===2&&Number.isFinite(x[0])&&x[0]>=0&&x[0]<=600000&&Number.isFinite(x[1])&&x[1]>=0&&x[1]<=maxY);
 return bounded(a.km,1000)&&positive(a.seconds)!==null&&a.seconds<=600000&&['timer','elapsed'].includes(a.durationKind)&&bounded(a.avgHr,300)&&bounded(a.maxHr,300)&&bounded(a.cadence,500)&&bounded(a.ascent,100000)&&typeof a.ascentEstimated==='boolean'&&Number.isInteger(a.samples)&&a.samples>=0&&a.samples<=250000&&Array.isArray(a.hrSeconds)&&a.hrSeconds.length<=301&&a.hrSeconds.every(x=>Array.isArray(x)&&x.length===2&&Number.isInteger(x[0])&&x[0]>=1&&x[0]<=300&&Number.isFinite(x[1])&&x[1]>=0&&x[1]<=6000000)&&Number.isFinite(a.hrCovered)&&a.hrCovered>=0&&a.hrCovered<=6000000&&series(a.hrChart,100,300)&&series(a.paceChart,100,35);
}
function timeInZones(info,config){
 if(!validHRZoneConfig(config)||!info?.hrSeconds?.length)return null;
 const seconds=[0,0,0,0,0,0,0];for(const [hr,dt] of info.hrSeconds){const z=calculateHRZone(hr,config);if(z)seconds[z.kind==='above'?6:z.n]+=dt}
 const total=seconds.reduce((a,b)=>a+b,0);return total>0?{seconds,total}:null;
}
function importedChart(series,label,color,suffix){
 if(!Array.isArray(series)||series.length<2)return '';
 const xMax=Math.max(1,...series.map(p=>p[0])),min=Math.min(...series.map(p=>p[1])),max=Math.max(...series.map(p=>p[1])),range=Math.max(1,max-min);
 const path=series.map(([x,y])=>(6+x/xMax*308).toFixed(1)+','+(64-(y-min)/range*52).toFixed(1)).join(' ');
 return '<div class="import-chart"><div class="row between"><b>'+esc(label)+'</b><span>'+num(min,1)+'–'+num(max,1)+' '+esc(suffix)+'</span></div><svg viewBox="0 0 320 72" role="img" aria-label="'+esc(label)+'"><path d="M6 64H314M6 38H314M6 12H314" stroke="currentColor" opacity=".15" fill="none"/><polyline points="'+path+'" stroke="'+color+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg><div class="row between"><small>0:00</small><small>'+durationText(xMax/60)+'</small></div></div>';
}
function importedAnalysisMarkup(a){
 const i=a.l.importInfo;if(!validImportedActivity(i))return '';
 const config=copyHRZoneConfig(a.l.hrZoneConfig)||state.hrZoneConfig,z=timeInZones(i,config);
 const segments=z?z.seconds.map((dt,k)=>({dt,k,label:k===0?'Di bawah Z1':k===6?'Di atas HR maks':'Zona '+k,color:k===0?'#8da6c1':k===6?'#f08c82':HR_ZONE_COLORS[k-1]})):[];
 return '<section class="recap-panel imported-report"><div class="row between"><h3>Data dari file</h3><span class="import-chip">'+esc(i.format)+'</span></div><p class="zone-explain">Aktivitas asli '+fmt(importDate(i),{day:'numeric',month:'long',year:'numeric'})+' · '+(i.durationKind==='timer'?'Durasi aktif':'Durasi selang waktu')+'. Grafik dan statistik perangkat berasal dari file asli.</p><div class="recap-grid">'+(i.maxHr?analysisMetric('heart','HR tertinggi',i.maxHr,'bpm'):'')+(i.ascent!==null?analysisMetric('progress',i.ascentEstimated?'Est. elevation gain':'Elevation gain',i.ascent,'m'):'')+(i.cadence?analysisMetric('tune','Cadence (file)',i.cadence):'')+'</div>'+
 importedChart(i.hrChart,'Grafik HR','#8ce2cf','bpm')+importedChart(i.paceChart,'Grafik pace','#cafa65','min/km')+
 (z?'<h3>Durasi dalam zona HR</h3><div class="hr-timebar">'+segments.filter(s=>s.dt>0).map(s=>'<i style="width:'+(s.dt/z.total*100)+'%;background:'+s.color+'"></i>').join('')+'</div><div class="hr-time-list">'+segments.filter(s=>s.dt>0||s.k>=1&&s.k<=5).map(s=>'<div><i style="background:'+s.color+'"></i><span>'+s.label+'</span><b>'+(s.dt>0?durationText(s.dt/60):'0:00')+'</b><small>'+num(s.dt/z.total*100,0)+'%</small></div>').join('')+'</div><p class="zone-explain">Dihitung dari '+durationText(z.total/60)+' data HR bertimestamp yang teramati. Jeda antar-sampel lebih dari 30 detik tidak dihitung; hasil merupakan estimasi, bukan seluruh durasi aktivitas.</p>':i.hrCovered>0?'<p class="zone-explain">Atur zona HR untuk menghitung durasi dalam tiap zona berdasarkan data file.</p>':'<p class="zone-explain">Tidak tersedia durasi per zona karena file tidak memiliki data HR berurutan yang cukup.</p>')+'</section>';
}

// Dashboard and progress summaries respect completed/partial sessions and planned days.
function includedLog(l){return !!l&&(l.status==='Selesai'||l.status==='Sebagian')}
function runLog(l){return includedLog(l)&&!['Strength','Mobilitas','Istirahat'].includes(l.type)&&Number.isFinite(+l.km)&&+l.km>0}
function logStats(logs){
 const active=logs.filter(includedLog),runs=active.filter(runLog),paced=runs.filter(l=>+l.minutes>0),hrr=runs.filter(l=>+l.hr>0&&+l.minutes>0),hrOnly=runs.filter(l=>+l.hr>0);
 const hrM=hrr.reduce((a,l)=>a+(+l.minutes||0),0);
 return {km:runs.reduce((a,l)=>a+Math.max(0,+l.km||0),0),complete:active.filter(l=>l.status==='Selesai').length,
   sessions:active.length,pace:pace(paced.reduce((a,l)=>a+(+l.km||0),0),paced.reduce((a,l)=>a+(+l.minutes||0),0)),minutes:runs.reduce((a,l)=>a+Math.max(0,+l.minutes||0),0),
   hr:hrM>0?Math.round(hrr.reduce((a,l)=>a+l.hr*l.minutes,0)/hrM):hrOnly.length?Math.round(hrOnly.reduce((a,l)=>a+ +l.hr,0)/hrOnly.length):null,
   longest:runs.reduce((a,l)=>Math.max(a,+l.km||0),0),
   strength:active.filter(l=>l.type==='Strength'||l.type==='Mobilitas').length};
}
function nextScheduledSession(){
 for(let w=weekCurrent();w<state.weeks.length;w++)for(let d=0;d<7;d++){
   const s=state.weeks[w][d],l=logAt(w,d);
   if(weekDate(w,d)>today()&&s.type!=='Istirahat'&&l?.status!=='Selesai'&&l?.status!=='Dilewati')return {w,d,s};
 }return null;
}
let progressScope='all',historyFilter='all';
function setProgressScope(scope){if(!['all','week'].includes(scope))return;progressScope=scope;historyFilter='all';render()}
function setHistoryFilter(scope){if(!['all','imported','manual'].includes(scope))return;historyFilter=scope;render()}
function quickActions(){
 return '<div class="quick-actions"><button data-action="quicklog"><span class="quick-icon">'+ico('plus')+'</span><b>Catat latihan</b><small>Isi hasil</small></button><button data-action="importActivity"><span class="quick-icon">'+ico('download')+'</span><b>Impor file</b><small>FIT / TCX / GPX</small></button><button data-nav="races"><span class="quick-icon">'+ico('flag')+'</span><b>Cari race</b><small>Kalender 2027</small></button></div>';
}
function historyRow(l){
 const measured=runLog(l)?num(l.km,2)+' km':includedLog(l)&&l.minutes>0?durationText(l.minutes):'—';
 return '<button class="workout history-row" data-action="analysis" data-w="'+l.w+'" data-d="'+l.d+'"><div class="daybox">'+fmt(l.date,{weekday:'short'})+'<b>'+dateObj(l.date).getDate()+'</b></div><div><div class="session-title">'+esc(l.type||state.weeks[l.w]?.[l.d]?.type||'Lari')+'</div><div class="session-sub">'+esc(l.status||'Dicatat')+(runLog(l)&&l.minutes>0?' · '+pace(l.km,l.minutes)+'/km':'')+(l.hr>0?' · '+num(l.hr)+' bpm':'')+'</div><span class="history-source">'+(l.importInfo?esc(l.importInfo.format):'Manual')+'</span></div><div class="workout-end"><b class="distance">'+measured+'</b>'+ico('right')+'</div></button>';
}
function redesignedProgress(){
 const all=allLogs(),w=weekCurrent(),period=progressScope==='week'?all.filter(l=>today()>=state.profile.start&&today()<=weekDate(state.weeks.length-1,6)&&l.w===w):all,stats=logStats(period);
 const logs=historyFilter==='imported'?period.filter(l=>!!l.importInfo):historyFilter==='manual'?period.filter(l=>!l.importInfo):period;
 const scopeControl='<div class="scope-toggle" aria-label="Periode progres"><button data-action="progressScope" data-value="all" aria-pressed="'+(progressScope==='all')+'">Semua rencana</button><button data-action="progressScope" data-value="week" aria-pressed="'+(progressScope==='week')+'">Minggu ini</button></div>';
 return scopeControl+'<div class="progress-overview"><div class="overview-top"><span>'+ico('run')+' Jarak lari tercatat</span><button class="btn slim" data-action="importActivity">'+ico('download')+' Impor</button></div><div class="overview-km">'+num(stats.km,2)+' <small>km</small></div><div class="overview-mini"><div><span>Pace rata-rata</span><b>'+stats.pace+' <small>/km</small></b></div><div><span>Durasi lari</span><b>'+durationText(stats.minutes)+'</b></div></div></div>'+
 '<div class="metric-grid-v21">'+metric('Sesi selesai',stats.complete,'sesi')+metric('Lari terjauh',num(stats.longest,2),'km')+metric('HR rata-rata',stats.hr??'—','bpm')+metric('Strength / mobilitas',stats.strength,'sesi')+'</div>'+
 '<div class="section"><div class="section-head"><h2>Volume per minggu</h2></div><div class="card chart-card">'+chart()+'</div></div>'+
 '<div class="section"><div class="section-head"><h2>Riwayat aktivitas</h2><button class="btn slim" data-action="csv">'+ico('download')+' CSV</button></div><div class="history-filters" aria-label="Sumber aktivitas">'+[['all','Semua'],['imported','Impor'],['manual','Manual']].map(([id,title])=>'<button data-action="historyFilter" data-value="'+id+'" aria-pressed="'+(historyFilter===id)+'">'+title+'</button>').join('')+'</div><div class="card history-card">'+(logs.length?logs.map(historyRow).join(''):'<div class="empty"><div class="round-icon">'+ico('run')+'</div><h3>'+(period.length?'Tidak ada aktivitas sesuai filter':'Belum ada aktivitas')+'</h3><p>'+(period.length?'Pilih sumber lain untuk melihat catatan.':'Catat latihan atau impor file dari smartwatch.')+'</p>'+(period.length?'<button class="btn" data-action="historyFilter" data-value="all">Lihat semua</button>':'<button class="btn primary" data-action="quicklog">Catat latihan</button>')+'</div>')+'</div></div>';
}

// Android web edition uses service-worker updates, not Android APK downloads.
function updateBannerMarkup(){return '<div id="update-banner" class="update-banner">'+iosUpdateContent(true)+'</div>'}
function updateCardMarkup(){return iosUpdateCard()}
function checkUpdate(manual=true){iosCheckUpdates(manual)}
function downloadAvailableUpdate(){iosApplyUpdate()}
function installDownloadedUpdate(){iosApplyUpdate()}
document.addEventListener('input',captureSetupForm);document.addEventListener('change',captureSetupForm);
resumeSetupDraft();render();
iosBoot();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){iosCheckUpdates(false);if(!setupOpen&&view==='settings')iosRefreshUpdate()}});

window.restoreFromAndroid=function(content){
 try{if(content.length>8388608)throw new Error();const v=JSON.parse(content);const mode=fileMode;fileMode='backup';if(v.schema==='paceplan-races-v1'||mode==='calendar'){importCatalog(v);return}if(!validateBackup(v))throw new Error();if(confirm('Ganti rencana dan catatan saat ini dengan cadangan ini?')){state={...v,configured:true,archives:Array.isArray(v.archives)?v.archives:[]};clearSetupDraft();setupOpen=false;draft=null;week=weekCurrent();persist();nav('home');toast('Cadangan dipulihkan')}}catch{toast('Format cadangan tidak valid')}
};
