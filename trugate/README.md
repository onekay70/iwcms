# Trugate.net — Bilik SVG

Ekstrak ZIP dan buka `trugate/index.html` dalam pelayar. Projek ini berjalan tanpa pakej tambahan. Untuk menguji melalui HTTP, jalankan `python3 -m http.server 8000` dari folder `trugate`, kemudian buka `http://localhost:8000`.

Bilik ini dilukis sebagai SVG dengan lapisan kayu, cahaya, bayang dan objek berasingan. Susunan rak, lampu, meja, bingkai, tingkap dan kerusi mengikut rujukan bilik malam. Cahaya lampu, wap kopi, kipas PC, lampu aktiviti PC dan ketukan kekunci berubah dalam pelayar.

Meja walnut, ira kayu, anyaman alas, keycap berfaset, kaki monitor dan landskap desktop dilukis dalam SVG. Pantulan lampu, cahaya malam dan bias skrin pada meja mengikut keadaan bilik.

Siling, dinding dan lantai dilukis pada kanvas SVG yang sama supaya sambungannya berterusan pada skrin lebar. Hover atau fokus papan kekunci menyalakan bingkai tingkap, manakala cawan terangkat sedikit seperti kotak arkib.

Scroll pada kedudukan kursor atau cubit pada skrin sentuh untuk zum bilik. Seret bilik untuk alih pandangan. Gunakan butang − dan + di bawah kanan untuk zum dari tengah, atau klik angka peratus untuk muatkan seluruh bilik. **Kaca** membuka pelaras kesan kabus yang disimpan dalam pelayar.

Suis lampu berada pada batang di bawah tudung lampu. Tapaknya kelihatan di belakang kaki meja. Klik monitor untuk melihat desktop Trugate dengan dok terapung, menu aplikasi, carian dan kalendar. Zum memenuhi ruang pelayar dengan skrin dan bezel asal. Klik butang berikon ⏻ di kanan bawah bezel atau tekan `Esc` untuk kembali ke bilik. Skrin dan aplikasi desktop kekal aktif. Pada skrin potret yang sempit, monitor dipaparkan selebar ruang yang ada supaya desktop kekal boleh digunakan. Klik rak untuk memilih buku daripada tulang buku di rak, kotak arkib untuk melihat post lama, bingkai untuk galeri, tingkap untuk pemandangan, atau cawan untuk pratonton Command Center. Klik papan kekunci atau **Alatan Web** untuk alat URL encode/decode. Butang mod di kanan atas beralih antara mod siang, malam dan automatik.

Klik tower PC untuk ubah RPM simulasi dan warna kipas RGB. RPM dan warna disimpan dalam pelayar.

Klik headphone untuk hidupkan audio bilik, laras kelantangan atau uji bunyi boot. Kipas PC berbunyi ketika PC hidup. Bunyi burung pada siang hari, cengkerik pada malam hari, air dan angin dimainkan sekali-sekala. Buka pemandangan tingkap dan gunakan slider untuk mengangkat panel bawah. Tingkap yang terbuka membuatkan bunyi luar lebih kuat dan jelas. Audio dijana dalam pelayar dan memerlukan interaksi untuk mula dimainkan.

Klik tingkap dan pilih **Teroka pautan** untuk buka rujukan atau simpan ke Koleksi. Klik pokok kecil di rak dinding atau **Sudut Peribadi** di footer untuk menambah, menyunting dan membuang item Koleksi dan Wishlist. Kedua-dua senarai disimpan dalam pelayar ini.

Pada paparan rak, pilih **Kategori** untuk tapis buku mengikut tag post. **Arkib** membawa pilihan kategori yang sama. Dalam **Alatan Web**, buka **Penjana CSS** untuk laras gradien, sudut, bucu dan bayang, kemudian salin kod daripada pratonton.

Klik buku nota atas meja untuk zum dan selak buku tetamu. Catatan kekal dalam pelayar semasa. Halaman Hubungi membuka aplikasi emel melalui `hello@trugate.net`. Lima lukisan pada dinding boleh dibuka dalam galeri.

**Penyunting setempat** di footer menyimpan draf dan tetapan dalam pelayar. Ia masih menyokong import dan eksport `content.json`. Untuk menggunakan kandungan terbitan melalui HTTP, letakkan fail tersebut bersebelahan `index.html`. Draf setempat diutamakan. Pintu masuk Command Center menggunakan Cloudflare Access apabila ditetapkan pada deployment. Lihat README di akar projek untuk persediaan.

- `index.html` mengandungi model SVG, permukaan desktop dan struktur panel.
- `css/base.css` mengekalkan gaya ciri asal.
- `css/scene.css` mengandungi gaya, pencahayaan dan animasi bilik.
- `css/desktop.css` menggayakan desktop, bezel dan halaman buku tetamu.
- `js/room.js` mengendalikan kamera, peranti, navigasi dan penyuntingan.
