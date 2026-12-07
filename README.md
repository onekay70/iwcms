# Command Center · Cloudflare Pages

Pratonton bilik boleh dibuka melalui `trugate/index.html`. Untuk sesi sebenar, deploy projek ini melalui Cloudflare Pages dengan Pages Functions diaktifkan.

1. Letakkan direktori ini di akar repo. Dalam Pages, gunakan `trugate` sebagai output direktori. Pasang kebergantungan dengan `npm ci` dalam konfigurasi binaan jika pemasangan automatik dimatikan.
2. Dalam Cloudflare Zero Trust, aktifkan **One-time PIN** sebagai kaedah log masuk. Daftarkan aplikasi Access jenis **Self-hosted** untuk laluan `/command-center` pada domain yang memaparkan Trugate. Tambah polisi **Allow** bagi alamat emel pemilik sahaja.
3. Dalam tetapan Pages, isi `ACCESS_TEAM_DOMAIN` (contoh format `https://nama-pasukan.cloudflareaccess.com`), `ACCESS_AUD` (Application Audience daripada aplikasi Access), dan `CC_OWNER_EMAIL` (alamat pemilik yang dibenarkan). Gunakan nilai berasingan yang sesuai jika mengaktifkan persekitaran pratonton.
4. Ubah `data-access-ready="false"` kepada `data-access-ready="true"` pada borang `cclogin` dalam `trugate/index.html`, kemudian deploy semula.
5. Semak dari tetingkap persendirian. Halaman bilik boleh dibuka terus. Klik cawan dan teruskan ke Cloudflare Access untuk menerima PIN. Selepas sesi disahkan, halaman Command Center menunjukkan emel pemilik dan tindakan untuk log keluar. URL Pages tanpa sesi Access mesti menolak akses ke halaman Command Center.

Fasa ini menyediakan pengesahan sesi dan halaman pemilik. Penyunting setempat menyimpan draf dalam browser. Tiada kandungan peribadi disimpan dalam direktori aset awam. Rujuk [dokumentasi Cloudflare Access untuk Pages](https://developers.cloudflare.com/pages/functions/plugins/cloudflare-access/) dan [tetapan One-time PIN](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/).
