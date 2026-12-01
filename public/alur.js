/* ArabPride 2.6 — Alur Belajar Terpandu di halaman pilihan fitur (Home).
   Menampilkan panduan: Pre-test → jelajahi fitur belajar → Post-test → Hasil Belajar,
   lengkap dengan lencana pada kartu fitur dan peringatan lunak sebelum Post-test.
   File ini hanya MEMBACA progres dan menambah elemen baru; kode fitur lama tidak diubah. */
(()=>{
'use strict';
const K='arabpride.v2.progress';
// Fitur belajar yang dilacak (sama dengan daftar pada Dashboard Perkembangan).
const TRACK=[['reading','Ruang Baca'],['dictionary','Kamus Mini'],['laboratory','Laboratorium Nahwu-Sharaf'],['listening','Listening Corner'],['writing','Writing Studio'],['reading-challenge','Reading Challenge']];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

const isTeacher=()=>{try{const s=JSON.parse(localStorage.getItem('arabpride.portal.session'));return !!s&&s.role==='teacher'}catch{return false}};
function progress(){
  let p={};try{p=JSON.parse(localStorage.getItem(K))||{}}catch{}
  const done=Array.isArray(p.completed)?p.completed:[],sc=p.scores&&typeof p.scores==='object'?p.scores:{};
  const num=x=>typeof x==='number'&&Number.isFinite(x)?x:null;
  const finished=TRACK.filter(([id])=>done.includes(id)).map(([id])=>id);
  const next=TRACK.find(([id])=>!done.includes(id))||null;
  return {pre:num(sc.pre),post:num(sc.post),finished,count:finished.length,next};
}
function stepOf(s){
  if(s.pre==null)return 1;
  if(s.post!=null)return 4;
  if(s.count<TRACK.length)return 2;
  return 3;
}

/* ---------- Banner panduan ---------- */
function bannerHTML(s){
  const step=stepOf(s),total=TRACK.length;
  const st=(n,title,status)=>{
    const done=n===1?s.pre!=null:n===2?s.count>=total:n===3?s.post!=null:(s.pre!=null&&s.post!=null);
    const cls=done&&step!==n?'is-done':step===n?'is-current':'is-todo';
    return `<li class="alur-step ${cls}"${step===n?' aria-current="step"':''}><span class="alur-num" aria-hidden="true">${done&&step!==n?'✓':n}</span><div><b>${title}</b><small>${status}</small></div></li>`;
  };
  const diff=s.pre!=null&&s.post!=null?s.post-s.pre:null;
  let head,body,cta,route;
  if(step===1){
    head='Mulai dari Pre-test';
    body='Kerjakan Pre-test lebih dulu agar kemajuanmu nanti bisa dibandingkan. Jawablah apa adanya; hasilnya hanya untuk melihat perkembanganmu.';
    cta='Mulai Pre-test';route='assessment';
  }else if(step===2){
    head='Sekarang, jelajahi fitur belajar';
    body=s.count===0?'Pre-test selesai. Lanjutkan dengan menjelajahi fitur belajar, mulai dari '+s.next[1]+'.':`Kamu sudah menyelesaikan ${s.count} dari ${total} fitur belajar. Lanjutkan dengan ${s.next[1]}.`;
    cta='Buka '+s.next[1];route=s.next[0];
  }else if(step===3){
    head='Saatnya Post-test';
    body='Semua fitur belajar sudah kamu jelajahi. Kerjakan Post-test untuk melihat seberapa jauh kemajuanmu.';
    cta='Kerjakan Post-test';route='post-assessment';
  }else{
    head='Lihat perkembanganmu';
    body=diff>0?`Nilai Pre-test ${s.pre}, Post-test ${s.post}: naik ${diff} poin. Hebat, pertahankan semangat belajarmu!`:diff<0?`Nilai Pre-test ${s.pre}, Post-test ${s.post}: turun ${Math.abs(diff)} poin. Ulangi materi yang masih terasa sulit, lalu coba lagi.`:`Nilai Pre-test ${s.pre}, Post-test ${s.post}: tetap sama. Perdalam lagi materi yang masih sulit.`;
    cta='Buka Dashboard Perkembangan';route='report';
  }
  const pct=Math.round(s.count/total*100);
  return `<p class="eyebrow">ALUR BELAJARMU</p><h2 class="alur-title">${head}</h2><p class="alur-body">${body}</p>
  <ol class="alur-steps">${st(1,'Pre-test',s.pre!=null?'Selesai · nilai '+s.pre:'Belum dikerjakan')}${st(2,'Jelajahi fitur',`${s.count} dari ${total} fitur`)}${st(3,'Post-test',s.post!=null?'Selesai · nilai '+s.post:'Setelah belajar')}${st(4,'Hasil Belajar',s.pre!=null&&s.post!=null?'Siap dilihat':'Lihat perkembangan')}</ol>
  <div class="alur-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${s.count}" aria-label="Fitur belajar yang sudah diselesaikan"><i style="width:${pct}%"></i></div>
  <div class="alur-actions"><button type="button" class="primary-button alur-cta" data-route="${route}">${cta} →</button><span class="alur-free">Kamu tetap bebas membuka fitur mana saja kapan saja.</span></div>`;
}

/* ---------- Lencana pada kartu fitur ---------- */
function badges(s){
  const step=stepOf(s);
  $$('#home-hub .alur-badge').forEach(b=>b.remove());
  const put=(route,text,cls)=>{const b=$(`#home-hub .home-menu-button[data-route="${route}"]`);if(!b)return;const t=document.createElement('small');t.className='alur-badge '+cls;t.textContent=text;b.append(t);};
  if(s.pre!=null)put('assessment','✓ Selesai','is-done');else put('assessment','Mulai di sini','is-go');
  TRACK.forEach(([id])=>{
    if(s.finished.includes(id))put(id,'✓ Selesai','is-done');
    else if(step===2&&s.next&&s.next[0]===id)put(id,'Berikutnya','is-go');
  });
  if(s.post!=null)put('post-assessment','✓ Selesai','is-done');
  else if(step===3)put('post-assessment','Waktunya','is-go');
  else put('post-assessment','Setelah belajar','is-wait');
  if(step===4)put('report','Lihat hasil','is-go');
}

function refresh(){
  const hub=$('#home-hub');if(!hub||isTeacher())return;
  const s=progress();
  let box=$('#alur-guide',hub);
  if(!box){
    box=document.createElement('section');box.id='alur-guide';box.className='alur-guide';box.setAttribute('aria-label','Alur belajar');
    const head=$('.home-screen-head',hub);
    if(head)head.insertAdjacentElement('afterend',box);else hub.prepend(box);
  }
  box.innerHTML=bannerHTML(s);
  badges(s);
}

/* ---------- Peringatan lunak sebelum Post-test ---------- */
let bypass=false,opener=null;
function closeModal(){
  const m=$('#alur-modal');if(m)m.remove();
  document.removeEventListener('keydown',onKey,true);
  if(opener&&opener.focus)opener.focus({preventScroll:true});opener=null;
}
function onKey(e){if(e.key==='Escape'){e.stopPropagation();closeModal();}}
function openModal(s,el){
  closeModal();opener=el;
  const reasons=[];
  if(s.pre==null)reasons.push('Kamu belum mengerjakan <b>Pre-test</b>, sehingga Dashboard belum bisa membandingkan nilai awal dan nilai akhirmu.');
  if(s.count<TRACK.length)reasons.push(`Kamu baru menyelesaikan <b>${s.count} dari ${TRACK.length}</b> fitur belajar.`);
  const goRoute=s.pre==null?'assessment':s.next?s.next[0]:'report';
  const goLabel=s.pre==null?'Kerjakan Pre-test dulu':'Kembali belajar';
  const m=document.createElement('div');m.id='alur-modal';m.className='alur-modal';
  m.innerHTML=`<div class="alur-dialog" role="dialog" aria-modal="true" aria-labelledby="alur-mt"><h3 id="alur-mt">Mau langsung ke Post-test?</h3>${reasons.map(r=>`<p>${r}</p>`).join('')}<p>Post-test paling bermakna setelah kamu belajar, tetapi kamu boleh melanjutkannya sekarang.</p><div class="alur-dialog-actions"><button type="button" class="primary-button" data-alur="go">${goLabel}</button><button type="button" class="secondary" data-alur="continue">Tetap lanjut Post-test</button></div></div>`;
  document.body.append(m);
  document.addEventListener('keydown',onKey,true);
  m.addEventListener('click',e=>{
    if(e.target===m){closeModal();return;}
    const b=e.target.closest('[data-alur]');if(!b)return;
    if(b.dataset.alur==='continue'){const el2=opener;closeModal();bypass=true;if(el2)el2.click();}
    else{closeModal();const t=$(`#home-hub .home-menu-button[data-route="${goRoute}"]`);if(t)t.click();}
  });
  const f=$('[data-alur="go"]',m);if(f)f.focus();
}
// Didaftarkan pada fase capture di window agar berjalan sebelum navigasi aplikasi.
window.addEventListener('click',e=>{
  if(bypass){bypass=false;return;}
  if(isTeacher())return;
  const el=e.target.closest&&e.target.closest('[data-route="post-assessment"]');
  if(!el||el.closest('#alur-modal'))return;
  const s=progress();
  if(s.pre!=null&&s.count>=TRACK.length)return;
  e.preventDefault();e.stopPropagation();
  openModal(s,el);
},true);

/* ---------- Inisialisasi ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  const hub=$('#home-hub');if(!hub)return;
  refresh();
  new MutationObserver(()=>{if(!hub.hidden)refresh();}).observe(hub,{attributes:true,attributeFilter:['hidden']});
});
})();
