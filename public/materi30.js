/* ArabPride 2.4 — Koleksi 30 materi untuk Laboratorium Nahwu-Sharaf, Listening Corner,
   Writing Studio, dan Reading Challenge. Bagian ini hanya MENAMBAHKAN blok baru di bawah
   isi lama setiap panel; elemen, data, dan fungsi lama tidak diubah. */
(()=>{
 'use strict';
 const D=window.ArabPrideMateri30;
 if(!D)return;
 const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const STORE='arabpride.materi30.progress';
 const blank=()=>({lab:[],listen:[],read:[],write:[]});
 const load=()=>{try{const p=JSON.parse(localStorage.getItem(STORE));return Object.assign(blank(),p||{})}catch{return blank()}};
 let prog=load();
 const persist=()=>{try{localStorage.setItem(STORE,JSON.stringify(prog))}catch(e){console.warn('Penyimpanan progres 30 materi tidak tersedia',e)}};

 /* Normalisasi teks Arab: hapus harakat/tatwil, samakan bentuk alif dan ya, buang tanda baca. */
 const norm=s=>String(s).replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي')
  .replace(/[.،,؟?!:;"“”'’()\[\]«»_\-–—]/g,' ').replace(/\s+/g,' ').trim();

 function speak(text,rate){
  if(!('speechSynthesis' in window)){alert('Browser belum mendukung audio otomatis.');return;}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);u.lang='ar-SA';u.rate=rate||.78;
  const v=speechSynthesis.getVoices().find(x=>/^ar/i.test(x.lang));if(v)u.voice=v;
  speechSynthesis.speak(u);
 }
 /* Putar urutan pilihan secara deterministik agar posisi jawaban benar bervariasi. */
 const rot=(o,a,seed)=>{const n=o.length,k=(seed*2+1)%n,r=o.slice(k).concat(o.slice(0,k));return [r,r.indexOf(o[a])]};

 function collection(key,panelId,cfg){
  const panel=$('#'+panelId);if(!panel||$('#m30-'+key))return;
  const data=D[key],items=data.items,N=items.length;
  const groupOf=i=>data.groups.findIndex(g=>i+1>=g.from&&i+1<=g.to);
  const sec=document.createElement('section');sec.className='m30';sec.id='m30-'+key;
  sec.innerHTML=`<div class="m30-head"><div><p class="eyebrow">KOLEKSI ${N} MATERI</p><h4>${esc(cfg.title)}</h4><p class="v2-hint">${esc(cfg.desc)}</p></div><span class="pill m30-count"></span></div>
   <div class="m30-groups" role="tablist" aria-label="Kelompok materi"></div>
   <div class="m30-chips" aria-label="Pilih nomor materi"></div>
   <div class="m30-stage" aria-live="polite"></div>
   <div class="m30-nav"><button type="button" class="secondary" data-m30-prev>← Sebelumnya</button><span class="m30-pos"></span><button type="button" class="secondary" data-m30-next>Berikutnya →</button></div>`;
  panel.append(sec);
  const groupsBox=$('.m30-groups',sec),chipsBox=$('.m30-chips',sec),stage=$('.m30-stage',sec);
  let cur=0,filter=-1;
  groupsBox.innerHTML=[`<button type="button" class="tab active" data-g="-1">Semua (${N})</button>`].concat(data.groups.map((g,gi)=>`<button type="button" class="tab" data-g="${gi}">${esc(g.name)} · ${g.from}–${g.to}</button>`)).join('');
  chipsBox.innerHTML=items.map((_,i)=>`<button type="button" class="m30-chip" data-i="${i}" aria-label="Materi ${i+1}">${i+1}</button>`).join('');
  const isDone=i=>prog[key].includes(i+1);
  function refresh(){
   $$('.m30-chip',sec).forEach((c,i)=>{c.classList.toggle('active',i===cur);c.classList.toggle('done',isDone(i));c.hidden=filter>=0&&groupOf(i)!==filter;});
   $$('[data-g]',groupsBox).forEach(b=>b.classList.toggle('active',Number(b.dataset.g)===filter));
   $('.m30-count',sec).textContent=`${prog[key].length}/${N} selesai`;
   $('.m30-pos',sec).textContent=`Materi ${cur+1} dari ${N}`;
   $('[data-m30-prev]',sec).disabled=cur===0;$('[data-m30-next]',sec).disabled=cur===N-1;
  }
  function done(i){
   if(!isDone(i)){prog[key].push(i+1);persist();if(prog[key].length===1&&typeof window.arabprideMark==='function'){try{window.arabprideMark(cfg.markId)}catch(e){}}}
   refresh();injectDash();
  }
  function open(i){
   cur=i;const gi=groupOf(i);if(filter>=0&&gi!==filter)filter=gi;
   cfg.render(items[i],i,stage,{done:()=>done(i),group:data.groups[gi]});refresh();
  }
  sec.addEventListener('click',e=>{
   const c=e.target.closest('.m30-chip');if(c){open(Number(c.dataset.i));return;}
   const g=e.target.closest('[data-g]');if(g){filter=Number(g.dataset.g);const first=filter<0?cur:data.groups[filter].from-1;if(filter>=0&&groupOf(cur)!==filter)open(first);else refresh();return;}
   if(e.target.closest('[data-m30-prev]')&&cur>0)open(cur-1);
   if(e.target.closest('[data-m30-next]')&&cur<N-1)open(cur+1);
  });
  open(0);
 }

 /* ---------- Laboratorium Nahwu-Sharaf ---------- */
 function renderLab(it,i,stage,ctx){
  const [opts,ai]=rot(it.o,it.a,i);
  stage.innerHTML=`<details class="m30-note"><summary>Ringkasan kelompok: ${esc(ctx.group.name)}</summary><p>${esc(ctx.group.note||'')}</p></details>
   <article class="v2-exercise m30-card"><p class="m30-meta">Materi ${i+1} · ${esc(it.t)}</p><p class="v2-arabic" dir="rtl" lang="ar">${it.s}</p><h5>${esc(it.q)}</h5>
   ${opts.map((o,j)=>`<label class="v2-option"><input type="radio" name="m30-lab-opt" value="${j}"> <span dir="auto">${o}</span></label>`).join('')}
   <div class="m30-actions"><button type="button" class="primary-button" data-check>Periksa jawaban</button><button type="button" class="secondary" data-say>♫ Dengarkan</button></div>
   <p class="v2-feedback" aria-live="polite"></p></article>`;
  $('[data-say]',stage).onclick=()=>speak(it.s);
  $('[data-check]',stage).onclick=()=>{
   const c=$('input[name="m30-lab-opt"]:checked',stage),out=$('.v2-feedback',stage);
   if(!c){out.textContent='Pilih jawaban terlebih dahulu.';return;}
   const ok=Number(c.value)===ai;out.textContent=(ok?'Benar! ':'Belum tepat. ')+it.e;
   if(ok)ctx.done();
  };
 }

 /* ---------- Listening Corner ---------- */
 function renderListen(it,i,stage,ctx){
  const [opts,ai]=rot(it.o,it.a,i);
  stage.innerHTML=`<article class="v2-exercise m30-card"><p class="m30-meta">Materi ${i+1} · ${esc(ctx.group.name)}</p>
   <div class="m30-actions"><button type="button" class="primary-button" data-play>♫ Putar</button><button type="button" class="secondary" data-slow>🐢 Putar pelan</button><button type="button" class="secondary" data-toggle>Tampilkan teks Arab</button></div>
   <p class="v2-arabic m30-hidden" dir="rtl" lang="ar" data-text>${it.ar}</p>
   <p class="v2-hint">Dengarkan dulu, lalu jawab. Teks dan terjemahan akan terbuka setelah kamu memeriksa jawaban.</p>
   <h5>${esc(it.q)}</h5>
   ${opts.map((o,j)=>`<label class="v2-option"><input type="radio" name="m30-listen-opt" value="${j}"> <span>${esc(o)}</span></label>`).join('')}
   <div class="m30-actions"><button type="button" class="primary-button" data-check>Periksa jawaban</button></div>
   <p class="v2-feedback" aria-live="polite"></p><p class="v2-hint m30-hidden" data-trans><b>Terjemahan:</b> ${esc(it.id)}</p></article>`;
  const txt=$('[data-text]',stage);
  $('[data-play]',stage).onclick=()=>speak(it.ar,.78);
  $('[data-slow]',stage).onclick=()=>speak(it.ar,.5);
  $('[data-toggle]',stage).onclick=e=>{const h=txt.classList.toggle('m30-hidden');e.currentTarget.textContent=h?'Tampilkan teks Arab':'Sembunyikan teks Arab';};
  $('[data-check]',stage).onclick=()=>{
   const c=$('input[name="m30-listen-opt"]:checked',stage),out=$('.v2-feedback',stage);
   if(!c){out.textContent='Pilih salah satu jawaban.';return;}
   const ok=Number(c.value)===ai;out.textContent=ok?'Benar! Pemahaman menyimakmu tepat.':'Belum tepat. Dengarkan kembali, lalu bandingkan dengan terjemahan di bawah.';
   txt.classList.remove('m30-hidden');$('[data-toggle]',stage).textContent='Sembunyikan teks Arab';$('[data-trans]',stage).classList.remove('m30-hidden');
   if(ok)ctx.done();
  };
 }

 /* ---------- Reading Challenge ---------- */
 function renderRead(it,i,stage,ctx){
  stage.innerHTML=`<article class="v2-exercise m30-card"><p class="m30-meta">Materi ${i+1} · ${esc(ctx.group.name)}</p>
   <h4 class="m30-title" dir="rtl" lang="ar">${it.t}</h4><p class="v2-hint">${esc(it.sub)}</p>
   <div class="m30-passage" dir="rtl" lang="ar">${it.ar}</div>
   <div class="m30-actions"><button type="button" class="secondary" data-play>♫ Dengarkan bacaan</button></div>
   <details class="m30-note"><summary>Lihat terjemahan acuan</summary><p>${esc(it.id)}</p></details>
   <h5>Pertanyaan pemahaman</h5>
   ${it.qs.map((q,j)=>{const [o]=rot(q[1],q[2],i+j*3);return `<fieldset class="m30-q"><legend>${j+1}. ${esc(q[0])}</legend>${o.map((x,k)=>`<label class="v2-option"><input type="radio" name="m30-read-q${j}" value="${esc(x)}"> <span>${esc(x)}</span></label>`).join('')}<small class="m30-qres" aria-live="polite"></small></fieldset>`}).join('')}
   <div class="m30-actions"><button type="button" class="primary-button" data-check>Periksa jawaban</button></div><p class="v2-feedback" aria-live="polite"></p></article>`;
  $('[data-play]',stage).onclick=()=>speak(it.ar);
  $('[data-check]',stage).onclick=()=>{
   let right=0,answered=0;
   it.qs.forEach((q,j)=>{
    const c=$(`input[name="m30-read-q${j}"]:checked`,stage),res=$$('.m30-qres',stage)[j];
    if(!c){res.textContent='Belum dijawab.';return;}
    answered++;const ok=c.value===q[1][q[2]];if(ok)right++;
    res.textContent=ok?'✔ Benar':'✘ Belum tepat — baca kembali bagian yang berkaitan.';res.className='m30-qres '+(ok?'ok':'no');
   });
   const out=$('.v2-feedback',stage);
   if(answered<it.qs.length){out.textContent='Jawab semua pertanyaan terlebih dahulu.';return;}
   out.textContent=right===it.qs.length?'Benar semua! Kamu memahami isi bacaan.':`Skor ${right}/${it.qs.length}. Baca kembali teks lalu coba lagi.`;
   if(right===it.qs.length)ctx.done();
  };
 }

 /* ---------- Writing Studio ---------- */
 const KIND={T:'Terjemahkan',S:'Susun kata',L:'Lengkapi'};
 function renderWrite(it,i,stage,ctx){
  const accepted=it.ans.map(norm).concat(it.k==='L'?it.ans.map(a=>norm(it.s.replace('____',a))):[]);
  stage.innerHTML=`<article class="v2-exercise m30-card"><p class="m30-meta">Materi ${i+1} · ${esc(ctx.group.name)} · <span class="v2-tag">${KIND[it.k]}</span></p>
   <h5>${esc(it.p)}</h5>${it.s?`<p class="v2-arabic" dir="rtl" lang="ar">${esc(it.s)}</p>`:''}
   ${it.w?`<div class="m30-words" dir="rtl">${it.w.map(w=>`<button type="button" class="m30-word" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div><p class="v2-hint">Klik kata untuk menyusunnya ke kolom jawaban, atau ketik sendiri.</p>`:''}
   <textarea rows="2" dir="rtl" lang="ar" placeholder="اكتب إجابتك هنا" aria-label="Jawaban bahasa Arab" data-ans></textarea>
   <div class="m30-actions"><button type="button" class="primary-button" data-check>Periksa jawaban</button><button type="button" class="secondary" data-show>Lihat contoh jawaban</button><button type="button" class="secondary" data-clear>Hapus</button></div>
   <p class="v2-feedback" aria-live="polite"></p><p class="v2-hint" data-model></p>
   <p class="v2-hint">Harakat tidak wajib diketik. Pemeriksaan berbasis pola latihan; variasi lain yang benar mungkin belum terdaftar, jadi bandingkan dengan contoh jawaban atau tanyakan kepada guru.</p></article>`;
  const ta=$('[data-ans]',stage),out=$('.v2-feedback',stage),model=$('[data-model]',stage);
  const showModel=()=>{model.innerHTML=`<b>Contoh jawaban:</b> <span dir="rtl" lang="ar" class="m30-model">${esc(it.ans[0])}</span><br><b>Catatan:</b> ${esc(it.n)}`;};
  $$('.m30-word',stage).forEach(b=>b.onclick=()=>{ta.value=(ta.value.trim()+' '+b.dataset.w).trim()+' ';ta.focus();});
  $('[data-clear]',stage).onclick=()=>{ta.value='';out.textContent='';ta.focus();};
  $('[data-show]',stage).onclick=showModel;
  $('[data-check]',stage).onclick=()=>{
   const v=norm(ta.value);
   if(!v){out.textContent='Tulis jawabanmu terlebih dahulu.';return;}
   if(accepted.includes(v)){out.textContent='Tepat! Jawabanmu sesuai dengan pola latihan.';showModel();ctx.done();return;}
   const ref=norm(it.ans[0]).split(' '),have=new Set(v.split(' ')),found=ref.filter(w=>have.has(w)).length;
   out.textContent=found===ref.length?'Kata-katanya sudah lengkap, tetapi urutan atau susunannya belum sesuai. Coba periksa lagi.':`Belum sesuai. ${found} dari ${ref.length} kata kunci sudah ada. Periksa kembali fi’il, fa’il, dan objeknya.`;
  };
 }

 /* ---------- Ringkasan progres di Dashboard (ditambahkan, tidak mengganti isi lama) ---------- */
 const DASH=[['lab','Laboratorium Nahwu-Sharaf'],['listen','Listening Corner'],['read','Reading Challenge'],['write','Writing Studio']];
 function injectDash(){
  const root=$('#dashboard-content');if(!root||$('#m30-dash',root))return;
  const box=document.createElement('div');box.className='v2-exercise';box.id='m30-dash';
  box.innerHTML=`<h4>Progres Koleksi 30 Materi</h4>${DASH.map(([k,l])=>{const n=prog[k].length;return `<div class="v2-progress-row"><span>${l}</span><b>${n}/30 materi</b><div class="v2-progress"><i style="width:${Math.round(n/30*100)}%"></i></div></div>`}).join('')}<button type="button" class="secondary" id="m30-reset">Hapus progres 30 materi</button>`;
  root.append(box);
  $('#m30-reset',box).onclick=()=>{if(confirm('Hapus progres Koleksi 30 Materi di browser ini?')){prog=blank();persist();location.reload();}};
 }
 function watchDash(tries=0){
  const root=$('#dashboard-content');
  if(!root){if(tries<40)setTimeout(()=>watchDash(tries+1),250);return;}
  injectDash();new MutationObserver(injectDash).observe(root,{childList:true});
 }

 function init(){
  collection('lab','laboratory',{title:'30 Latihan Nahwu-Sharaf',desc:'Tiga kelompok latihan: jenis kata, fungsi nahwu, dan sharaf. Setiap soal dilengkapi pembahasan.',markId:'laboratory',render:renderLab});
  collection('listen','listening',{title:'30 Materi Menyimak',desc:'Dengarkan kalimat atau percakapan pendek, jawab pertanyaan, lalu buka teks dan terjemahannya.',markId:'listening',render:renderListen});
  collection('read','reading-challenge',{title:'30 Bacaan Tantangan',desc:'Tiga puluh bacaan pendek berharakat dengan dua pertanyaan pemahaman pada setiap bacaan.',markId:'reading-challenge',render:renderRead});
  collection('write','writing',{title:'30 Latihan Menulis',desc:'Latihan menerjemahkan, menyusun kata, dan melengkapi kalimat bahasa Arab dengan catatan kaidah.',markId:'writing',render:renderWrite});
  watchDash();
 }
 /* materi30.js dimuat setelah arabpride-v2.js, sehingga init v2 (DOMContentLoaded) berjalan lebih dulu. */
 if(document.readyState==='complete')init();else document.addEventListener('DOMContentLoaded',init);
})();
