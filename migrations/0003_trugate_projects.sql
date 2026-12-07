CREATE TABLE IF NOT EXISTS trugate_projects (
 id TEXT PRIMARY KEY NOT NULL,
 title TEXT NOT NULL,
 type TEXT NOT NULL,
 description TEXT NOT NULL,
 detail TEXT NOT NULL,
 stack TEXT NOT NULL,
 demo_url TEXT NOT NULL,
 github_url TEXT NOT NULL,
 room_demo INTEGER NOT NULL DEFAULT 0 CHECK (room_demo IN (0, 1)),
 status TEXT NOT NULL CHECK (status IN ('draft', 'published')),
 revision INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS trugate_projects_status ON trugate_projects (status);

INSERT INTO trugate_projects (id, title, type, description, detail, stack, demo_url, github_url, room_demo, status)
VALUES
 ('seed-1', 'iTrugate', 'Laman interaktif', 'Portfolio peribadi dalam bentuk bilik yang boleh diteroka.', 'Monitor membuka desktop, rak menyimpan post, dan tingkap mengawal suasana luar. Bilik ini juga mempunyai bunyi ambien dan kamera yang boleh dizum.', 'JavaScript, SVG, CSS, Web Audio', '', '', 1, 'published'),
 ('seed-2', 'TAW', 'Permainan', 'Permainan RPG kad dengan pembinaan dek dan pertempuran berperingkat.', 'Mulakan dengan kad permulaan, bina dek dan kemaskan kad melalui naik taraf atau fusion. Pertempuran menyokong mod auto dan kelajuan 2×.', 'Godot 4, GDScript, HTML5', '', '', 0, 'published'),
 ('seed-3', 'Deadly Wars', 'Permainan', 'RPG kad dengan penekanan pada perkembangan hero dan koleksi kad.', 'Kad boleh diurus dalam inventori dan dipilih untuk dek. Perkembangan hero dan sesi summon menjadi sebahagian daripada aliran permainan.', 'Godot 4, GDScript', '', '', 0, 'published'),
 ('seed-4', 'HIDUP+', 'Konsep aplikasi', 'Konsep aplikasi gaya hidup untuk senaman, pemakanan, rehat dan pengurusan stres.', 'Skop reka bentuk meliputi peringatan tabiat, penjejakan aktiviti dan anggaran kalori. Integrasi Apple Health dan Google Health dirancang sebagai sebahagian daripada konsep.', 'Flutter, Android, iOS', '', '', 0, 'published')
ON CONFLICT(id) DO NOTHING;
