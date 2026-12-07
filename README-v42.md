# iTrugate v42 · Pengurusan Projek

Command Center kini ada tab **Pengurusan Projek**. Isi tajuk, jenis, penerangan, butiran, teknologi dan pautan HTTPS untuk demo atau GitHub. Simpan sebagai draf, terbitkan, atau tarik balik kembali ke draf. Desktop maya memaparkan projek diterbitkan melalui aplikasi **Projects**.

## Pasang

1. Ekstrak ZIP ke akar repo Pages. Gabungkan suntingan tempatan jika ada.
2. Jalankan migrasi pada D1 yang diikat kepada `TRUGATE_DB`. Jika nama pangkalan data Production berbeza, gunakan nama yang ditunjukkan pada binding.

   ```powershell
   npx wrangler d1 execute iwcms-db --remote --file=migrations/0003_trugate_projects.sql
   ```

3. Commit dan push. Buka Command Center, sahkan penanda respons `X-Trugate-Build: v42`, dan pilih **Pengurusan Projek**.
4. Empat projek sedia ada dimasukkan sebagai **Diterbitkan**. Migrasi boleh dijalankan semula tanpa menghidupkan kembali projek yang sudah ditarik balik atau menimpa suntingan.
5. Simpan sebuah draf dan semak ia tidak muncul dalam Projects. Terbitkan projek, muat semula bilik dan buka Projects. Tarik balik ke draf untuk menyembunyikannya semula.

Portfolio menggunakan laluan awam `/api/posts` yang sama, jadi teruskan menggunakan rule bypass cache sedia ada.
