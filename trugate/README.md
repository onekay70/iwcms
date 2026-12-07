# Trugate.net

Trugate ialah ruang kerja maya interaktif. Bilik dilukis dengan SVG dan dikendalikan oleh HTML, CSS dan JavaScript. Objek dalam bilik membuka kandungan dan fungsi laman. Cawan kopi membawa pemilik ke **Command Center** melalui Cloudflare Access. Versi 33 menambah penanda deployment untuk Command Center dan mengecualikan emel pemilik daripada pengekodan emel Cloudflare pada halaman tersebut.

## Navigasi bilik

| Objek | Fungsi |
| --- | --- |
| Rak buku dan kotak arkib | Baca post atau tapis mengikut kategori |
| Monitor | Buka desktop maya, aplikasi dan portfolio. Tekan ikon ⏻ pada bezel atau `Esc` untuk kembali ke bilik |
| Papan kekunci | Buka Alatan Web, termasuk pengekod URL dan Penjana CSS |
| Cawan kopi | Buka pintu masuk Command Center |
| Buku nota | Selak buku tetamu dan buka Hubungi |
| Tingkap | Laras bukaan dan teroka pautan |
| Pokok kecil di rak dinding | Buka Koleksi dan Wishlist |
| PC, headphone dan lampu | Laras kipas RGB, audio bilik dan pencahayaan |

Scroll atau cubit untuk zum, dan seret untuk alih pandangan. Klik angka peratus di bawah kanan untuk kembali ke paparan seluruh bilik. **Kaca** membuka tetapan kabus panel.

## Struktur projek

```text
.
├── README.md
├── package.json
├── package-lock.json
├── functions/
│   ├── command-center.js
│   └── api/posts.js
├── migrations/0001_trugate_posts.sql
├── server/
└── trugate/
    ├── index.html
    ├── css/
    ├── js/
    └── README.md
```

`trugate/` ialah direktori aset awam. `functions/command-center.js` memproses `/command-center` di Cloudflare. Kekalkan `functions/` dan `trugate/` pada aras yang sama dalam akar projek. Fail README dalam `trugate/` menerangkan butiran interaksi bilik.

## Pratonton setempat

