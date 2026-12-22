# v68 – Prestasi (performance)

Diukur dengan Chrome trace, CPU diperlahankan 4x (PC lama / telefon).

Punca utama
- Animasi CSS pada elemen SVG berjalan di main thread. Walaupun bilik "diam", pelayar buat style+layout+paint SVG 1880x1176 ~60x sesaat. `animation-play-state: paused` TIDAK menghentikan kos ini; hanya `animation: none` yang berkesan.
- Kolon jam (`second-marker`) ialah animasi yang berjalan tanpa henti -> kini class toggle 1x/saat.
- Peraturan `:has()` pada `#stage` / `#window-model` dsb. memaksa ~2,200 elemen di-restyle setiap frame semasa zum/seret -> diganti kelas `.hit-on` melalui JS (hover/fokus kekal sama).

Fail baru / diubah
- js/perf-governor.js (baru) – pantau FPS masa idle; auto naik tier 1->2->3 hanya jika perlu. `?perf=0` matikan, `?perf=1|2|3` paksa tier.
- css/perf.css (baru)
- css/scene.css, css/desktop.css – 5 peraturan :has() -> kelas
- index.html – 2 baris (link perf.css, script perf-governor.js)
- Animasi juga dimatikan sebenar-benarnya bila panel penuh (buku/galeri/arkib/cc/vista) atau monitor-settled menutup bilik.
