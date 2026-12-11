# iTrugate

[iTrugate](https://i.trugate.net) ialah ruang kerja maya interaktif yang dibina dengan SVG, HTML, CSS dan JavaScript. Klik objek dalam bilik untuk membuka desktop maya, portfolio, rak post, buku tetamu dan alat web. Pemilik mengurus kandungan melalui **Command Center** dengan Cloudflare Access. Panduan ini meliputi konfigurasi dan fungsi sehingga **v49**.

## Teroka bilik

| Objek | Apa yang boleh dibuat |
| --- | --- |
| Monitor | Buka desktop maya, menu aplikasi, carian, kalendar dan **Projects**. Tekan simbol ⏻ pada bezel atau `Esc` untuk kembali ke bilik. |
| Rak buku dan kotak arkib | Pilih post pada tulang buku. Tapis mengikut kategori atau buka arkib untuk post yang lebih lama. |
| Cawan kopi | Buka Command Center dan log masuk melalui Cloudflare Access. |
| Buku nota di atas meja | Buka **Catatan tetamu** untuk membaca atau menghantar catatan. Pautan **Hubungi** di footer membuka halaman alamat emel. |
| Papan kekunci | Buka **Alatan Web**, termasuk pengekod dan penyahkod URL serta Penjana CSS. |
| Tingkap | Laras bukaan untuk mengubah kelantangan bunyi luar. Pilih **Teroka pautan** untuk melihat atau menyimpan rujukan. |
| Pokok kecil atau **Sudut Peribadi** | Urus Koleksi dan Wishlist pada pelayar semasa. |
| Tower PC, headphone dan lampu | Laras RPM serta warna kipas RGB, kawal audio atau uji bunyi boot, dan gunalah suis lampu pada batang di bawah tudung. |
| Bingkai foto | Buka galeri lima foto landskap. |

Scroll atau cubit untuk zum. Seret untuk mengalih pandangan. Butang **−** dan **+** mengezum dari tengah, dan klik angka peratus untuk memuatkan seluruh bilik. **Kaca** membuka pelaras kesan kabus panel. Butang di kanan atas menukar mod siang, malam dan automatik.

Bilik SVG mempunyai lapisan kayu, cahaya dan bayang. Lampu, wap kopi dan kipas PC bergerak atau berubah mengikut keadaan bilik. Audio dijana dalam pelayar dan bermula selepas interaksi. Pada skrin potret sempit, monitor melaras lebar mengikut ruang yang ada.

## Struktur repo

```text
.
├── README.md
├── package.json
├── package-lock.json
├── functions/
│   ├── command-center.js
│   └── api/
│       ├── posts.js
│       └── guestbook.js
├── migrations/
│   ├── 0001_trugate_posts.sql
│   ├── 0002_trugate_site_settings.sql
│   ├── 0003_trugate_projects.sql
│   └── 0004_trugate_guestbook.sql
├── server/
└── trugate/
    ├── index.html
    ├── favicon.ico
    ├── assets/itrugate-boot.png
    ├── css/
    └── js/room.js
```

`trugate/` ialah direktori aset awam. `index.html` memuatkan bilik SVG, struktur desktop dan borang. `base.css` mengandungi gaya asas termasuk skrin boot, `scene.css` menggayakan suasana bilik, dan `desktop.css` menggayakan desktop, bezel dan buku tetamu. `room.js` mengendalikan navigasi, interaksi dan pemuatan kandungan. Pages Functions berada di `functions/` dengan logik aplikasi di `server/`. Simpan kandungan peribadi di luar direktori aset awam.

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

Untuk kemas kini daripada ZIP versi, salin fail mengikut laluan di akar repo, gabungkan suntingan setempat jika ada, kemudian commit dan push ke branch Production. ZIP kemas kini bergantung pada fail repo daripada versi sebelumnya.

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

`/api/posts` menghantar post yang diterbitkan, tetapan screensaver dan projek yang diterbitkan. `/api/guestbook` menerima catatan baharu dan menghantar catatan yang diluluskan. Kedua-duanya menggunakan `Cache-Control: no-store`. Jika respons lama masih dicache, purge URL yang terjejas dan periksa respons baharu dalam **Network**.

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

Fail `trugate/content.json` hanya sesuai untuk kandungan yang memang hendak dijadikan aset awam dalam penggunaan sumber lama. Tetapan screensaver global disimpan secara berasingan melalui **Tetapan Laman**. Catatan tetamu lama dalam storan pelayar kekal setempat sehingga dihantar semula secara sengaja.

## Semakan produksi

1. Buka [iTrugate](https://i.trugate.net) dalam incognito. Semak boot, ikon pelayar dan pembukaan desktop. Ikon boot berpusing dan menyala–malap sehingga desktop muncul. Jika **Reduce Motion** aktif, ikon boot kekal statik.
2. Buka **Command Center** melalui cawan kopi dan sahkan PIN. Dalam **Network**, dokumen GET `/command-center` versi ini memulangkan `X-Trugate-Build: v43`. Klik **Log keluar** dan semak laluan admin memerlukan sesi pemilik apabila dibuka dalam sesi baharu.
3. Simpan post dan projek ujian sebagai draf. Pastikan item belum kelihatan pada rak, arkib atau **Projects**. Terbitkan, muat semula laman awam dan semak paparan. Tarik balik ke draf dan muat semula untuk mengesahkan aliran songsang.
4. Pilih **Jam digital** dengan masa tunggu 5 saat dan semak label MYT. Untuk melihatnya, matikan **Reduce Motion** pada pelayar atau peranti ujian, tunggu boot selesai dan biarkan monitor tanpa interaksi.
5. Dalam incognito, klik buku nota. Semak bahawa **Catatan tetamu** terus dibuka dan **Hubungi** di footer membuka halaman alamat emel. Hantar catatan ujian. Dalam Command Center, buka **Buku Tetamu → Menunggu semakan** dan luluskan catatan. Buka semula buku awam untuk melihat catatan, kemudian semak tindakan **Sembunyikan**.

| Simptom | Semakan |
| --- | --- |
| Cawan masih meminta konfigurasi | Semak `data-access-ready="true"` dan sahkan HTML yang dihantar datang daripada deployment semasa. |
| `/command-center` memulangkan 404 atau laman bilik | Semak akar repo, output `trugate`, lokasi `functions/` dan log deployment Production. |
| 401, 403 atau PIN belum diterima ketika log masuk | Semak destinasi Access, polisi emel, AUD, sesi pelayar dan tetapan One-time PIN. Semak juga folder spam. |
| Borang memaparkan “Asal permintaan tidak dibenarkan” | Semak GET `/command-center` untuk penanda build dan `Referrer-Policy: same-origin`. Pastikan borang dibuka dan dihantar dari host sama, dan semak Response Header Transform jika polisi ditulis semula. |
| Command Center memaparkan ralat konfigurasi atau 503 | Semak nilai runtime, binding `TRUGATE_DB` dan migrasi bagi modul yang gagal. |
| Post, projek atau catatan belum berubah | Semak status dalam Command Center dan muat semula laman. Semak `/api/posts` atau `/api/guestbook` dan rule bypass pada host Production. |
| Ikon atau JavaScript lama masih kelihatan | Semak URL aset yang dirujuk oleh HTML dalam **Network**. Purge URL aset yang masih dicache jika perlu. |

## Tema kaca v47

Kawalan bilik, menu desktop maya, borang dan Command Center menggunakan gaya dalam `trugate/css/studio-glass.css`. Di bilik, buka **Kaca** untuk melaras kekaburan dan kelegapan panel. Pelayar menyimpan pilihan itu untuk lawatan seterusnya. Command Center menggunakan kemasan kaca lalai.

## Sejarah versi

| Versi | Perubahan |
| --- | --- |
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

## Fotografi, tingkap dan buku v48

Lima bingkai memaparkan foto yang sama dalam bilik, paparan galeri dan lakaran kecil. Fail WebP disertakan dalam `trugate/assets/scenery/`. Foto daripada Pexels ditukar kepada WebP dan dipotong mengikut bingkai.

| Bingkai | Foto asal |
| --- | --- |
| Bulan di rabung | [Pexels 1287145](https://www.pexels.com/photo/1287145/) |
| Pesisir tropika | [Pexels 457882](https://www.pexels.com/photo/457882/) |
| Teres hijau | [Pexels 247599](https://www.pexels.com/photo/247599/) |
| Puncak di awan | [Pexels 417173](https://www.pexels.com/photo/417173/) |
| Aurora malam | [Pexels 3408744](https://www.pexels.com/photo/3408744/) |

Foto tertakluk kepada [lesen Pexels](https://www.pexels.com/license/).

Versi v48 menggunakan rakaman [Small waterfall](https://commons.wikimedia.org/wiki/File:Small_waterfall.webm) oleh [Editor](https://www.youtube.com/user/Editor) di bawah [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Petikan dipendekkan, dikecilkan dan digelungkan tanpa audio. Paparan bilik menggunakan potongan animasi WebP, manakala tingkap yang dibesarkan memainkan video. Warna malam diterapkan dalam pelayar. Butang jeda turut menghentikan gerakan ketika kembali ke bilik.

Buku rak memperlihatkan tulang buku semasa ditarik keluar. Buku tetamu diangkat dari meja sebelum kulit dibuka. Tetapan peranti Reduce Motion membuka buku terus dan memulakan tingkap dengan imej pegun.

## Panorama tingkap v49

Tingkap bilik dan pandangan penuh berkongsi animasi lembah pergunungan dengan tasik. Mod Siang dan Malam memilih langit dan pencahayaan yang sepadan. Ikut waktu menggunakan MYT (siang 07:00 hingga sebelum 19:00). Kabus pagi beransur muncul dan surut antara 06:00 dan 10:00 MYT dalam cahaya siang. Cuaca simulasi menyelang-selikan tempoh cerah dengan hujan dan sekali-sekala ribut. Butang jeda membekukan gerakan dan kitaran cuaca. Reduce Motion atau Data Saver memulakan panorama dalam keadaan dijeda.
