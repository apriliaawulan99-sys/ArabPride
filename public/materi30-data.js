/* ArabPride 2.4 — Data 30 materi untuk Laboratorium Nahwu-Sharaf, Listening Corner,
   Writing Studio, dan Reading Challenge. File ini hanya berisi data; tampilannya
   dirender oleh materi30.js tanpa mengubah fitur lama. */
window.ArabPrideMateri30 = window.ArabPrideMateri30 || {};

/* ============ LABORATORIUM NAHWU-SHARAF (30 materi) ============
   Field: t = judul materi, s = kalimat/kata Arab, q = pertanyaan, o = pilihan,
   a = indeks jawaban benar (urutan pilihan diputar otomatis saat ditampilkan), e = pembahasan. */
window.ArabPrideMateri30.lab = {
 groups: [
  {name:'Jenis Kata', from:1, to:10, note:'Ringkasan: ISIM menunjukkan nama/benda/sifat dan bisa dimasuki ال atau tanwin. FI’IL menunjukkan pekerjaan sekaligus waktu (madhi = lampau, mudhari’ = sedang/akan, amr = perintah). HURUF baru bermakna jika bersama kata lain.'},
  {name:'Fungsi Nahwu', from:11, to:20, note:'Ringkasan: MARFU’ (dhammah) untuk mubtada’, khabar, fa’il. MANSHUB (fathah) untuk maf’ul bih, khabar kāna, isim inna. MAJRUR (kasrah) setelah huruf jar dan pada mudhaf ilaih. Na’at mengikuti i’rab kata yang disifati.'},
  {name:'Sharaf', from:21, to:30, note:'Ringkasan: Sharaf mempelajari bentuk kata. Akar kata (ف ع ل) dicari dengan membuang huruf tambahan. Wazan menunjukkan pola, misalnya فَاعِلٌ (pelaku), مَفْعُولٌ (objek), مَفْعَلٌ (tempat), serta pola fi’il mazid seperti فَاعَلَ dan اِسْتَفْعَلَ.'}
 ],
 items: [
  {t:'Mengenali fi’il mudhari’', s:'الْوَلَدُ يَشْرَبُ الْحَلِيبَ', q:'Kata يَشْرَبُ termasuk jenis kata apa?', o:['Fi’il','Isim','Huruf'], a:0, e:'يَشْرَبُ menunjukkan pekerjaan (minum) dan waktu sekarang/akan datang, sehingga ia fi’il mudhari’. Awalan ي adalah tanda fi’il mudhari’.'},
  {t:'Mengenali huruf jar', s:'الْكِتَابُ فِي الْحَقِيبَةِ', q:'Kata فِي termasuk jenis kata apa?', o:['Isim','Fi’il','Huruf'], a:2, e:'فِي adalah huruf jar. Maknanya baru jelas jika bergabung dengan kata lain, dan ia menjarkan isim sesudahnya (الْحَقِيبَةِ).'},
  {t:'Mengenali fi’il madhi', s:'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ', q:'Fi’il ذَهَبَ termasuk …', o:['Fi’il madhi (lampau)','Fi’il mudhari’ (sekarang/akan)','Fi’il amr (perintah)'], a:0, e:'ذَهَبَ berarti “telah pergi”, peristiwanya sudah terjadi, dan berakhir fathah, sehingga ia fi’il madhi.'},
  {t:'Mengenali fi’il amr', s:'اُكْتُبْ دَرْسَكَ', q:'Fi’il اُكْتُبْ termasuk …', o:['Fi’il madhi','Fi’il mudhari’','Fi’il amr'], a:2, e:'اُكْتُبْ berarti “tulislah!”. Ia berisi perintah dan berakhir sukun, sehingga ia fi’il amr.'},
  {t:'Mengenali isim', s:'الْمَسْجِدُ قَرِيبٌ', q:'Kata قَرِيبٌ termasuk jenis kata apa?', o:['Fi’il','Huruf','Isim'], a:2, e:'قَرِيبٌ (dekat) adalah isim sifat. Tandanya: bertanwin dan dapat dimasuki ال (الْقَرِيبُ).'},
  {t:'Mengenali huruf istifham', s:'هَلْ تَقْرَأُ الْقُرْآنَ؟', q:'Kata هَلْ termasuk jenis kata apa?', o:['Huruf','Isim','Fi’il'], a:0, e:'هَلْ adalah huruf istifham (kata tanya “apakah”). Ia tidak punya makna utuh jika berdiri sendiri.'},
  {t:'Mengenali isim isyarah', s:'هَذَا قَلَمٌ', q:'Kata هَذَا termasuk jenis kata apa?', o:['Fi’il','Isim','Huruf'], a:1, e:'هَذَا (ini) adalah isim isyarah (kata tunjuk) yang mabni, sehingga ia termasuk isim.'},
  {t:'Mengenali huruf jazm', s:'لَمْ يَذْهَبْ خَالِدٌ', q:'Kata لَمْ termasuk jenis kata apa?', o:['Isim','Huruf','Fi’il'], a:1, e:'لَمْ adalah huruf jazm (penafian untuk masa lampau). Ia menjazmkan fi’il mudhari’ يَذْهَبْ.'},
  {t:'Mengenali dhamir', s:'أَنَا طَالِبٌ', q:'Kata أَنَا termasuk jenis kata apa?', o:['Isim (dhamir)','Fi’il','Huruf jar'], a:0, e:'أَنَا (aku) adalah dhamir munfashil, yaitu kata ganti orang, sehingga ia termasuk isim.'},
  {t:'Ciri-ciri isim', s:'كِتَابٌ', q:'Ciri apa pada كِتَابٌ yang menandakan ia isim?', o:['Dapat dimasuki قَدْ dan سَ','Bertanwin dan dapat dimasuki ال','Dapat dijazmkan oleh لَمْ'], a:1, e:'Tanwin dan ال adalah tanda isim. Sedangkan قَدْ/سَ dan jazm oleh لَمْ adalah ciri fi’il.'},

  {t:'Fa’il', s:'ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ', q:'Kedudukan kata الْوَلَدُ dalam kalimat?', o:['Mubtada’','Fa’il','Maf’ul bih'], a:1, e:'الْوَلَدُ adalah pelaku pekerjaan ذَهَبَ, sehingga ia fa’il marfu’ dengan tanda dhammah.'},
  {t:'Maf’ul bih', s:'أَكَلَ الطِّفْلُ التُّفَّاحَةَ', q:'Kedudukan kata التُّفَّاحَةَ?', o:['Fa’il','Maf’ul bih','Isim majrur'], a:1, e:'التُّفَّاحَةَ adalah objek yang dimakan, sehingga ia maf’ul bih manshub dengan tanda fathah.'},
  {t:'Mubtada’', s:'الْمُعَلِّمُ مَاهِرٌ', q:'Kedudukan kata الْمُعَلِّمُ?', o:['Khabar','Fa’il','Mubtada’'], a:2, e:'الْمُعَلِّمُ berada di awal jumlah ismiyyah dan menjadi pokok pembicaraan, sehingga ia mubtada’ marfu’.'},
  {t:'Khabar', s:'الْمُعَلِّمُ مَاهِرٌ', q:'Kedudukan kata مَاهِرٌ?', o:['Maf’ul bih','Fa’il','Khabar'], a:2, e:'مَاهِرٌ (terampil) menyempurnakan makna mubtada’ dan menjadi khabar marfu’.'},
  {t:'Isim majrur', s:'الطَّالِبُ فِي الْفَصْلِ', q:'Kedudukan kata الْفَصْلِ?', o:['Isim majrur','Fa’il','Mubtada’'], a:0, e:'الْفَصْلِ didahului huruf jar فِي, sehingga ia majrur dengan tanda kasrah.'},
  {t:'Na’at (sifat)', s:'هَذَا كِتَابٌ جَدِيدٌ', q:'Fungsi kata جَدِيدٌ terhadap كِتَابٌ?', o:['Na’at (sifat)','Fa’il','Maf’ul bih'], a:0, e:'جَدِيدٌ menerangkan sifat كِتَابٌ dan mengikuti i’rab-nya (marfu’), sehingga ia na’at.'},
  {t:'Mudhaf ilaih', s:'كِتَابُ الطَّالِبِ جَدِيدٌ', q:'Kedudukan kata الطَّالِبِ?', o:['Khabar','Mudhaf ilaih','Fa’il'], a:1, e:'كِتَابُ adalah mudhaf dan الطَّالِبِ adalah mudhaf ilaih yang selalu majrur (kasrah).'},
  {t:'Huruf nashab لَنْ', s:'لَنْ أَذْهَبَ إِلَى السُّوقِ', q:'Mengapa أَذْهَبَ berharakat fathah?', o:['Karena didahului huruf jar فِي','Karena didahului لَنْ (huruf nashab)','Karena ia fa’il'], a:1, e:'لَنْ adalah huruf nashab. Fi’il mudhari’ sesudahnya menjadi manshub dengan fathah.'},
  {t:'Isim inna', s:'إِنَّ الْعِلْمَ نُورٌ', q:'Kedudukan kata الْعِلْمَ?', o:['Fa’il marfu’','Khabar inna','Isim inna manshub'], a:2, e:'إِنَّ menashabkan mubtada’ yang disebut isim inna (الْعِلْمَ) dan memarfu’kan khabar-nya (نُورٌ).'},
  {t:'Khabar kāna', s:'كَانَ الْجَوُّ جَمِيلًا', q:'Kedudukan kata جَمِيلًا?', o:['Mudhaf ilaih','Fa’il','Khabar kāna manshub'], a:2, e:'كَانَ memarfu’kan isimnya (الْجَوُّ) dan menashabkan khabar-nya (جَمِيلًا, fathah tanwin).'},

  {t:'Fi’il madhi dari mudhari’', s:'يَكْتُبُ', q:'Bentuk fi’il madhi dari يَكْتُبُ adalah …', o:['كَتَبَ','كَاتِبٌ','مَكْتُوبٌ'], a:0, e:'Fi’il madhi dari يَكْتُبُ adalah كَتَبَ. Sedangkan كَاتِبٌ dan مَكْتُوبٌ adalah isim musytaq.'},
  {t:'Isim fa’il', s:'كَاتِبٌ', q:'كَاتِبٌ termasuk bentuk …', o:['Isim maf’ul dari كَتَبَ','Fi’il amr','Isim fa’il (pelaku) dari كَتَبَ'], a:2, e:'Pola فَاعِلٌ menunjukkan pelaku. كَاتِبٌ berarti “orang yang menulis”.'},
  {t:'Isim maf’ul', s:'مَفْتُوحٌ', q:'مَفْتُوحٌ termasuk bentuk …', o:['Isim maf’ul dari فَتَحَ','Isim fa’il dari فَتَحَ','Masdar dari فَتَحَ'], a:0, e:'Pola مَفْعُولٌ menunjukkan objek/yang dikenai pekerjaan. مَفْتُوحٌ berarti “yang dibuka/terbuka”.'},
  {t:'Isim makan', s:'مَكْتَبٌ', q:'مَكْتَبٌ termasuk bentuk …', o:['Isim fa’il dari كَتَبَ','Fi’il amr dari كَتَبَ','Isim makan (tempat) dari كَتَبَ'], a:2, e:'Pola مَفْعَلٌ menunjukkan tempat. مَكْتَبٌ berarti tempat menulis (meja tulis/kantor).'},
  {t:'Mencari akar kata', s:'مَدْرَسَةٌ', q:'Akar kata (huruf asli) dari مَدْرَسَةٌ adalah …', o:['د ر س','م د ر','س ة م'], a:0, e:'Huruf م (awalan) dan ة (akhiran) adalah tambahan. Akar katanya د ر س (belajar), sama seperti دَرَسَ.'},
  {t:'Wazan tsulatsi mujarrad', s:'ذَهَبَ', q:'Wazan fi’il ذَهَبَ adalah …', o:['فَاعَلَ','فَعَلَ','أَفْعَلَ'], a:1, e:'ذَهَبَ terdiri dari tiga huruf asli tanpa tambahan, sehingga wazannya فَعَلَ (tsulatsi mujarrad).'},
  {t:'Wazan فَاعَلَ', s:'سَاعَدَ', q:'Wazan fi’il سَاعَدَ adalah …', o:['فَعَلَ','تَفَعَّلَ','فَاعَلَ'], a:2, e:'سَاعَدَ memiliki tambahan alif setelah huruf pertama: سَ + ا + عَدَ, sehingga wazannya فَاعَلَ (mazid).'},
  {t:'Wazan فَعَّلَ', s:'عَلَّمَ', q:'Wazan fi’il عَلَّمَ adalah …', o:['اِسْتَفْعَلَ','فَعَّلَ','اِنْفَعَلَ'], a:1, e:'Huruf tengah bertasydid (ل مشددة) menandakan wazan فَعَّلَ yang sering bermakna menjadikan/mengajarkan.'},
  {t:'Wazan اِسْتَفْعَلَ', s:'اِسْتَخْرَجَ', q:'Wazan fi’il اِسْتَخْرَجَ adalah …', o:['اِفْتَعَلَ','تَفَاعَلَ','اِسْتَفْعَلَ'], a:2, e:'Awalan اِسْتَ + tiga huruf asli (خ ر ج) menunjukkan wazan اِسْتَفْعَلَ, yang berarti meminta/menjadikan.'},
  {t:'Fi’il amr', s:'كَتَبَ', q:'Bentuk fi’il amr (perintah, untuk laki-laki) dari كَتَبَ adalah …', o:['يَكْتُبُ','كَاتِبٌ','اُكْتُبْ'], a:2, e:'Fi’il amr dibentuk dari mudhari’ يَكْتُبُ dengan membuang huruf mudhara’ah dan men-sukun-kan akhirnya: اُكْتُبْ.'}
 ]
};

