# Trugate.net

Trugate ialah ruang kerja maya interaktif. Bilik dilukis dengan SVG dan dikendalikan oleh HTML, CSS dan JavaScript. Objek dalam bilik membuka kandungan dan fungsi laman. Sejak v30, cawan kopi membawa pemilik ke **Command Center** melalui Cloudflare Access.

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
│   └── command-center.js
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

## Persediaan Cloudflare Pages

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

Muat naik drag-and-drop dalam dashboard hanya sesuai untuk aset statik. Deployment v30 memerlukan Git integration atau Wrangler untuk menyertakan Pages Functions.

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

Dalam `trugate/index.html`, cari borang dengan `id="cclogin"` dan ubah `data-access-ready="false"` kepada `data-access-ready="true"`. Deploy semula supaya tetapan runtime dan perubahan HTML digunakan. Pada versi HTTP atau HTTPS, butang pada panel cawan akan membawa pengguna ke `/command-center`.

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
| Function memberi 403 | Semak padanan emel sesi dengan `CC_OWNER_EMAIL` dan polisi Access |
| Function memberi 503 | Semak tiga pemboleh ubah runtime pada persekitaran yang digunakan, termasuk format `ACCESS_TEAM_DOMAIN`, kemudian deploy semula |
| PIN belum diterima | Semak polisi emel, tetapan One-time PIN dan folder spam |

## Kandungan dan penyuntingan

v30 menyediakan halaman Command Center yang mengesahkan sesi pemilik. Function menyemak token Cloudflare Access dan alamat emel sesi sebelum memaparkan halaman. Respons peribadi menggunakan `Cache-Control: private, no-store`. Simpan kandungan sensitif di luar `trugate/`.

**Penyunting setempat** di footer menyimpan draf dan tetapan dalam pelayar yang sedang digunakan. Dalam tab **Tetapan**, gunakan **Eksport content.json** untuk membuat salinan. Jika fail itu mengandungi kandungan yang sememangnya hendak diterbitkan, letakkannya di `trugate/content.json` dan deploy semula. Draf dan tetapan setempat boleh diutamakan berbanding fail yang diterbitkan. Uji paparan pelawat daripada pelayar persendirian. Buku tetamu, Koleksi dan Wishlist juga menggunakan storan pelayar.

## Fasa seterusnya

Selepas aliran log masuk dan log keluar di domain sebenar disahkan, cadangan modul pertama ialah **Pengurusan Post**. Pemilik boleh buat draf, sunting dan terbit daripada Command Center. Cloudflare D1 menyimpan kandungan dan rak serta arkib hanya memaparkan post yang telah diterbitkan. Fail `content.json` sedia ada boleh digunakan sebagai sumber import awal.

## Rujukan

- [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/get-started/)
- [Konfigurasi binaan Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
- [Plugin Cloudflare Access untuk Pages Functions](https://developers.cloudflare.com/pages/functions/plugins/cloudflare-access/)
- [One-time PIN](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/)
- [Sesi dan log keluar Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/)
