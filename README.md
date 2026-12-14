# iTrugate

iTrugate ialah bilik kerja maya yang boleh diteroka melalui pelayar. Klik monitor untuk masuk ke desktop, tarik buku dari rak untuk membaca post, atau buka buku nota untuk meninggalkan catatan. Pemilik mengurus kandungan melalui Command Center. Laman awam berada di [i.trugate.net](https://i.trugate.net).

Panduan ini menerangkan **v67**. Untuk menjejak perubahan antara keluaran, buka [sejarah versi](#sejarah-versi). Panduan Worker, MFA, migrasi SQL lama dan carian setempat ada dalam [arkib portal Trugate](#arkib-portal-trugate).

[Teroka bilik](#teroka-bilik) · [Pratonton setempat](#pratonton-setempat) · [Persediaan Cloudflare Pages](#persediaan-cloudflare-pages) · [Command Center](#command-center) · [Semakan produksi](#semakan-produksi)

## Kemas kini v67

Untuk menaik taraf daripada v66, salin folder `trugate/` ke akar projek. Untuk kemas kini minimum, ganti enam fail dalam folder itu bersama-sama. Fail yang berubah ialah `index.html`, `css/interactive.css`, `js/room.js`, `js/interactive.js`, `js/motion.js` dan `js/paper.js`. Tiada perubahan pada API, aset audio atau migrasi D1.

### Membaca dan menjelajah pada telefon

1. **Kamera.** Ketik dua kali pada latar kosong untuk mendekatkan pandangan. Ulang tanpa menyeret untuk kembali ke sudut sebelumnya. Jika kamera sudah hampir pada zum maksimum, ketikan dua kali memuatkan seluruh bilik. Cubit dengan dua jari untuk zum perlahan. Seret untuk mengalih pandangan. Butang peratus sentiasa memuatkan seluruh bilik.
2. **Buku.** Buka buku dalam mod potret pada telefon atau tablet selebar 920 piksel CSS atau kurang. Leret ke kiri untuk maju dan ke kanan untuk kembali. Untuk teks panjang, skrol ke atas atau ke bawah. Gunakan anak panah di bawah buku untuk menukar halaman tanpa meleret. Ketikan di bahagian kiri halaman kembali ke halaman sebelumnya.
3. **Putaran.** Pusing ke landskap untuk dua halaman bersebelahan. Pusing semula ke potret untuk kembali ke halaman yang sama jika tiada halaman lain dipilih. Semasa membaca, kedudukan skrol boleh dilaraskan oleh pelayar jika teks kini muat pada skrin. Semak juga buku tetamu dan pautan Hubungi. Kulit buku dan halaman judul masih boleh dilihat dengan mengundur dari halaman pertama.
4. **Prestasi.** Mod ringan diaktifkan jika pelayar melaporkan RAM sehingga 4 GB, sehingga empat pemproses logik atau mod jimat data. Semasa kamera bergerak, mod ini menjeda beberapa hiasan. Ia menggunakan 120 bintang pada penyelamat skrin dan enam bahagian lenturan kertas untuk paparan dua halaman. Mod biasa turut mengurangkan kesan hiasan apabila masa antara bingkai berulang kali meningkat. Dalam potret, animasi menggunakan satu muka surat tanpa salinan kandungan. Tetapan kurang gerakan pada peranti masih diutamakan.
5. **Semasa melahu.** Lampu aktiviti cakera menggunakan CSS. Bintang dijana kali pertama penyelamat skrin dibuka. Pomodoro mengikut masa tamat sebenar setiap kali tab aktif semula. Pemasa paparan berhenti apabila tab tersembunyi dan apabila tiada sesi berjalan serta panel ditutup.

### Suasana bilik dan cuaca

1. Pilih **Kaca → Pratonton cahaya → Petang keemasan**. Di tingkap, pilih **Cerah**, naikkan **Bukaan tingkap** kepada 80% dan tekan `Esc`. Jika pemandangan dijeda, pilih **Mainkan pemandangan**. Biarkan langsir terbuka.
2. Perhatikan langsir, daun, debu dalam cahaya dan wap kopi. Satu tiupan sampai ke setiap objek pada masa berbeza. Hujung kain terus berayun seketika. Pergerakan semasa melepaskan langsir atau mengangkat cawan masih berfungsi. Tutup langsir untuk melemahkan tiupan ke meja atau tutup tingkap untuk menyekat angin masuk. Bunyi luar masih boleh kedengaran melalui kaca.
3. Dalam cuaca cerah pada waktu siang, awan sesekali meredupkan cahaya dari tingkap. Cahaya lampu dan monitor kekal mengikut kawalan masing-masing. Tempoh dan jarak masa antara lintasan berubah. Kesan bayang ini disimulasikan.
4. Pilih **Ribut** dan kembali ke bilik. Kilat yang sama memantul pada kaca, meja, cawan dan logam. Untuk mendengar guruh selepas kilat, aktifkan audio bilik dan naikkan **Bunyi alam**. Pilih **Cerah** selepas hujan untuk melihat titisan pada kaca hilang dalam tiga peringkat, sehingga 18 saat. Kiraan berhenti apabila pemandangan dijeda atau tab disembunyikan.
5. **Reduce Motion** mematikan tiupan tambahan, bayang awan bergerak, kilat dan peralihan pengeringan titisan. Kesan hiasan tertentu dijeda atau dilangkau jika beban pergerakan tinggi. Meter `Alt + Shift + F` menunjukkan sela bingkai pada pelayar.

Fail pratonton berasingan mempunyai pintasan **Cuaca** berhampiran butang zum. Pakej penuh mengekalkan kawalan cuaca di tingkap.

### Kemasan bahan

Pilih **Kaca → Pratonton cahaya → Petang keemasan**. Zum dekat meja, tutup langsir separuh dan bandingkan dengan mod malam. Gerakkan suis lampu atau klik tudung lampu untuk melaras kecerahan. Untuk kembali, pilih **Guna mod semasa**.

- **Meja dan buku tetamu** — Perhatikan ira di sekitar mata kayu, jalur loyang di hadapan laci, pemegang dan jahitan kulit buku. Pantulan hangat pada meja mengikut cahaya luar.
- **Kopi** — Tingkap terpantul pada seramik dan permukaan kopi. Tepi cawan ada lapisan kemasan keemasan. Halakan tetikus pada cawan untuk melihat pantulan ikut bergerak.
- **Tingkap dan langsir** — Angkat kaca untuk memeriksa pantulan pada bingkai bawah. Tarik langsir untuk melihat cahaya di sepanjang tepi kain, serat dan dua baris jahitan.
- **Lampu dan headphone** — Bandingkan kilauan logam pada batang, tapak lampu, cekak dan gelang headphone dengan lampu terpasang dan terpadam.
- **Kerusi** — Perhatikan lipatan kulit di sekitar butang, permukaan tempat duduk dan jahitan pemegang tangan ketika kerusi ditarik.
- **Rak dan bacaan** — Zum pada buku yang boleh dibuka untuk melihat serat, jahitan dan kesan haus pada tulang buku. Helaian mempunyai tekstur halus di pinggir luar.
- **Papan kekunci** — Kekunci F dan J mempunyai tanda timbul. Gelap terang muka kekunci dibentuk oleh gradien. Tekan kekunci untuk melihat bahagian atasnya bergerak bersama huruf.

Perincian ini menggunakan bentuk dan corak SVG bersama pemboleh ubah cahaya sedia ada. Tiada permintaan aset tambahan atau gelung animasi baharu. Kesan sebenar bergantung pada saiz paparan dan pelayar.

### Kamera, kedalaman dan audio

1. Zum ke 200% atau lebih. Seret ruang kosong dan lepaskan ketika masih bergerak. Kamera meluncur seketika dan berhenti lebih awal jika sampai ke tepi. Sentuh semula untuk menghentikannya. Untuk berhenti tepat, tahan seketika sebelum melepaskan. Tiada luncuran selepas cubitan dua jari.
2. Dekati tingkap dari pandangan penuh, tekan `Esc`, kemudian zum dekat tingkap dan buka semula. Tempoh perjalanan berubah mengikut jarak dan pembesaran. Perhatikan gerakan kerusi dan pokok berbanding meja. Latar mula kabur apabila kamera menghampiri objek terpilih. Ketika beban tinggi, fokus akhir digunakan apabila kamera sampai.
3. Buka rak, monitor atau buku tetamu. Tekan `Esc` untuk keluar daripada paparan aktif. Jika buku sedang dibuka, tutup buku dahulu. Kamera kembali ke kedudukan dan zum sebelum perjalanan. Seret atau gunakan roda tetikus semasa perjalanan balik untuk mengambil alih kawalan.
4. Klik **headphone → Hidupkan bunyi**. Buka tingkap dan pilih **Hujan**. Bandingkan dengan zum manual dekat kipas PC semasa PC hidup. **Audio ikut kamera** mengubah arah stereo dan kekuatan bunyi luar serta kipas. Matikan pilihan itu untuk mendengar campuran tetap. Bunyi interaksi, termasuk selakan buku, kekal berasingan.
5. Buka **Kaca dan kamera** untuk mengubah **Kedalaman gerakan**, **Kaburkan latar semasa zum** dan **Momentum selepas seret**. Tetapan asal menghidupkan momentum dan audio ikut kamera. Tetapan sistem **Reduce Motion** mematikan luncuran, paralaks dan peralihan kamera. Pilihan disimpan dalam pelayar jika storan tersedia.

Tempoh gerakan kamera antara 280 hingga 1,090 milisaat. Paparan tingkap, arkib, monitor dan buku tetamu menunggu kamera sampai. Kipas dan bunyi luar menggunakan kedudukan maya pada lukisan bilik. Jika pelayar tidak menyediakan kawalan stereo, perubahan kelantangan masih berfungsi.

### Suasana lembah

1. Klik **headphone → Hidupkan bunyi**. Cuba **Bukaan tingkap** pada 80%, kemudian tutup perlahan-lahan. Kaca yang tertutup meredam bunyi luar, terutama nada tinggi. Pelaras di tingkap dan di panel audio bergerak serentak.
2. Di tingkap, pilih **Cerah**. Jika tertera **Dijeda**, tekan **Mainkan pemandangan**. Dalam **Kaca → Pratonton cahaya**, cuba **Fajar**, **Tengah hari** dan **Malam**. Beri beberapa saat untuk kicauan, cengkerik atau katak berbunyi. Buka semula panel audio untuk melihat waktu dan cuaca semasa.
3. Pilih **Hujan** atau **Ribut** di tingkap. Bunyi haiwan reda dan rintik hujan kedengaran. Guruh menyusul selepas kilat. Pilih **Auto** dan **Guna mod semasa** untuk kembali ke tetapan biasa.
4. Laraskan **Bunyi alam** mengikut keselesaan. Cuba 0% dan selak buku. Bunyi **Old Book Page Turning 66** masih mengikut pelaras interaksi dan kelantangan utama.

Enam campuran menggunakan 11 klip stereo yang dijana secara sintesis. Desiran daun, aliran air, serangga dan hujan mempunyai gelung berasingan. Jarak masa, arah dan nada kicauan berubah sedikit setiap kali. Peralihan bunyi latar mengambil masa kira-kira 1.2 saat.

Laman memuatkan pakej audio tempatan sekali apabila bunyi alam aktif dan menyahkod klip apabila diperlukan. Jika pakej gagal dimuatkan, bunyi asas angin dan hujan masih tersedia. Semak laluan pakej dan matikan kemudian hidupkan semula bunyi untuk mencuba lagi. **Jeda pemandangan** turut menjeda bunyi alam. Menukar tab meredakan audio bilik dan menggantung pemprosesan audio sehingga tab aktif semula.

### Cahaya dan suasana

Buka **Kaca → Pratonton cahaya** dan pilih **Petang keemasan**. Tutup panel untuk melihat bilik dan seret langsir. Cuba **Senja** atau **Malam**, kemudian laraskan kecerahan lampu. Tekan butang waktu bertanda **×** di bahagian atas atau pilih **Guna mod semasa** untuk kembali. Pratonton hanya sepanjang sesi dan tidak mengubah jam meja, kalendar, pemasa atau mod tersimpan.

Untuk lawatan baharu, **Ikut waktu** menggunakan jam Malaysia (UTC+8). Pilihan **Mod siang** dan **Mod malam** terdahulu dikekalkan. Tukar mod melalui butang di kanan atas. Pilihan **Mod siang** menggunakan jam semasa pada waktu siang dan suasana jam 1 petang pada waktu malam. **Mod malam** menggunakan suasana jam 10 malam.

| Suasana | Waktu Malaysia | Contoh dalam pratonton |
|---|---|---|
| Fajar | 05.00 hingga 07.00 | 06.15 |
| Pagi | 07.00 hingga 10.00 | 08.15 |
| Tengah hari | 10.00 hingga 16.00 | 13.00 |
| Petang keemasan | 16.00 hingga 19.00 | 17.45 |
| Senja | 19.00 hingga 20.00 | 19.30 |
| Malam | 20.00 hingga 05.00 | 22.00 |

Warna, panjang bayang dan arah cahaya dianggarkan daripada palet mengikut waktu. Cuaca mengikut simulasi bilik. Pilih **Cerah** untuk melihat cahaya langsung yang lebih terang. Hujan melembutkan bayang dan ribut memadamkan sinaran langsung. Kesan teduh pada pertemuan dinding dan lantai, celah buku, tapak monitor, papan kekunci, tetikus dan cawan menggunakan gradien SVG.

Klik monitor, buka Projects, kemudian kembali ke meja. Bandingkan cahaya meja dan papan kekunci dengan aplikasi lain, screensaver dan monitor yang dimatikan. Setiap aplikasi mempunyai warna cahaya tersendiri. Warna dikemas kini apabila aplikasi aktif berubah, tanpa membaca piksel skrin. Lampu menggunakan pelaras kecerahan yang sama untuk pantulan dan bayang pada permukaan berdekatan.

### Perincian visual dan gerakan

- **Kerusi** — Tarik dan lepaskan dengan perlahan, kemudian cuba dengan lebih pantas. Kelajuan terakhir membantu menentukan kedudukan akhir. Jeda seketika sebelum melepaskan untuk mengabaikan momentum. Klik atau tekan Enter untuk bertukar kedudukan.
- **Langsir** — Tarik kiri atau kanan dan lepaskan. Kain berayun sedikit di bawah rel. Kedudukan langsir yang disimpan mengikut bukaan sebenar. Kekunci anak panah, Home dan End masih berfungsi.
- **Rak** — Dekati rak. Lalukan tetikus di atas belakang buku atau pilih dengan Tab. Jalur keemasan, lengkung kulit dan tepi kertas kelihatan apabila buku bergerak ke depan. Nama penuh kekal dalam label buku.
- **Bingkai** — Masuki kawasan foto dari kiri dan kanan. Bingkai condong sedikit dengan bayang dan kilauan pada kaca. Kawasan klik kekal di tempat asal. Pada skrin sentuh, ketik sekali untuk galeri.
- **Monitor** — Pantulan tingkap mengikut gerakan tetikus, cahaya persekitaran dan bukaan langsir. Pantulan tambahan hilang ketika menggunakan desktop.
- **Papan kekunci** — Tekan kekunci huruf ketika melihat meja. Permukaan kekunci turun dan kembali ke kedudukan asal sementara tapaknya kekal.
- **Kopi** — Lalukan tetikus pada cawan, buka Command Center dan tekan Esc. Wap mengikut gerakan cawan. Riak air muncul apabila cawan menyentuh piring.

Tetapan sistem **Reduce Motion** mematikan gerakan tambahan. Bunyi buku Old Book Page Turning 66, kawalan interaksi dan meter FPS v60 dikekalkan. Gunakan ukuran pada peranti sebenar untuk menilai kelancaran.

### Prestasi dan semakan

**Gerakan bilik.** Semasa seret dan cubit, kamera mengira perubahan setiap input dan menggabungkan kemas kini visual mengikut bingkai pelayar. Skrip menggunakan semula ukuran bilik sepanjang zum roda tetikus sehingga saiz paparan berubah. Kerusi, langsir dan tetingkap desktop juga menggabungkan input. Kesan kabur pada rak, tingkap dan buku tetamu muncul apabila kamera sampai. Apabila monitor memenuhi paparan, bingkai monitor menutupi latar.

**Kerja latar.** Hiasan tertentu berhenti bergerak apabila di luar pandangan. Jika beberapa bingkai berturut-turut lambat semasa interaksi, skrip menjeda sebahagian gerakan latar sehingga pergerakan tamat. Tetapan pengguna kekal. Tetingkap aplikasi, menu Start dan lakaran galeri dibina apabila diperlukan. Buku menggunakan semula kiraan lengkung dan menyimpan sehingga satu set jalur halaman terakhir. Buku tetamu sentiasa menggunakan salinan baharu supaya catatan terkini dipaparkan.

**Meter prestasi.** Tekan `Alt + Shift + F` di luar ruangan menaip untuk papar atau sembunyikan meter. Pada telefon atau jika pintasan diambil oleh sistem, buka `index.html?fps=1` atau tambah `?fps=1` pada alamat bilik. Padam parameter dan muat semula untuk kembali ke paparan biasa. Meter dikemas kini kira-kira setiap 0.75 saat dan tiada data dihantar keluar.

- **FPS** menganggarkan kekerapan panggilan `requestAnimationFrame`. GPU dan skrin boleh memaparkan kadar yang berbeza.
- **maks** menunjukkan sela terpanjang antara dua panggilan dalam tempoh bacaan. Pada 60 Hz, sasaran bagi satu bingkai kira-kira 16.7 ms. Pada 120 Hz, kira-kira 8.3 ms. Lonjakan sela boleh menjelaskan sangkut seketika walaupun purata FPS tinggi.
- **ringan** muncul jika penjimatan animasi latar sedang aktif pada masa bacaan.

**Ujian selepas kemas kini.** Gunakan peranti, saiz tetingkap dan mod kuasa yang sama. Selepas bilik siap dibuka, seret hingga tepi dan tukar arah, cubit atau zum dengan roda tetikus, kemudian buka monitor, rak dan buku. Cuba selak ke depan dan belakang beberapa kali, kembali ke bilik dan tarik langsir. Ulang dengan Reduce Motion. Jika ingin melaporkan bahagian yang terasa perlahan, catat tindakan, FPS dan nilai maks semasa tindakan itu.

**Bunyi buku.** Klik headphone, tandakan **Hidupkan bunyi**, kemudian cuba **Ambil buku**, **Buka buku**, **Selak kertas**, **Tutup buku** dan **Pulangkan**. Selakan ke depan dan belakang pada buku rak dan buku tetamu menggunakan [Old Book Page Turning 66](https://sfxmint.com/sounds/paper-fabric-page-turn-66) daripada SFX Mint (CC0 1.0). Fail WAV stereo 44.1 kHz asal disertakan dalam `trugate/assets/audio/old-book-66.wav`. Nada dan kelajuan dikekalkan. Bunyi kulit buku, rak dan objek lain kekal seperti v58. Selak dengan cepat untuk mendengar kesan sebelumnya reda. Laraskan **Bunyi interaksi** mengikut keselesaan. Tiada fail audio luar diperlukan.

**Permulaan bilik.** Tempoh boot visual pertama ialah 1.1 saat dan dilangkau apabila Reduce Motion aktif. Pintasan Tentang Kami dan Posts menerima klik semasa boot. Bingkai dan lakaran galeri menggunakan WebP di `assets/scenery/preview/`. Foto asal dimuatkan apabila dipilih. Sebahagian animasi latar dijeda ketika bilik terlindung. Bilangan debu dan kelip-kelip dikurangkan, khususnya pada skrin kecil.

**Rak dan arkib.** Dalam mod D1, `GET /api/posts?view=shelf` memulangkan metadata semua post terbitan bersama teks lapan buku terbaharu. Nilai `text: null` menunjukkan isi yang masih perlu dimuatkan. Apabila dipilih, `GET /api/posts?id=123` memulangkan post terbitan itu dan pelayar menyimpan teks sepanjang lawatan. `GET /api/posts` tanpa parameter terus memberikan senarai penuh seperti sebelum ini.

## Teroka bilik

| Objek atau kawalan | Cara guna |
| --- | --- |
| Monitor | Klik untuk mengezum ke skrin dan bezel. Dok terapung menyediakan menu aplikasi, carian, kalendar dan **Projects**. Klik ⏻ di kanan bawah bezel atau tekan `Esc` untuk kembali ke bilik. Aplikasi yang dibuka kekal aktif. |
| Rak buku dan kotak arkib | Buka rak dan pilih tulang buku untuk membaca post. Buku ditarik keluar, berpusing dan terbuka. Tutup untuk mengembalikannya ke slot asal. Pilih **Kategori** untuk menapis ikut tag. **Arkib** membawa tapisan yang sama ke senarai post lama. |
| Buku nota di atas meja | Klik untuk mengangkat dan membuka buku pada **Catatan tetamu**. Pilih **Tulis catatan** untuk menghantar mesej. Pautan **Hubungi** di footer membuka halaman buku dengan alamat emel [hello@trugate.net](mailto:hello@trugate.net). |
| Jam meja | Klik jam di sebelah kanan monitor untuk membuka **Pomodoro** atau menukar format jam. |
| Cawan kopi | Klik untuk membuka Command Center melalui Cloudflare Access. |
| Papan kekunci atau **Alatan Web** | Enkod dan nyahkod URL. Dalam **Penjana CSS**, laras gradien, sudut, bucu dan bayang, kemudian salin kod daripada pratonton. |
| Bingkai foto | Klik mana-mana lima bingkai untuk membesarkan foto landskap yang sama dalam galeri. Pilih lakaran kecil untuk bertukar foto. |
| Tingkap | Klik untuk melihat panorama penuh. Gunakan pelaras **Bukaan tingkap** untuk mengangkat panel bawah dan mendengar bunyi luar dengan lebih jelas. **Teroka pautan** membuka rujukan yang boleh disimpan ke Koleksi. |
| Pokok kecil di rak dinding atau **Sudut Peribadi** | Tambah, sunting dan buang item Koleksi serta Wishlist. Kedua-duanya disimpan dalam pelayar semasa. |
| Tower PC dan headphone | Klik tower untuk melaras RPM simulasi dan warna kipas RGB. Klik headphone untuk menghidupkan audio, melaras kelantangan atau menguji bunyi boot. |
| Lampu berdiri | Klik suis pada batang untuk hidup atau padam. Klik tudung lampu untuk melaras kecerahan. |
| Kerusi | Klik atau seret ke kiri untuk menarik dan memusingkan kerusi. Klik lagi atau seret semula ke kanan untuk mengembalikannya. |
| Langsir | Seret mana-mana sisi ke tengah untuk tutup dan ke tepi untuk buka. Klik untuk buka atau tutup sepenuhnya. |

### Pandangan, cahaya dan bunyi

Tatal pada kedudukan kursor atau cubit pada skrin sentuh untuk zum. Seret untuk mengalih pandangan. Butang **−** dan **+** mengezum dari tengah. Klik angka peratus untuk memuatkan seluruh bilik. Pada skrin potret yang sempit, monitor menggunakan lebar yang tersedia.

Bilik dilukis dalam SVG. Siling, dinding dan lantai berkongsi kanvas yang sama pada skrin lebar. Ira meja walnut, anyaman alas, permukaan kekunci dan kaki monitor memberi kedalaman pada meja. Pantulan lampu dan bias skrin mengikut cahaya bilik. Cuba halakan kursor pada cawan atau beri fokus papan kekunci pada tingkap untuk melihat tindak balas objek.

Wap kopi, ketukan kekunci, kipas dan lampu aktiviti PC bergerak dalam pelayar. Audio bermula selepas interaksi. Kipas berbunyi semasa PC hidup. Bunyi burung pada siang hari, cengkerik pada malam hari, air dan angin kedengaran sekali-sekala. Pelayar menyimpan tetapan RPM dan warna kipas.

Kawalan bilik, desktop, dialog dan Command Center menggunakan tema kaca. Buka **Kaca** di bilik untuk melaras kekaburan dan kelegapan panel. Pelayar mengingati pilihan itu pada lawatan seterusnya. Command Center menggunakan kemasan kaca lalai.

### Interaksi bilik

Pada skrin potret, kamera bermula dekat meja. Tekan angka peratus di antara butang zum untuk melihat kerusi, langsir dan lampu dalam pandangan penuh. Pada papan kekunci, gunakan `Tab` untuk memilih objek, kemudian `Enter` atau bar ruang untuk mengaktifkannya.

- **Langsir** — Seret kain untuk melaras kedua-dua panel. Tumpahan cahaya di meja dan lantai mengecil apabila langsir ditutup. Gunakan kekunci anak panah untuk melaras sedikit demi sedikit, `Home` untuk tutup dan `End` untuk buka. Klik kaca di tengah untuk melihat panorama.
- **Angin** — Buka panorama, pilih **Hujan** atau **Ribut** dan naikkan **Bukaan tingkap**. Tekan `Esc` untuk melihat gerakan daun di dalam bilik. Daun bergerak lebih perlahan apabila tingkap tertutup.
- **Lampu** — Klik tudung untuk memilih **Padam**, **Malap**, **Baca** atau **Terang**. Pelaras membolehkan pilihan 0 hingga 100%. Suis pada batang mengembalikan tahap terakhir yang digunakan.
- **Monitor** — Apabila screensaver aktif, cahaya di sekitar monitor menjadi malap. Gerakkan tetikus, sentuh skrin atau tekan kekunci untuk kembali ke desktop. Pemilik menetapkan jenis dan masa menunggu dalam **Tetapan Laman**. Tetapan sistem **Reduce Motion** mematikan screensaver dan peralihan animasi kerusi serta langsir.

### Pomodoro

Klik jam meja dan pilih **Fokus** (25 minit), **Rehat** (5 minit) atau **Rehat lama** (15 minit). Tekan **Mula**. Butang **×** atau `Esc` menutup panel tanpa menghentikan masa. Tekan paparan masa di bahagian atas bilik untuk membuka semula panel. Pilih **Jeda** untuk berhenti sementara dan **Sambung** untuk meneruskan. Pilih **Set semula** sebelum menukar sesi yang sedang berjalan atau dijeda.

Pemasa menggunakan waktu tamat yang disimpan dalam pelayar. Jika halaman dimuat semula, baki masa dikira semula. Apabila sesi tamat, halaman memaparkan pemberitahuan. Nada tamat hanya dimainkan apabila halaman aktif dan audio bilik serta bunyi interaksi dihidupkan. Jika tab ditutup, semak status dengan membuka laman semula. Sesi berikutnya dimulakan secara manual.

Kod kawalan bilik dan pemasa berada dalam `trugate/js/interactive.js` dan `trugate/css/interactive.css`. Kedudukan langsir, kecerahan dan pemasa disimpan pada pelayar yang sama. Tiada migrasi pangkalan data baharu untuk v67.

### Suasana bilik dan jam meja

Jam meja, jam pada desktop maya dan kalendar menggunakan waktu Malaysia (MYT, UTC+8). Klik atau sentuh jam meja, atau tekan `Enter` atau bar ruang apabila jam menerima fokus. Dalam panel Pomodoro, pilih **12 jam** atau **24 jam**. Format yang dipilih turut digunakan pada skrin monitor dan disimpan dalam pelayar.

- **Meja** — Klik tower untuk menukar warna kipas. Pantulannya pada kayu mengikut warna baharu dan hilang apabila PC dimatikan. Klik cawan untuk melihat kopi berkocak. Tekan `Esc` dan perhatikan riak kecil semasa cawan kembali ke piring.
- **Siang** — Buka tingkap dan pilih **Cerah**. Sekumpulan burung sesekali melintasi lembah. Kembali ke bilik dan zum pada ruang di antara tingkap dengan monitor untuk melihat debu halus dalam cahaya matahari.
- **Malam** — Pilih **Cerah** dan lihat kelip-kelip di bahagian bawah panorama. Apabila hujan atau ribut, burung, kelip-kelip dan debu hilang. Pilih **Auto** untuk menyambung kitaran cuaca.

**Jeda pemandangan** menghentikan gerakan burung, kelip-kelip dan debu. Tetapan sistem **Reduce Motion** menyembunyikan ketiga-tiganya dan mematikan animasi kopi. Jam terus menunjukkan waktu semasa.

Kod untuk perincian ini berada dalam `trugate/index.html`, `trugate/js/living.js`, `trugate/css/living.css` dan `trugate/js/room.js`. Kesan visual dijana dalam pelayar tanpa muat turun media tambahan.

### Bunyi interaksi

Klik **headphone** untuk membuka **Audio bilik**. Pilih **Hidupkan bunyi** dan tekan mana-mana butang di bawah **Cuba bunyi** untuk mendengar contoh. Pelayar menyimpan pilihan bunyi pada peranti semasa. Selepas muat semula, sentuh laman atau tekan kekunci untuk mengaktifkan semula audio.

- **Kelantangan utama** melaras semua bunyi, termasuk hujan, kipas dan boot PC.
- **Bunyi alam** melaras bunyi luar termasuk guruh. Tetapan asal ialah 70%.
- **Bunyi interaksi** melaras bunyi objek sahaja. Tetapan asal ialah 75%. Pilih 0% untuk mendengar bunyi latar sambil mematikan bunyi objek.
- **Boot PC** menggunakan kelantangan utama. Butang contoh yang disenyapkan tidak boleh ditekan.

| Objek | Cara mendengar |
| --- | --- |
| Rak buku | Ambil sebuah buku dan tutup selepas membaca. Dengar geseran ketika buku ditarik dan hentakan apabila disorong masuk semula. |
| Buku dan buku tetamu | Selak halaman dalam kedua-dua arah. Kulit buku berbunyi lebih berat daripada helaian kertas. Buku tetamu diletakkan semula di atas meja. |
| Lampu berdiri | Tukar kedudukan suis. Nada klik berubah antara hidup dan mati. |
| Cawan | Buka Command Center dan tekan `Esc`. Cawan berdenting apabila menyentuh piring. |
| Papan kekunci | Dalam pandangan bilik, tekan dan lepaskan huruf. Cuba juga bar ruang atau klik papan kekunci di meja. Kesan ini tidak dimainkan semasa menaip dalam borang. |

`trugate/js/interaction-audio.js` menjana bunyi secara setempat menggunakan Web Audio. Bunyi disimpan dalam memori selepas penggunaan pertama. Apabila audio dan bunyi interaksi aktif, laman memuatkan WAV selakan daripada projek sendiri dan menggunakannya semula. Mod pratonton fail setempat menggunakan pemain audio pelayar. `trugate/js/room-audio.js` menyimpan pilihan audio dan mengawal kelantangan. Jika pelayar tidak menyokong Web Audio, kawalan bunyi dinyahaktifkan dan fungsi bilik kekal tersedia.

### Kamera dan fokus

Gerakkan tetikus perlahan dari kiri ke kanan dalam pandangan bilik. Kerusi dan pokok beralih berbanding rak dan tingkap, manakala skrin kekal sejajar dengan bingkai monitor. Kesan paralaks ini menggunakan lapisan SVG. Buka rak, tingkap, monitor atau buku tetamu untuk melihat kamera mendekati objek. Tekan `Esc` untuk kembali.

Buka **Kaca** untuk melaras **Kedalaman gerakan** (0% untuk mematikan) atau nyahpilih **Kaburkan latar semasa zum**. Pelayar menyimpan pilihan ini pada peranti semasa. Kesan gerakan tetikus berhenti ketika menyeret atau mengezum secara manual. Pada skrin sentuh, seret dan cubit seperti biasa. Tetapan **Reduce Motion** mematikan paralaks dan peralihan kamera.

Kod kamera berada dalam `trugate/js/camera.js` dan `trugate/css/camera.css`. Pemantauan bingkai dan jeda adaptif berada dalam `trugate/js/motion.js`. Kemas kini daripada v52 hingga v56 tidak memerlukan migrasi baharu.

### Galeri dan gerakan objek

Klik satu daripada lima bingkai untuk membuka galeri. Butang anak panah bulat berada di tengah sisi kiri dan kanan foto. Tekan butang, gunakan kekunci `←` dan `→`, atau pilih lakaran kecil. Tekan `Esc` untuk kembali ke bingkai yang dipilih.

- **Rak buku** — Buka rak, kemudian halakan tetikus atau tekan `Tab` untuk memilih buku. Tulang buku teranjak keluar sedikit. Klik atau tekan `Enter` untuk membaca.
- **Buku dan buku tetamu** — Kertas melengkung dan berbayang ketika diselak. Kulit buku kekal keras. Butang Sebelumnya dan Seterusnya serta kekunci anak panah masih boleh digunakan.
- **Cawan kopi** — Cawan dan wap naik seketika sebelum Command Center dibuka. Piring kekal di atas meja. Tekan `Esc` untuk kembali.
- **Headphone dan lampu** — Headphone berayun dari tempat sangkut apabila disentuh atau difokuskan. Klik suis lampu untuk menukar kedudukan tuil dan pencahayaan bilik.
- **Pokok** — Lima daun pokok lantai dan empat daun pokok rak bergerak dengan sela berlainan. Pilih **Ribut** dan naikkan **Bukaan tingkap** untuk melihat tiupan yang lebih kuat.

Gerakan tambahan ini menghormati **Reduce Motion**. Gaya galeri dan objek berada dalam `trugate/css/interactions.css`. Fail `trugate/js/paper.js` mengurus lengkungan kertas.

### Panorama tingkap

Dari meja atau pandangan penuh, tingkap menghadap tasik dan banjaran yang sama. Awan bergerak dan air beriak sepanjang animasi. Butang di kanan atas menukar **Mod siang**, **Mod malam** dan **Ikut waktu**. Mod automatik menggunakan waktu Malaysia (MYT), dengan siang dari 07:00 hingga sebelum 19:00. Pada waktu malam, bulan dan bintang menerangi panorama.

Dalam mod siang, kabus muncul antara 06:00 dan 10:00 MYT dan paling tebal sekitar 08:00. Cuaca simulasi berubah daripada cerah kepada hujan, sesekali menjadi ribut, kemudian reda. **Jeda pemandangan** menghentikan gerakan dan kiraan masa cuaca dalam kedua-dua pandangan. **Reduce Motion** atau **Data Saver** yang dikesan pelayar memulakan panorama dalam keadaan dijeda. Reduce Motion juga membuka buku terus.

### Cuaca, kaca dan bunyi

Klik tingkap dan pilih **Cuaca**. **Auto** mengikut kitaran simulasi. **Cerah**, **Hujan** dan **Ribut** menetapkan suasana sehingga anda memilih Auto atau memuat semula laman. Mod siang dan malam boleh ditukar semasa cuaca pilihan sedang aktif.

Titisan air bergerak bersama panel kaca apabila tingkap diangkat. Buka tingkap untuk menguatkan bunyi luar dan meningkatkan gerakan langsir serta daun. Semasa ribut, cahaya kilat menerangi ruang dan guruh menyusul selepas sela yang berubah-ubah. Klik headphone dan pilih **Hidupkan bunyi** untuk mendengarnya.

**Jeda pemandangan** menghentikan animasi cuaca dan meredakan bunyi alam. Menukar tab turut menjeda cuaca. **Reduce Motion** menghalang kilat dan tiupan pada langsir serta daun walaupun panorama dimainkan semula.

### Cahaya dan permukaan bilik

Cahaya siang berubah mengikut waktu Malaysia. Dalam **Mod siang** selepas matahari terbenam, bilik menggunakan cahaya tengah hari. Gerakkan pelaras tingkap untuk melihat bayang panel berubah pada meja dan lantai. Semasa hujan atau ribut, sinaran langsung semakin redup. Lampu berdiri dan monitor mempunyai pantulan berasingan mengikut suis masing-masing.

Fail `trugate/js/lighting.js` mengira arah cahaya. `trugate/css/lighting.css` mengawal warna, keamatan dan pantulan. Tekstur walnut, kulit dan fabrik disimpan dalam `trugate/assets/materials/`.

## Struktur repo

| Laluan dari akar repo | Peranan |
| --- | --- |
| `package.json`, `package-lock.json` | Dependensi Pages Functions, termasuk pemalam Cloudflare Access. |
| `functions/command-center.js` | Laluan pentadbiran dan semakan akses pemilik. |
| `functions/api/posts.js`, `functions/api/guestbook.js` | API awam untuk kandungan laman dan buku tetamu. |
| `server/` | Logik post, projek, tetapan laman dan moderasi buku tetamu. |
| `migrations/` | Empat migrasi D1. Nama fail dan turutan pelaksanaan disenaraikan dalam bahagian Migrasi D1. |
| `trugate/index.html`, `trugate/favicon.ico` | Titik masuk awam, model bilik SVG, desktop, panel dan ikon laman. |
| `trugate/css/` | `base.css` untuk gaya asas dan boot, `scene.css` untuk bilik, `desktop.css` untuk desktop dan bezel, `studio-glass.css` untuk kaca, `gallery-books.css` untuk galeri dan buku, serta `valley.css` untuk panorama. |
| `trugate/js/` | `room.js` mengurus kamera, navigasi dan pemuatan kandungan. `valley.js` mengurus cuaca. Skrip lain mengendalikan audio, kipas, kaca, alat CSS dan interaksi bilik. |
| `trugate/assets/` | Ikon boot, hiasan buku tetamu, lima foto dalam `scenery/` dan lapisan panorama dalam `valley/`. |

`trugate/` ialah direktori aset awam. Simpan kandungan peribadi di luar direktori ini.

## Pratonton setempat

Jalankan dari akar repo dan buka [http://localhost:8000](http://localhost:8000).

```bash
python3 -m http.server 8000 --directory trugate
```

Pelayan statik sesuai untuk semak visual dan interaksi bilik. Ia hanya menyajikan aset statik, jadi gunakan deployment Pages yang dikonfigurasi untuk menguji Cloudflare Access, D1, dan penghantaran catatan tetamu. Apabila `trugate/index.html` dibuka terus sebagai fail, buku tetamu menggunakan storan pelayar untuk pratonton offline.

## Persediaan Cloudflare Pages

### Binaan dan deployment

| Tetapan Pages | Nilai |
| --- | --- |
| Framework preset | **None** |
| Root directory | Kosong jika `functions/`, `package.json` dan `trugate/` berada di akar repo. Jika semuanya dalam subfolder, isi laluan subfolder itu. |
| Build command | Kosong jika Pages memasang dependensi secara automatik. Gunakan `npm ci` jika pemasangan automatik dimatikan. |
| Build output directory | `trugate` |
| Custom domain | `i.trugate.net` |

Untuk kemas kini daripada ZIP versi, salin fail mengikut laluan di akar repo, gabungkan suntingan setempat jika ada, kemudian commit dan push ke branch Production. Pakej penuh v67 menempatkan README, kod dan migrasi dalam folder `iwcms/`. Gunakan kandungan folder itu sebagai akar repo. Untuk ZIP tampalan lama, gabungkan fail yang disertakan mengikut laluan asal.

Jika projek menggunakan **Direct Upload** dengan Wrangler, jalankan dari akar repo dan gantikan `NAMA_PROJEK_PAGES` dengan nama projek yang sebenar. Muat naik drag-and-drop pada dashboard menyajikan aset statik sahaja. Gunakan Git integration atau Wrangler untuk menyertakan Pages Functions.

```bash
npm ci
npx wrangler pages deploy trugate --project-name NAMA_PROJEK_PAGES
```

### Cloudflare Access dan pemboleh ubah runtime

1. Tambah `i.trugate.net` pada **Custom domains** untuk projek Pages sedia ada.
2. Dalam Cloudflare Zero Trust, aktifkan **One-time PIN**. Dalam aplikasi Access jenis **Self-hosted**, tambah destinasi `i.trugate.net/command-center`. Bilik di `/` dan API awam kekal terbuka.
3. Tambah polisi **Allow** dengan syarat **Emails** untuk alamat pemilik sahaja. Salin nilai **Application Audience (AUD)** bagi aplikasi tersebut.
4. Dalam Pages, tetapkan nilai berikut untuk **Production**. Semak bahawa borang `cclogin` dalam `trugate/index.html` menggunakan `data-access-ready="true"`. Deploy semula selepas mengubah konfigurasi.

| Nama | Nilai |
| --- | --- |
| `ACCESS_TEAM_DOMAIN` | URL pasukan seperti `https://nama-pasukan.cloudflareaccess.com`, tanpa slash di hujung |
| `ACCESS_AUD` | Application Audience bagi aplikasi Access untuk `/command-center` |
| `CC_OWNER_EMAIL` | Alamat emel pemilik yang sama seperti dalam polisi Access |
| `POSTS_SOURCE` | `d1` apabila rak dan arkib sudah menggunakan post daripada D1 |
| `TRUGATE_DB` | Binding jenis **D1 database** yang menunjuk kepada pangkalan data Production |

Untuk Preview, sediakan tetapan Access dan pangkalan data Preview sendiri jika diperlukan. Apabila memindahkan deployment dari host lama, uji log masuk, rak, screensaver dan buku tetamu pada `i.trugate.net` sebelum membuat pengalihan dari host lama.

### Migrasi D1

Cipta atau pilih pangkalan data D1 dan tambah binding **TRUGATE_DB** melalui **Pages → Settings → Bindings**. Jalankan fail migrasi yang belum digunakan mengikut turutan di bawah. Gantikan `iwcms-db` jika binding menunjuk kepada pangkalan data dengan nama lain.

```powershell
npx wrangler d1 execute iwcms-db --remote --file=migrations/0001_trugate_posts.sql
npx wrangler d1 execute iwcms-db --remote --file=migrations/0002_trugate_site_settings.sql
npx wrangler d1 execute iwcms-db --remote --file=migrations/0003_trugate_projects.sql
npx wrangler d1 execute iwcms-db --remote --file=migrations/0004_trugate_guestbook.sql
```

| Migrasi | Kandungan |
| --- | --- |
| `0001` | Jadual dan indeks post, dengan had keseluruhan 500 post. |
| `0002` | Jadual tetapan screensaver. Tetapan awam digunakan selepas simpanan pertama. |
| `0003` | Jadual projek dan empat projek asal sebagai **Diterbitkan**. Migrasi berulang mengekalkan suntingan dan status sedia ada. |
| `0004` | Jadual catatan dan status semakan buku tetamu. |

### Cache pada domain custom

Tetapkan **Bypass cache** untuk kedua-dua laluan API pada domain Production. Jika ada rule caching lain yang turut sepadan, susun rule bypass selepas rule itu.

```text
(http.host eq "i.trugate.net" and http.request.uri.path in {"/api/posts" "/api/guestbook"})
```

Dengan `POSTS_SOURCE=d1`, `GET /api/posts` menghantar post yang diterbitkan bersama tetapan screensaver dan projek terbitan. Dalam mod lama, API menghantar penanda `legacy` serta tetapan dan projek yang tersedia. `/api/guestbook` menerima catatan baharu dan menghantar catatan yang diluluskan. Kedua-duanya menggunakan `Cache-Control: no-store`. Jika respons lama masih dicache, purge URL yang terjejas dan periksa respons baharu dalam **Network**.

## Command Center

| Modul | Aliran kerja |
| --- | --- |
| **Pengurusan Post** | Cari ikut tajuk atau tag, atau tapis **Draf / Diterbitkan**. Simpan sebagai draf, terbitkan, atau pilih **Tarik balik ke draf** pada post terbitan. Rak memaparkan post terbaru dan arkib menyediakan post yang selebihnya. |
| **Tetapan Laman** | Aktifkan atau matikan screensaver dan pilih **Angkasa bintang + logo**, **Logo melantun** atau **Jam digital**. Tetapkan masa tunggu 3–3600 saat. Jam dan tarikhnya ikut `Asia/Kuala_Lumpur` serta memaparkan label **MYT**. |
| **Pengurusan Projek** | Isi tajuk, jenis, penerangan, butiran, teknologi dipisahkan koma, dan pautan HTTPS untuk demo atau GitHub. Simpan draf, terbitkan atau tarik balik. Projek terbitan muncul dalam **Projects** pada desktop. Empat projek permulaan ialah iTrugate, TAW, Deadly Wars dan HIDUP+. |
| **Buku Tetamu** | Semak catatan baharu dalam **Menunggu semakan**. Pilih **Luluskan** atau **Tolak**. Catatan diluluskan boleh **Disembunyikan** semula. Buku awam menunjukkan hingga 20 catatan terbaru yang diluluskan. Pelawat mengisi nama hingga 40 aksara dan mesej hingga 240 aksara. |

Apabila menarik balik post atau projek, kandungan yang sudah disimpan kekal dalam draf. Untuk mengambil kira perubahan dalam borang, simpan perubahan itu sebelum menarik balik. Pilihan audio, kesan kaca, Koleksi dan Wishlist kekal mengikut pelayar.

### Import kandungan lama

**Penyunting setempat** telah dikeluarkan daripada footer sejak v39. Gunakan salinan `content.json` yang tersedia. Jika masih perlu mengeksport kandungan lama, gunakan versi yang masih mempunyai Penyunting setempat dalam profil pelayar dan host asal yang menyimpan data tersebut.

1. Dalam **Pengurusan Post**, buka **Import post daripada JSON**, kemudian pilih fail sehingga 5 MB.
2. Pilih **Draf**, iaitu pilihan lalai. Pilih **Diterbitkan** selepas memeriksa kandungan yang memang hendak dipaparkan kepada umum. Eksport lama menyimpan post tanpa beza status, dan ID yang sudah pernah diimport akan dilangkau pada import seterusnya.
3. Semak kandungan dalam Command Center. Tetapkan `POSTS_SOURCE=d1` dan deploy semula apabila bersedia menggunakan D1 sebagai sumber rak dan arkib.

Fail `trugate/content.json` hanya sesuai untuk kandungan yang memang hendak dijadikan aset awam dalam penggunaan sumber lama. Tetapan screensaver global disimpan secara berasingan melalui **Tetapan Laman**. Untuk berkongsi catatan lama yang tersimpan dalam pelayar, hantar semula melalui borang awam untuk semakan pemilik.

### Aliran catatan tetamu

1. Pelawat membuka buku nota dan memilih **Tulis catatan**. Borang menghantar nama dan mesej melalui `POST /api/guestbook`. Respons `202` dengan status `pending` bermaksud catatan sudah diterima untuk semakan.
2. Pemilik membuka **Command Center → Buku Tetamu → Menunggu semakan** dan memilih **Luluskan** atau **Tolak**.
3. Apabila pelawat membuka semula buku, `GET /api/guestbook` memuatkan sehingga 20 catatan terbaru yang diluluskan. Pemilik boleh menyembunyikan catatan yang pernah diterbitkan.

## Semakan produksi

1. Buka [iTrugate](https://i.trugate.net) dalam incognito. Semak boot, ikon pelayar dan pembukaan desktop. Ikon boot berpusing dan menyala–malap sehingga desktop muncul. Jika **Reduce Motion** aktif, ikon boot kekal statik.
2. Buka **Command Center** melalui cawan kopi dan sahkan PIN. Dalam **Network**, dokumen GET `/command-center` menggunakan penanda binaan backend `X-Trugate-Build: v43`, termasuk dalam pakej antara muka v67. Klik **Log keluar** dan semak laluan admin memerlukan sesi pemilik apabila dibuka dalam sesi baharu.
3. Simpan post dan projek ujian sebagai draf. Pastikan item belum kelihatan pada rak, arkib atau **Projects**. Terbitkan, muat semula laman awam dan semak paparan. Tarik balik ke draf dan muat semula untuk mengesahkan aliran songsang.
4. Pilih **Jam digital** dengan masa tunggu 5 saat dan semak label MYT. Untuk melihatnya, matikan **Reduce Motion** pada pelayar atau peranti ujian, tunggu boot selesai dan biarkan monitor tanpa interaksi.
5. Dalam incognito, klik buku nota. Semak bahawa **Catatan tetamu** terus dibuka dan **Hubungi** di footer membuka halaman alamat emel. Hantar catatan ujian. Dalam Command Center, buka **Buku Tetamu → Menunggu semakan** dan luluskan catatan. Buka semula buku awam untuk melihat catatan, kemudian semak tindakan **Sembunyikan**.
6. Klik bingkai foto dan semak gambar yang sama terbuka dalam galeri. Di rak, buka sebuah buku dan tutup semula. Di meja, semak buku tetamu kembali ke tempatnya selepas ditutup.
7. Di tingkap, cuba **Mod siang**, **Mod malam** dan **Ikut waktu**. Semak butang jeda, bukaan tingkap dan susun atur pada skrin telefon.
8. Dalam **Network**, semak lima imej preview dimuatkan dahulu. Pilih satu foto dan pastikan hanya foto penuh yang dipilih diminta. Uji rak dengan lebih lapan post. Buka satu fail arkib, tukar fail semasa ia dimuatkan, kemudian semak tajuk dan isi sepadan.
9. Uji sampel headphone dan selak buku dalam kedua-dua arah. Uji kelantangan sifar, putaran skrin, Esc semasa membuka monitor dan pemulihan selepas bertukar tab.

| Simptom | Semakan |
| --- | --- |
| Cawan masih meminta konfigurasi | Semak `data-access-ready="true"` dan sahkan HTML yang dihantar datang daripada deployment semasa. |
| `/command-center` memulangkan 404 atau laman bilik | Semak akar repo, output `trugate`, lokasi `functions/` dan log deployment Production. |
| 401, 403 atau PIN belum diterima ketika log masuk | Semak destinasi Access, polisi emel, AUD, sesi pelayar dan tetapan One-time PIN. Semak juga folder spam. |
| Borang memaparkan “Asal permintaan tidak dibenarkan” | Semak GET `/command-center` untuk penanda build dan `Referrer-Policy: same-origin`. Pastikan borang dibuka dan dihantar dari host sama, dan semak Response Header Transform jika polisi ditulis semula. |
| Command Center memaparkan ralat konfigurasi atau 503 | Semak nilai runtime, binding `TRUGATE_DB` dan migrasi bagi modul yang gagal. |
| Post, projek atau catatan belum berubah | Semak status dalam Command Center dan muat semula laman. Semak `/api/posts` atau `/api/guestbook` dan rule bypass pada host Production. |
| Ikon atau JavaScript lama masih kelihatan | Semak URL aset yang dirujuk oleh HTML dalam **Network**. Purge URL aset yang masih dicache jika perlu. |

## Sejarah versi

Keluaran yang berkongsi penerangan README dihimpunkan dalam satu baris.

| Versi | Perubahan |
| --- | --- |
| Portal Trugate asal | Portal peribadi dengan Worker, aset `public/`, pangkalan data D1 dan Command Center. Lihat [arkib portal](#arkib-portal-trugate) untuk seni bina, aliran admin, patch dan migrasi asal. |
| Prototaip bilik, Fasa 2 | Gambar bilik malam 1672 × 941 menjadi paparan hadapan. **Bilik asal** membawa pengguna ke `legacy.html`. Draf, screensaver dan eksport `content.json` diurus dalam pelayar. |
| Prototaip bilik, Fasa 3 | Objek pada gambar menjadi pintasan ke rak, desktop, galeri, tingkap, alat URL dan lampu. Telefon mendapat pintasan sendiri. `Tab` dan `Enter` memilih objek, manakala `Esc` menutup paparan aktif. Cawan membuka pratonton borang admin. |
| Bilik SVG asal, v2–v3 | Bilik dilukis semula dengan objek dan pencahayaan berasingan. Siling, dinding dan lantai bersambung pada skrin lebar. Fokus menyalakan bingkai tingkap, cawan terangkat dan suis lampu ditempatkan di bawah tudung. |
| v4–v7 | Desktop mendapat dok, menu, carian dan kalendar. Buku tetamu setempat dan galeri lima lukisan boleh dibuka dari bilik. Zum monitor dilaraskan untuk skrin potret. Sejak v6, butang ⏻ mengembalikan pengguna ke bilik sambil mengekalkan sesi desktop. |
| v8–v12 | README memperincikan meja walnut, ira kayu, alas anyaman, kekunci, kaki monitor dan pantulan cahaya. Pakej v9–v12 membawa README yang sama seperti v8. |
| v13–v19 | Paparan sempit bermula dengan pandangan meja. Dalam v15, fokus awal meliputi monitor dan PC, dengan pintasan **Rak**, **Meja**, **Tingkap** dan **Seluruh bilik** di atas footer. |
| v20–v22 | Kawalan RPM dan warna RGB pada tower, audio melalui headphone, serta bukaan tingkap yang mempengaruhi kelantangan bunyi luar. |
| v23–v26 | Zum berpusat pada kursor, cubit, seret, kawalan peratus dan pelaras kaca diterangkan dalam README. |
| v27–v29 | **Teroka pautan**, Koleksi dan Wishlist, tapisan kategori rak serta arkib, dan Penjana CSS. Dalam v29, menu alat menggunakan nama **Alatan Web**. |
| v30 | Cawan membawa pemilik ke Command Center melalui Cloudflare Access. Draf dan eksport masih diurus oleh penyunting setempat ketika itu. |
| v31 | Pengurusan Post menggunakan D1. Post lama boleh diimport daripada JSON, disemak dan diterbitkan ke rak serta arkib. |
| v32 | Polisi referrer pada Command Center diperbetul untuk penghantaran borang dari domain yang sama. |
| v33 | Penanda binaan membantu mengesan deployment yang sedang berkhidmat. Paparan emel pemilik dikecualikan daripada Email Address Obfuscation pada halaman admin. |
| v34 | **Tetapan Laman** berpindah ke D1. Pemilik boleh menentukan jenis, masa tunggu dan status screensaver. |
| v35 | Jam digital screensaver ikut waktu Malaysia. Favicon monitor biru dengan huruf T diperkenalkan. |
| v36 | Penjenamaan **iTrugate**, persediaan domain `i.trugate.net` dan ikon berwarna berinspirasikan nod rangkaian, kelopak serta bintang. |
| v37 | Latar biru gelap dibuang daripada ikon berwarna. Favicon dilengkapi fail ICO telus bersaiz 16, 32, 48 dan 64 piksel. |
| v38 | Skrin boot menggunakan nama iTrugate. Post terbitan boleh ditarik balik ke draf. |
| v39 | Penyunting setempat dikeluarkan daripada footer. Carian tajuk atau tag dan tapisan status ditambah pada Pengurusan Post. |
| v40 | Spinner boot diganti dengan ikon iTrugate yang menyala–malap. |
| v41 | Tajuk boot melaras saiz mengikut skrin monitor. Ikon berpusing sambil menyala–malap. |
| v42 | Pengurusan Projek disambung ke D1 dan aplikasi **Projects**. Empat projek asal disediakan melalui migrasi. |
| v43 | Buku Tetamu disambung ke D1 dan Command Center menambah semakan untuk meluluskan, menolak atau menyembunyikan catatan. |
| v43.1 | Label iTrugate yang berulang pada buku tetamu dikemaskan. |
| v44 | Kemasan meja, kerusi, papan kekunci, tetikus dan buku tetamu diperincikan. |
| v45 | Bentuk buku tetamu diseimbangkan dan kerusi direka semula dengan rupa premium berinspirasikan Mayfair. |
| v46 | Model headphone, penyangga dan lampu berdiri diperhalus. |
| v47 | Gaya kaca diselaraskan pada kawalan bilik, desktop, dialog dan Command Center. |
| v48 | Lima foto menggantikan lukisan. Tingkap menggunakan rakaman air terjun. Buku rak ditarik keluar dan buku tetamu diangkat dari meja sebelum dibuka. |
| v49 | Panorama tasik dan banjaran menggantikan air terjun. Langit mengikut mod bilik, dengan awan dan riak air berterusan, kabus pagi, hujan dan ribut berkala. |
| v50 | Cahaya pagi, tengah hari dan petang, bayang tingkap, suasana mendung, cahaya lampu dan pantulan monitor. |
| v51 | Kemasan walnut, kulit dan fabrik, bayang sentuhan, pantulan kaca, perincian aksesori meja serta pandangan buku tetamu pada skrin potret. |
| v52 | Titisan pada kaca, kilat dan guruh tertunda, bunyi hujan, gerakan mengikut angin serta pilihan cuaca di tingkap. |
| v53 | Paralaks mengikut kedalaman objek, peralihan kamera dan fokus latar boleh laras melalui Kaca. |
| v54 | Anak panah galeri di tengah foto, tulang buku teranjak, kertas melengkung, cawan terangkat, headphone berayun, tuil lampu dan gerakan daun individu. |
| v55 | Bunyi kertas, rak, lampu, cawan dan kekunci dengan pelaras bunyi interaksi dan enam butang contoh audio. |
| v56 | Jam meja MYT dan kalendar yang diselaraskan, pantulan RGB, riak kopi, debu dalam cahaya matahari, kawanan burung dan kelip-kelip. |
| v57 | Kerusi boleh ditarik dan dipusing, langsir boleh diseret, pelaras kecerahan, Pomodoro, daun bergerak mengikut angin dan peralihan monitor daripada screensaver. |
| v58 | Bunyi kertas dan kulit buku baharu, boot lebih pendek, foto dan post dimuatkan mengikut keperluan, selakan serta pergerakan kamera diringankan. |
| v59 | Old Book Page Turning 66 menggantikan selakan sintetik dalam buku, buku tetamu dan panel Audio bilik. |
| v60 | Seretan selaras bingkai, zum dan selakan lebih ringan, jeda latar adaptif, pemuatan aplikasi mengikut keperluan dan meter FPS pilihan. |
| v61 | Momentum kerusi, ayunan kain, kemasan buku, bingkai dan pantulan, pergerakan kekunci, riak kopi dan wap. |
| v62 | Enam suasana waktu Malaysia, pratonton di Kaca, bayang mengikut arah cahaya, tindak balas monitor dan lampu serta pantulan permukaan. |
| v63 | Enam campuran bunyi lembah mengikut waktu, cuaca dan bukaan tingkap, dengan pelaras bunyi alam berasingan. |
| v64 | Kamera mengikut jarak dan pembesaran, momentum seretan, paralaks ketika menghampiri objek, peralihan fokus dan audio mengikut kedudukan. |
| v65 | Kemasan walnut, loyang, kaca, kulit, langsir, seramik, buku dan kekunci mengikut cahaya bilik. |
| v66 | Angin dari tingkap ke meja, hujung langsir, daun, debu dan wap kopi, bayang awan, pantulan kilat dan titisan yang beransur kering. |
| v67 | Buku satu halaman dalam potret, leretan dan zum ketik dua kali, kawalan sentuh, mod ringan dan pengurangan kerja semasa melahu. |

## Kredit media

Lima foto Pexels berikut ditukar kepada WebP dan dipotong mengikut bingkai. Fail di `trugate/assets/scenery/` turut digunakan dalam galeri dan lakaran kecil.

| Bingkai | Foto asal |
| --- | --- |
| Bulan di rabung | [Pexels 1287145](https://www.pexels.com/photo/1287145/) |
| Pesisir tropika | [Pexels 457882](https://www.pexels.com/photo/457882/) |
| Teres hijau | [Pexels 247599](https://www.pexels.com/photo/247599/) |
| Puncak di awan | [Pexels 417173](https://www.pexels.com/photo/417173/) |
| Aurora malam | [Pexels 3408744](https://www.pexels.com/photo/3408744/) |

Foto tertakluk kepada [lesen Pexels](https://www.pexels.com/license/).

**Rakaman tingkap v48.** Petikan *Small waterfall* oleh Editor dipendekkan, dikecilkan dan digelungkan tanpa audio. Bilik menggunakan WebP animasi dan pandangan penuh menggunakan video dengan tona malam serta kawalan jeda. Sejak v49, tingkap menggunakan panorama animasi dalam `trugate/assets/valley/`. [Rakaman asal](https://commons.wikimedia.org/wiki/File:Small_waterfall.webm) · [Pencipta](https://www.youtube.com/user/Editor) · [Lesen CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Rujukan

- [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/get-started/)
- [Konfigurasi binaan Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
- [Custom domains untuk Pages](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Cloudflare Access untuk aplikasi self-hosted](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/)
- [Plugin Cloudflare Access untuk Pages Functions](https://developers.cloudflare.com/pages/functions/plugins/cloudflare-access/)
- [One-time PIN](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/)
- [Sesi dan log keluar Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/)
- [Binding D1 untuk Pages Functions](https://developers.cloudflare.com/pages/functions/bindings/#d1-databases)
- [Arahan Wrangler untuk D1](https://developers.cloudflare.com/d1/wrangler-commands/#d1-execute)
- [Tetapan Cache Rules](https://developers.cloudflare.com/cache/how-to/cache-rules/settings/)
- [Turutan Cache Rules](https://developers.cloudflare.com/cache/how-to/cache-rules/order/)

## Arkib portal Trugate

**Untuk menyelenggara portal Worker lama.** Pakej ini menggunakan `src/index.js`, aset `public/` dan binding pangkalan data `trugate_db`. Bagi pemasangan bilik iTrugate v67, gunakan [panduan Cloudflare Pages](#persediaan-cloudflare-pages), binding `TRUGATE_DB` dan empat migrasi dalam pakej v67.

[Seni bina](#gambaran-keseluruhan--seni-bina) · [Tetapan portal](#ciri-dan-tetapan-portal-lama) · [Pemasangan patch asal](#pemasangan-patch-portal-lama) · [Carian setempat](#trugate-local-search) · [Kronologi patch](#kronologi-patch-portal)

### Gambaran Keseluruhan & Seni Bina

Trugate ialah aplikasi web peribadi dan *command center* yang dibina di atas **Cloudflare Workers**, **Cloudflare D1**, **Cloudflare R2** (media), dan aset statik (`ASSETS`) dengan integrasi **Workers AI** (`AI`) serta *telemetry*/utiliti berkaitan. Portal awam juga berfungsi sebagai **PWA** (manifest + service worker, offline shell).

#### Komponen Utama
* **Frontend & Command Center:** Antara muka awam dan panel pentadbiran (menu berkumpulan: Ops/Dashboard / CMS / Personal / Settings) untuk mengurus *Bookmarks / Quick Links*, *Social Links*, *Notes / Quill Notes* & draf, *Admin Notes*, *Calendar*, *Task Board*, *Cheat Sheet / Snippets*, *Media Library*, *Resume*, *Activity Logs*, *D1 Explorer*, dan utiliti web (termasuk Favicon Downloader).
* **Backend Worker (`src/index.js`):** Mengurus *routing*, sesi admin (`HttpOnly` cookie + TOTP MFA + email OTP Resend), operasi pangkalan data D1, media R2, *backup* eksport, *audit log*, *rate limiting* / perlindungan API, dan integrasi AI/carian.
* **Pangkalan Data D1:** Menyimpan jadual aplikasi dan skrip migrasi berperingkat (contoh: `calendar_yearly.sql`, `admin_mfa.sql`, `admin_email_otp.sql`, `social_links.sql`, `social_link_icons.sql`, `social_links_icon_light.sql`, `bookmarks_visibility.sql`, `bookmarks_icons.sql`, `bookmarks_icon_light.sql`, `bookmarks_description.sql`, `trugate-session-drafts.sql`, `trugate-api-protection.sql`, `trugate-public-refresh.sql`, `trugate-bookmark-tags.sql`, `trugate-snippet-tags-backfill.sql`). Metadata media kekal dalam D1; fail imej baharu disimpan dalam R2.
* **R2 (`MEDIA` → bucket `trugate-media`):** Storan imej Media Library (had aplikasi ~5MB/fail, soft budget paparan 10GB ikut R2 Free). Fail lama tanpa `r2_key` masih boleh dilayan daripada BLOB D1.

#### Pembangunan Tempatan & Deployment
1. Pasang *dependencies* dan semak konfigurasi dalam `wrangler.jsonc` (pastikan *binding* `trugate_db`, `MEDIA`, `AI`, dan `ASSETS` sepadan).
2. Letakkan *secrets* pembangunan tempatan dalam fail `.dev.vars` (pastikan `.dev.vars` tersenarai dalam `.gitignore` dan tidak di-*commit*).
3. Jalankan migrasi SQL yang berkaitan pada D1 sebelum menerbitkan perubahan Worker (`npx wrangler d1 execute ...` dan `npx wrangler deploy`).
4. Untuk ikon tab/apps, kemas kini `favicon.svg` di root, kemudian `node scripts/gen-favicons.js` sebelum deploy (PNG/ICO dijana ke `public/`). Manifest PWA guna PNG sahaja supaya Install App kekal layak.

---

### Ciri dan tetapan portal lama

#### Command Center (ringkas)

- **Ops / Dashboard:** Server Monitor dan Tunnel Endpoints digabung dalam satu panel Dashboard (nav gaya text-tree).
- **CMS:** Publish Notes, Manage Notes, Snippets, Bookmarks (Quick Links), Page Content, Social Links.
- **Personal:** Admin Notes, Calendar, Task Board, Resume Profile, Media Library.
- **Settings:** Translation Editor, Web Settings, D1 Database, Activity Logs.
- Pada skrin sempit (&lt;993px), kumpulan menu mula tertutup; pilih item kemudian kumpulan ditutup semula. Pada PC semua kumpulan dibuka.
- **Login Command Access:** Access key + kod Google Authenticator, kemudian email OTP jika diaktifkan. Paste/drop dan Enter dinyahdayakan pada medan login — perlu taip sendiri dan klik **UNLOCK** / **VERIFY**.

#### Backup, carian, audit, media

- **D1 Explorer → Backup export:** JSON atau SQL; Full atau satu table dari dropdown TABLE. Reminder mingguan/bulanan disimpan dalam browser (export masih manual).
- **Carian global:** Merentas notes, cheat sheet dan quick links.
- **Activity Logs:** Tapis mengikut entity dan julat tarikh (simpan ~500 event terbaharu).
- **Media Library:** Upload ke R2; status tunjuk bilangan fail dan saiz digunakan vs soft budget 10GB; preview modal; Admin Notes boleh **Insert image** (Markdown `/media/:id`).
- **PWA / SEO:** Service worker + offline fallback; `robots.txt`, `sitemap.xml`, `rss.xml`.

#### Carian produk dalam Utilities

Buka **Utilities → Shopping → Product Search**. Di **Command Center → Settings → Web Settings**, tandakan **Product Search — Public** atau **Favicon Downloader — Public** untuk membuka utiliti tersebut kepada pelawat. Kedua-dua suis bermula dalam mod private dan disimpan dalam D1 tanpa migrasi tambahan. API menyemak setiap suis dan sesi admin pada setiap permintaan.

##### Google Cloud Basic Website Search

1. Dalam Google Cloud, cipta data store **Public websites** dengan **Basic website search** di lokasi **global** dan aktifkan Discovery Engine API. Buat carian contoh dalam preview Google dahulu. Masukkan domain atau corak URL produk Malaysia di bawah dalam data store. Gunakan laluan Malaysia seperti `www.ikea.com/my/*` untuk laman antarabangsa dan corak halaman produk jika disokong.
2. Tetapkan `TRUGATE_GOOGLE_SEARCH_SERVING_CONFIG` di Worker kepada resource dari Google Cloud dalam bentuk `projects/PROJECT/locations/global/collections/default_collection/dataStores/DATA_STORE/servingConfigs/SERVING_CONFIG`.
3. Tetapkan `TRUGATE_GOOGLE_SEARCH_API_KEY` sebagai Worker secret. Hadkan key kepada **Discovery Engine API** dan tetapkan kuota Google Cloud sebelum membuka utiliti kepada pelawat. Worker menggunakan API `searchLite` untuk data store laman awam. Key kekal pada Worker.
4. Worker membenarkan 27 domain hasil ini secara lalai. Tambah atau ubah senarai melalui `TRUGATE_GOOGLE_SHOPPING_DOMAINS` (dipisahkan koma) dan selaraskan dengan data store.

Domennya ialah Shopee, Lazada, Mudah.my, Carousell Malaysia, CeX Malaysia, CompAsia, DirectD, Lelong, 3cat, ALL IT, TMT, Viewnet, Senheng, Urban Republic, Machines, Switch, Harvey Norman, COURTS, PC Image, PGMall, Carousell Mobile, Dotatech, GLOO, ZALORA, Decathlon, IKEA dan MR.DIY. TheOneMall boleh ditambah selepas domain kedainya disahkan.

Hasil Google memaparkan tajuk dan URL asal. Google Basic Website Search menggunakan indeks laman yang dipilih. Penyenaraian mungkin tiada daripada indeks atau sudah tamat. Harga MYR dan rating dipaparkan daripada feed produk yang menyediakan medan tersebut. Satu kata kunci dihantar kepada Google dan feed yang dikonfigurasi secara serentak.

##### Feed produk pilihan

Tetapkan secret Worker `TRUGATE_SHOPPING_SOURCES` sebagai JSON. Masukkan endpoint daripada partner atau adapter yang diberikan kebenaran untuk mencari dan memaparkan penyenaraian. Jadual kosong dengan mesej status sehingga satu sumber disambungkan.

```json
[
  {
    "name": "Nama sumber",
    "endpoint": "https://feed.example.com/product-search",
    "domains": ["example.com"],
    "token": "token-jika-diperlukan"
  }
]
```

Worker menghantar GET dengan `q` dan `limit=20`. `token` ialah pilihan dan dihantar sebagai Bearer token. `domains` menyenaraikan domain asal hasil yang boleh dipautkan. Sertakan satu entri bagi setiap sumber, termasuk feed marketplace barangan terpakai jika akses tersedia. Adapter menapis hasil berdasarkan `q` dan memulangkan JSON ini.

```json
{
  "products": [
    {
      "title": "Nama produk dari sumber",
      "url": "https://example.com/listing/123",
      "price": 950,
      "currency": "MYR",
      "rating": 4.5,
      "description": "Keterangan sumber jika ada"
    }
  ]
}
```

`price`, `currency`, `rating`, dan `description` adalah pilihan. Gunakan rating produk berskala 0–5. Harga disalin daripada sumber dan boleh berubah. Setiap carian memaparkan sehingga 20 hasil setiap sumber.

#### Web Settings dan widget awam

Buka **Command Center → Settings → Web Settings** untuk hidupkan atau matikan ticker telemetri, jam dan tarikh HUD, ramalan cuaca, waktu solat, pemilih bahasa, AI Chat Bubble, serta suis tema cerah/gelap.

- Klik jam untuk tukar antara **12 jam (AM/PM)** dan **24 jam**. Klik widget cuaca untuk tukar **°C / °F** pada suhu semasa dan ramalan empat jam. Browser ingat pilihan jam dan unit cuaca selepas refresh.
- **Waktu solat:** papar Imsak, Fajr, Syuruk, Dhuhr, Asr, Maghrib dan Isha (sumber AlAdhan melalui Worker); waktu fardu seterusnya di-highlight pada senarai.
- Apabila pemilih bahasa dimatikan, laman awam kembali ke English. Apabila suis tema dimatikan, laman guna tema gelap. Pilihan bahasa dan tema pelawat dipulihkan apabila suis masing-masing dihidupkan semula.
- Mematikan AI Chat Bubble menyembunyikan bubble desktop serta pintasan AI di telefon dan menutup panel chat yang sedang terbuka.

#### Bahasa dan Translation Editor

Dropdown di header menyediakan **English (EN)**, **Bahasa Melayu (BM)**, **Cina Ringkas (中文)**, **Tamil (தமிழ்)** dan **Jepun (日本語)**. Katalog dalam `public/locales/` mengandungi teks asal UI yang dipautkan kepada sistem terjemahan. Nota, artikel dan snippet dipaparkan dalam bahasa asal.

1. Buka **Command Center → Settings → Translation Editor**.
2. Cari mengikut teks dalam mana-mana bahasa atau kunci asal. Pilih entri, ubah bahasa yang diperlukan dan klik **Save translation**. Kekalkan token seperti `{count}` atau `{destination}` apabila token itu ada dalam teks asal.
3. Klik **Reset to original** untuk memulihkan teks katalog bagi entri yang dipilih.

Suntingan diterbitkan terus dari editor. Pelawat lain akan nampak perubahan apabila membuka atau refresh laman. Penambahan unsur UI atau kunci baharu memerlukan perubahan kod dan deploy sekali.

Tetapan global disimpan dalam jadual D1 `site_settings`. Suntingan teks disimpan dalam `site_translation_overrides` dengan semakan revisi untuk mengesan perubahan serentak. Jadual terjemahan boleh disemak dalam **D1 Database** dalam mod baca sahaja. Worker menyediakan jadual dan lajur bahasa baharu secara automatik sambil mengekalkan suntingan EN/BM sedia ada. Ciri ini tidak memerlukan fail migrasi SQL berasingan.

#### Quick Links, Social Links, Task Board

- **Quick Links / Bookmarks.** Skop Public/Personal, tag (dengan autocomplete cadangan tag sedia ada), ikon auto / teks / custom. Custom menyokong pasangan gelap+cerah; **Fetch theme** menjana silhouette accent untuk kedua-dua tema, **Fetch original** kekalkan warna favicon asal. Pagination kekal pada halaman semasa selepas update.
- **Social Links.** Ikon terbina dalam ikut accent tema; custom juga dual-theme + fetch favicon theme/original seperti Quick Links.
- **Task Board.** Setiap column (To Do / In Progress / Done) nampak kira-kira dua kad; selebihnya scroll. Scrollbar mengikut tema Command Center.

#### Nota, Utilities, carousel dan Arcade

- **Nota awam.** Modal menggunakan 75% lebar viewport dalam landscape. Kandungan boleh discroll dalam modal dan kawalan tajuk kekal di atas. Pilih **Print to PDF / Cetak ke PDF**, kemudian **Save as PDF** dalam dialog browser. Layout cetakan mengekalkan tajuk, kategori, tarikh dan isi nota.
- **Utilities.** Butang **Back** berada di kanan breadcrumb. Klik kad tajuk di kiri untuk kembali satu tahap, daripada alat ke kategori atau daripada kategori ke senarai Utilities. Termasuk **Favicon Downloader** (Media & Docs): cari favicon terbaik dan semua variant, muat turun PNG/ICO/asal atau ZIP.
- **Carousel.** Tech Stack, pintasan Utilities, kategori nota dan tag Cheat Sheet bergerak secara berulang dan berhenti sementara ketika hover. Carousel sijil menyusun salinan selepas kad terakhir dengan jarak yang sama antara kad.
- **Arcade.** Selepas **Unload**, ikon, teks dan butang pelancar disusun menegak di tengah. Butang pelancar utama kembali kepada **Launch True Ancient Wars** dan butang pada kad permainan kembali kepada **Play**.
- **Rupa portal.** Ikon UI terbina dalam menggunakan SVG satu warna. Tema cerah menambah kontras pada tajuk accordion Tech Stack, kawalan nota, butang ESC carian, kawalan Arcade dan ikon chat. Input carian Translation Editor dan scrollbar editor, D1 Explorer serta Task Board mengikut tema.

Untuk perubahan Web Settings, Translation Editor, media R2 atau Command Center, terbitkan Worker `src/index.js` bersama aset `public/` supaya skema D1, binding R2, katalog bahasa dan UI sepadan. Lihat [kronologi patch portal](#kronologi-patch-portal) untuk senarai pakej dan gelombang kemas kini terbaharu.

---

### Pemasangan patch portal lama

Bahagian ini menggabungkan lapan README patch dan satu panduan pemulihan D1. `README.md` dan `README-MFA.md` dalam arkib projek asal sepadan dengan panduan Quick Links dengan penerangan dan Command Center MFA di bawah, jadi setiap panduan dimasukkan sekali.

#### Worker dan frontend

Sumber `trugate-patched/README.md`.

Gantikan `src/index.js`, `public/index.html`, `public/script.js` dan `public/style.css` dalam repo Trugate. `wrangler.jsonc` disertakan sebagai rujukan struktur. Jika repo kau mempunyai tambahan route, environment atau binding, kekalkan config repo dan semak nama binding D1 `trugate_db`, AI `AI` dan aset `ASSETS`.

##### Sebelum deploy

1. Semak tiga Worker secrets dalam **Workers & Pages → trugate-landing-page → Settings → Variables and Secrets**. `ADMIN_PASSWORD` digunakan untuk login. `ADMIN_SESSION_KEY` ialah secret baharu bagi tandatangan cookie sesi. Jana nilai rawak bebas, contohnya dengan `openssl rand -hex 32`. `SERVER_SECRET` mesti sepadan dengan nilai `x-server-secret` dalam skrip telemetry.
2. Jika production menggunakan kata laluan lalai sebelum ini, tetapkan kata laluan baharu. Jika telemetry juga menggunakan fallback, tukar nilai Worker dan ejen telemetry bersama. Simpan nilai sebenar dalam secrets, jauh daripada repo dan aset awam. Untuk local, guna `.dev.vars` yang diabaikan Git.
3. Jika mahu guna Wrangler CLI pada Worker sedia ada, jalankan `npx wrangler secret put ADMIN_SESSION_KEY` dari root repo. Ulang untuk `ADMIN_PASSWORD` dan `SERVER_SECRET` jika perlu. Arahan `secret put` menggunakan Worker dan environment yang dipilih serta menerbitkan versi baharu serta-merta. [Dokumentasi Cloudflare Workers Secrets](https://developers.cloudflare.com/workers/configuration/secrets/)
4. Deploy empat fail bersama melalui pipeline repo. Untuk deploy terus dari root project, jalankan `npx wrangler deploy`. Patch menggunakan jadual D1 sedia ada.
5. Selepas deploy, reload portal dan login semula. Cuba tambah, ubah dan padam rekod ujian, cipta event dengan pilihan Sync to Task, dan sahkan ejen telemetry masih boleh menghantar data. Cuba converter PDF di browser.

##### Perubahan cara kerja

- Login admin kini menggunakan cookie `HttpOnly` berjangka 30 minit. Logout membersihkan cookie browser. Menukar mana-mana daripada `ADMIN_PASSWORD` atau `ADMIN_SESSION_KEY` membatalkan semua sesi lama.
- Senarai jadual D1 Explorer terhad kepada jadual aplikasi yang tersenarai dalam `EXPLORER_TABLES`. Ia menghantar medan yang diubah sahaja. Kunci utama dikeualikan daripada editor.
- Event baharu dan task yang dipilih bersama disimpan melalui satu transaksi. Eksport Calendar mentafsir masa borang sebagai MYT. Import menerima tarikh sepanjang hari, masa UTC dan masa MYT tanpa pengulangan. Zon atau pengulangan di luar sokongan dikira sebagai dilangkau. Import berulang fail sama boleh menghasilkan rekod berulang.
- Rate limiting login, AI dan Guestbook bergantung pada konfigurasi Cloudflare. Semak akses hos `workers.dev` juga jika endpoint ini dikawal menggunakan WAF pada domain utama. Untuk Nominatim, patch menambah timeout dan validasi. Had aplikasi global 1 request sesaat dan cache geocoding masih perlu disediakan jika perkhidmatan awam Nominatim digunakan. [Cloudflare WAF](https://developers.cloudflare.com/waf/rate-limiting-rules/) · [Polisi Nominatim](https://operations.osmfoundation.org/policies/nominatim/)

##### Semakan setempat

Node syntax, parsing HTML dan path Wrangler lulus. Ujian menggunakan mock D1 dan DOM merangkumi login dan logout, secret tiada, penolakan origin asing, JSON rosak, rekod tiada, transaksi Calendar/Task, simpanan gagal yang mengekalkan input, satu listener Calendar, dan validasi CIDR. Smoke test Cloudflare sebenar dan converter PDF yang memerlukan CDN masih perlu dijalankan pada deployment sendiri.

#### Command Center MFA

Sumber `trugate-command-center-mfa/README.md`.

Login memerlukan access key dan kod enam digit daripada Google Authenticator. Kod menggunakan TOTP 30 saat dan Worker menerima sela semasa atau satu sela bersebelahan untuk perbezaan jam kecil. Worker merekodkan penggunaan kod dalam D1 supaya kod yang sudah diterima tak boleh digunakan semula. Selepas kedua-dua semakan berjaya, Worker memberi cookie sesi selama 30 minit.

##### Pemasangan

1. Di mesin sendiri, jana setup key rawak dengan Python 3.

   ~~~sh
   python3 -c "import base64,secrets; print(base64.b32encode(secrets.token_bytes(20)).decode())"
   ~~~

2. Dalam Google Authenticator, tambah akaun menggunakan **Enter a setup key**. Namakan **Trugate Command Center**, tampal key yang dijana dan pilih **Time based**. Simpan salinan setup key dalam pengurus kata laluan atau lokasi sandaran yang dilindungi. Sesiapa yang mendapat key itu boleh menjana kod OTP yang sama. Pastikan masa telefon ditetapkan secara automatik.
3. Tambah key yang sama pada **Worker production** sebagai secret jenis **Secret** bernama **ADMIN_TOTP_SECRET**. Kekalkan secret **ADMIN_PASSWORD** dan **ADMIN_SESSION_KEY** yang digunakan oleh deployment semasa. Jalankan arahan ini dari root projek jika menggunakan Wrangler.

   ~~~sh
   npx wrangler secret put ADMIN_TOTP_SECRET
   ~~~

   Arahan ini menerbitkan versi Worker apabila secret ditambah. Masukkan key melalui prompt Wrangler. Simpan setup key di luar repo, kod frontend, SQL dan log.
4. Salin fail SQL ke root projek, kemudian jalankan migrasi MFA pada D1 sebelum deploy.

   ~~~sh
   npx wrangler d1 execute trugate-db --remote --file=./admin_mfa.sql
   ~~~

   Jika patch Calendar sebelum ini belum dipasang, jalankan fail **calendar_yearly.sql** juga sebelum deploy. Ia menambah kolum **calendar_events.repeat_yearly** dan perlu dijalankan sekali sahaja. Jika ragu, semak schema dengan **PRAGMA table_info(calendar_events);** dahulu.
5. Gantikan **src/index.js** serta fail **index.html**, **script.js** dan **style.css** dalam **public/** dengan fail daripada pakej ini. Deploy bersama melalui proses biasa projek. Kod ini berasaskan patch Calendar terakhir.
6. Reload dan log masuk semula menggunakan access key dan kod semasa. Semua sesi yang dikeluarkan sebelum MFA tamat sewaktu patch mula digunakan. Setelah logout, tunggu kod baharu sebelum login semula jika kod yang sama sudah diterima.

##### Pemulihan dan had percubaan

- Jika telefon hilang tetapi setup key masih ada dalam sandaran, masukkan key itu pada peranti baharu. Jika telefon atau key mungkin jatuh ke tangan orang lain, jana key baharu dan tukar **ADMIN_TOTP_SECRET** melalui akaun Cloudflare yang kau kawal. Pertukaran key juga membatalkan sesi admin lama.
- Worker menggunakan had 6 permintaan login per IP dan 20 semakan OTP seluruh akaun selepas access key disahkan dalam tetingkap lima minit. Jika dikunci, tunggu tetingkap seterusnya. Pastikan akaun Cloudflare sendiri boleh diakses untuk pemulihan.

#### Command Access email OTP (faktor ke-3)

Selepas access key dan Google Authenticator lulus, Worker menghantar kod 6 digit ke emel admin melalui [Resend](https://resend.com/). Kod sah selama **5 minit**, disimpan sebagai hash dalam D1, dan hanya boleh digunakan sekali. Sesi cookie hanya dikeluarkan selepas kod emel disahkan. Langkah TOTP sudah “consumed” pada challenge; kod Authenticator yang bertukar semasa menunggu emel tidak diguna semula.

##### Pemasangan

1. Cipta akaun Resend, sahkan domain pengirim (atau guna alamat ujian `onboarding@resend.dev` semasa ujian), dan salin API key.
2. Tetapkan secrets Worker dari root projek:

   ~~~sh
   npx wrangler secret put ADMIN_EMAIL
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put RESEND_FROM
   ~~~

   `ADMIN_EMAIL` ialah peti masuk yang menerima kod. `RESEND_FROM` contoh: `TruGate <login@domain-anda.com>` (mesti domain yang disahkan dalam Resend).
3. Jalankan migrasi D1 sekali:

   ~~~sh
   npx wrangler d1 execute trugate-db --remote --file=./admin_email_otp.sql
   ~~~

4. Deploy Worker. Tanpa secrets emel di atas, login admin akan pulangkan **503** selepas langkah password+TOTP (faktor emel wajib).
5. Aliran UI: **UNLOCK** (password + Authenticator) → kod dihantar → masukkan **Email code** → **VERIFY**. Butang **Resend code** mempunyai cooldown ~60 saat. Had hantar/resend emel: **3 kali / 5 minit**. Kod emel TTL **5 minit**.

#### Social Links

Sumber `trugate-social-links/README.md`.

##### Pasang

1. Dari root projek Trugate, jalankan migrasi D1 yang disertakan.

   ~~~sh
   npx wrangler d1 execute trugate-db --remote --file=./social_links.sql
   ~~~

   Migrasi memasukkan tujuh profil asal mengikut urutan public. Selepas migrasi berjaya, mengulanginya tidak akan mewujudkan semula rekod yang dipadam.

2. Pakej ini berasaskan versi Command Center dengan Google Authenticator dan Calendar tahunan. Jika kedua-dua ciri sudah dipasang, gunakan migrasi Social Links sahaja. Jika belum, pasang migrasi MFA atau Calendar yang masih diperlukan sebelum deploy. Calendar menambah kolum repeat_yearly dan migrasinya perlu dijalankan sekali sahaja. MFA memerlukan setup key 32 aksara Base32 yang didaftarkan dalam Google Authenticator (Time based) dan disimpan sebagai secret ADMIN_TOTP_SECRET pada Worker. Jana key pada mesin sendiri, contohnya dengan arahan ini.

   ~~~sh
   python3 -c "import base64,secrets; print(base64.b32encode(secrets.token_bytes(20)).decode())"
   ~~~

3. Gantikan src/index.js, public/index.html, public/script.js dan public/style.css daripada pakej, kemudian deploy ke Worker bersama asetnya.
4. Log masuk ke Command Center dan pilih **Social Links**. Kau boleh pilih ikon platform sedia ada atau **Generic link**. Link baharu masuk di hujung senarai. Nyahaktifkan untuk sembunyikan link, atau pilih Delete untuk membuang rekod.

Paparan desktop di tepi kanan dan senarai link di footer telefon merujuk rekod aktif yang sama. Perubahan kelihatan selepas simpan pada tab berkenaan. Tab lain dalam browser yang sama menerima kemas kini melalui BroadcastChannel, jika disokong. Pelawat yang sudah membuka halaman juga mendapat kemas kini melalui semakan berkala sekitar dua minit semasa tab aktif.

#### Ikon Social Links PNG dan WebP

Sumber `trugate-social-icons/README.md`.

##### Pemasangan

1. Untuk projek yang sudah menggunakan Social Links, jalankan `social_link_icons.sql` sekali pada pangkalan data D1 yang digunakan oleh Worker. Jalankan migrasi ini sebelum deploy.

   ```sh
   npx wrangler d1 execute trugate-db --remote --file=./social_link_icons.sql
   ```

   Gunakan nama pangkalan data dalam konfigurasi projek jika berbeza. Migrasi menambah kolum untuk imej dan mengekalkan rekod link sedia ada.

2. Gantikan `src/index.js`, `public/index.html`, `public/script.js` dan `public/style.css`, kemudian deploy Worker bersama aset public. Simpan `THIRD-PARTY-NOTICES.txt` bersama kod projek.
3. Buka **Command Center → Social Links**. Pilih **Auto detect**, ikon manual, atau **Custom icon**. Untuk ikon sendiri, pilih PNG atau WebP sehingga 2 MB dan semak preview sebelum simpan. Browser mengecilkan imej kepada maksimum 96 piksel pada sisi terpanjang dan menyimpannya sebagai PNG.

Untuk link sedia ada, pilih **Edit** jika nak tukar ikon. **Auto detect** mengenali domain ikon terbina dalam, termasuk GitHub. Link daripada domain lain menggunakan ikon `↗`. Ikon link aktif dipaparkan pada tab sosial desktop dan di footer telefon.

#### Input SVG untuk Social Links

Sumber `trugate-social-icons-svg/README.md`.

##### Pemasangan

1. Kalau pakej Custom Icon PNG/WebP sebelum ini sudah dipasang, terus ke langkah 2. Untuk pemasangan Custom Icon kali pertama pada projek yang sudah menggunakan Social Links, jalankan `social_link_icons.sql` sekali pada pangkalan data D1 yang digunakan oleh Worker sebelum deploy.

   ```sh
   npx wrangler d1 execute trugate-db --remote --file=./social_link_icons.sql
   ```

   Gunakan nama pangkalan data dalam konfigurasi projek jika berbeza. Migrasi menambah kolum untuk imej dan mengekalkan rekod link sedia ada.

2. Gantikan `src/index.js`, `public/index.html`, `public/script.js` dan `public/style.css`, kemudian deploy Worker bersama aset public. Simpan `THIRD-PARTY-NOTICES.txt` bersama kod projek.
3. Buka **Command Center → Social Links → Custom icon**. Upload PNG atau WebP sehingga 2 MB, atau paste kod SVG dalam **Or paste SVG code** dan tekan **Preview SVG**. Semak ikon, kemudian simpan. Browser menukar ikon kepada PNG dengan sisi terpanjang maksimum 96 piksel.

Untuk link sedia ada, pilih **Edit** jika nak tukar ikon. **Auto detect** mengenali domain ikon terbina dalam, termasuk GitHub. Link daripada domain lain menggunakan ikon `↗`. Ikon link aktif dipaparkan pada tab sosial desktop dan di footer telefon.

#### Quick Links Public dan Personal

Sumber `trugate-quick-links-visibility/README.md`.

##### Kemas kini Quick Links

1. Jalankan migrasi Quick Links sekali sebelum deploy. Bookmark sedia ada bermula sebagai **Personal**.

   ```sh
   npx wrangler d1 execute trugate-db --remote --file=./bookmarks_visibility.sql
   ```

2. Gantikan `src/index.js`, `public/index.html`, `public/script.js` dan `public/style.css`. Deploy Worker bersama aset public.
3. Dalam **Command Center → Bookmarks**, pilih **Personal** atau **Public** semasa tambah atau edit link. Guna penapis untuk lihat kedua-dua jenis secara berasingan. Pelawat akan nampak link **Public** dalam menu **Quick Links**.

##### Social Links

1. Kalau pakej Custom Icon PNG/WebP sebelum ini sudah dipasang, terus ke langkah 2. Untuk pemasangan Custom Icon kali pertama pada projek yang sudah menggunakan Social Links, jalankan `social_link_icons.sql` sekali pada pangkalan data D1 yang digunakan oleh Worker sebelum deploy.

   ```sh
   npx wrangler d1 execute trugate-db --remote --file=./social_link_icons.sql
   ```

   Gunakan nama pangkalan data dalam konfigurasi projek jika berbeza. Migrasi menambah kolum untuk imej dan mengekalkan rekod link sedia ada.

2. Gantikan `src/index.js`, `public/index.html`, `public/script.js` dan `public/style.css`, kemudian deploy Worker bersama aset public. Simpan `THIRD-PARTY-NOTICES.txt` bersama kod projek.
3. Buka **Command Center → Social Links → Custom icon**. Upload PNG atau WebP sehingga 2 MB, atau paste kod SVG dalam **Or paste SVG code** dan tekan **Preview SVG**. Semak ikon, kemudian simpan. Browser menukar ikon kepada PNG dengan sisi terpanjang maksimum 96 piksel.

Untuk link sedia ada, pilih **Edit** jika nak tukar ikon. **Auto detect** mengenali domain ikon terbina dalam, termasuk GitHub. Link daripada domain lain menggunakan ikon `↗`. Ikon link aktif dipaparkan pada tab sosial desktop dan di footer telefon.

#### Ikon Quick Links

Sumber `trugate-quick-links-icons/README.md`.

##### Kemas kini Quick Links

1. Kalau migrasi `bookmarks_visibility.sql` dah dibuat, teruskan dengan `bookmarks_icons.sql`. Untuk pemasangan Quick Links Public/Personal kali pertama, jalankan kedua-duanya mengikut urutan ini sebelum deploy.

   ```sh
   npx wrangler d1 execute trugate-db --remote --file=./bookmarks_visibility.sql
   npx wrangler d1 execute trugate-db --remote --file=./bookmarks_icons.sql
   ```

2. Gantikan `src/index.js`, `public/index.html`, `public/script.js` dan `public/style.css`. Deploy Worker bersama aset public.
3. Dalam **Command Center → Bookmarks**, pilih **Personal** atau **Public** semasa tambah atau edit link. Guna penapis untuk lihat kedua-dua jenis secara berasingan. Pelawat akan nampak link **Public** dalam menu **Quick Links**.
4. Dalam ruangan **Icon**, pilih **Auto detect** untuk guna ikon domain yang dikenali. Domain lain guna ikon pautan generik. **Custom icon** menerima PNG atau WebP sehingga 2 MB dan kod SVG yang boleh dipreview sebelum simpan. **Text / emoji** boleh digunakan untuk ikon ringkas dan dikekalkan untuk link sedia ada.

##### Social Links

1. Kalau pakej Custom Icon PNG/WebP sebelum ini sudah dipasang, terus ke langkah 2. Untuk pemasangan Custom Icon kali pertama pada projek yang sudah menggunakan Social Links, jalankan `social_link_icons.sql` sekali pada pangkalan data D1 yang digunakan oleh Worker sebelum deploy.

   ```sh
   npx wrangler d1 execute trugate-db --remote --file=./social_link_icons.sql
   ```

   Gunakan nama pangkalan data dalam konfigurasi projek jika berbeza. Migrasi menambah kolum untuk imej dan mengekalkan rekod link sedia ada.

2. Gantikan `src/index.js`, `public/index.html`, `public/script.js` dan `public/style.css`, kemudian deploy Worker bersama aset public. Simpan `THIRD-PARTY-NOTICES.txt` bersama kod projek.
3. Buka **Command Center → Social Links → Custom icon**. Upload PNG atau WebP sehingga 2 MB, atau paste kod SVG dalam **Or paste SVG code** dan tekan **Preview SVG**. Semak ikon, kemudian simpan. Browser menukar ikon kepada PNG dengan sisi terpanjang maksimum 96 piksel.

Untuk link sedia ada, pilih **Edit** jika nak tukar ikon. **Auto detect** mengenali domain ikon terbina dalam, termasuk GitHub. Link daripada domain lain menggunakan ikon `↗`. Ikon link aktif dipaparkan pada tab sosial desktop dan di footer telefon.

#### Penerangan Quick Links

Sumber `trugate-quick-links-description/README.md`.

##### Kemas kini Quick Links

1. Kalau Quick Links Auto detect/Custom icon dah dipasang, jalankan `bookmarks_description.sql` sahaja. Untuk versi lebih lama, jalankan migrasi yang belum dibuat mengikut urutan berikut sebelum deploy.

   ```sh
   npx wrangler d1 execute trugate-db --remote --file=./bookmarks_visibility.sql
   npx wrangler d1 execute trugate-db --remote --file=./bookmarks_icons.sql
   npx wrangler d1 execute trugate-db --remote --file=./bookmarks_description.sql
   ```

2. Gantikan `src/index.js`, `public/index.html`, `public/script.js` dan `public/style.css`. Deploy Worker bersama aset public.
3. Dalam **Command Center → Bookmarks**, pilih **Personal** atau **Public** semasa tambah atau edit link. Guna penapis untuk lihat kedua-dua jenis secara berasingan. Pelawat akan nampak link **Public** dalam menu **Quick Links**.
4. Dalam ruangan **Icon**, pilih **Auto detect** untuk guna ikon domain yang dikenali. Domain lain guna ikon pautan generik. **Custom icon** menerima PNG atau WebP sehingga 2 MB dan kod SVG yang boleh dipreview sebelum simpan. **Text / emoji** boleh digunakan untuk ikon ringkas dan dikekalkan untuk link sedia ada.
5. Isi **Description** untuk menggantikan URL pada kad dengan penerangan sehingga 240 aksara. Kosongkan medan untuk paparkan URL semula. Tajuk kad kekal sebagai pautan ke website.

##### Social Links

1. Kalau pakej Custom Icon PNG/WebP sebelum ini sudah dipasang, terus ke langkah 2. Untuk pemasangan Custom Icon kali pertama pada projek yang sudah menggunakan Social Links, jalankan `social_link_icons.sql` sekali pada pangkalan data D1 yang digunakan oleh Worker sebelum deploy.

   ```sh
   npx wrangler d1 execute trugate-db --remote --file=./social_link_icons.sql
   ```

   Gunakan nama pangkalan data dalam konfigurasi projek jika berbeza. Migrasi menambah kolum untuk imej dan mengekalkan rekod link sedia ada.

2. Gantikan `src/index.js`, `public/index.html`, `public/script.js` dan `public/style.css`, kemudian deploy Worker bersama aset public. Simpan `THIRD-PARTY-NOTICES.txt` bersama kod projek.
3. Buka **Command Center → Social Links → Custom icon**. Upload PNG atau WebP sehingga 2 MB, atau paste kod SVG dalam **Or paste SVG code** dan tekan **Preview SVG**. Semak ikon, kemudian simpan. Browser menukar ikon kepada PNG dengan sisi terpanjang maksimum 96 piksel.

Untuk link sedia ada, pilih **Edit** jika nak tukar ikon. **Auto detect** mengenali domain ikon terbina dalam, termasuk GitHub. Link daripada domain lain menggunakan ikon `↗`. Ikon link aktif dipaparkan pada tab sosial desktop dan di footer telefon.

#### Draf nota dan pemulihan D1

Sumber `trugate-session-drafts-recovery/D1-RECOVERY.md`.

##### Pasang patch

Salin fail dalam ZIP ke folder projek mengikut laluan asal. Jalankan arahan dari root projek, tempat konfigurasi Wrangler berada. Simpan fail backup di lokasi persendirian kerana ia boleh mengandungi draf, bookmark peribadi dan data admin.

```powershell
npx wrangler d1 export trugate-db --remote --output=./trugate-before-drafts.sql
npx wrangler d1 execute trugate-db --remote --file=./trugate-session-drafts.sql
npx wrangler deploy
```

Teruskan deploy selepas migration berjaya. Migration tambah jadual draf dan pembatalan sesi. Konfigurasi CSP Report-Only kekal.

##### Ujian yang telah dijalankan

Wrangler 4.166.0 mengeksport database D1 tempatan dengan skema daripada backup Trugate dan tiga rekod sintetik. Dua rekod ujian dipadam daripada DB sumber. Fail eksport berjaya diimport ke DB tempatan kedua. Semakan menemui semula nota public, draf private dan rekod pembatalan sesi. Kedua-dua DB berada dalam storan ujian tempatan.

##### Latihan Time Travel pada D1 Cloudflare

Latihan berikut memerlukan akses ke akaun Cloudflare. Gunakan database baharu yang berasingan daripada `trugate-db` dan data sintetik. Time Travel memulihkan database yang dipilih di tempat asalnya.

```powershell
npx wrangler d1 create trugate-recovery-drill
npx wrangler d1 execute trugate-recovery-drill --remote --command "CREATE TABLE recovery_probe (id INTEGER PRIMARY KEY, value TEXT); INSERT INTO recovery_probe VALUES (1, 'before');"
npx wrangler d1 time-travel info trugate-recovery-drill
```

Simpan bookmark yang keluar. Ubah satu rekod ujian, sahkan nilai `after`, kemudian restore ke bookmark yang disimpan.

```powershell
npx wrangler d1 execute trugate-recovery-drill --remote --command "UPDATE recovery_probe SET value = 'after' WHERE id = 1;"
npx wrangler d1 execute trugate-recovery-drill --remote --command "SELECT value FROM recovery_probe WHERE id = 1;"
npx wrangler d1 time-travel restore trugate-recovery-drill --bookmark=BOOKMARK_YANG_DISIMPAN
npx wrangler d1 execute trugate-recovery-drill --remote --command "SELECT value FROM recovery_probe WHERE id = 1;"
```

Lulus jika semakan selepas restore semula menunjukkan `before`. Simpan juga bookmark yang dipulangkan oleh arahan restore sekiranya perlu undur operasi itu. Rujuk [dokumentasi D1 Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/).

Jika berlaku pemulihan production sebenar, ambil backup keadaan semasa dahulu. Jalankan semula migration yang diperlukan sebelum buka akses admin. Putar secret Worker `ADMIN_SESSION_KEY` sebelum buka akses supaya cookie yang dikeluarkan sebelum pemulihan menjadi tidak sah. Sahkan log masuk dengan OTP baharu, kemudian semak nota, draf dan data admin.

---

### Notis Pihak Ketiga

Lihat fail `THIRD-PARTY-NOTICES.txt` dalam pakej portal asal untuk pengakuan hak cipta dan lesen aset/pustaka pihak ketiga yang digunakan dalam projek Trugate.

### Trugate Local Search

Panduan servis pendamping untuk carian produk pada portal Worker. Semua arahan di bawah dijalankan dari pakej Trugate Local Search.

Servis Node.js + Fastify untuk Windows dan Linux. Satu proses, tanpa pangkalan data atau browser headless. Cheerio digunakan untuk membaca data berstruktur daripada HTML yang dibenarkan. Projek ini tidak memerlukan Google Cloud atau langganan API tertentu.

Adapter berdaftar untuk Carousell Malaysia, Mudah.my, CeX Malaysia, CompAsia, DirectD, ALL IT, TMT dan Viewnet. Setiap adapter menggunakan fail katalog tempatan, endpoint JSON yang diluluskan, atau halaman HTML yang membenarkan automasi dan membekalkan data produk JSON-LD. Fail katalog setempat bermula kosong. Akses harga live bergantung pada sumber dan kebenaran yang anda peroleh. Carousell dan Mudah.my masing-masing menerbitkan sekatan terhadap pengambilan data automatik. Rujuk terma mereka sebelum memasukkan sumber jauh.

#### Jalankan

Gunakan Node.js 24 LTS. Dari direktori projek:

```text
npm ci
```

Gunakan `sources.json` yang disertakan. Untuk pemasangan baharu, salin `.env.example` ke `.env`. Untuk pemasangan sedia ada, kekalkan fail `.env`, termasuk `INTERNAL_KEY` dan port seperti `8585`. Jalankan arahan ini untuk menjana nilai `INTERNAL_KEY`, kemudian masukkan nilai itu dalam `.env`.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
npm start
```

Servis mendengar pada `127.0.0.1:3035`. Untuk uji, masukkan key yang sama dalam pemboleh ubah shell `INTERNAL_KEY`.

```sh
curl -G --data-urlencode "q=iPhone 15" \
  -H "X-Internal-Key: $INTERNAL_KEY" http://127.0.0.1:3035/api/search
```

Pada Windows PowerShell, gunakan `curl.exe` dan `$env:INTERNAL_KEY`. Endpoint memulangkan `401` apabila key ditolak dan `400` bagi kata kunci kosong atau melebihi 120 aksara.

```json
{
  "query": "iPhone 15",
  "cached": false,
  "took_ms": 32,
  "results": [
    {
      "store": "CeX Malaysia",
      "title": "iPhone 15 128GB",
      "price_myr": 1800,
      "condition": "Used",
      "url": "https://my.webuy.com/example-product",
      "image": null
    }
  ],
  "errors": [{"store":"ALL IT","reason":"timeout"}]
}
```

Contoh di atas menggunakan data rekaan. Carian sebenar menjalankan lapan adapter serentak dengan had masa 8 saat setiap adapter. Cache dalam RAM bertahan 20 minit untuk kata kunci yang sama selepas normalisasi ruang dan huruf besar/kecil. Hasil separa turut dicache, manakala kegagalan semua sumber boleh dicuba semula dengan segera. Cache terhad kepada 100 kata kunci dan setiap adapter memulangkan maksimum 25 produk. Carian serentak untuk kata kunci yang sama berkongsi satu permintaan.

#### Konfigurasi sumber

| Kedai | Tetapan yang disertakan |
|---|---|
| Carousell Malaysia dan Mudah.my | Katalog JSON setempat atau feed yang diluluskan |
| CeX Malaysia | HTML carian Malaysia dengan parameter `stext`. Halaman yang hanya memuatkan aplikasi JavaScript akan memulangkan `product_markup_unavailable`. Gunakan feed yang diluluskan apabila tersedia. |
| CompAsia | Halaman carian awam tidak mengandungi kad produk dalam respons HTML yang diperiksa. Tiada pengganti untuk endpoint Shopify yang dilaporkan memberi 404 telah disahkan. Konfigurasi contoh mengekalkan `enabled: false` kerana terma CompAsia menyekat scraping. Gunakan fail tempatan atau feed yang diluluskan. |
| DirectD | URL carian Shopify Malaysia. Parser menyokong kad Shopify dan struktur alternatif OpenCart. |
| ALL IT | Shopify Predictive Search pada kedai Malaysia. |
| TMT | Gunakan `https://www.tmt.my/products-search` dengan `query_param: "search"`. Semakan terhadap HTML sebenar berjaya menemui produk dan harga. Mesej `No Result` yang sah memulangkan senarai kosong. HTTP 403 daripada Mini PC masih dilaporkan sebagai `upstream_denied`. |
| Viewnet | Katalog JSON setempat. Halaman /store dan /store/ssd yang diperiksa memaparkan entri berulang dan harga RM0.00. /price-list memuatkan paparan PDF dalam browser. Tiada endpoint carian dengan harga produk yang boleh disahkan untuk konfigurasi live. |

| ID | Kedai | Domain penyenaraian |
|---|---|---|
| `carousell` | Carousell Malaysia | `carousell.com.my` |
| `mudah` | Mudah.my | `mudah.my` |
| `cex` | CeX Malaysia | `my.webuy.com` |
| `compasia` | CompAsia | `compasia.my` |
| `directd` | DirectD | `directd.com.my` |
| `allit` | ALL IT | `allithypermarket.com.my` |
| `tmt` | TMT | `tmt.my` |
| `viewnet` | Viewnet | `viewnet.com.my` |

- **Fail setempat.** Masukkan data yang anda ada dalam `data/<id>.json`. Gunakan senarai objek atau `{"products":[...]}`. Gunakan medan `title`, `price_myr` (nombor dalam RM), `condition`, `url` dan `image`. Nama kedai datang daripada adapter. Carian setempat padankan semua perkataan pada tajuk. Fail dibaca semula apabila cache tamat.
- **Endpoint JSON yang dibenarkan.** Gantikan entri dengan `{"format":"json","endpoint":"https://feed.example.com/search","query_param":"q","token_env":"SHOP_FEED_TOKEN"}`. Endpoint menerima GET dan mengembalikan format produk yang sama. Jika format API kedai berbeza, petakan dahulu dalam adapter atau perantara yang anda kawal. `token_env` pilihan dan merujuk nama pemboleh ubah bagi Bearer token.
- **Shopify Predictive Search.** Gunakan `format: "shopify"`, `currency: "MYR"` dan endpoint rasmi `/search/suggest.json` pada storefront Malaysia yang dibenarkan. Harga perpuluhan dipulangkan dalam ringgit. Pastikan endpoint menggunakan mata wang MYR sebelum mengaktifkannya.
- **HTML yang dibenarkan.** Gunakan `format: "html"` dan tetapkan URL carian serta nama parameter. Parser cuba JSON-LD terlebih dahulu, kemudian pemilih CSS kedai. Harga HTML hanya dipaparkan jika mata wang jelas. Halaman tanpa markup produk yang sesuai memulangkan `product_markup_unavailable`.
- **Nyahaktifkan sumber.** Buang entrinya daripada `sources.json`. API akan melaporkan `source_not_configured`.

Nilai `price_myr`, `condition` dan `image` yang tiada dipulangkan sebagai `null`. Sambungan menggunakan pengenalan servis sendiri. Jika sumber memberi `403` atau `429`, API melaporkan ralat sumber. Had saiz ialah 1 MiB untuk JSON dan 3 MiB untuk HTML. Permintaan menghantar `Accept` mengikut format dan `Accept-Language: en-MY,en;q=0.9` dengan identiti servis sendiri. Sehingga empat redirect HTTPS diikuti selepas hostname disemak pada setiap langkah. Bearer token hanya dihantar kepada origin asal. Endpoint datang daripada konfigurasi pengendali dan URL produk mesti berada dalam domain kedainya. Simpan fail konfigurasi, data dan kunci di mesin yang anda kawal.

#### Docker untuk operasi berterusan

Selepas menyediakan `.env`, `sources.json` dan folder `data`:

```sh
docker compose up -d --build
docker compose logs -f
```

Compose menerbitkan port pada loopback host sahaja dan menghidupkan semula container selepas restart jika Docker Engine atau Docker Desktop turut bermula. `docker compose down` menghentikannya.

#### Sambungan Cloudflare Worker

1. Halakan hostname khusus Cloudflare Tunnel ke `http://127.0.0.1:3035` apabila `cloudflared` berjalan pada host Mini PC. Cipta aplikasi Cloudflare Access jenis self-hosted dan polisi **Service Auth** yang hanya menerima service token Worker.
2. Simpan URL backend dan ketiga-tiga nilai autentikasi dalam Worker. Worker perlu semak sesi admin Trugate sebelum memanggil servis. Jangan letakkan nilai ini dalam JavaScript browser.
3. Contoh panggilan dari route admin yang sudah menyemak sesi:

```js
const service = new URL('/api/search', env.LOCAL_SEARCH_ORIGIN);
service.searchParams.set('q', query);
const response = await fetch(service, {
  headers: {
    'X-Internal-Key': env.LOCAL_SEARCH_KEY,
    'CF-Access-Client-Id': env.LOCAL_SEARCH_ACCESS_ID,
    'CF-Access-Client-Secret': env.LOCAL_SEARCH_ACCESS_SECRET
  },
  redirect: 'error',
  signal: AbortSignal.timeout(12_000)
});
```

Tetapkan `LOCAL_SEARCH_KEY` kepada nilai `INTERNAL_KEY` yang sama. Kongsi key itu hanya dengan Worker yang diluluskan. Header tersebut mengesahkan pemegang key. Cloudflare Access menguatkuasakan polisi pada pintu masuk tunnel.

Rujukan: [Shopify Predictive Search](https://shopify.dev/docs/api/ajax/reference/predictive-search) · [Cloudflare Access service tokens](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/) · [Carousell Malaysia Terms](https://www.carousell.com.my/terms.html) · [Mudah.my Terms](https://www.mudah.my/about/terms-of-service/) · [CompAsia Terms](https://compasia.my/pages/terms-and-conditions).

### Kronologi patch portal

Nama pakej dan migrasi berikut mengikuti rekod keluaran portal asal.

| Pakej atau fail | Perubahan | SQL dalam pakej |
| --- | --- | --- |
| `trugate-patched.zip` | [Worker, sesi admin dan frontend](#worker-dan-frontend) | — |
| `trugate-tunnel-hotfix.zip` | Pembetulan status tunnel | — |
| `trugate-akses-disekat.zip` | Paparan Akses Disekat | — |
| `trugate-public-access.zip` | Kawalan interaksi di portal awam | — |
| `trugate-calendar-yearly.zip` | Acara kalendar berulang setiap tahun | `calendar_yearly.sql` |
| `trugate-command-center-mfa.zip` | [Log masuk Command Center dengan TOTP](#command-center-mfa) | `admin_mfa.sql`, `calendar_yearly.sql` |
| `trugate-social-links.zip` | [Urus Social Links dalam Command Center](#social-links) | `social_links.sql`, `admin_mfa.sql`, `calendar_yearly.sql` |
| `trugate-public-notes-indent.zip` | Paparan inden pada nota awam | — |
| `trugate-public-notes-scroll.zip` | Scroll kandungan dalam modal nota awam | — |
| `trugate-social-icons.zip` | [Ikon Social Links dengan PNG dan WebP](#ikon-social-links-png-dan-webp) | `social_link_icons.sql` |
| `trugate-social-icons-svg.zip` | [Input dan preview SVG untuk Social Links](#input-svg-untuk-social-links) | `social_link_icons.sql` |
| `trugate-quick-links-visibility.zip` | [Skop Public dan Personal untuk bookmark](#quick-links-public-dan-personal) | `bookmarks_visibility.sql`, `social_link_icons.sql` |
| `trugate-quick-links-icons.zip` | [Auto detect, ikon custom dan teks atau emoji](#ikon-quick-links) | `bookmarks_visibility.sql`, `bookmarks_icons.sql`, `social_link_icons.sql` |
| `trugate-quick-links-description.zip` | [Penerangan pilihan pada kad Quick Links](#penerangan-quick-links) | `bookmarks_visibility.sql`, `bookmarks_icons.sql`, `bookmarks_description.sql`, `social_link_icons.sql` |
| `trugate-quick-links-layout.zip` | Susun atur Quick Links | — |
| `trugate-quick-links-paging.zip` | Pagination Quick Links | — |
| `trugate-quick-links-cards.zip` | Susun atur kad Quick Links | — |
| `trugate-mobile-portrait-nav.zip` | Navigasi portal pada telefon dalam mod portrait | — |
| `trugate-public-quick-links-icons.zip` | Paparan ikon pada Quick Links awam | — |
| `trugate-quick-links-search.zip` | Carian Quick Links | — |
| `trugate-quick-links-search-alignment.zip` | Penjajaran carian Quick Links | — |
| `trugate-calendar-menu-alignment.zip` | Penjajaran menu Calendar | — |
| `trugate-color-picker.zip` | Color Picker | — |
| `trugate-themed-color-picker.zip` | Tema Color Picker | — |
| `trugate-screen-eyedropper.zip` | Pilih warna daripada skrin | — |
| `trugate-css-generator.zip` | CSS Generator | — |
| `trugate-splash-entry-only.zip` | Paparan splash semasa masuk | — |
| `trugate-vendor-optimization.zip` | Pengoptimuman aset vendor | — |
| `trugate-api-protection.zip` | Perlindungan API | `trugate-api-protection.sql` |
| `trugate-geo-hotfix.zip` | Pembetulan utiliti geolokasi | — |
| `trugate-public-refresh.zip` | Kemas kini data portal berdasarkan versi kandungan | `trugate-public-refresh.sql` |
| `trugate-utility-button-state.zip` | Keadaan butang utiliti | — |
| `trugate-utilities-copy.zip` | Tindakan salin output utiliti | — |
| `trugate-utilities-menu.zip` | Menu utiliti | — |
| `trugate-utilities-output.zip` | Paparan output utiliti | — |
| `trugate-csp-report-only.zip` | CSP Report-Only | — |
| `trugate-csp-inline-cleanup.zip` | Kurangkan skrip dan pengendali acara inline untuk CSP | — |
| `trugate-pdf-csp-fix.zip` | Pembetulan keserasian PDF dan CSP | — |
| `trugate-csp-pdf-font.zip` | Pelarasan CSP untuk fon PDF | — |
| `trugate-task-board-drag-fix.zip` | Pembetulan seret kad Task Board | — |
| `trugate-public-quick-link-card.zip` | Seluruh kad Quick Links awam boleh diklik | — |
| `trugate-lazy-public-sections.zip` | Muat bahagian portal bila diperlukan | — |
| `trugate-session-task-controls.zip` | Semakan sesi dan pilihan pindah tugasan | — |
| `trugate-session-drafts-recovery.zip` | [Pembatalan sesi, draf nota dan latihan pemulihan D1](#draf-nota-dan-pemulihan-d1) | `trugate-session-drafts.sql` |
| `trugate-csp-column-number.zip` | Nombor kolum dalam laporan CSP | — |
| `trugate-chat-note-search.zip` | Padanan istilah seperti Tus.io dalam carian chatbot | — |
| `trugate-chat-all-public-notes.zip` | Carian chatbot merangkumi semua nota awam | — |
| `trugate-chat-note-fallback.zip` | Tunjuk nota relevan apabila model tak dapat menjawab | — |
| `trugate-chat-clean-response.zip` | Buang penanda dalaman daripada jawapan chatbot | — |
| `trugate-bookmark-svg-save.zip` | Simpan ikon SVG yang dipaste sebagai PNG | — |
| `trugate-legacy-bookmark-svg.zip` | Papar ikon SVG sedia ada dan tukar ke PNG semasa kemas kini | — |
| `trugate-bookmarks-svg-to-png.sql` | Tukar ikon SVG bookmark lama kepada PNG secara pukal | Fail SQL berasingan |
| `trugate-banner-xml-links.zip` | Pautan Sitemap dan RSS pada banner | — |
| `trugate-bookmark-tags.zip` | Tag dan penapis Bookmarks serta Public Quick Links | `trugate-bookmark-tags.sql`, `trugate-bookmark-tags-backfill.sql` |
| `trugate-snippet-tags.zip` | Tag dan penapis Public Cheat Sheet serta Snippets | `trugate-snippet-tags-backfill.sql` |
| `trugate-snippet-search-theme.zip` | Tema gelap pada kotak carian Cheat Sheet dan Snippets | — |
| `trugate-five-page-buttons.zip` | Maksimum lima nombor halaman serentak, dengan Prev dan Next | — |

---

### Patch selepas pagination lima nombor

Panduan penggunaan ciri baharu ada dalam [Ciri dan tetapan portal lama](#ciri-dan-tetapan-portal-lama).

| Pakej | Perubahan |
| --- | --- |
| `trugate-widget-format.zip` | Tukar jam 12/24 dan suhu °C/°F dengan klik. Simpan pilihan per browser. |
| `trugate-utilities-back.zip` | Tambah tindakan Back pada kad tajuk Utilities dan alihkan kawalan Back ke kanan. |
| `trugate-utilities-back-compact.zip` | Kekalkan saiz asal butang Back dan letakkannya selepas breadcrumb. |
| `trugate-marquee-fix.zip` | Baiki auto-scroll berulang untuk Tech Stack, pintasan Utilities, kategori nota dan tag Cheat Sheet. |
| `trugate-about-icon.zip` | Perkenalkan ikon SVG satu warna untuk About. |
| `trugate-menu-icons.zip` | Seragamkan enam ikon menu kepada SVG, dengan About berwarna silver dan Arcade berwarna ungu. |
| `trugate-all-icons.zip` | Luaskan SVG satu warna kepada ikon UI terbina dalam di portal dan Command Center. |
| `trugate-light-accordion.zip` | Bezakan latar bar tajuk accordion Tech Stack dalam tema cerah. |
| `trugate-web-settings-bm-en.zip` | Tambah pilihan BM/EN dan jadikan Site Widgets sebagai Web Settings dengan suis bahasa, AI Chat dan tema. |
| `trugate-translation-editor.zip` | Tambah editor untuk mencari, menyunting, menyimpan dan reset terjemahan asal. Simpan perubahan dalam D1 dengan semakan revisi. |
| `trugate-translation-menu.zip` | Pindah Translation Editor ke menu sendiri, kecilkan pemilih bahasa dan tambah jadual terjemahan baca sahaja dalam D1 Explorer. |
| `trugate-admin-theme-fix.zip` | Padankan gaya kotak carian Translation Editor dan scrollbar editor serta D1 Explorer dengan tema. |
| `trugate-certs-carousel-fix.zip` | Kira satu pusingan mengikut lebar semua kad supaya salinan sijil tidak bertindih. |
| `trugate-post-landscape-width.zip` | Lebarkan modal nota kepada 75% dalam landscape dan letakkannya di atas navigasi. |
| `trugate-post-print-pdf.zip` | Tambah cetakan nota ke PDF melalui browser, susun kandungan untuk cetakan berbilang halaman dan betulkan penutup panel Utilities. |
| `trugate-post-light-lang-style.zip` | Tambah kontras butang modal nota dalam tema cerah dan jarakkan anak panah dropdown bahasa 8 px dari kanan. |
| `trugate-light-chat-icon.zip` | Gunakan garis ikon chat terapung putih dalam tema cerah. |
| `trugate-light-search-esc.zip` | Tambah kontras butang ESC pada Global Search dalam tema cerah. |
| `trugate-light-arcade-buttons.zip` | Tambah kontras butang Unload, Fullscreen dan Running dalam tema cerah. |
| `trugate-arcade-unload-fix.zip` | Pulihkan susun atur pelancar dan label Play selepas Unload. |
| `trugate-five-languages.zip` | Tambah Cina Ringkas, Tamil dan Jepun. Translation Editor menyokong kelima-lima bahasa dan Worker menambah lajur D1 secara automatik. |

`trugate-web-settings-bm-en.zip`, `trugate-translation-editor.zip` dan `trugate-five-languages.zip` menyediakan skema D1 melalui Worker. Deploy perubahan Worker dan aset portal bersama. Senarai ini merekodkan patch yang disediakan, dan status deployment production bergantung pada versi yang diterbitkan.
