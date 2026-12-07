# Trugate.net — Bilik SVG

Ekstrak ZIP dan buka `trugate/index.html` dalam pelayar. Projek ini berjalan tanpa pakej tambahan. Untuk menguji melalui HTTP, jalankan `python3 -m http.server 8000` dari folder `trugate`, kemudian buka `http://localhost:8000`.

Bilik ini dilukis sebagai SVG dengan lapisan kayu, cahaya, bayang dan objek berasingan. Susunan rak, lampu, meja, bingkai, tingkap dan kerusi mengikut rujukan bilik malam. Cahaya lampu, wap kopi, kipas PC, lampu aktiviti PC dan ketukan kekunci berubah dalam pelayar.

Meja walnut, ira kayu, anyaman alas, keycap berfaset, kaki monitor dan landskap desktop dilukis dalam SVG. Pantulan lampu, cahaya malam dan bias skrin pada meja mengikut keadaan bilik.

Siling, dinding dan lantai dilukis pada kanvas SVG yang sama supaya sambungannya berterusan pada skrin lebar. Hover atau fokus papan kekunci menyalakan bingkai tingkap, manakala cawan terangkat sedikit seperti kotak arkib.

Pada skrin hampir petak atau potret, bilik mula dengan pandangan meja yang lebih dekat. Pilih **Rak**, **Meja** atau **Tingkap** untuk mengalih pandangan, atau **Seluruh bilik** untuk melihat semua sekali.

Suis lampu berada pada batang di bawah tudung lampu. Tapaknya kelihatan di belakang kaki meja. Klik monitor untuk melihat desktop Trugate dengan dok terapung, menu aplikasi, carian dan kalendar. Zum memenuhi ruang pelayar dengan skrin dan bezel asal. Klik butang berikon ⏻ di kanan bawah bezel atau tekan `Esc` untuk kembali ke bilik. Skrin dan aplikasi desktop kekal aktif. Pada skrin potret yang sempit, monitor dipaparkan selebar ruang yang ada supaya desktop kekal boleh digunakan. Klik rak untuk memilih buku daripada tulang buku di rak, kotak arkib untuk melihat post lama, bingkai untuk galeri, tingkap untuk pemandangan, atau cawan untuk pratonton Command Center. Klik papan kekunci atau **Alatan** untuk alat URL encode/decode. Butang mod di kanan atas beralih antara mod siang, malam dan automatik.

Klik buku nota atas meja untuk zum dan selak buku tetamu. Catatan kekal dalam pelayar semasa. Halaman Hubungi membuka aplikasi emel melalui `hello@trugate.net`. Lima lukisan pada dinding boleh dibuka dalam galeri.

**Penyunting setempat** di footer menyimpan draf dan tetapan dalam pelayar. Ia masih menyokong import dan eksport `content.json`. Untuk menggunakan kandungan terbitan melalui HTTP, letakkan fail tersebut bersebelahan `index.html`. Draf setempat diutamakan. Borang Command Center kekal sebagai prototaip UI.

- `index.html` mengandungi model SVG, permukaan desktop dan struktur panel.
- `css/base.css` mengekalkan gaya ciri asal.
- `css/scene.css` mengandungi gaya, pencahayaan dan animasi bilik.
- `css/desktop.css` menggayakan desktop, bezel dan halaman buku tetamu.
- `js/room.js` mengendalikan kamera, peranti, navigasi dan penyuntingan.