Dari akar projek, jalankan pelayan statik dan buka [http://localhost:8000](http://localhost:8000).

```bash
python3 -m http.server 8000 --directory trugate
```

Untuk melihat bilik sahaja, buka juga `trugate/index.html` terus dalam pelayar. Pelayan statik digunakan untuk menguji bilik dan pemuatan `content.json`. Ujian log masuk penuh menggunakan domain deployment yang sudah dilindungi Cloudflare Access.

## Persediaan Cloudflare Pages dan Access

### 1. Bina dan deploy projek

Untuk repo yang disambungkan ke Pages, gunakan konfigurasi ini.

| Tetapan | Nilai |
| --- | --- |
| Framework preset | None |
| Root directory | Kosong jika fail di atas berada di akar repo. Jika projek berada dalam subfolder, masukkan laluan ke folder yang mengandungi `functions/`, `package.json` dan `trugate/` |
| Build command | Biarkan kosong jika Pages memasang dependensi secara automatik. Gunakan `npm ci` jika pemasangan automatik dimatikan |
| Build output directory | `trugate` |

Jika projek menggunakan **Direct Upload**, jalankan arahan ini dari akar projek. Gantikan `NAMA_PROJEK_PAGES` dengan nama projek Pages yang sedia ada. Wrangler memerlukan sesi Cloudflare dengan akses kepada projek tersebut.

```bash
npm ci
npx wrangler pages deploy trugate --project-name NAMA_PROJEK_PAGES
```

Muat naik drag-and-drop dalam dashboard hanya sesuai untuk aset statik. Deployment ini memerlukan Git integration atau Wrangler untuk menyertakan Pages Functions.

### 2. Hadkan Command Center kepada pemilik

1. Dalam Cloudflare Zero Trust, aktifkan **One-time PIN** sebagai kaedah log masuk.
2. Cipta atau semak aplikasi Access jenis **Self-hosted** untuk domain sebenar yang digunakan oleh pelawat. Tetapkan laluan kepada `/command-center` supaya bilik di `/` kekal awam.
3. Pilih **One-time PIN** untuk aplikasi itu. Tetapkan polisi **Allow** dengan syarat **Emails** dan masukkan alamat emel pemilik sahaja.
4. Salin nilai **Application Audience (AUD)** aplikasi tersebut dan semak nama pasukan Zero Trust.

### 3. Tetapkan pemboleh ubah Pages

Isi nilai ini dalam tetapan runtime projek Pages untuk **Production**. Jika Preview memerlukan log masuk, sediakan juga aplikasi Access dan nilai yang sepadan dengan domain Preview. Simpan nilai dalam tetapan Pages.

| Pemboleh ubah | Nilai |
| --- | --- |
| `ACCESS_TEAM_DOMAIN` | URL pasukan seperti `https://nama-pasukan.cloudflareaccess.com` tanpa slash di hujung |
| `ACCESS_AUD` | Application Audience bagi aplikasi yang melindungi `/command-center` |
| `CC_OWNER_EMAIL` | Alamat emel pemilik yang sama seperti dalam polisi Access |

### 4. Aktifkan pintu masuk dari cawan kopi

Dalam `trugate/index.html`, cari borang dengan `id="cclogin"` dan ubah `data-access-ready="false"` kepada `data-access-ready="true"`. Deploy semula supaya tetapan runtime dan perubahan HTML digunakan. Pada versi HTTP atau HTTPS, butang pada panel cawan akan membawa pengguna ke `/command-center`. Jika Access sudah berfungsi di produksi, pastikan atribut tersebut kekal `true` apabila menyalin versi baharu.

## Semakan selepas deploy

1. Buka domain utama dalam pelayar persendirian. Pastikan bilik boleh digunakan tanpa log masuk.
2. Klik **cawan kopi**, teruskan ke Cloudflare Access dan log masuk dengan PIN yang dihantar ke emel pemilik. Pastikan Command Center memaparkan emel yang betul.
3. Klik **Log keluar**. Semak bahawa membuka semula laluan peribadi dalam sesi pelayar baharu memerlukan pengesahan sekali lagi. Sesi penyedia identiti yang masih aktif boleh mempengaruhi sama ada Cloudflare meminta PIN baharu dalam pelayar yang sama.
4. Semak `/command-center` daripada pelayar tanpa sesi dan, jika URL `pages.dev` tersedia, semak URL itu juga. Paparan Command Center hanya boleh muncul dengan akses pemilik yang sah. Hos tanpa aplikasi Access yang sepadan boleh memulangkan respons ralat terus daripada Function.

| Simptom | Semakan |
| --- | --- |
| Cawan masih menunjukkan mesej konfigurasi | Semak `data-access-ready="true"` dalam deployment semasa dan gunakan domain HTTP(S) |
| Laluan `/command-center` memberi 404 atau membuka halaman bilik | Semak lokasi `functions/`, akar binaan, kaedah deployment dan log binaan Pages |
| Function memberi 401 | Semak hos dan laluan aplikasi Access, sesi dan nilai `ACCESS_AUD`. Cuba sesi pelayar baharu |
| Function memberi 403 apabila membuka Command Center | Semak padanan emel sesi dengan `CC_OWNER_EMAIL` dan polisi Access |
| Asal permintaan tidak dibenarkan selepas menghantar borang | Pada domain produksi, buka Command Center dalam tab baharu. Dalam **Network**, pilih dokumen **GET /command-center** dan semak `X-Trugate-Build: v33` dan `Referrer-Policy: same-origin`. Jika penanda versi tiada dan halaman masih meminta `command-center.css`, semak commit, branch dan projek Pages untuk deployment **Production**. Jika versi baharu muncul tetapi polisi masih ditukar, semak **Rules → Transform Rules → Modify Response Header** untuk domain dan laluan tersebut. |
| Console menunjukkan `email-decode.min.js` disekat | Semak penanda versi pada dokumen `GET /command-center`. Dari v33, bahagian emel pemilik dikecualikan daripada Email Address Obfuscation pada halaman ini. |
| Function memberi 503 | Semak tiga pemboleh ubah runtime pada persekitaran yang digunakan, termasuk format `ACCESS_TEAM_DOMAIN`, kemudian deploy semula |
| PIN belum diterima | Semak polisi emel, tetapan One-time PIN dan folder spam |

## Pengurusan Post dalam D1

Jika D1 dan Pages sudah disediakan, deploy versi ini dengan konfigurasi sedia ada. Kekalkan `data-access-ready="true"` pada salinan produksi jika log masuk melalui cawan sudah diaktifkan. Buka semula Command Center sebelum mencuba borang import.

Jika naik taraf daripada v30, teruskan menggunakan aplikasi Access dan tiga pemboleh ubah sedia ada. Semua tindakan pemilik menggunakan laluan `/command-center` yang sama. `/api/posts` ialah laluan awam untuk membaca post yang telah diterbitkan.

1. **Buat salinan kandungan lama.** Pada domain dan profil pelayar yang menyimpan draf lama, buka **Penyunting setempat → Tetapan → Eksport content.json**. Simpan juga salinan `content.json` yang pernah diterbitkan, jika ada. Semak fail sebelum import kerana eksport lama menyimpan semua post dalam satu senarai tanpa status draf atau terbit.
2. **Sediakan D1.** Cipta pangkalan data seperti `trugate-room` dalam akaun Cloudflare. Jalankan migrasi dari akar projek selepas log masuk ke Wrangler. Ganti `trugate-room` jika nama pangkalan data berbeza.

   ```bash
   npx wrangler d1 execute trugate-room --remote --file=migrations/0001_trugate_posts.sql
   ```

3. **Sambungkan D1 ke Pages.** Dalam projek Pages, buka **Settings → Bindings → Add → D1 database** dan gunakan `TRUGATE_DB` sebagai nama binding. Pilih pangkalan data tadi untuk **Production**. Jika menguji Preview, gunakan pangkalan data berasingan. Deploy versi ini dan biarkan `POSTS_SOURCE` belum ditetapkan supaya kandungan awam masih datang daripada sumber lama semasa import.
4. **Import dan semak.** Log masuk melalui cawan kopi dan buka **Import post daripada JSON**. Pilihan lalai ialah **Draf**. Fail yang sudah disemak dan hanya mengandungi post awam boleh diimport sebagai **Diterbitkan**. Jika salinan awam dan eksport draf berkongsi ID, import satu versi untuk setiap ID atau sunting versi yang telah diimport dalam Command Center. Import kedua melangkau ID lama yang sudah ada. Tetapan dalam eksport kekal sebagai salinan untuk fasa seterusnya.
5. **Tukar paparan awam ke D1.** Selepas kandungan disemak, set pemboleh ubah teks `POSTS_SOURCE=d1` dalam persekitaran Pages yang sama dan deploy semula. Buka bilik dalam tetingkap persendirian, semak rak dan arkib. Rak memilih post terbaru dan bakinya masuk ke arkib. Jika D1 kosong, rak dan arkib tidak mempunyai post. Mengosongkan `POSTS_SOURCE` dan deploy semula akan menghidupkan kembali sumber lama, termasuk sebarang fail statik yang memang telah diterbitkan.

### Gunakan editor

- **Post baharu → Simpan draf** untuk menyimpan tanpa memasukkan post ke rak dan arkib.
- Klik tajuk draf untuk menyuntingnya, kemudian klik **Terbitkan**. Bagi post yang sudah diterbitkan, **Terbitkan perubahan** mengemas kini versi yang dibaca pelawat.
- Fail import terhad kepada 5 MB. Jumlah draf dan post diterbitkan dalam modul ini terhad kepada 500.
- Apabila sumber D1 aktif, **Penyunting setempat** masih tersedia untuk tetapan screensaver dan eksport salinan post lama. Suntingan post dilakukan dari Command Center. Pilihan pelawat seperti audio dan kesan kaca disimpan dalam pelayar masing-masing.

### Semak aliran terbit

1. Simpan satu draf daripada Command Center. Pastikan tajuknya tidak muncul dalam rak, arkib atau `/api/posts` semasa `POSTS_SOURCE=d1`.
2. Terbitkan post itu dan muat semula bilik sebagai pelawat. Semak post muncul mengikut tarikh dan kategorinya.
3. Jika Command Center memaparkan arahan menyambung D1, semak binding `TRUGATE_DB`. Jika modul gagal memuat selepas binding dibuat, semak migrasi dan deployment persekitaran tersebut.

## Fasa seterusnya

Pindahkan tetapan laman seperti screensaver ke Command Center. Selepas tetapan boleh diurus di sana dan salinan lama telah disemak, pautan Penyunting setempat boleh dikeluarkan daripada footer.

## Rujukan

- [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/get-started/)
- [Konfigurasi binaan Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
- [Plugin Cloudflare Access untuk Pages Functions](https://developers.cloudflare.com/pages/functions/plugins/cloudflare-access/)
- [One-time PIN](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/)
- [Sesi dan log keluar Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/)
- [Binding D1 untuk Pages Functions](https://developers.cloudflare.com/pages/functions/bindings/#d1-databases)
- [Arahan SQL dalam Cloudflare D1](https://developers.cloudflare.com/d1/sql-api/sql-statements/)