/* ============ LISTENING CORNER (30 materi) ============
   Field: g = tema, ar = teks Arab (diputar lewat TTS), id = terjemahan, q = pertanyaan,
   o = pilihan, a = indeks jawaban benar. */
window.ArabPrideMateri30.listen = {
 groups: [
  {name:'Salam & Perkenalan', from:1, to:5},
  {name:'Di Sekolah', from:6, to:10},
  {name:'Keluarga & Rumah', from:11, to:15},
  {name:'Waktu & Angka', from:16, to:20},
  {name:'Tempat & Perjalanan', from:21, to:25},
  {name:'Adab & Ungkapan Harian', from:26, to:30}
 ],
 items: [
  {ar:'السَّلَامُ عَلَيْكُمْ', id:'Semoga keselamatan tercurah atas kalian.', q:'Ucapan ini digunakan untuk …', o:['Memberi salam','Meminta maaf','Mengucapkan terima kasih'], a:0},
  {ar:'مَرْحَبًا، كَيْفَ حَالُكَ؟ الْحَمْدُ لِلَّهِ، أَنَا بِخَيْرٍ.', id:'Halo, apa kabarmu? Alhamdulillah, aku baik-baik saja.', q:'Bagaimana kabar orang yang menjawab?', o:['Baik-baik saja','Sedang sakit','Sedang sibuk'], a:0},
  {ar:'اِسْمِي عَلِيٌّ.', id:'Namaku Ali.', q:'Siapa nama pembicara?', o:['Ahmad','Ali','Khalid'], a:1},
  {ar:'أَنَا مِنْ إِنْدُونِيسِيَا.', id:'Aku berasal dari Indonesia.', q:'Dari mana pembicara berasal?', o:['Mesir','Malaysia','Indonesia'], a:2},
  {ar:'شُكْرًا جَزِيلًا.', id:'Terima kasih banyak.', q:'Apa makna ungkapan ini?', o:['Terima kasih banyak','Sampai jumpa','Maaf sekali'], a:0},

  {ar:'هَذَا فَصْلِي.', id:'Ini kelasku.', q:'Apa yang ditunjuk pembicara?', o:['Kelasnya','Perpustakaan','Masjid'], a:0},
  {ar:'الْمُعَلِّمُ يَكْتُبُ عَلَى السَّبُّورَةِ.', id:'Guru menulis di papan tulis.', q:'Apa yang dilakukan guru?', o:['Membaca buku','Menulis di papan tulis','Menghapus papan tulis'], a:1},
  {ar:'أُرِيدُ قَلَمًا وَدَفْتَرًا.', id:'Aku ingin pena dan buku tulis.', q:'Apa yang diinginkan pembicara?', o:['Pena dan buku tulis','Tas dan penggaris','Penghapus dan kursi'], a:0},
  {ar:'اِفْتَحُوا الْكُتُبَ.', id:'Bukalah buku-buku kalian.', q:'Apa perintah guru?', o:['Tutup buku','Buka buku','Kumpulkan buku'], a:1},
  {ar:'الدَّرْسُ يَبْدَأُ فِي السَّاعَةِ الثَّامِنَةِ.', id:'Pelajaran dimulai pukul delapan.', q:'Pukul berapa pelajaran dimulai?', o:['Pukul tujuh','Pukul delapan','Pukul sembilan'], a:1},

  {ar:'هَذَا أَبِي وَهَذِهِ أُمِّي.', id:'Ini ayahku dan ini ibuku.', q:'Siapa yang diperkenalkan pembicara?', o:['Ayah dan ibu','Kakek dan nenek','Kakak dan adik'], a:0},
  {ar:'لِي أَخٌ وَأُخْتٌ.', id:'Aku punya seorang saudara laki-laki dan seorang saudara perempuan.', q:'Saudara pembicara adalah …', o:['Dua saudara laki-laki','Satu saudara laki-laki dan satu saudara perempuan','Dua saudara perempuan'], a:1},
  {ar:'جَدِّي يَسْكُنُ فِي الْقَرْيَةِ.', id:'Kakekku tinggal di desa.', q:'Di mana kakek tinggal?', o:['Di kota','Di desa','Di pasar'], a:1},
  {ar:'غُرْفَتِي فِي الطَّابِقِ الثَّانِي.', id:'Kamarku di lantai dua.', q:'Kamar pembicara berada di …', o:['Lantai satu','Lantai dua','Lantai tiga'], a:1},
  {ar:'أُمِّي تَطْبُخُ فِي الْمَطْبَخِ.', id:'Ibuku memasak di dapur.', q:'Apa yang dilakukan ibu?', o:['Memasak','Mencuci pakaian','Membaca'], a:0},

  {ar:'السَّاعَةُ الْآنَ الْعَاشِرَةُ.', id:'Sekarang pukul sepuluh.', q:'Pukul berapa sekarang?', o:['Pukul sembilan','Pukul sepuluh','Pukul sebelas'], a:1},
  {ar:'عِنْدِي ثَلَاثَةُ كُتُبٍ.', id:'Aku mempunyai tiga buku.', q:'Berapa jumlah buku pembicara?', o:['Dua','Tiga','Empat'], a:1},
  {ar:'الْيَوْمُ يَوْمُ الْجُمُعَةِ.', id:'Hari ini hari Jumat.', q:'Hari apakah sekarang?', o:['Kamis','Jumat','Sabtu'], a:1},
  {ar:'أَسْتَيْقِظُ فِي الْخَامِسَةِ صَبَاحًا.', id:'Aku bangun pukul lima pagi.', q:'Kapan pembicara bangun?', o:['Pukul lima pagi','Pukul enam pagi','Pukul lima sore'], a:0},
  {ar:'نَذْهَبُ إِلَى الْمَدْرَسَةِ يَوْمَ الِاثْنَيْنِ.', id:'Kami pergi ke sekolah pada hari Senin.', q:'Kapan mereka pergi ke sekolah?', o:['Hari Ahad','Hari Senin','Hari Selasa'], a:1},

  {ar:'الْمَسْجِدُ بِجَانِبِ الْمَدْرَسَةِ.', id:'Masjid berada di samping sekolah.', q:'Di mana posisi masjid?', o:['Di depan sekolah','Di samping sekolah','Di belakang sekolah'], a:1},
  {ar:'أَذْهَبُ إِلَى السُّوقِ مَعَ أَبِي.', id:'Aku pergi ke pasar bersama ayahku.', q:'Dengan siapa pembicara pergi ke pasar?', o:['Ayah','Ibu','Kakek'], a:0},
  {ar:'الْمُسْتَشْفَى قَرِيبٌ مِنَ الْبَيْتِ.', id:'Rumah sakit dekat dari rumah.', q:'Bagaimana jarak rumah sakit dari rumah?', o:['Jauh','Dekat','Di dalam rumah'], a:1},
  {ar:'يَلْعَبُ الْأَوْلَادُ فِي الْحَدِيقَةِ.', id:'Anak-anak laki-laki bermain di taman.', q:'Di mana anak-anak bermain?', o:['Di taman','Di kelas','Di masjid'], a:0},
  {ar:'أَرْكَبُ الْحَافِلَةَ إِلَى الْمَدِينَةِ.', id:'Aku naik bus menuju kota.', q:'Kendaraan apa yang dipakai?', o:['Mobil','Bus','Sepeda'], a:1},

  {ar:'بِسْمِ اللَّهِ قَبْلَ الْأَكْلِ.', id:'Bismillah sebelum makan.', q:'Kapan basmalah diucapkan menurut kalimat ini?', o:['Sebelum makan','Setelah makan','Sebelum tidur'], a:0},
  {ar:'الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ.', id:'Segala puji bagi Allah dalam setiap keadaan.', q:'Ungkapan ini menunjukkan …', o:['Rasa syukur','Rasa marah','Rasa takut'], a:0},
  {ar:'أَعُودُ إِلَى الْبَيْتِ بَعْدَ الظُّهْرِ.', id:'Aku pulang ke rumah setelah zuhur.', q:'Kapan pembicara pulang?', o:['Sebelum subuh','Setelah zuhur','Setelah isya'], a:1},
  {ar:'مَا اسْمُكَ؟ اِسْمِي فَاطِمَةُ. وَأَنْتَ؟ اِسْمِي يُوسُفُ.', id:'Siapa namamu? Namaku Fatimah. Dan kamu? Namaku Yusuf.', q:'Siapa nama anak laki-laki dalam percakapan?', o:['Fatimah','Yusuf','Ali'], a:1},
  {ar:'مَعَ السَّلَامَةِ، إِلَى اللِّقَاءِ.', id:'Selamat jalan, sampai jumpa.', q:'Ungkapan ini digunakan saat …', o:['Berpisah','Berkenalan','Meminta tolong'], a:0}
 ]
};

