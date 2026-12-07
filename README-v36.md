# iTrugate v36

Kemas kini ini menukar nama pada tab pelayar, bilik, desktop, screensaver dan Command Center kepada iTrugate. Ikon baharu disimpan di `trugate/favicon.ico`. Jam digital terus memaparkan waktu Malaysia.

## Pasang

Ekstrak ZIP ke akar repo Pages yang mengandungi `functions/` dan `trugate/`, kemudian commit dan push. Jika `trugate/index.html` mempunyai suntingan setempat, gabungkan perubahan penjenamaan di dalamnya sebelum commit. Pautan masuk dari cawan sudah didayakan untuk deployment ini. Gunakan Pages project dan binding D1 sedia ada.

## Tukar domain ke i.trugate.net

1. Dalam projek Cloudflare Pages sedia ada, buka **Custom domains** dan tambah `i.trugate.net`.
2. Dalam aplikasi Cloudflare Access sedia ada, tambah destinasi `i.trugate.net/command-center` pada aplikasi yang menggunakan tetapan `ACCESS_AUD` semasa. Kekalkan polisi akses pemilik bagi laluan itu.
3. Tambah `i.trugate.net` pada Cache Rule **Bypass cache** yang meliputi laluan `/api/posts`. Semak paparan post awam, tetapan screensaver dan log masuk pada domain baharu.
4. Jika perlu, selepas semua semakan lulus, buat pengalihan dari domain lama ke domain baharu.

- [Cloudflare Pages Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Cloudflare Access untuk aplikasi self-hosted](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/)
