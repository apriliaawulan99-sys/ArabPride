/* ArabPride 2.5 — Portal masuk Siswa & Guru
   Dimuat SEBELUM script lain (tanpa defer) agar progres tiap siswa sudah ditukar ke
   penyimpanan aplikasi sebelum app lama membaca datanya. File ini tidak mengubah kode lama.
   Catatan: situs statis tanpa server. Portal ini bersifat pembatas dasar di sisi browser,
   bukan sistem keamanan/akun sungguhan. */
(()=>{
'use strict';

/* ===== Konfigurasi =====
   Kode akses guru bawaan: ArabPride@Guru2026  (SEGERA GANTI — lihat README).
   Cara membuat hash baru: buka situs, tekan F12 > Console, ketik:
   ArabPridePortal.hash('kode-baru-anda')  lalu tempel hasilnya di bawah ini. */
const TEACHER_HASH='14e4cc2a42e3d4e56b8da30743ce64796f25b2005ff9ef025c01f8998b79da85';
const SALT='arabpride-guru:';

/* ===== Kunci penyimpanan ===== */
const K_V2='arabpride.v2.progress', K_M30='arabpride.materi30.progress';
const P_SESSION='arabpride.portal.session', P_PROFILES='arabpride.portal.profiles', P_ACTIVE='arabpride.portal.active';
const P_IMPORTS='arabpride.portal.imports', P_HASH='arabpride.portal.teacherHash', P_MIGRATED='arabpride.portal.migrated';
const S_PANEL_CLOSED='arabpride.portal.panelClosed';
const TEACHER_ID='__guru__', LEGACY_ID='__legacy__';

/* ===== Utilitas ===== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jget=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v==='object'?v:d}catch{return d}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){console.warn('Penyimpanan portal tidak tersedia',e);return false}};
const rawGet=k=>{try{return localStorage.getItem(k)}catch{return null}};
const rawSet=(k,v)=>{try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}};
const nowISO=()=>new Date().toISOString();
const ts=s=>{const t=Date.parse(s);return Number.isFinite(t)?t:0};
const cleanName=s=>String(s||'').replace(/\s+/g,' ').trim().slice(0,40);
const cleanKelas=s=>String(s||'').replace(/\s+/g,' ').trim().slice(0,20);
const makeId=(n,k)=>(n.toLowerCase()+'|'+k.toLowerCase());
const fmtDate=s=>{const t=ts(s);return t?new Date(t).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'}):'—'};

/* ===== SHA-256 (murni JavaScript, tidak bergantung pada HTTPS) ===== */
function sha256(msg){
  const pr=[];for(let n=2;pr.length<64;n++){if(pr.every(p=>n%p))pr.push(n);}
  const fr=x=>x-Math.floor(x),K=pr.map(p=>Math.floor(fr(Math.cbrt(p))*4294967296)>>>0);
  let H=pr.slice(0,8).map(p=>Math.floor(fr(Math.sqrt(p))*4294967296)>>>0);
  const b=Array.from(new TextEncoder().encode(msg)),bits=b.length*8;b.push(0x80);while(b.length%64!==56)b.push(0);
  const hi=Math.floor(bits/4294967296),lo=bits>>>0;
  [hi,lo].forEach(v=>b.push(v>>>24&255,v>>>16&255,v>>>8&255,v&255));
  const ror=(x,n)=>(x>>>n)|(x<<(32-n));
  for(let o=0;o<b.length;o+=64){
    const w=new Array(64);
    for(let i=0;i<16;i++)w[i]=((b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3])>>>0;
    for(let i=16;i<64;i++){const s0=ror(w[i-15],7)^ror(w[i-15],18)^(w[i-15]>>>3),s1=ror(w[i-2],17)^ror(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0;}
    let [a,b2,c,d,e,f,g,h]=H;
    for(let i=0;i<64;i++){
      const S1=ror(e,6)^ror(e,11)^ror(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])>>>0;
      const S0=ror(a,2)^ror(a,13)^ror(a,22),mj=(a&b2)^(a&c)^(b2&c),t2=(S0+mj)>>>0;
      h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b2;b2=a;a=(t1+t2)>>>0;
    }
    const v=[a,b2,c,d,e,f,g,h];H=H.map((x,i)=>(x+v[i])>>>0);
  }
  return H.map(v=>v.toString(16).padStart(8,'0')).join('');
}
const hashCode=code=>sha256(SALT+code);
const currentHash=()=>rawGet(P_HASH)||TEACHER_HASH;
window.ArabPridePortal={hash:hashCode};

/* ===== Sesi & profil ===== */
const getSession=()=>{const s=jget(P_SESSION,null);return s&&(s.role==='student'||s.role==='teacher')&&typeof s.id==='string'?s:null};
const getProfiles=()=>jget(P_PROFILES,{});
const saveProfiles=p=>jset(P_PROFILES,p);
const getActive=()=>rawGet(P_ACTIVE)||'';
const getImports=()=>jget(P_IMPORTS,{});
const liveRaw=()=>({v2:rawGet(K_V2),m30:rawGet(K_M30)});
const hasData=d=>!!(d&&(d.v2||d.m30));
const session=getSession();

// Cegah kilatan tampilan aplikasi sebelum siswa/guru masuk.
if(!session)document.documentElement.classList.add('portal-locked');

/* Simpan progres yang sedang aktif ke profil pemiliknya. */
function snapshot(){
  const act=getActive();if(!act)return;if(session&&session.id!==act)return;
  const p=getProfiles();if(!p[act])return;
  p[act].data=liveRaw();p[act].updated=nowISO();saveProfiles(p);
}
function writeLive(d){rawSet(K_V2,d&&d.v2||null);rawSet(K_M30,d&&d.m30||null);}

/* Selamatkan data lama (sebelum ada portal) agar tidak hilang. */
function stashLegacy(profiles){
  if(getActive()||rawGet(P_MIGRATED))return;
  const d=liveRaw();
  if(hasData(d))profiles[LEGACY_ID]={id:LEGACY_ID,name:'Data lama',kelas:'',role:'legacy',created:nowISO(),updated:nowISO(),data:d};
  rawSet(P_MIGRATED,'1');
}

function loginStudent(name,kelas){
  snapshot();
  const id=makeId(name,kelas),profiles=getProfiles();
  stashLegacy(profiles);
  if(!profiles[id]){
    profiles[id]={id,name,kelas,role:'student',created:nowISO(),updated:nowISO(),data:{v2:null,m30:null}};
    if(profiles[LEGACY_ID]){profiles[id].data=profiles[LEGACY_ID].data;delete profiles[LEGACY_ID];}
  }else{profiles[id].name=name;profiles[id].kelas=kelas;}
  writeLive(profiles[id].data);
  saveProfiles(profiles);rawSet(P_ACTIVE,id);
  jset(P_SESSION,{role:'student',id,name,kelas,at:nowISO()});
  try{sessionStorage.removeItem(S_PANEL_CLOSED)}catch{}
  location.reload();
}
function loginTeacher(){
  snapshot();
  const profiles=getProfiles();stashLegacy(profiles);
  if(!profiles[TEACHER_ID])profiles[TEACHER_ID]={id:TEACHER_ID,name:'Guru',kelas:'',role:'teacher',created:nowISO(),updated:nowISO(),data:{v2:null,m30:null}};
  writeLive(profiles[TEACHER_ID].data);
  saveProfiles(profiles);rawSet(P_ACTIVE,TEACHER_ID);
  jset(P_SESSION,{role:'teacher',id:TEACHER_ID,name:'Guru',kelas:'',at:nowISO()});
  try{sessionStorage.removeItem(S_PANEL_CLOSED)}catch{}
  location.reload();
}
function logout(){
  const act=getActive();
  if(act&&session&&session.id===act){
    const p=getProfiles();
    if(p[act]){p[act].data=liveRaw();p[act].updated=nowISO();saveProfiles(p);}
  }
  writeLive(null);rawSet(P_ACTIVE,null);rawSet(P_SESSION,null);
  try{sessionStorage.removeItem(S_PANEL_CLOSED)}catch{}
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}
  location.reload();
}

/* Simpan berkala, dan sinkronkan antar-tab. */
if(session){
  setInterval(snapshot,5000);
  addEventListener('pagehide',snapshot);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')snapshot();});
  addEventListener('storage',e=>{if(e.key===P_SESSION||e.key===P_ACTIVE)location.reload();});
}

/* ===== Normalisasi data progres (aman untuk data impor) ===== */
const parseJSON=s=>{try{return s?JSON.parse(s):null}catch{return null}};
function uniqInts(a){return [...new Set((Array.isArray(a)?a:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<30))].sort((x,y)=>x-y);}
function normalizeData(src){
  const v2=src&&src.v2&&typeof src.v2==='object'?src.v2:{},m=src&&src.m30&&typeof src.m30==='object'?src.m30:{};
  const num=x=>typeof x==='number'&&Number.isFinite(x)&&x>=-1000&&x<=1000?x:null;
  const sc=v2.scores&&typeof v2.scores==='object'?v2.scores:{};
  const acts=Array.isArray(v2.activities)?v2.activities:[];
  return {
    completed:[...new Set((Array.isArray(v2.completed)?v2.completed:[]).filter(x=>typeof x==='string').map(x=>x.slice(0,40)))].slice(0,30),
    pre:num(sc.pre),post:num(sc.post),
    words:Array.isArray(v2.words)?Math.min(v2.words.length,500):0,
    lastAt:acts[0]&&typeof acts[0].at==='string'?acts[0].at.slice(0,40):'',
    lab:uniqInts(m.lab),listen:uniqInts(m.listen),read:uniqInts(m.read),write:uniqInts(m.write)
  };
}
const dataFromRaw=d=>normalizeData({v2:parseJSON(d&&d.v2),m30:parseJSON(d&&d.m30)});

/* ===== Ekspor / impor progres ===== */
function exportPayload(){
  const s=session||{},d=liveRaw();
  return {app:'ArabPride',type:'student-progress',version:1,name:s.name||'',kelas:s.kelas||'',exportedAt:nowISO(),data:{v2:parseJSON(d.v2),m30:parseJSON(d.m30)}};
}
const toCode=obj=>{const bytes=new TextEncoder().encode(JSON.stringify(obj));let bin='';bytes.forEach(b=>bin+=String.fromCharCode(b));return btoa(bin);};
const fromCode=code=>{const bin=atob(code.replace(/\s+/g,''));const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));return JSON.parse(new TextDecoder().decode(bytes));};
function parseImport(text){
  const t=String(text||'').trim();if(!t)throw new Error('Data kosong.');
  const obj=t[0]==='{'?JSON.parse(t):fromCode(t);
  if(!obj||obj.type!=='student-progress'||obj.app!=='ArabPride')throw new Error('Format bukan data progres ArabPride.');
  const name=cleanName(obj.name),kelas=cleanKelas(obj.kelas);
  if(name.length<2)throw new Error('Nama siswa pada data tidak valid.');
  return {id:makeId(name,kelas),name,kelas,exportedAt:typeof obj.exportedAt==='string'?obj.exportedAt.slice(0,40):nowISO(),importedAt:nowISO(),data:normalizeData(obj.data)};
}
function download(filename,text,mime){
  const blob=new Blob([text],{type:mime||'application/octet-stream'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=filename;document.body.append(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);
}
const slug=s=>(s||'siswa').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30)||'siswa';

/* ===== Rekap guru ===== */
function fixNorm(d){
  const a=x=>Array.isArray(x)?x:[];d=d&&typeof d==='object'?d:{};
  return {completed:a(d.completed),pre:typeof d.pre==='number'?d.pre:null,post:typeof d.post==='number'?d.post:null,words:Number(d.words)||0,lastAt:typeof d.lastAt==='string'?d.lastAt:'',lab:a(d.lab),listen:a(d.listen),read:a(d.read),write:a(d.write)};
}
function collectStudents(){
  const map={},profiles=getProfiles(),act=getActive();
  Object.values(profiles).forEach(p=>{
    if(!p||p.role!=='student')return;
    const raw=p.id===act?liveRaw():p.data;
    const d=dataFromRaw(raw);
    map[p.id]={id:p.id,name:p.name,kelas:p.kelas,source:'device',updated:d.lastAt||p.updated||p.created,d};
  });
  const imps=getImports();
  Object.values(imps).forEach(i=>{
    if(!i||!i.id)return;
    const e={id:i.id,name:i.name,kelas:i.kelas,source:'import',updated:i.exportedAt,d:fixNorm(i.data)};
    if(!map[i.id]||ts(e.updated)>ts(map[i.id].updated))map[i.id]=e;
  });
  return Object.values(map).sort((a,b)=>a.kelas.localeCompare(b.kelas,'id')||a.name.localeCompare(b.name,'id'));
}
const total30=d=>d.lab.length+d.listen.length+d.read.length+d.write.length;
const csvCell=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
function csvOf(rows){
  const head=['Nama','Kelas','Sumber','Fitur dipelajari','Pre-test','Post-test','Selisih','Laboratorium (/30)','Listening (/30)','Reading (/30)','Writing (/30)','Total materi tambahan (/120)','Terakhir aktif'];
  const lines=[head.map(csvCell).join(',')];
  rows.forEach(r=>{const d=r.d;lines.push([r.name,r.kelas,r.source==='import'?'Impor':'Perangkat ini',d.completed.length,d.pre??'',d.post??'',d.pre!=null&&d.post!=null?d.post-d.pre:'',d.lab.length,d.listen.length,d.read.length,d.write.length,total30(d),fmtDate(r.updated)].map(csvCell).join(','));});
  return '\ufeff'+lines.join('\r\n');
}

/* ===== Antarmuka ===== */
let root=null,screen='role',attempts=0,lockedUntil=0,panelFilter={kelas:'',q:''};
const isLoggedIn=()=>!!session;

function setInert(on){['header.topbar','main','footer'].forEach(sel=>{const el=$(sel);if(el){if(on)el.setAttribute('inert','');else el.removeAttribute('inert');}});}
function showRoot(sc){
  screen=sc;root.hidden=false;document.documentElement.classList.add('portal-open');setInert(true);render();
}
function hideRoot(){
  if(!isLoggedIn())return;
  root.hidden=true;document.documentElement.classList.remove('portal-open');setInert(false);
}
function focusFirst(){const el=$('[autofocus]',root)||$('input,button',root);if(el&&el.focus)el.focus({preventScroll:true});}
const brandHTML=`<div class="portal-brand"><span class="brand-mark">ع</span><span><strong>ARABPRIDE</strong><small>Read • Understand • Master</small></span></div>`;

function render(){
  const shell=screen==='panel'?'portal-shell portal-wide':'portal-shell';
  let html='';
  if(screen==='role')html=roleHTML();
  else if(screen==='student')html=studentHTML();
  else if(screen==='teacher')html=teacherLoginHTML();
  else if(screen==='export')html=exportHTML();
  else if(screen==='panel')html=panelHTML();
  root.innerHTML=`<div class="${shell}">${html}</div>`;
  bind();
  if(screen==='panel')renderTable();
  setTimeout(focusFirst,30);
}

function roleHTML(){
  return `${brandHTML}<h1 class="portal-title">Selamat datang di <em>ArabPride</em></h1><p class="portal-sub">Pilih cara masuk untuk melanjutkan.</p>
  <div class="portal-roles"><button type="button" class="portal-role" data-go="student" autofocus><span class="portal-role-ico" aria-hidden="true">🎒</span><strong>Masuk sebagai Siswa</strong><small>Belajar, mengerjakan latihan, dan menyimpan progresmu.</small></button>
  <button type="button" class="portal-role" data-go="teacher"><span class="portal-role-ico" aria-hidden="true">🧑‍🏫</span><strong>Masuk sebagai Guru</strong><small>Memantau progres siswa dan mengunduh rekap kelas.</small></button></div>
  <p class="portal-note">Data belajar tersimpan di browser perangkat ini.</p>`;
}
function studentHTML(){
  const profs=Object.values(getProfiles()).filter(p=>p.role==='student').sort((a,b)=>ts(b.updated)-ts(a.updated)).slice(0,6);
  return `${brandHTML}<button type="button" class="portal-back" data-go="role">← Kembali</button><h2 class="portal-title">Masuk sebagai Siswa</h2><p class="portal-sub">Tulis namamu agar progres belajar tersimpan atas namamu.</p>
  <form class="portal-form" id="portal-student-form" novalidate>
   <label>Nama lengkap<input type="text" name="name" maxlength="40" autocomplete="name" placeholder="Contoh: Ahmad Fauzi" required autofocus></label>
   <label>Kelas / kelompok <span class="portal-opt">(boleh dikosongkan)</span><input type="text" name="kelas" maxlength="20" placeholder="Contoh: VII A"></label>
   <p class="portal-error" id="portal-error" role="alert"></p>
   <button type="submit" class="primary-button portal-submit">Masuk &amp; mulai belajar</button></form>
   ${profs.length?`<div class="portal-recent"><p>Pernah masuk di perangkat ini:</p><div>${profs.map(p=>`<button type="button" class="portal-recent-btn" data-name="${esc(p.name)}" data-kelas="${esc(p.kelas)}">${esc(p.name)}${p.kelas?` · ${esc(p.kelas)}`:''}</button>`).join('')}</div></div>`:''}`;
}
function teacherLoginHTML(){
  return `${brandHTML}<button type="button" class="portal-back" data-go="role">← Kembali</button><h2 class="portal-title">Masuk sebagai Guru</h2><p class="portal-sub">Masukkan kode akses guru.</p>
  <form class="portal-form" id="portal-teacher-form" novalidate>
   <label>Kode akses<span class="portal-pass"><input type="password" name="code" autocomplete="current-password" required autofocus><button type="button" class="portal-eye" data-eye aria-label="Tampilkan kode">👁</button></span></label>
   <p class="portal-error" id="portal-error" role="alert"></p>
   <button type="submit" class="primary-button portal-submit">Masuk</button></form>
   <p class="portal-note">Lupa kode? Lihat README (bagian Portal Siswa &amp; Guru).</p>`;
}
function exportHTML(){
  const p=exportPayload(),code=toCode(p);
  return `${brandHTML}<h2 class="portal-title">Kirim progres ke guru</h2><p class="portal-sub">Unduh file progres atau salin kode di bawah, lalu kirim ke gurumu (misalnya lewat WhatsApp atau email). Guru akan mengimpornya di Panel Guru.</p>
  <div class="portal-card"><p><b>${esc(p.name)}</b>${p.kelas?` · ${esc(p.kelas)}`:''}</p>
   <div class="portal-actions"><button type="button" class="primary-button" data-act="dl">⬇ Unduh file progres (.json)</button><button type="button" class="secondary" data-act="copy">Salin kode</button></div>
   <textarea class="portal-code" readonly rows="4" aria-label="Kode progres">${esc(code)}</textarea><p class="portal-msg" id="portal-msg" role="status"></p></div>
  <div class="portal-actions"><button type="button" class="secondary" data-act="close">Tutup</button></div>`;
}
function statsHTML(rows){
  const withPre=rows.filter(r=>r.d.pre!=null),withPost=rows.filter(r=>r.d.post!=null);
  const avg=a=>a.length?(a.reduce((s,x)=>s+x,0)/a.length).toFixed(1).replace('.',','):'—';
  const pct=rows.length?Math.round(rows.reduce((s,r)=>s+total30(r.d),0)/(rows.length*120)*100):0;
  return `<article><strong>${rows.length}</strong><span>Siswa tercatat</span></article><article><strong>${avg(withPre.map(r=>r.d.pre))}</strong><span>Rata-rata Pre-test</span></article><article><strong>${avg(withPost.map(r=>r.d.post))}</strong><span>Rata-rata Post-test</span></article><article><strong>${pct}%</strong><span>Rata-rata materi tambahan</span></article>`;
}
function refreshSummary(){
  const st=$('#portal-stats',root),sel=$('#pf-kelas',root);if(!st||!sel)return;
  const rows=collectStudents(),list=[...new Set(rows.map(r=>r.kelas).filter(Boolean))];
  if(panelFilter.kelas&&!list.includes(panelFilter.kelas))panelFilter.kelas='';
  st.innerHTML=statsHTML(rows);
  sel.innerHTML='<option value="">Semua kelas</option>'+list.map(k=>`<option value="${esc(k)}"${k===panelFilter.kelas?' selected':''}>${esc(k)}</option>`).join('');
}
function panelHTML(){
  const rows=collectStudents(),kelasList=[...new Set(rows.map(r=>r.kelas).filter(Boolean))];
  return `<div class="portal-panel-head">${brandHTML}<div class="portal-actions"><button type="button" class="primary-button" data-act="open-app">Buka aplikasi belajar</button><button type="button" class="secondary" data-act="logout">Keluar</button></div></div>
  <h2 class="portal-title">Panel Guru</h2><p class="portal-sub">Rekap progres siswa. Data berasal dari perangkat ini dan dari file/kode progres yang kamu impor.</p>
  <div class="portal-stats" id="portal-stats">${statsHTML(rows)}</div>
  <section class="portal-card"><h3>Rekap siswa</h3>
   <div class="portal-filters"><input type="search" id="pf-q" placeholder="Cari nama siswa" aria-label="Cari nama siswa" value="${esc(panelFilter.q)}"><select id="pf-kelas" aria-label="Filter kelas"><option value="">Semua kelas</option>${kelasList.map(k=>`<option value="${esc(k)}"${k===panelFilter.kelas?' selected':''}>${esc(k)}</option>`).join('')}</select><button type="button" class="secondary" data-act="csv">⬇ Unduh rekap (CSV)</button></div>
   <div class="portal-table-wrap" id="portal-table"></div></section>
  <section class="portal-card"><h3>Impor progres siswa</h3><p class="portal-sub-s">Pilih satu atau beberapa file .json dari siswa, atau tempel kode progres.</p>
   <input type="file" id="pi-file" accept=".json,application/json" multiple aria-label="Pilih file progres siswa">
   <textarea id="pi-code" class="portal-code" rows="3" placeholder="Tempel kode progres di sini…" aria-label="Kode progres siswa"></textarea>
   <div class="portal-actions"><button type="button" class="primary-button" data-act="import">Impor</button></div><p class="portal-msg" id="pi-msg" role="status"></p></section>
  <section class="portal-card"><h3>Ganti kode akses guru</h3><p class="portal-sub-s">Perubahan berlaku pada browser ini saja.</p>
   <form id="pc-form" class="portal-form portal-form-inline" novalidate><label>Kode lama<input type="password" name="old" autocomplete="current-password"></label><label>Kode baru (min. 6 karakter)<input type="password" name="n1" autocomplete="new-password"></label><label>Ulangi kode baru<input type="password" name="n2" autocomplete="new-password"></label><button type="submit" class="secondary">Simpan kode baru</button></form><p class="portal-msg" id="pc-msg" role="status"></p></section>
  <p class="portal-note">Catatan: ArabPride adalah situs statis. Progres tersimpan di browser masing-masing siswa, sehingga rekap lintas perangkat dilakukan melalui impor file/kode. Portal ini bukan sistem keamanan akun sungguhan.</p>`;
}

function renderTable(){
  const wrap=$('#portal-table',root);if(!wrap)return;
  refreshSummary();
  let rows=collectStudents();
  if(panelFilter.kelas)rows=rows.filter(r=>r.kelas===panelFilter.kelas);
  if(panelFilter.q)rows=rows.filter(r=>r.name.toLowerCase().includes(panelFilter.q.toLowerCase()));
  if(!rows.length){wrap.innerHTML='<p class="portal-empty">Belum ada data siswa. Siswa yang masuk di perangkat ini atau data yang kamu impor akan muncul di sini.</p>';return;}
  wrap.innerHTML=`<table class="portal-table"><thead><tr><th>Nama</th><th>Kelas</th><th>Sumber</th><th>Fitur</th><th>Pre</th><th>Post</th><th>Selisih</th><th>Lab</th><th>Listen</th><th>Baca</th><th>Tulis</th><th>Total</th><th>Terakhir aktif</th><th></th></tr></thead><tbody>${rows.map(r=>{const d=r.d,diff=d.pre!=null&&d.post!=null?d.post-d.pre:null;return `<tr><td>${esc(r.name)}</td><td>${esc(r.kelas)||'—'}</td><td>${r.source==='import'?'Impor':'Perangkat ini'}</td><td>${d.completed.length}</td><td>${d.pre??'—'}</td><td>${d.post??'—'}</td><td>${diff==null?'—':(diff>0?'+':'')+diff}</td><td>${d.lab.length}/30</td><td>${d.listen.length}/30</td><td>${d.read.length}/30</td><td>${d.write.length}/30</td><td><b>${total30(d)}/120</b></td><td>${esc(fmtDate(r.updated))}</td><td><button type="button" class="portal-del" data-del="${esc(r.id)}" data-src="${r.source}" aria-label="Hapus ${esc(r.name)}">Hapus</button></td></tr>`;}).join('')}</tbody></table>`;
}

function bind(){
  $$('[data-go]',root).forEach(b=>b.onclick=()=>{screen=b.dataset.go;render();});
  const sf=$('#portal-student-form',root);
  if(sf){
    const err=$('#portal-error',root),go=(n,k)=>{
      const name=cleanName(n),kelas=cleanKelas(k);
      if(name.length<2){err.textContent='Tulis nama lengkapmu (minimal 2 huruf).';return;}
      loginStudent(name,kelas);
    };
    sf.onsubmit=e=>{e.preventDefault();go(sf.elements.name.value,sf.elements.kelas.value);};
    $$('.portal-recent-btn',root).forEach(b=>b.onclick=()=>go(b.dataset.name,b.dataset.kelas));
  }
  const tf=$('#portal-teacher-form',root);
  if(tf){
    const err=$('#portal-error',root),inp=tf.elements.code;
    $('[data-eye]',root).onclick=()=>{inp.type=inp.type==='password'?'text':'password';};
    tf.onsubmit=e=>{
      e.preventDefault();
      if(Date.now()<lockedUntil){err.textContent=`Terlalu banyak percobaan. Coba lagi dalam ${Math.ceil((lockedUntil-Date.now())/1000)} detik.`;return;}
      if(hashCode(inp.value)===currentHash()){attempts=0;loginTeacher();return;}
      attempts++;inp.value='';
      if(attempts>=5){lockedUntil=Date.now()+30000;attempts=0;err.textContent='Kode salah 5 kali. Tunggu 30 detik sebelum mencoba lagi.';}
      else err.textContent='Kode akses salah.';
      inp.focus();
    };
  }
  $$('[data-act]',root).forEach(b=>b.onclick=()=>act(b.dataset.act,b));
  const pq=$('#pf-q',root),pk=$('#pf-kelas',root);
  if(pq)pq.oninput=()=>{panelFilter.q=pq.value.trim();renderTable();};
  if(pk)pk.onchange=()=>{panelFilter.kelas=pk.value;renderTable();};
  const pc=$('#pc-form',root);
  if(pc)pc.onsubmit=e=>{
    e.preventDefault();const msg=$('#pc-msg',root),f=pc.elements;
    const say=(t,ok)=>{msg.textContent=t;msg.className='portal-msg '+(ok?'is-ok':'is-bad');};
    if(hashCode(f.old.value)!==currentHash())return say('Kode lama tidak sesuai.',false);
    if(f.n1.value.length<6)return say('Kode baru minimal 6 karakter.',false);
    if(f.n1.value!==f.n2.value)return say('Pengulangan kode baru tidak sama.',false);
    rawSet(P_HASH,hashCode(f.n1.value));pc.reset();say('Kode akses guru berhasil diganti pada browser ini.',true);
  };
  if(root)root.onclick=e=>{
    const d=e.target.closest('[data-del]');if(!d)return;
    const id=d.dataset.del,src=d.dataset.src;
    if(!confirm('Hapus data siswa ini dari rekap? Tindakan ini tidak dapat dibatalkan.'))return;
    if(src==='import'){const i=getImports();delete i[id];jset(P_IMPORTS,i);}
    else{const p=getProfiles();if(p[id]&&p[id].role==='student')delete p[id];saveProfiles(p);const i=getImports();delete i[id];jset(P_IMPORTS,i);}
    renderTable();
  };
}

function act(name){
  if(name==='logout'){if(confirm('Keluar dari ArabPride? Progres tetap tersimpan di perangkat ini.'))logout();}
  else if(name==='open-app'){try{sessionStorage.setItem(S_PANEL_CLOSED,'1')}catch{}hideRoot();}
  else if(name==='close')hideRoot();
  else if(name==='dl'){const p=exportPayload();download(`progres-arabpride-${slug(p.name)}.json`,JSON.stringify(p,null,2),'application/json');const m=$('#portal-msg',root);if(m)m.textContent='File progres diunduh. Kirim file ini ke gurumu.';}
  else if(name==='copy'){
    const ta=$('.portal-code',root),m=$('#portal-msg',root);
    const done=()=>{m.textContent='Kode disalin. Tempel dan kirim ke gurumu.';};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(ta.value).then(done,()=>{ta.select();m.textContent='Pilih dan salin kode secara manual (tekan Ctrl+C).';});
    else{ta.select();try{document.execCommand('copy');done();}catch{m.textContent='Pilih dan salin kode secara manual.';}}
  }
  else if(name==='csv'){const rows=collectStudents();if(!rows.length){alert('Belum ada data untuk diunduh.');return;}download('rekap-arabpride.csv',csvOf(rows),'text/csv;charset=utf-8');}
  else if(name==='import')doImport();
}
async function doImport(){
  const msg=$('#pi-msg',root),files=[...$('#pi-file',root).files],code=$('#pi-code',root).value.trim();
  const say=(t,ok)=>{msg.textContent=t;msg.className='portal-msg '+(ok?'is-ok':'is-bad');};
  const texts=[];
  for(const f of files){if(f.size>300000){say(`File “${f.name}” terlalu besar.`,false);return;}texts.push([f.name,await f.text()]);}
  if(code)texts.push(['kode tempel',code]);
  if(!texts.length)return say('Pilih file atau tempel kode progres terlebih dahulu.',false);
  const imps=getImports();let ok=0;const bad=[];
  texts.forEach(([n,t])=>{try{const r=parseImport(t);const old=imps[r.id];if(!old||ts(r.exportedAt)>=ts(old.exportedAt))imps[r.id]=r;ok++;}catch(e){bad.push(`${n}: ${e.message}`);}});
  jset(P_IMPORTS,imps);
  say(`${ok} data siswa berhasil diimpor.${bad.length?' Gagal: '+bad.join('; '):''}`,ok>0&&!bad.length);
  if(ok){$('#pi-file',root).value='';$('#pi-code',root).value='';renderTable();}
}

/* ===== Chip pengguna di header ===== */
function buildChip(){
  const header=$('header.topbar');if(!header||!session||$('#portal-chip'))return;
  const t=session.role==='teacher',el=document.createElement('div');
  el.className='portal-chip';el.id='portal-chip';
  el.innerHTML=`<button type="button" class="portal-chip-btn" aria-haspopup="true" aria-expanded="false"><span aria-hidden="true">${t?'🧑‍🏫':'🎒'}</span><span class="portal-chip-name">${esc(session.name)}</span></button>
  <div class="portal-menu" hidden><p class="portal-menu-who"><b>${esc(session.name)}</b><small>${t?'Guru':'Siswa'}${session.kelas?' · '+esc(session.kelas):''}</small></p>
  ${t?'<button type="button" data-m="panel">📊 Panel Guru</button>':'<button type="button" data-m="export">📤 Kirim progres ke guru</button>'}
  <button type="button" data-m="logout">🚪 Keluar</button></div>`;
  header.append(el);header.classList.add('has-portal');
  const btn=$('.portal-chip-btn',el),menu=$('.portal-menu',el);
  const close=()=>{menu.hidden=true;btn.setAttribute('aria-expanded','false');};
  btn.onclick=e=>{e.stopPropagation();const open=menu.hidden;menu.hidden=!open;btn.setAttribute('aria-expanded',String(open));};
  document.addEventListener('click',e=>{if(!el.contains(e.target))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  menu.onclick=e=>{
    const b=e.target.closest('[data-m]');if(!b)return;close();
    if(b.dataset.m==='logout'){if(confirm('Keluar dari ArabPride? Progres tetap tersimpan di perangkat ini.'))logout();}
    else if(b.dataset.m==='export'){snapshot();showRoot('export');}
    else if(b.dataset.m==='panel')showRoot('panel');
  };
}

/* ===== Inisialisasi ===== */
document.addEventListener('DOMContentLoaded',()=>{
  root=document.createElement('div');root.id='portal-root';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Portal ArabPride');root.hidden=true;
  document.body.append(root);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!root.hidden&&isLoggedIn()&&screen!=='role')hideRoot();});
  if(!session){showRoot('role');return;}
  buildChip();
  let closed=false;try{closed=sessionStorage.getItem(S_PANEL_CLOSED)==='1'}catch{}
  if(session.role==='teacher'&&!closed)showRoot('panel');
});
})();
