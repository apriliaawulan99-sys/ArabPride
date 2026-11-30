/* ArabPride 2.2 — Home sebagai layar utama, tombol membuka halaman fitur terpisah.
   Seluruh konten inti tetap dirender oleh app.js/extra.js/enhancements.js. */
(()=>{
 'use strict';
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const STORE='arabpride.v2.progress';
 const read=()=>{try{return JSON.parse(localStorage.getItem(STORE))||{completed:[],scores:{},words:[],activities:[]}}catch{return {completed:[],scores:{},words:[],activities:[]}}};
 let state=read();let currentRoute='home',routeStack=[];
 const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(state))}catch(e){console.warn('Penyimpanan progres tidak tersedia',e)}};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const panel=(id,title,sub,html)=>{const n=document.createElement('section');n.className='panel v2-panel';n.id=id;n.innerHTML=`<div class="panel-title"><div><p class="eyebrow">ARABPRIDE LEARNING</p><h3>${title}</h3><p>${sub}</p></div></div>${html}`;$('#learning').append(n);return n};
 const vocab=[
  ['كِتَابٌ','buku','Benda','Isim','هَذَا كِتَابٌ جَدِيدٌ','Ini buku baru.'],['قَلَمٌ','pena','Sekolah','Isim','هَذَا قَلَمٌ','Ini sebuah pena.'],['مَدْرَسَةٌ','sekolah / madrasah','Sekolah','Isim','أَذْهَبُ إِلَى الْمَدْرَسَةِ','Aku pergi ke sekolah.'],['مُعَلِّمٌ','guru laki-laki','Sekolah','Isim','الْمُعَلِّمُ فِي الْفَصْلِ','Guru berada di kelas.'],['طَالِبٌ','siswa laki-laki','Sekolah','Isim','الطَّالِبُ يَقْرَأُ','Siswa itu membaca.'],['بَيْتٌ','rumah','Rumah','Isim','هَذَا بَيْتٌ','Ini rumah.'],['أُمٌّ','ibu','Keluarga','Isim','أُمِّي فِي الْبَيْتِ','Ibuku di rumah.'],['أَبٌ','ayah','Keluarga','Isim','أَبِي يَعْمَلُ','Ayahku bekerja.'],['مَاءٌ','air','Alam','Isim','أَشْرَبُ الْمَاءَ','Aku minum air.'],['شَجَرَةٌ','pohon','Alam','Isim','الشَّجَرَةُ كَبِيرَةٌ','Pohon itu besar.'],['يَقْرَأُ','membaca','Kegiatan','Fi’il mudhari’','يَقْرَأُ الطَّالِبُ الْكِتَابَ','Siswa membaca buku.'],['يَكْتُبُ','menulis','Kegiatan','Fi’il mudhari’','يَكْتُبُ الدَّرْسَ','Ia menulis pelajaran.'],['يَذْهَبُ','pergi','Kegiatan','Fi’il mudhari’','يَذْهَبُ إِلَى الْمَدْرَسَةِ','Ia pergi ke sekolah.'],['يَجْلِسُ','duduk','Kegiatan','Fi’il mudhari’','يَجْلِسُ الطَّالِبُ','Siswa itu duduk.'],['فِي','di / dalam','Kata tugas','Huruf jar','الْكِتَابُ فِي الْحَقِيبَةِ','Buku ada di dalam tas.'],['إِلَى','ke / menuju','Kata tugas','Huruf jar','إِلَى الْمَدْرَسَةِ','Ke sekolah.'],['مَعَ','bersama','Kata tugas','Isim / zharaf','مَعَ أُسْرَتِي','Bersama keluargaku.'],['الْيَوْمُ','hari ini / hari','Waktu','Isim','الْيَوْمُ جَمِيلٌ','Hari ini indah.']
["بَابٌ", "pintu", "Rumah", "Isim", "هَذَا بَابٌ كَبِيرٌ", "Ini pintu besar."],
["نَافِذَةٌ", "jendela", "Rumah", "Isim", "النَّافِذَةُ مَفْتُوحَةٌ", "Jendela itu terbuka."],
["غُرْفَةٌ", "kamar", "Rumah", "Isim", "غُرْفَتِي نَظِيفَةٌ", "Kamarku bersih."],
["مَطْبَخٌ", "dapur", "Rumah", "Isim", "أُمِّي فِي الْمَطْبَخِ", "Ibuku di dapur."],
["كُرْسِيٌّ", "kursi", "Rumah", "Isim", "الْكُرْسِيُّ جَدِيدٌ", "Kursi itu baru."],
["طَاوِلَةٌ", "meja", "Rumah", "Isim", "الْكِتَابُ عَلَى الطَّاوِلَةِ", "Buku berada di atas meja."],
["سَرِيرٌ", "tempat tidur", "Rumah", "Isim", "السَّرِيرُ فِي الْغُرْفَةِ", "Tempat tidur ada di kamar."],
["حَقِيبَةٌ", "tas", "Sekolah", "Isim", "حَقِيبَتِي جَمِيلَةٌ", "Tasku bagus."],
["دَفْتَرٌ", "buku tulis", "Sekolah", "Isim", "هَذَا دَفْتَرٌ", "Ini buku tulis."],
["مِمْحَاةٌ", "penghapus", "Sekolah", "Isim", "أَيْنَ الْمِمْحَاةُ؟", "Di mana penghapus itu?"],
["مِسْطَرَةٌ", "penggaris", "Sekolah", "Isim", "الْمِسْطَرَةُ طَوِيلَةٌ", "Penggaris itu panjang."],
["سَبُّورَةٌ", "papan tulis", "Sekolah", "Isim", "الْمُعَلِّمُ أَمَامَ السَّبُّورَةِ", "Guru berada di depan papan tulis."],
["فَصْلٌ", "kelas", "Sekolah", "Isim", "الطُّلَّابُ فِي الْفَصْلِ", "Para siswa berada di kelas."],
["دَرْسٌ", "pelajaran", "Sekolah", "Isim", "الدَّرْسُ سَهْلٌ", "Pelajaran itu mudah."],
["كِتَابَةٌ", "penulisan", "Sekolah", "Isim", "الْكِتَابَةُ مُفِيدَةٌ", "Menulis itu bermanfaat."],
["قِرَاءَةٌ", "membaca", "Sekolah", "Isim", "الْقِرَاءَةُ مُمْتِعَةٌ", "Membaca itu menyenangkan."],
["مَسْجِدٌ", "masjid", "Tempat", "Isim", "الْمَسْجِدُ قَرِيبٌ", "Masjid itu dekat."],
["مَكْتَبَةٌ", "perpustakaan", "Tempat", "Isim", "أَقْرَأُ فِي الْمَكْتَبَةِ", "Aku membaca di perpustakaan."],
["سُوقٌ", "pasar", "Tempat", "Isim", "أَبِي فِي السُّوقِ", "Ayahku di pasar."],
["مُسْتَشْفًى", "rumah sakit", "Tempat", "Isim", "الْمُسْتَشْفَى كَبِيرٌ", "Rumah sakit itu besar."],
["حَدِيقَةٌ", "taman", "Tempat", "Isim", "الْأَطْفَالُ فِي الْحَدِيقَةِ", "Anak-anak berada di taman."],
["مَدِينَةٌ", "kota", "Tempat", "Isim", "هَذِهِ مَدِينَةٌ جَمِيلَةٌ", "Ini kota yang indah."],
["قَرْيَةٌ", "desa", "Tempat", "Isim", "جَدِّي فِي الْقَرْيَةِ", "Kakekku berada di desa."],
["شَارِعٌ", "jalan", "Tempat", "Isim", "الشَّارِعُ وَاسِعٌ", "Jalan itu luas."],
["سَيَّارَةٌ", "mobil", "Kendaraan", "Isim", "السَّيَّارَةُ سَرِيعَةٌ", "Mobil itu cepat."],
["حَافِلَةٌ", "bus", "Kendaraan", "Isim", "أَرْكَبُ الْحَافِلَةَ", "Aku naik bus."],
["دَرَّاجَةٌ", "sepeda", "Kendaraan", "Isim", "عِنْدِي دَرَّاجَةٌ", "Aku mempunyai sepeda."],
["طَائِرَةٌ", "pesawat", "Kendaraan", "Isim", "الطَّائِرَةُ فِي السَّمَاءِ", "Pesawat berada di langit."],
["طَعَامٌ", "makanan", "Makanan", "Isim", "الطَّعَامُ لَذِيذٌ", "Makanan itu lezat."],
["خُبْزٌ", "roti", "Makanan", "Isim", "آكُلُ الْخُبْزَ", "Aku makan roti."],
["أَرُزٌّ", "nasi", "Makanan", "Isim", "أُحِبُّ الْأَرُزَّ", "Aku suka nasi."],
["حَلِيبٌ", "susu", "Minuman", "Isim", "أَشْرَبُ الْحَلِيبَ", "Aku minum susu."],
["شَايٌ", "teh", "Minuman", "Isim", "أُرِيدُ شَايًا", "Aku ingin teh."],
["عَصِيرٌ", "jus", "Minuman", "Isim", "هَذَا عَصِيرُ التُّفَّاحِ", "Ini jus apel."],
["تُفَّاحَةٌ", "apel", "Makanan", "Isim", "التُّفَّاحَةُ حَمْرَاءُ", "Apel itu merah."],
["مَوْزٌ", "pisang", "Makanan", "Isim", "الْمَوْزُ لَذِيذٌ", "Pisang itu enak."],
["بَيْضٌ", "telur", "Makanan", "Isim", "آكُلُ الْبَيْضَ", "Aku makan telur."],
["سَمَكٌ", "ikan", "Makanan", "Isim", "السَّمَكُ فِي الْمَاءِ", "Ikan berada di air."],
["لَحْمٌ", "daging", "Makanan", "Isim", "اللَّحْمُ طَيِّبٌ", "Daging itu baik/lezat."],
["مِلْحٌ", "garam", "Makanan", "Isim", "الْمِلْحُ عَلَى الطَّاوِلَةِ", "Garam berada di atas meja."],
["سُكَّرٌ", "gula", "Makanan", "Isim", "أُضِيفُ السُّكَّرَ", "Aku menambahkan gula."],
["شَمْسٌ", "matahari", "Alam", "Isim", "الشَّمْسُ مُشْرِقَةٌ", "Matahari bersinar."],
["قَمَرٌ", "bulan", "Alam", "Isim", "الْقَمَرُ جَمِيلٌ", "Bulan itu indah."],
["نَجْمٌ", "bintang", "Alam", "Isim", "النَّجْمُ لَامِعٌ", "Bintang itu berkilau."],
["سَمَاءٌ", "langit", "Alam", "Isim", "السَّمَاءُ زَرْقَاءُ", "Langit berwarna biru."],
["أَرْضٌ", "bumi / tanah", "Alam", "Isim", "الْأَرْضُ وَاسِعَةٌ", "Bumi itu luas."],
["بَحْرٌ", "laut", "Alam", "Isim", "الْبَحْرُ عَمِيقٌ", "Laut itu dalam."],
["جَبَلٌ", "gunung", "Alam", "Isim", "الْجَبَلُ عَالٍ", "Gunung itu tinggi."],
["مَطَرٌ", "hujan", "Alam", "Isim", "الْمَطَرُ غَزِيرٌ", "Hujan itu lebat."],
["رِيحٌ", "angin", "Alam", "Isim", "الرِّيحُ قَوِيَّةٌ", "Angin itu kuat."],
["زَهْرَةٌ", "bunga", "Alam", "Isim", "الزَّهْرَةُ جَمِيلَةٌ", "Bunga itu indah."],
["كَلْبٌ", "anjing", "Hewan", "Isim", "الْكَلْبُ صَغِيرٌ", "Anjing itu kecil."],
["قِطَّةٌ", "kucing", "Hewan", "Isim", "الْقِطَّةُ نَائِمَةٌ", "Kucing itu tidur."],
["طَائِرٌ", "burung", "Hewan", "Isim", "الطَّائِرُ يَطِيرُ", "Burung itu terbang."],
["حِصَانٌ", "kuda", "Hewan", "Isim", "الْحِصَانُ سَرِيعٌ", "Kuda itu cepat."],
["سَمَكَةٌ", "ikan (seekor)", "Hewan", "Isim", "هَذِهِ سَمَكَةٌ", "Ini seekor ikan."],
["رَأْسٌ", "kepala", "Tubuh", "Isim", "رَأْسِي يَؤْلِمُنِي", "Kepalaku sakit."],
["عَيْنٌ", "mata", "Tubuh", "Isim", "هَذِهِ عَيْنٌ", "Ini mata."],
["أُذُنٌ", "telinga", "Tubuh", "Isim", "لِي أُذُنَانِ", "Aku memiliki dua telinga."],
["يَدٌ", "tangan", "Tubuh", "Isim", "يَدِي نَظِيفَةٌ", "Tanganku bersih."],
["رِجْلٌ", "kaki", "Tubuh", "Isim", "أَغْسِلُ رِجْلِي", "Aku mencuci kakiku."],
["قَلْبٌ", "hati / jantung", "Tubuh", "Isim", "الْقَلْبُ فِي الْجِسْمِ", "Jantung berada di dalam tubuh."],
["كَبِيرٌ", "besar", "Sifat", "Isim / sifat", "الْبَيْتُ كَبِيرٌ", "Rumah itu besar."],
["صَغِيرٌ", "kecil", "Sifat", "Isim / sifat", "الْقَلَمُ صَغِيرٌ", "Pena itu kecil."],
["جَدِيدٌ", "baru", "Sifat", "Isim / sifat", "هَذَا كِتَابٌ جَدِيدٌ", "Ini buku baru."],
["قَدِيمٌ", "lama / kuno", "Sifat", "Isim / sifat", "هَذَا بَيْتٌ قَدِيمٌ", "Ini rumah lama."],
["جَمِيلٌ", "indah / bagus", "Sifat", "Isim / sifat", "الْبُسْتَانُ جَمِيلٌ", "Kebun itu indah."],
["سَهْلٌ", "mudah", "Sifat", "Isim / sifat", "الدَّرْسُ سَهْلٌ", "Pelajaran itu mudah."],
["صَعْبٌ", "sulit", "Sifat", "Isim / sifat", "السُّؤَالُ صَعْبٌ", "Pertanyaan itu sulit."],
["سَرِيعٌ", "cepat", "Sifat", "Isim / sifat", "الْقِطَارُ سَرِيعٌ", "Kereta itu cepat."],
["بَطِيءٌ", "lambat", "Sifat", "Isim / sifat", "السَّيَّارَةُ بَطِيئَةٌ", "Mobil itu lambat."],
["جَدِيدَةٌ", "baru (muannats)", "Sifat", "Isim / sifat", "السَّيَّارَةُ جَدِيدَةٌ", "Mobil itu baru."],
["ذَهَبَ", "telah pergi", "Kegiatan", "Fi’il madhi", "ذَهَبَ أَحْمَدُ إِلَى الْمَدْرَسَةِ", "Ahmad telah pergi ke sekolah."],
["جَاءَ", "telah datang", "Kegiatan", "Fi’il madhi", "جَاءَ الْمُعَلِّمُ", "Guru telah datang."],
["أَكَلَ", "telah makan", "Kegiatan", "Fi’il madhi", "أَكَلَ الطِّفْلُ التُّفَّاحَةَ", "Anak itu telah makan apel."],
["شَرِبَ", "telah minum", "Kegiatan", "Fi’il madhi", "شَرِبَ الْوَلَدُ الْمَاءَ", "Anak laki-laki itu telah minum air."],
["فَتَحَ", "telah membuka", "Kegiatan", "Fi’il madhi", "فَتَحَ الْبَابَ", "Ia telah membuka pintu."],
["أَغْلَقَ", "telah menutup", "Kegiatan", "Fi’il madhi", "أَغْلَقَ النَّافِذَةَ", "Ia telah menutup jendela."],
["يَلْعَبُ", "sedang bermain", "Kegiatan", "Fi’il mudhari’", "يَلْعَبُ الطِّفْلُ", "Anak itu sedang bermain."],
["يَسْمَعُ", "mendengar", "Kegiatan", "Fi’il mudhari’", "يَسْمَعُ الطَّالِبُ الصَّوْتَ", "Siswa mendengar suara."],
["يَفْهَمُ", "memahami", "Kegiatan", "Fi’il mudhari’", "أَفْهَمُ الدَّرْسَ", "Aku memahami pelajaran."],
["يَحْفَظُ", "menghafal", "Kegiatan", "Fi’il mudhari’", "أَحْفَظُ الْكَلِمَاتِ", "Aku menghafal kata-kata."]
 ];
 const newNav=[['home','⌂','Home'],['assessment','✓','Pre-test'],['reading','▤','Ruang Baca'],['dictionary','⌕','Kamus Mini'],['lesson','✎','Analisis Nahwu-Sharaf'],['laboratory','⚗','Laboratorium Nahwu-Sharaf'],['listening','♫','Listening Corner'],['writing','✍','Writing Studio'],['reading-challenge','◉','Reading Challenge'],['games','♧','Mini Games'],['post-assessment','✓','Post-test'],['report','▥','Hasil Belajar']];
 function addNav(){
  // Navigasi fitur tidak ditempatkan di header. Home menjadi satu-satunya hub akses.
  const brand=$('.topbar .brand');if(brand){brand.setAttribute('data-route','home');brand.setAttribute('aria-label','Kembali ke halaman Home ArabPride');}
  const controls=document.createElement('div');controls.className='v2-page-controls';controls.innerHTML='<button type="button" class="secondary" id="v2-back">← Kembali</button><span id="v2-current">Home</span><button type="button" class="secondary" data-route="home">⌂ Beranda</button>';
  $('#learning').insertAdjacentElement('beforebegin',controls);
 }
 function addHomeHub(){
  const hub=document.createElement('section');hub.id='home-hub';hub.className='home-hub home-screen';
  const items=[
   ['assessment','📝','Pre-test'],['reading','📖','Ruang Baca'],['dictionary','📚','Kamus Mini'],['lesson','🔎','Analisis Nahwu-Sharaf'],
   ['laboratory','🧪','Laboratorium Nahwu-Sharaf'],['listening','🎧','Listening Corner'],['writing','✍️','Writing Studio'],['reading-challenge','🌿','Reading Challenge'],
   ['games','🎮','Mini Games'],['post-assessment','🏁','Post-test'],['report','📊','Dashboard Perkembangan']
  ];
  hub.innerHTML=`<div class="home-screen-head"><div><p class="eyebrow">PUSAT AKSES PEMBELAJARAN</p><h1>Selamat datang di <em>ArabPride</em></h1><p>Pilih tombol fitur untuk membuka ruang belajar. Gunakan Beranda untuk kembali ke sini kapan saja.</p></div><div class="home-screen-arabic" lang="ar" dir="rtl">أُحِبُّ الْعَرَبِيَّةَ</div></div><div class="home-button-grid" aria-label="Menu utama ArabPride">${items.map(([id,icon,title],i)=>`<button type="button" class="home-menu-button" data-route="${id}"><span class="home-menu-icon" aria-hidden="true">${icon}</span><span>${title}</span></button>`).join('')}</div><blockquote class="home-quote"><p class="home-quote-label">INSPIRASI BELAJAR · QS. AL-MUJĀDALAH [58]: 11</p><p class="home-quote-text">“...Niscaya Allah akan mengangkat derajat orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu beberapa derajat.”</p><p class="home-quote-source">Terjemah makna Surah Al-Mujadalah ayat 11</p></blockquote><p class="home-screen-foot">Belajar • Berlatih • Berkembang</p>`;
  $('.hero').insertAdjacentElement('afterend',hub);
 }
 function addFeatures(){
  const d=panel('dictionary','Kamus Mini · الْمُعْجَمُ','Cari kosakata Arab atau Indonesia, pelajari jenis kata dan contoh pemakaiannya.',`<div class="v2-tools"><input id="dict-search" type="search" placeholder="Cari kata Arab atau Indonesia…" aria-label="Cari kosakata"><select id="dict-category"><option value="">Semua kategori</option>${[...new Set(vocab.map(x=>x[2]))].map(x=>`<option>${x}</option>`).join('')}</select></div><div id="dict-results" class="v2-card-grid"></div><p class="v2-hint">Tersedia 100 kosakata dasar dengan arti, kategori, jenis kata, contoh kalimat, dan terjemahannya. Gunakan pencarian atau filter kategori untuk berlatih.</p>`);
  const renderDict=()=>{const q=$('#dict-search').value.toLowerCase().trim(),cat=$('#dict-category').value;const found=vocab.filter(v=>(!cat||v[2]===cat)&&(!q||v.join(' ').toLowerCase().includes(q)));$('#dict-results').innerHTML=found.length?found.map((v,i)=>`<article class="v2-card"><div class="v2-arabic" dir="rtl" lang="ar">${v[0]}</div><h4>${esc(v[1])}</h4><p><span class="v2-tag">${esc(v[2])}</span> <span class="v2-tag">${esc(v[3])}</span></p><p dir="rtl" lang="ar">${v[4]}</p><small>${esc(v[5])}</small><div class="v2-actions"><button class="secondary" data-speak="${esc(v[0])}">♫ Dengarkan</button><button class="secondary" data-fav="${i}">${state.words.includes(v[0])?'★ Tersimpan':'☆ Favorit'}</button></div></article>`).join(''):'<p class="v2-empty">Kosakata tidak ditemukan. Coba kata lain.</p>';};
  $('#dict-search',d).addEventListener('input',renderDict);$('#dict-category',d).addEventListener('change',renderDict);d.addEventListener('click',e=>{const s=e.target.closest('[data-speak]');if(s)speak(s.dataset.speak);const f=e.target.closest('[data-fav]');if(f){const word=vocab[Number(f.dataset.fav)][0];state.words=state.words.includes(word)?state.words.filter(x=>x!==word):[...state.words,word];save();mark('dictionary');renderDict();}});renderDict();
  const lab=panel('laboratory','Laboratorium Nahwu-Sharaf · مَعْمَلُ اللُّغَةِ','Latihan interaktif mengenali jenis kata, fungsi nahwu, akar kata, dan wazan.',`<div class="v2-lab-tabs"><button class="tab active" data-lab="types">Jenis Kata</button><button class="tab" data-lab="syntax">Fungsi Nahwu</button><button class="tab" data-lab="sarf">Sharaf</button></div><div id="lab-content"></div>`);
  const labSets={types:[['الطَّالِبُ يَقْرَأُ الْكِتَابَ','يَقْرَأُ',['Isim','Fi’il','Huruf'],1,'يقرأ adalah fi’il mudhari’ karena menunjukkan pekerjaan membaca.'],['الْكِتَابُ عَلَى الْمَكْتَبِ','عَلَى',['Isim','Fi’il','Huruf'],2,'على adalah huruf jar yang menyebabkan isim sesudahnya majrur.'],['هَذَا بَيْتٌ','بَيْتٌ',['Isim','Fi’il','Huruf'],0,'بيت menunjukkan benda/nama, sehingga termasuk isim.']],syntax:[['كَتَبَ الطَّالِبُ الدَّرْسَ','الطَّالِبُ',['Mubtada','Fa’il','Maf’ul bih'],1,'الطالبُ adalah pelaku pekerjaan menulis, sehingga menjadi fa’il marfu’.'],['كَتَبَ الطَّالِبُ الدَّرْسَ','الدَّرْسَ',['Fa’il','Maf’ul bih','Isim majrur'],1,'الدرسَ adalah objek yang ditulis, sehingga maf’ul bih manshub.'],['فِي الْفَصْلِ','الْفَصْلِ',['Maf’ul bih','Fa’il','Isim majrur'],2,'الفصلِ didahului huruf jar في, sehingga menjadi isim majrur.']],sarf:[['يَكْتُبُ','Tentukan akar kata dan pola', ['Akar ك ت ب · pola يَفْعُلُ','Akar د ر س · pola يَفْعَلُ','Akar ذ ه ب · pola يَفْعِلُ'],0,'يكتب berasal dari كَتَبَ – يَكْتُبُ dengan akar ك ت ب.'],['مُعَلِّمٌ','Tentukan bentuk kata', ['Isim fa’il dari عَلَّمَ','Isim maf’ul dari كَتَبَ','Masdar dari دَرَسَ'],0,'معلّم adalah isim fa’il dari عَلَّمَ dengan pola مُفَعِّل.'],['مَكْتُوبٌ','Tentukan bentuk kata', ['Isim fa’il','Isim maf’ul dari كَتَبَ','Fi’il madhi'],1,'مكتوب adalah isim maf’ul dari كَتَبَ dengan pola مفعول.']]};
  let labMode='types';function renderLab(){const items=labSets[labMode];$('#lab-content').innerHTML=items.map((x,i)=>`<article class="v2-exercise"><p class="v2-arabic" dir="rtl">${x[0]}</p><p>Analisis kata: <b dir="rtl">${x[1]}</b></p><div>${x[2].map((o,j)=>`<label class="v2-option"><input type="radio" name="lab-${labMode}-${i}" value="${j}"> ${o}</label>`).join('')}</div><button class="primary-button" data-lab-check="${i}">Periksa jawaban</button><p class="v2-feedback" id="lab-feedback-${i}" aria-live="polite"></p></article>`).join('');}
  lab.addEventListener('click',e=>{const t=e.target.closest('[data-lab]');if(t){labMode=t.dataset.lab;$$('[data-lab]',lab).forEach(x=>x.classList.toggle('active',x===t));renderLab();}const c=e.target.closest('[data-lab-check]');if(c){const i=Number(c.dataset.labCheck),x=labSets[labMode][i],chosen=$(`input[name="lab-${labMode}-${i}"]:checked`,lab),out=$(`#lab-feedback-${i}`,lab);out.textContent=!chosen?'Pilih jawaban terlebih dahulu.':(Number(chosen.value)===x[3]?'Benar! ':'Belum tepat. ')+x[4];if(chosen&&Number(chosen.value)===x[3])mark('laboratory');}});renderLab();
  const listen=panel('listening','Listening Corner · مَهَارَةُ الِاسْتِمَاعِ','Dengarkan kalimat Arab, pahami maknanya, lalu pilih jawaban.',`<div class="v2-exercise"><p class="v2-arabic" dir="rtl">أَنَا أَذْهَبُ إِلَى الْمَدْرَسَةِ</p><button class="primary-button" id="listen-play">♫ Putar kalimat</button><p class="v2-hint">Audio menggunakan suara Arab yang tersedia pada browser/perangkat. Kualitas pelafalan bergantung pada mesin suara.</p><h4>Apa arti kalimat tersebut?</h4><div id="listen-options"><label class="v2-option"><input type="radio" name="listen-answer" value="0"> Saya pergi ke sekolah.</label><label class="v2-option"><input type="radio" name="listen-answer" value="1"> Saya membaca buku.</label><label class="v2-option"><input type="radio" name="listen-answer" value="2"> Saya menulis pelajaran.</label></div><button class="primary-button" id="listen-check">Periksa jawaban</button><p class="v2-feedback" id="listen-feedback" aria-live="polite"></p></div><div class="v2-exercise"><h4>Latihan kosakata audio</h4><p class="v2-arabic" dir="rtl">كِتَابٌ · مَدْرَسَةٌ · قَلَمٌ</p><button class="secondary" data-speak="كِتَابٌ، مَدْرَسَةٌ، قَلَمٌ">♫ Dengarkan kosakata</button></div>`);
  $('#listen-play',listen).onclick=()=>speak('أَنَا أَذْهَبُ إِلَى الْمَدْرَسَةِ');$('#listen-check',listen).onclick=()=>{const a=$('input[name="listen-answer"]:checked',listen);$('#listen-feedback').textContent=!a?'Pilih salah satu jawaban.':Number(a.value)===0?'Benar! أذهب إلى المدرسة berarti saya pergi ke sekolah.':'Belum tepat. Dengarkan kembali: أذهب إلى المدرسة berarti pergi ke sekolah.';if(a&&Number(a.value)===0)mark('listening');};
  const writing=panel('writing','Writing Studio · مَهَارَةُ الْكِتَابَةِ','Latihan membentuk kalimat Arab dari contoh sederhana.',`<div class="v2-exercise"><h4>Latihan 1 · Terjemahkan ke bahasa Arab</h4><p>“Saya membaca buku.”</p><textarea id="writing-answer" rows="3" placeholder="اكتب الجملة هنا"></textarea><button class="primary-button" id="writing-check">Periksa jawaban</button><div id="writing-feedback" class="v2-feedback" aria-live="polite"></div><p class="v2-hint">Contoh jawaban: أَنَا أَقْرَأُ الْكِتَابَ. Variasi kalimat yang benar juga dapat digunakan.</p></div><div class="v2-exercise"><h4>Latihan 2 · Susun kata</h4><p class="v2-arabic" dir="rtl">( الْكِتَابَ ) — ( أَقْرَأُ ) — ( أَنَا )</p><input id="writing-order" placeholder="Ketik kalimat sesuai urutan"><button class="secondary" id="writing-order-check">Periksa susunan</button><p id="writing-order-feedback" class="v2-feedback"></p></div>`);
  $('#writing-check',writing).onclick=()=>{const v=$('#writing-answer').value.trim().replace(/[ًٌٍَُِّْٰ]/g,'').replace(/[.،]/g,'').replace(/\s+/g,' ');const ok=['انا اقرأ الكتاب','اقرأ الكتاب','انا اقرأ كتابا','اقرأ كتابا'].includes(v);$('#writing-feedback').textContent=ok?'Jawaban cocok dengan pola latihan. Periksa kembali harakat dan konteks.':'Belum cocok dengan contoh acuan. Contoh: أَنَا أَقْرَأُ الْكِتَابَ. Perhatikan أقرأ sebagai fi’il dan الكتاب sebagai objek.';if(ok)mark('writing');};$('#writing-order-check',writing).onclick=()=>{const v=$('#writing-order').value.replace(/[ًٌٍَُِّْٰ]/g,'').replace(/[.،]/g,'').replace(/\s+/g,' ').trim();const ok=['انا اقرأ الكتاب','أَنَا أَقْرَأُ الْكِتَابَ'.replace(/[ًٌٍَُِّْٰ]/g,'')].includes(v);$('#writing-order-feedback').textContent=ok?'Benar! Susunan kalimat dapat dipahami.':'Urutan acuan: أَنَا أَقْرَأُ الْكِتَابَ';if(ok)mark('writing');};
  const challenge=panel('reading-challenge','Reading Challenge · تَحَدِّي الْقِرَاءَةِ','Baca salah satu bacaan yang tersedia, kemudian jawab pertanyaan pemahaman.',`<div id="challenge-source" class="v2-exercise"><p class="v2-hint">Pilih bacaan yang sudah tersedia di Ruang Baca.</p><select id="challenge-select"><option value="0">Hariku di Madrasah</option><option value="1">Sehari di Perpustakaan</option><option value="2">Taman Madrasah</option><option value="3">Bacaan tambahan 04</option><option value="4">Bacaan tambahan 05</option><option value="5">Bacaan tambahan 06</option><option value="6">Bacaan tambahan 07</option></select><div id="challenge-text"></div><button class="secondary" id="challenge-audio">♫ Dengarkan bacaan</button></div><div class="v2-exercise"><h4>Pertanyaan pemahaman</h4><p id="challenge-question">Apa yang dilakukan tokoh pada bacaan pertama setelah bangun pagi?</p><div id="challenge-options"><label class="v2-option"><input type="radio" name="challenge-answer" value="0"> Berwudu lalu salat Subuh.</label><label class="v2-option"><input type="radio" name="challenge-answer" value="1"> Pergi ke perpustakaan.</label><label class="v2-option"><input type="radio" name="challenge-answer" value="2"> Menyiram bunga.</label></div><button class="primary-button" id="challenge-check">Periksa jawaban</button><p id="challenge-feedback" class="v2-feedback" aria-live="polite"></p></div>`);
  const challengeText=()=>{const i=Number($('#challenge-select').value),cards=$$('.reading-card'),card=cards[i];const target=$('#challenge-text');if(card){target.innerHTML=`<h4>${esc($('.reading-heading h4',card)?.textContent||'Bacaan')}</h4><p class="v2-arabic" dir="rtl">${esc($('.arabic-text',card)?.textContent||'')}</p><p>${esc(card.querySelector('h5')?.nextElementSibling?.textContent||'')}</p>`;}else{const extras=window.extraTexts||[];const t=extras[i-3];target.innerHTML=t?`<h4 dir="rtl">${esc(t.title)}</h4><p class="v2-arabic" dir="rtl">${esc(t.ar)}</p><p>${esc(t.id)}</p>`:'<p>Bacaan tambahan belum tersedia.</p>';}};let challengeCorrect=0;$('#challenge-select',challenge).onchange=()=>{challengeText();const i=Number($('#challenge-select').value);const qs=[['Apa yang dilakukan tokoh setelah bangun pagi?',['Berwudu lalu salat Subuh.','Pergi ke perpustakaan.','Menyiram bunga.'],0],['Ke mana Khalid pergi setelah pelajaran?',['Ke taman','Ke perpustakaan','Ke rumah sakit'],1],['Apa yang dirawat Maryam?',['Perpustakaan','Kelas','Taman madrasah'],2],['Di mana beruang kecil tinggal?',['Di hutan yang indah','Di perpustakaan','Di sekolah'],0],['Apa yang dilakukan teman-teman di taman?',['Tidur sepanjang hari','Bermain dan bekerja sama','Membaca di kelas'],1],['Apa yang dicari Fatimah di perpustakaan?',['Bola baru','Air minum','Buku yang bermanfaat'],2],['Apa yang dilakukan bunga setelah hujan?',['Membuka kelopaknya','Pergi ke sekolah','Mengumpulkan madu'],0]];const q=qs[i]||qs[0];challengeCorrect=q[2];$('#challenge-question').textContent=q[0];$('#challenge-options').innerHTML=q[1].map((x,j)=>`<label class="v2-option"><input type="radio" name="challenge-answer" value="${j}"> ${x}</label>`).join('');};challengeText();$('#challenge-audio',challenge).onclick=()=>{const i=Number($('#challenge-select').value),card=$$('.reading-card')[i];speak(card?$('.arabic-text',card).textContent:(window.extraTexts?.[i-3]?.ar||''));};$('#challenge-check',challenge).onclick=()=>{const a=$('input[name="challenge-answer"]:checked',challenge);$('#challenge-feedback').textContent=!a?'Pilih jawaban terlebih dahulu.':Number(a.value)===challengeCorrect?'Benar! Kamu memahami isi bacaan.':'Belum tepat. Baca kembali teks dan perhatikan informasi utamanya.';if(a&&Number(a.value)===challengeCorrect)mark('reading-challenge');};
 }
 function speak(text){if(!('speechSynthesis'in window)){alert('Browser belum mendukung audio otomatis.');return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ar-SA';u.rate=.78;const v=speechSynthesis.getVoices().find(x=>/^ar/i.test(x.lang));if(v)u.voice=v;speechSynthesis.speak(u);}
 function mark(id){if(!state.completed.includes(id))state.completed.push(id);state.activities.unshift({id,at:new Date().toISOString()});state.activities=state.activities.slice(0,30);save();renderDashboard();}
 function renderDashboard(){const root=$('#dashboard-content');if(!root)return;const labels={reading:'Ruang Baca',dictionary:'Kamus Mini',laboratory:'Laboratorium',listening:'Listening',writing:'Writing Studio','reading-challenge':'Reading Challenge'};const scores=state.scores;const completed=state.completed;root.innerHTML=`<div class="v2-stats"><article><strong>${completed.length}</strong><span>Fitur dipelajari</span></article><article><strong>${state.words.length}</strong><span>Kosakata favorit</span></article><article><strong>${scores.pre??'—'}</strong><span>Nilai Pre-test</span></article><article><strong>${scores.post??'—'}</strong><span>Nilai Post-test</span></article></div><div class="v2-exercise"><h4>Perkembangan aktivitas</h4>${Object.entries(labels).map(([id,label])=>`<div class="v2-progress-row"><span>${label}</span><b>${completed.includes(id)?'Selesai':'Belum selesai'}</b><div class="v2-progress"><i style="width:${completed.includes(id)?'100':'0'}%"></i></div></div>`).join('')}<p>Mini Games dan asesmen juga tetap tersedia pada menu utama.</p></div><div class="v2-exercise"><h4>Perbandingan nilai</h4><p>Pre-test: <b>${scores.pre??'Belum dikerjakan'}</b> · Post-test: <b>${scores.post??'Belum dikerjakan'}</b></p><p>${scores.pre!=null&&scores.post!=null?`Perubahan nilai: <b>${scores.post-scores.pre>0?'+':''}${scores.post-scores.pre}</b> poin.`:'Kerjakan Pre-test dan Post-test untuk melihat perubahan hasil.'}</p></div><div class="v2-exercise"><h4>Aktivitas terakhir</h4><p>${state.activities.length?state.activities.slice(0,5).map(x=>`${esc(labels[x.id]||x.id)} — ${new Date(x.at).toLocaleString('id-ID')}`).join('<br>'):'Belum ada aktivitas tercatat.'}</p></div><button class="secondary" id="progress-reset">Hapus progres lokal</button>`;$('#progress-reset').onclick=()=>{if(confirm('Hapus progres ArabPride yang tersimpan di browser ini?')){state={completed:[],scores:{},words:[],activities:[]};save();renderDashboard();}};}
 function route(id,addHistory=true){
  const known=new Set(['home','assessment','reading','dictionary','lesson','laboratory','listening','writing','reading-challenge','games','post-assessment','report','game-sentence-puzzle','game-word-type','game-sarf-detective']);
  if(!known.has(id))id='home';
  if(addHistory&&id!==currentRoute)routeStack.push(currentRoute);
  currentRoute=id;const home=id==='home';
  // Home and each feature are mutually exclusive screens: navigation never scrolls to a section.
  $('.hero').hidden=true;$('#home-hub').hidden=!home;$('#learning').hidden=home;$('.v2-page-controls').hidden=home;
  const footer=$('footer');if(footer)footer.hidden=home;
  $$('.panel',$('#learning')).forEach(p=>p.classList.toggle('active',p.id===id));
  const label=newNav.find(x=>x[0]===id)?.[2]||(id.startsWith('game-')?'Mini Games':'Home');
  $('#v2-current').textContent=label;document.title=`${label} | ArabPride`;
  if(addHistory)history.pushState({route:id},'',id==='home'?'/':'#'+id);
  window.scrollTo({top:0,behavior:'instant'});
  if(id==='report')renderDashboard();if(id==='reading')mark('reading');
 }
 function init(){const learning=$('#learning');if(!learning)return;addNav();addHomeHub();addFeatures();const report=$('#report');if(report&&!$('#dashboard-content'))report.insertAdjacentHTML('beforeend','<div id="dashboard-content"></div>');const lvl=$('.level');if(lvl)lvl.textContent='Pemula · Semua Usia';
  $('#learning .section-heading').hidden=true;$('#learning .tabs').hidden=true;
  document.addEventListener('click',e=>{const b=e.target.closest('[data-route]');if(b){e.preventDefault();route(b.dataset.route);}},true);document.addEventListener('click',e=>{const b=e.target.closest('[data-goto]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const target=b.dataset.goto;if(target==='games'&&currentRoute.startsWith('game-')){routeStack.pop();route('games',false);}else route(target);},true);$('#v2-back').onclick=()=>{const previous=routeStack.pop()||'home';route(previous,false);history.replaceState({route:previous},'',previous==='home'?'/':'#'+previous);};window.addEventListener('popstate',e=>route(e.state?.route||'home',false));
  // Persist score values generated by the original assessments without altering their content.
  ['pre-area-form','post-area-form','quiz-form'].forEach((id)=>{const f=$('#'+id);if(f)f.addEventListener('submit',()=>setTimeout(()=>{if(id==='pre-area-form'&&window.preScore!=null)state.scores.pre=window.preScore;if(id==='post-area-form'&&window.postScore!=null)state.scores.post=window.postScore;if(id==='quiz-form'){const score=$('#quiz-result .score-number')?.textContent; if(score)state.scores.analysis=Math.round(Number(score.split('/')[0])/20*100);}save();renderDashboard();},50));});
  // Track successful interaction with original reading and game pages.
  $('#reading').addEventListener('click',e=>{if(e.target.closest('.audio-button'))mark('reading');});
  const gameRoot=$('#games');if(gameRoot)gameRoot.addEventListener('click',e=>{if(e.target.closest('.game-check')){setTimeout(()=>{const q=e.target.closest('.game-question');const feedback=q?.querySelector('.game-feedback, .muted');if(feedback&&/^Benar/i.test(feedback.textContent.trim()))mark('games');},0);}});
  renderDashboard();route(location.hash.slice(1)||'home',false);
 }
 document.addEventListener('DOMContentLoaded',init);
})();