/* ============ READING CHALLENGE (30 materi) ============
   Field: t = judul Arab, sub = judul Indonesia, ar = bacaan, id = terjemahan,
   qs = [pertanyaan, [pilihan], indeks benar] (2 pertanyaan per bacaan). */
window.ArabPrideMateri30.read = {
 groups: [
  {name:'Keseharian', from:1, to:10},
  {name:'Lingkungan & Sosial', from:11, to:20},
  {name:'Cita-cita & Akhlak', from:21, to:30}
 ],
 items: [
  {t:'صَدِيقِي أَحْمَدُ', sub:'Sahabatku Ahmad', ar:'صَدِيقِي أَحْمَدُ طَالِبٌ نَشِيطٌ. يَسْكُنُ بِجَانِبِ الْمَسْجِدِ. يَذْهَبُ إِلَى الْمَدْرَسَةِ مَاشِيًا. يُحِبُّ الرِّيَاضَةَ وَالْقِرَاءَةَ.', id:'Sahabatku Ahmad adalah siswa yang rajin. Ia tinggal di samping masjid. Ia pergi ke sekolah dengan berjalan kaki. Ia menyukai olahraga dan membaca.', qs:[['Bagaimana Ahmad pergi ke sekolah?',['Berjalan kaki','Naik bus','Naik sepeda'],0],['Di mana Ahmad tinggal?',['Di samping pasar','Di samping masjid','Di desa'],1]]},
  {t:'أُسْرَتِي', sub:'Keluargaku', ar:'فِي أُسْرَتِي خَمْسَةُ أَشْخَاصٍ: أَبِي وَأُمِّي وَأَخِي وَأُخْتِي وَأَنَا. أَبِي مُدَرِّسٌ وَأُمِّي طَبِيبَةٌ. أَخِي صَغِيرٌ وَأُخْتِي طَالِبَةٌ.', id:'Dalam keluargaku ada lima orang: ayah, ibu, saudara laki-lakiku, saudara perempuanku, dan aku. Ayahku guru dan ibuku dokter. Saudara laki-lakiku masih kecil dan saudara perempuanku seorang siswi.', qs:[['Berapa orang anggota keluarga penulis?',['Empat','Lima','Enam'],1],['Apa pekerjaan ibu?',['Guru','Pedagang','Dokter'],2]]},
  {t:'الْفُطُورُ', sub:'Sarapan', ar:'أَتَنَاوَلُ الْفُطُورَ فِي الصَّبَاحِ. آكُلُ الْخُبْزَ وَالْبَيْضَ وَأَشْرَبُ الْحَلِيبَ. أُحِبُّ الْفُطُورَ مَعَ أُسْرَتِي.', id:'Aku sarapan di pagi hari. Aku makan roti dan telur serta minum susu. Aku suka sarapan bersama keluargaku.', qs:[['Apa yang diminum penulis?',['Teh','Susu','Jus'],1],['Makanan apa yang dimakan?',['Roti dan telur','Nasi dan ikan','Apel dan pisang'],0]]},
  {t:'فِي الْمَكْتَبَةِ', sub:'Di Perpustakaan', ar:'الْمَكْتَبَةُ هَادِئَةٌ وَنَظِيفَةٌ. فِيهَا كُتُبٌ كَثِيرَةٌ وَطُلَّابٌ يَقْرَؤُونَ. يَجِبُ أَنْ نَسْكُتَ فِي الْمَكْتَبَةِ.', id:'Perpustakaan itu tenang dan bersih. Di dalamnya ada banyak buku dan para siswa yang sedang membaca. Kita harus diam di perpustakaan.', qs:[['Bagaimana keadaan perpustakaan?',['Ramai dan kotor','Kecil dan gelap','Tenang dan bersih'],2],['Apa yang harus dilakukan di perpustakaan?',['Diam','Berlari','Bermain bola'],0]]},
  {t:'الطَّقْسُ الْيَوْمَ', sub:'Cuaca Hari Ini', ar:'الطَّقْسُ الْيَوْمَ جَمِيلٌ. السَّمَاءُ صَافِيَةٌ وَالشَّمْسُ مُشْرِقَةٌ. نَلْعَبُ فِي السَّاحَةِ بَعْدَ الدَّرْسِ.', id:'Cuaca hari ini indah. Langit cerah dan matahari bersinar. Kami bermain di lapangan setelah pelajaran.', qs:[['Bagaimana keadaan langit?',['Mendung','Cerah','Hujan'],1],['Kapan mereka bermain?',['Sebelum pelajaran','Saat tidur','Setelah pelajaran'],2]]},
  {t:'يَوْمُ الْمَطَرِ', sub:'Hari Hujan', ar:'نَزَلَ الْمَطَرُ صَبَاحًا. لَبِسَ سَعِيدٌ مِعْطَفًا وَأَخَذَ مِظَلَّةً. ذَهَبَ إِلَى الْمَدْرَسَةِ وَوَصَلَ سَالِمًا.', id:'Hujan turun pada pagi hari. Said memakai mantel dan membawa payung. Ia pergi ke sekolah dan tiba dengan selamat.', qs:[['Apa yang dibawa Said?',['Bola','Payung','Tas besar'],1],['Kapan hujan turun?',['Pagi hari','Malam hari','Sore hari'],0]]},
  {t:'فِي السُّوقِ', sub:'Di Pasar', ar:'ذَهَبَتْ فَاطِمَةُ مَعَ أُمِّهَا إِلَى السُّوقِ. اِشْتَرَتْ تُفَّاحًا وَمَوْزًا وَخُبْزًا. دَفَعَتْ أُمُّهَا الثَّمَنَ لِلْبَائِعِ.', id:'Fatimah pergi bersama ibunya ke pasar. Ia membeli apel, pisang, dan roti. Ibunya membayar harga kepada penjual.', qs:[['Apa yang dibeli Fatimah?',['Ikan dan daging','Buku','Apel, pisang, dan roti'],2],['Siapa yang membayar?',['Ibu','Fatimah','Ayah'],0]]},
  {t:'الطَّبِيبُ', sub:'Sang Dokter', ar:'الطَّبِيبُ يَعْمَلُ فِي الْمُسْتَشْفَى. يَفْحَصُ الْمَرْضَى وَيُعْطِيهِمُ الدَّوَاءَ. هُوَ لَطِيفٌ وَصَبُورٌ.', id:'Dokter bekerja di rumah sakit. Ia memeriksa para pasien dan memberi mereka obat. Ia ramah dan sabar.', qs:[['Di mana dokter bekerja?',['Di sekolah','Di rumah sakit','Di pasar'],1],['Bagaimana sifat dokter?',['Ramah dan sabar','Pemarah','Pemalas'],0]]},
  {t:'الْمَزْرَعَةُ', sub:'Peternakan Kakek', ar:'يَعِيشُ جَدِّي فِي مَزْرَعَةٍ كَبِيرَةٍ. عِنْدَهُ أَبْقَارٌ وَدَجَاجٌ وَأَشْجَارٌ كَثِيرَةٌ. أَزُورُهُ فِي الْعُطْلَةِ وَأُسَاعِدُهُ.', id:'Kakekku tinggal di peternakan yang besar. Ia memiliki sapi, ayam, dan banyak pohon. Aku mengunjunginya saat liburan dan membantunya.', qs:[['Hewan apa yang dimiliki kakek?',['Kuda dan kucing','Ikan dan burung','Sapi dan ayam'],2],['Kapan penulis mengunjungi kakek?',['Saat liburan','Setiap malam','Saat ujian'],0]]},
  {t:'رِحْلَةٌ إِلَى الْبَحْرِ', sub:'Wisata ke Laut', ar:'ذَهَبَتْ أُسْرَةُ خَالِدٍ إِلَى الْبَحْرِ يَوْمَ الْجُمُعَةِ. جَلَسُوا عَلَى الرَّمْلِ وَأَكَلُوا السَّمَكَ. لَعِبَ الْأَوْلَادُ بِالْكُرَةِ.', id:'Keluarga Khalid pergi ke laut pada hari Jumat. Mereka duduk di atas pasir dan makan ikan. Anak-anak bermain bola.', qs:[['Ke mana keluarga Khalid pergi?',['Gunung','Laut','Pasar'],1],['Apa yang mereka makan?',['Roti','Nasi','Ikan'],2]]},

  {t:'الصَّلَاةُ فِي الْمَسْجِدِ', sub:'Salat di Masjid', ar:'يَذْهَبُ أَبِي إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ. يَتَوَضَّأُ وَيَجْلِسُ بِهُدُوءٍ. بَعْدَ الصَّلَاةِ يَقْرَأُ الْقُرْآنَ.', id:'Ayahku pergi ke masjid sebelum azan. Ia berwudu dan duduk dengan tenang. Setelah salat ia membaca Al-Qur’an.', qs:[['Kapan ayah pergi ke masjid?',['Sebelum azan','Setelah azan','Setelah tidur'],0],['Apa yang dilakukan ayah setelah salat?',['Pergi ke pasar','Makan','Membaca Al-Qur’an'],2]]},
  {t:'نَظَافَةُ الْبَيْتِ', sub:'Kebersihan Rumah', ar:'فِي يَوْمِ الْعُطْلَةِ نُنَظِّفُ الْبَيْتَ. أَكْنُسُ الْغُرْفَةَ وَتَغْسِلُ أُخْتِي الصُّحُونَ. تَقُولُ أُمِّي: الْبَيْتُ النَّظِيفُ مُرِيحٌ.', id:'Pada hari libur kami membersihkan rumah. Aku menyapu kamar dan saudara perempuanku mencuci piring. Ibuku berkata: rumah yang bersih itu nyaman.', qs:[['Apa yang dilakukan penulis?',['Memasak','Menyapu kamar','Mencuci piring'],1],['Siapa yang mencuci piring?',['Saudara perempuan','Ibu','Ayah'],0]]},
  {t:'حَيَوَانِي الْأَلِيفُ', sub:'Hewan Peliharaanku', ar:'لِي قِطَّةٌ صَغِيرَةٌ اسْمُهَا لُولُو. هِيَ بَيْضَاءُ وَجَمِيلَةٌ. تَشْرَبُ اللَّبَنَ وَتَنَامُ عَلَى الْكُرْسِيِّ.', id:'Aku punya seekor kucing kecil bernama Lulu. Ia putih dan cantik. Ia minum susu dan tidur di atas kursi.', qs:[['Siapa nama kucing itu?',['Mimi','Sasa','Lulu'],2],['Apa warna kucing itu?',['Putih','Hitam','Cokelat'],0]]},
  {t:'فِي الْحَدِيقَةِ الْعَامَّةِ', sub:'Di Taman Umum', ar:'يَذْهَبُ النَّاسُ إِلَى الْحَدِيقَةِ الْعَامَّةِ فِي الْعَصْرِ. يَمْشُونَ وَيَجْلِسُونَ تَحْتَ الْأَشْجَارِ. لَا نَرْمِي النُّفَايَاتِ فِي الْحَدِيقَةِ.', id:'Orang-orang pergi ke taman umum pada waktu asar. Mereka berjalan dan duduk di bawah pepohonan. Kita tidak membuang sampah di taman.', qs:[['Kapan orang-orang pergi ke taman?',['Waktu subuh','Waktu asar','Tengah malam'],1],['Apa yang tidak boleh dilakukan di taman?',['Membuang sampah','Duduk','Berjalan'],0]]},
  {t:'هِوَايَتِي', sub:'Hobiku', ar:'هِوَايَتِي الرَّسْمُ. أَرْسُمُ الطَّبِيعَةَ بِالْأَلْوَانِ الْجَمِيلَةِ. أُعَلِّقُ لَوْحَتِي عَلَى الْحَائِطِ.', id:'Hobiku menggambar. Aku menggambar alam dengan warna-warna yang indah. Aku menggantung lukisanku di dinding.', qs:[['Apa hobi penulis?',['Memasak','Berenang','Menggambar'],2],['Apa yang digambar penulis?',['Alam','Mobil','Wajah orang'],0]]},
  {t:'الْمُسَافِرُ', sub:'Sang Musafir', ar:'يُسَافِرُ عُمَرُ بِالْقِطَارِ إِلَى مَدِينَةٍ بَعِيدَةٍ. يَحْمِلُ حَقِيبَةً صَغِيرَةً وَكِتَابًا. يَصِلُ فِي الْمَسَاءِ وَيَنَامُ فِي الْفُنْدُقِ.', id:'Umar bepergian dengan kereta ke kota yang jauh. Ia membawa tas kecil dan sebuah buku. Ia tiba pada sore hari dan tidur di hotel.', qs:[['Dengan apa Umar bepergian?',['Pesawat','Kereta','Bus'],1],['Di mana Umar tidur?',['Di hotel','Di rumah kakek','Di masjid'],0]]},
  {t:'الرِّيَاضَةُ', sub:'Olahraga', ar:'يَلْعَبُ سَلِيمٌ كُرَةَ الْقَدَمِ يَوْمَ السَّبْتِ. يَجْرِي بِسُرْعَةٍ وَيُسَجِّلُ هَدَفًا. يَفْرَحُ الْفَرِيقُ كَثِيرًا.', id:'Salim bermain sepak bola pada hari Sabtu. Ia berlari dengan cepat dan mencetak gol. Tim itu sangat gembira.', qs:[['Olahraga apa yang dimainkan Salim?',['Renang','Bulu tangkis','Sepak bola'],2],['Apa yang dilakukan Salim?',['Mencetak gol','Tidur','Menulis'],0]]},
  {t:'فِي الْمَطْعَمِ', sub:'Di Restoran', ar:'دَخَلَ أَحْمَدُ وَأَبُوهُ الْمَطْعَمَ. طَلَبَ أَبُوهُ دَجَاجًا وَأَرُزًّا وَطَلَبَ أَحْمَدُ سَمَكًا. شَكَرَا الْعَامِلَ بَعْدَ الْأَكْلِ.', id:'Ahmad dan ayahnya masuk restoran. Ayahnya memesan ayam dan nasi, sedangkan Ahmad memesan ikan. Mereka berterima kasih kepada pelayan setelah makan.', qs:[['Apa pesanan Ahmad?',['Ayam','Nasi','Ikan'],2],['Apa yang mereka lakukan setelah makan?',['Berterima kasih kepada pelayan','Pergi tanpa bicara','Bermain'],0]]},
  {t:'السَّاعَةُ', sub:'Jam Baru', ar:'اِشْتَرَى أَبِي سَاعَةً جَدِيدَةً. السَّاعَةُ جَمِيلَةٌ وَدَقِيقَةٌ. أَنْظُرُ إِلَيْهَا حَتَّى لَا أَتَأَخَّرَ عَنِ الْمَدْرَسَةِ.', id:'Ayahku membeli jam baru. Jam itu bagus dan akurat. Aku melihatnya agar tidak terlambat ke sekolah.', qs:[['Apa yang dibeli ayah?',['Sepatu','Jam','Tas'],1],['Mengapa penulis melihat jam?',['Agar tidak terlambat','Agar mengantuk','Agar bisa bermain'],0]]},
  {t:'الصِّدْقُ', sub:'Kejujuran', ar:'الصِّدْقُ خُلُقٌ حَسَنٌ. الطَّالِبُ الصَّادِقُ يُحِبُّهُ مُعَلِّمُوهُ وَأَصْدِقَاؤُهُ. لَا نَكْذِبُ أَبَدًا.', id:'Kejujuran adalah akhlak yang baik. Siswa yang jujur disukai guru-gurunya dan teman-temannya. Kita tidak berbohong sama sekali.', qs:[['Kejujuran adalah …',['Permainan','Makanan','Akhlak yang baik'],2],['Siapa yang menyukai siswa yang jujur?',['Guru dan teman','Tidak ada','Hanya ayah'],0]]},
  {t:'التَّعَاوُنُ', sub:'Kerja Sama', ar:'يَتَعَاوَنُ الطُّلَّابُ فِي تَنْظِيفِ الْفَصْلِ. يَحْمِلُ بَعْضُهُمُ الْكَرَاسِيَّ وَيَمْسَحُ آخَرُونَ السَّبُّورَةَ. الْعَمَلُ مَعًا أَسْهَلُ.', id:'Para siswa saling bekerja sama membersihkan kelas. Sebagian membawa kursi dan yang lain menghapus papan tulis. Bekerja bersama itu lebih mudah.', qs:[['Apa yang dibersihkan para siswa?',['Masjid','Taman','Kelas'],2],['Mengapa bekerja bersama?',['Lebih mudah','Lebih lama','Lebih sulit'],0]]},

  {t:'الْمُعَلِّمَةُ', sub:'Guruku', ar:'مُعَلِّمَتِي اسْمُهَا الْأُسْتَاذَةُ سَارَةُ. تُدَرِّسُ اللُّغَةَ الْعَرَبِيَّةَ بِصَبْرٍ. تَشْرَحُ الدَّرْسَ وَتُجِيبُ عَنِ الْأَسْئِلَةِ.', id:'Guruku bernama Ustazah Sarah. Ia mengajar bahasa Arab dengan sabar. Ia menjelaskan pelajaran dan menjawab pertanyaan-pertanyaan.', qs:[['Pelajaran apa yang diajarkan Ustazah Sarah?',['Matematika','Bahasa Arab','IPA'],1],['Bagaimana cara beliau mengajar?',['Dengan sabar','Dengan marah','Dengan terburu-buru'],0]]},
  {t:'قَبْلَ النَّوْمِ', sub:'Sebelum Tidur', ar:'قَبْلَ النَّوْمِ أَغْسِلُ أَسْنَانِي وَأَقْرَأُ دُعَاءَ النَّوْمِ. أَضَعُ الْكِتَابَ عَلَى الطَّاوِلَةِ وَأُطْفِئُ النُّورَ. أَنَامُ مُبَكِّرًا.', id:'Sebelum tidur aku menyikat gigi dan membaca doa tidur. Aku meletakkan buku di atas meja dan mematikan lampu. Aku tidur lebih awal.', qs:[['Apa yang dilakukan penulis sebelum tidur?',['Bermain bola','Pergi ke pasar','Menyikat gigi dan berdoa'],2],['Apa yang dimatikan penulis?',['Lampu','Televisi','Kipas'],0]]},
  {t:'الْعِيدُ', sub:'Hari Raya', ar:'يَفْرَحُ الْمُسْلِمُونَ بِالْعِيدِ. يَلْبَسُونَ ثِيَابًا جَدِيدَةً وَيَزُورُونَ الْأَقَارِبَ. يَقُولُونَ: كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ.', id:'Umat Muslim bergembira pada hari raya. Mereka memakai pakaian baru dan mengunjungi kerabat. Mereka berkata: semoga setiap tahun kalian dalam kebaikan.', qs:[['Apa yang dipakai pada hari raya?',['Seragam sekolah','Pakaian baru','Pakaian olahraga'],1],['Siapa yang dikunjungi?',['Kerabat','Guru','Dokter'],0]]},
  {t:'الْحَاسُوبُ', sub:'Komputer', ar:'لِأَخِي حَاسُوبٌ صَغِيرٌ. يَسْتَعْمِلُهُ فِي الدِّرَاسَةِ. نَبْحَثُ عَنِ الْمَعْلُومَاتِ وَنَكْتُبُ الْوَاجِبَ. لَكِنَّنَا لَا نَجْلِسُ أَمَامَهُ طَوِيلًا.', id:'Saudara laki-lakiku memiliki komputer kecil. Ia menggunakannya untuk belajar. Kami mencari informasi dan menulis tugas. Namun kami tidak duduk lama di depannya.', qs:[['Untuk apa komputer digunakan?',['Memasak','Tidur','Belajar'],2],['Apa yang dilakukan dengan komputer?',['Mencari informasi','Berjualan','Bermain terus'],0]]},
  {t:'مِهْنَةُ أَبِي وَعَمِّي', sub:'Pekerjaan Ayah dan Paman', ar:'أَبِي مُهَنْدِسٌ يَبْنِي الْبُيُوتَ وَالْجُسُورَ. عَمِّي نَجَّارٌ يَصْنَعُ الْكَرَاسِيَّ وَالْأَبْوَابَ. كُلُّ عَمَلٍ مُفِيدٌ.', id:'Ayahku seorang insinyur yang membangun rumah dan jembatan. Pamanku tukang kayu yang membuat kursi dan pintu. Setiap pekerjaan itu bermanfaat.', qs:[['Apa pekerjaan paman?',['Dokter','Tukang kayu','Penjual'],1],['Apa yang dibangun ayah?',['Rumah dan jembatan','Kursi dan pintu','Kapal'],0]]},
  {t:'فِي الْجَبَلِ', sub:'Di Gunung', ar:'صَعِدَتِ الْأُسْرَةُ الْجَبَلَ صَبَاحًا. الْهَوَاءُ بَارِدٌ وَالْمَنْظَرُ جَمِيلٌ. أَخَذُوا صُوَرًا وَشَكَرُوا اللَّهَ عَلَى نِعَمِهِ.', id:'Keluarga itu mendaki gunung pada pagi hari. Udaranya dingin dan pemandangannya indah. Mereka mengambil foto dan bersyukur kepada Allah atas nikmat-nikmat-Nya.', qs:[['Kapan keluarga itu mendaki?',['Malam','Siang','Pagi'],2],['Bagaimana udara di gunung?',['Dingin','Panas','Berdebu'],0]]},
  {t:'الْمَاءُ نِعْمَةٌ', sub:'Air adalah Nikmat', ar:'الْمَاءُ مُهِمٌّ لِكُلِّ كَائِنٍ حَيٍّ. نَشْرَبُ الْمَاءَ وَنَغْسِلُ بِهِ وَنَسْقِي النَّبَاتَاتِ. يَجِبُ أَلَّا نُسْرِفَ فِي اسْتِعْمَالِهِ.', id:'Air penting bagi setiap makhluk hidup. Kita minum air, mencuci dengannya, dan menyirami tanaman. Kita harus tidak berlebihan dalam menggunakannya.', qs:[['Apa yang disiram dengan air?',['Tanaman','Buku','Mobil'],0],['Apa pesan bacaan ini?',['Gunakan air sebanyak-banyaknya','Jangan berlebihan menggunakan air','Jangan minum air'],1]]},
  {t:'أَحْلَامِي', sub:'Cita-citaku', ar:'أَحْلُمُ أَنْ أَكُونَ مُعَلِّمًا. أُرِيدُ أَنْ أُعَلِّمَ الْأَطْفَالَ الْقِرَاءَةَ وَالْكِتَابَةَ. لِذَلِكَ أَجْتَهِدُ فِي دِرَاسَتِي كُلَّ يَوْمٍ.', id:'Aku bercita-cita menjadi guru. Aku ingin mengajar anak-anak membaca dan menulis. Karena itu aku bersungguh-sungguh dalam belajar setiap hari.', qs:[['Apa cita-cita penulis?',['Dokter','Pilot','Guru'],2],['Mengapa penulis rajin belajar?',['Karena ingin menjadi guru','Karena takut','Karena bosan'],0]]},
  {t:'شُكْرًا يَا مُعَلِّمِي', sub:'Terima Kasih, Guruku', ar:'فِي نِهَايَةِ السَّنَةِ كَتَبَ الطُّلَّابُ رِسَالَةً لِمُعَلِّمِهِمْ. قَالُوا: شُكْرًا لَكَ عَلَى صَبْرِكَ وَعِلْمِكَ. فَرِحَ الْمُعَلِّمُ وَدَعَا لَهُمْ بِالنَّجَاحِ.', id:'Di akhir tahun para siswa menulis surat untuk guru mereka. Mereka berkata: terima kasih atas kesabaran dan ilmumu. Sang guru gembira dan mendoakan mereka sukses.', qs:[['Apa yang ditulis para siswa?',['Soal','Surat','Cerita'],1],['Apa doa sang guru untuk siswa?',['Sukses','Libur panjang','Sehat saja'],0]]}
 ]
};

