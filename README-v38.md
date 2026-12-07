# iTrugate v38

Skrin boot menggunakan nama iTrugate. Command Center menambah tindakan **Tarik balik ke draf** untuk post yang telah diterbitkan. Tindakan ini menukar status post sambil mengekalkan tajuk, kandungan dan maklumat lain yang sudah disimpan.

## Pasang dan uji

1. Salin fail kemas kini ke akar repo Pages. Gabungkan perubahan dengan suntingan setempat jika ada. Commit dan push mengikut aliran deployment sedia ada.
2. Buka bilik dan uji skrin boot. Buka pula Command Center dan pilih satu post yang sudah diterbitkan. Buka **Tarik balik ke draf**, kemudian tekan **Sahkan tarik balik**.
3. Selepas disahkan, post berstatus **Draf**. Muat semula laman awam dan semak rak, arkib atau `/api/posts`. Fungsi **Terbitkan** boleh digunakan untuk memaparkan post itu semula.
4. Kekalkan rule bypass cache sedia ada untuk `/api/posts` di `i.trugate.net`. Pulangan GET untuk Command Center menunjukkan `X-Trugate-Build: v38`.

Kemas kini menggunakan jadual dan status D1 sedia ada. Pautan **Penyunting setempat** masih tersedia untuk eksport kandungan lama.
