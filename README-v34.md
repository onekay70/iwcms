# Trugate v34 · Tetapan Laman

Kemas kini ini menambah tetapan screensaver untuk semua pelawat. Dalam Command Center, buka **Tetapan Laman**, pilih status, jenis dan masa tunggu antara 3 hingga 3600 saat, kemudian tekan **Simpan tetapan**.

## Pasang dalam repo iwcms

1. Ekstrak ZIP di akar repo, pada aras yang mengandungi `functions/`, `server/`, `migrations/` dan `trugate/`. Salin fail mengikut laluan dalam ZIP.
2. Jalankan migrasi pada pangkalan data yang diikat kepada `TRUGATE_DB` di Production. Gantikan nama `iwcms-db` jika binding menggunakan pangkalan data lain.

   ```powershell
   npx wrangler d1 execute iwcms-db --remote --file=migrations/0002_trugate_site_settings.sql
   ```

3. Commit dan push fail daripada ZIP ke branch Production yang digunakan oleh Cloudflare Pages. Dalam Network, dokumen `GET /command-center` versi baharu memulangkan `X-Trugate-Build: v34`.
4. Kekalkan Cache Rule **Bypass cache** untuk `https://iwcms.trugate.net/api/posts`. Selepas deploy, buat **Custom Purge** untuk `https://iwcms.trugate.net/js/room.js` jika domain custom masih memberi fail JavaScript versi lama.

## Sahkan tetapan

1. Dalam **Tetapan Laman**, hidupkan screensaver, pilih **Jam digital** dan tetapkan **5 saat**. Simpan.
2. Buka bilik dalam tetingkap incognito, tunggu PC selesai dihidupkan dan biarkan tanpa interaksi. Jam digital akan muncul pada monitor jika tetapan Reduce Motion tidak aktif. Gerakkan tetikus untuk kembali ke paparan asal.
3. Matikan screensaver dari Command Center, buka semula bilik, dan pastikan ia tidak bermula.
4. Respons `/api/posts` mempunyai medan `settings` yang mengandungi tiga nilai screensaver sahaja. Medan ini bernilai `null` sebelum pemilik menyimpan tetapan kali pertama. Sepanjang tempoh itu, pelawat menggunakan tetapan lama yang sudah ada atau nilai lalai.

Pautan **Penyunting setempat** masih tersedia untuk eksport salinan post dan tetapan lama. Pilihan audio dan kaca kekal mengikut pelayar masing-masing.

[Rujukan arahan Wrangler untuk D1](https://developers.cloudflare.com/d1/wrangler-commands/#d1-execute)