/* ============ WRITING STUDIO (30 materi) ============
   Field: k = jenis (T terjemah, S susun kata, L lengkapi), p = perintah, s = kalimat dengan ____ (jenis L),
   w = kata bantu (jenis S), ans = jawaban yang diterima (harakat boleh tidak diketik), n = catatan kaidah. */
window.ArabPrideMateri30.write = {
 groups: [
  {name:'Kalimat Dasar', from:1, to:10},
  {name:'Fi’il & Objek', from:11, to:20},
  {name:'Kalimat Lengkap', from:21, to:30}
 ],
 items: [
  {k:'T', p:'Terjemahkan: “Namaku Ahmad.”', ans:['اِسْمِي أَحْمَدُ'], n:'Jumlah ismiyyah: اِسْمِي (mubtada’) + أَحْمَدُ (khabar).'},
  {k:'T', p:'Terjemahkan: “Aku seorang siswa.”', ans:['أَنَا طَالِبٌ','طَالِبٌ'], n:'Jika penulis perempuan, gunakan طَالِبَةٌ.'},
  {k:'T', p:'Terjemahkan: “Ini rumah besar.”', ans:['هَذَا بَيْتٌ كَبِيرٌ'], n:'هَذَا untuk benda maskulin; كَبِيرٌ adalah na’at yang mengikuti بَيْتٌ.'},
  {k:'T', p:'Terjemahkan: “Ini pintu.”', ans:['هَذَا بَابٌ'], n:'هَذَا (isim isyarah) sebagai mubtada’ dan بَابٌ sebagai khabar.'},
  {k:'S', p:'Susun menjadi kalimat Arab yang benar.', w:['الْمَدْرَسَةِ','إِلَى','أَذْهَبُ'], ans:['أَذْهَبُ إِلَى الْمَدْرَسَةِ','أَنَا أَذْهَبُ إِلَى الْمَدْرَسَةِ'], n:'Fi’il lebih dahulu, lalu huruf jar إِلَى dan isim majrur الْمَدْرَسَةِ.'},
  {k:'S', p:'Susun menjadi kalimat Arab yang benar.', w:['الْكِتَابَ','الطَّالِبُ','يَقْرَأُ'], ans:['يَقْرَأُ الطَّالِبُ الْكِتَابَ','الطَّالِبُ يَقْرَأُ الْكِتَابَ'], n:'Urutan jumlah fi’liyyah: fi’il + fa’il + maf’ul bih. Urutan ismiyyah (mubtada’ lebih dahulu) juga dapat diterima.'},
  {k:'L', p:'Lengkapi dengan fi’il mudhari’ “minum”.', s:'الْوَلَدُ ____ الْمَاءَ', ans:['يَشْرَبُ'], n:'Fa’il-nya الْوَلَدُ (mufrad mudzakkar), maka fi’il berawalan ي.'},
  {k:'L', p:'Lengkapi dengan kata “mobil”.', s:'هَذِهِ ____ جَدِيدَةٌ', ans:['سَيَّارَةٌ'], n:'هَذِهِ untuk muannats, dan سَيَّارَةٌ muannats sehingga cocok dengan جَدِيدَةٌ.'},
  {k:'T', p:'Terjemahkan: “Ibu memasak di dapur.”', ans:['أُمِّي تَطْبُخُ فِي الْمَطْبَخِ','الْأُمُّ تَطْبُخُ فِي الْمَطْبَخِ','تَطْبُخُ أُمِّي فِي الْمَطْبَخِ'], n:'Fa’il muannats memakai fi’il berawalan ت: تَطْبُخُ.'},
  {k:'T', p:'Terjemahkan: “Guru menulis pelajaran.”', ans:['الْمُعَلِّمُ يَكْتُبُ الدَّرْسَ','يَكْتُبُ الْمُعَلِّمُ الدَّرْسَ'], n:'الدَّرْسَ adalah maf’ul bih sehingga manshub (fathah).'},

  {k:'T', p:'Terjemahkan: “Siswa itu membaca buku baru.”', ans:['الطَّالِبُ يَقْرَأُ كِتَابًا جَدِيدًا','يَقْرَأُ الطَّالِبُ كِتَابًا جَدِيدًا','الطَّالِبُ يَقْرَأُ الْكِتَابَ الْجَدِيدَ','يَقْرَأُ الطَّالِبُ الْكِتَابَ الْجَدِيدَ'], n:'Na’at mengikuti man’ut-nya: كِتَابًا جَدِيدًا (sama-sama manshub dan nakirah).'},
  {k:'S', p:'Susun menjadi kalimat Arab yang benar.', w:['كَبِيرَةٌ','الْمَدْرَسَةُ'], ans:['الْمَدْرَسَةُ كَبِيرَةٌ'], n:'Mubtada’ (الْمَدْرَسَةُ) disusul khabar (كَبِيرَةٌ); keduanya muannats.'},
  {k:'L', p:'Lengkapi dengan huruf jar “ke”.', s:'أَنَا أَذْهَبُ ____ الْمَسْجِدِ', ans:['إِلَى'], n:'إِلَى menunjukkan tujuan dan menjarkan isim sesudahnya.'},
  {k:'L', p:'Lengkapi dengan huruf jar “di atas”.', s:'الْكِتَابُ ____ الطَّاوِلَةِ', ans:['عَلَى'], n:'عَلَى bermakna di atas dan menjarkan الطَّاوِلَةِ.'},
  {k:'T', p:'Terjemahkan: “Aku minum susu di pagi hari.”', ans:['أَشْرَبُ الْحَلِيبَ فِي الصَّبَاحِ','أَنَا أَشْرَبُ الْحَلِيبَ فِي الصَّبَاحِ','أَشْرَبُ الْحَلِيبَ صَبَاحًا','أَنَا أَشْرَبُ الْحَلِيبَ صَبَاحًا'], n:'Awalan أ pada أَشْرَبُ menunjukkan fa’il “aku”.'},
  {k:'T', p:'Terjemahkan: “Kami bermain di taman.”', ans:['نَلْعَبُ فِي الْحَدِيقَةِ','نَحْنُ نَلْعَبُ فِي الْحَدِيقَةِ'], n:'Awalan ن pada نَلْعَبُ menunjukkan fa’il “kami”.'},
  {k:'T', p:'Terjemahkan: “Ayahku bekerja di rumah sakit.”', ans:['أَبِي يَعْمَلُ فِي الْمُسْتَشْفَى','يَعْمَلُ أَبِي فِي الْمُسْتَشْفَى'], n:'أَبِي: huruf ya adalah dhamir milik; fa’ilnya mudzakkar sehingga يَعْمَلُ.'},
  {k:'S', p:'Susun menjadi kalimat Arab yang benar.', w:['سَيَّارَةً','أَبِي','اِشْتَرَى','جَدِيدَةً'], ans:['اِشْتَرَى أَبِي سَيَّارَةً جَدِيدَةً'], n:'اِشْتَرَى (fi’il) + أَبِي (fa’il) + سَيَّارَةً (maf’ul bih) + جَدِيدَةً (na’at).'},
  {k:'L', p:'Lengkapi dengan fi’il mudhari’ “duduk” untuk fa’il muannats.', s:'الطَّالِبَةُ ____ فِي الْفَصْلِ', ans:['تَجْلِسُ'], n:'الطَّالِبَةُ muannats, maka fi’il berawalan ت: تَجْلِسُ.'},
  {k:'T', p:'Terjemahkan: “Dia (perempuan) menulis surat.”', ans:['هِيَ تَكْتُبُ رِسَالَةً','تَكْتُبُ رِسَالَةً','هِيَ تَكْتُبُ الرِّسَالَةَ','تَكْتُبُ الرِّسَالَةَ'], n:'Fi’il mudhari’ untuk “dia (perempuan)” berawalan ت.'},

  {k:'T', p:'Terjemahkan: “Mereka (laki-laki) pergi ke perpustakaan.”', ans:['هُمْ يَذْهَبُونَ إِلَى الْمَكْتَبَةِ','يَذْهَبُونَ إِلَى الْمَكْتَبَةِ'], n:'Fa’il jamak mudzakkar: يَذْهَبُونَ (akhiran ـُونَ).'},
  {k:'L', p:'Lengkapi dengan fi’il mudhari’ “membaca” untuk “kami”.', s:'نَحْنُ ____ الْقُرْآنَ', ans:['نَقْرَأُ'], n:'Untuk نَحْنُ, fi’il mudhari’ berawalan ن.'},
  {k:'T', p:'Terjemahkan: “Cuaca hari ini indah.”', ans:['الطَّقْسُ الْيَوْمَ جَمِيلٌ','الطَّقْسُ جَمِيلٌ الْيَوْمَ','الْجَوُّ الْيَوْمَ جَمِيلٌ','الْجَوُّ جَمِيلٌ الْيَوْمَ'], n:'الْيَوْمَ adalah zharaf zaman (manshub). Boleh memakai الطَّقْسُ atau الْجَوُّ.'},
  {k:'T', p:'Terjemahkan: “Aku suka bahasa Arab.”', ans:['أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ','أَنَا أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ'], n:'الْعَرَبِيَّةَ adalah na’at bagi اللُّغَةَ sehingga ikut manshub.'},
  {k:'S', p:'Susun menjadi kalimat Arab yang benar.', w:['الْمَاءَ','الطِّفْلُ','شَرِبَ'], ans:['شَرِبَ الطِّفْلُ الْمَاءَ','الطِّفْلُ شَرِبَ الْمَاءَ'], n:'Fi’il madhi شَرِبَ + fa’il الطِّفْلُ (marfu’) + maf’ul bih الْمَاءَ (manshub).'},
  {k:'T', p:'Terjemahkan: “Apakah kamu (laki-laki) seorang siswa?”', ans:['هَلْ أَنْتَ طَالِبٌ؟','هَلْ أَنْتَ طَالِبٌ'], n:'هَلْ adalah huruf istifham yang diletakkan di awal kalimat.'},
  {k:'T', p:'Terjemahkan: “Di mana perpustakaan?”', ans:['أَيْنَ الْمَكْتَبَةُ؟','أَيْنَ الْمَكْتَبَةُ'], n:'أَيْنَ adalah kata tanya tempat; الْمَكْتَبَةُ sebagai mubtada’ marfu’.'},
  {k:'L', p:'Lengkapi dengan huruf jar “dengan”.', s:'كَتَبَ الطَّالِبُ الدَّرْسَ ____ الْقَلَمِ', ans:['بِ','بِالْقَلَمِ'], n:'Huruf بِ bermakna “dengan/menggunakan” dan ditulis bersambung: بِالْقَلَمِ.'},
  {k:'T', p:'Terjemahkan: “Aku bangun pukul lima pagi.”', ans:['أَسْتَيْقِظُ فِي الْخَامِسَةِ صَبَاحًا','أَسْتَيْقِظُ فِي السَّاعَةِ الْخَامِسَةِ صَبَاحًا','أَنَا أَسْتَيْقِظُ فِي السَّاعَةِ الْخَامِسَةِ صَبَاحًا','أَنَا أَسْتَيْقِظُ فِي الْخَامِسَةِ صَبَاحًا'], n:'Bilangan urut mengikuti muannats السَّاعَةِ: الْخَامِسَةِ.'},
  {k:'T', p:'Terjemahkan: “Aku berterima kasih kepada guruku.”', ans:['أَشْكُرُ مُعَلِّمِي','أَنَا أَشْكُرُ مُعَلِّمِي','شُكْرًا لِمُعَلِّمِي'], n:'مُعَلِّمِي adalah maf’ul bih yang manshub (fathah muqaddarah sebelum ya mutakallim).'}
 ]
};
