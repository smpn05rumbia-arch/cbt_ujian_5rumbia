/* =========================================================================
   MODUL AJAR & PROMPT AI (menu guru). Dimuat hanya saat menunya dibuka.
   Data: aset/modul-kurikulum.js (451 materi) dan aset/modul-isi.js (isi lengkap per materi).
   ========================================================================= */
(function () {
    "use strict";
    const K = window.MODUL_KURIKULUM, ISI = window.MODUL_ISI || {};
    const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
    const polos = h => { const d = document.createElement("div"); d.innerHTML = h; return d.textContent.trim(); };
    const jepit = (n, a, b, x) => { n = Math.round(Number(String(n).replace(",", "."))); return Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : x; };

    /* ---------- profil singkat tiap mapel, dipakai untuk materi yang isinya belum lengkap ---------- */
    const PM = {
        pjok: ["pemanasan dan permainan kecil", "lapangan sekolah dibagi beberapa pos", "unjuk kerja dan kartu tugas gerak", "bola atau alat modifikasi, cone, kapur, peluit", "keterampilan gerak"],
        matematika: ["masalah sehari-hari yang memuat angka", "kelas berkelompok dengan alat peraga sederhana", "penyelesaian masalah lengkap dengan langkah dan alasan", "benda konkret, kertas berpetak, penggaris", "pemecahan masalah"],
        ipa: ["gejala alam atau percobaan sederhana", "kelas, halaman sekolah, atau laboratorium", "laporan percobaan dengan data dan simpulan", "alat dan bahan percobaan sederhana, tabel pengamatan", "penyelidikan"],
        ips: ["peta, foto, atau peristiwa di sekitar", "kelas dan lingkungan sekitar sekolah", "laporan hasil telaah sumber", "peta, artikel, data kependudukan atau pasar", "telaah sumber"],
        bindo: ["teks yang dekat dengan kehidupan murid", "kelas dengan sudut baca", "teks lisan atau tulis karya murid", "teks bacaan, kartu kalimat, lembar suntingan", "membaca dan menulis"],
        binggris: ["dialog atau teks pendek yang kontekstual", "kelas berpasangan dan berkelompok", "dialog atau teks pendek berbahasa Inggris", "kartu gambar, teks pendek, daftar kosakata", "komunikasi"],
        pancasila: ["peristiwa nyata di sekolah atau desa", "kelas diskusi yang menghargai perbedaan", "kesepakatan atau rencana aksi", "berita, gambar peristiwa, lembar kasus", "musyawarah dan sikap"],
        informatika: ["masalah yang bisa diselesaikan dengan langkah teratur", "ruang komputer, atau kelas tanpa komputer", "algoritma, olahan data, atau produk digital", "komputer atau HP bila ada, kartu langkah", "berpikir komputasional"],
        seni: ["karya atau pertunjukan daerah", "kelas atau ruang terbuka", "karya atau penampilan disertai penjelasan", "alat gambar, bahan bekas, atau alat musik sederhana", "berkarya"],
        kka: ["contoh penggunaan teknologi di sekitar murid", "ruang komputer, atau kelas tanpa komputer", "rancangan program atau telaah penggunaan AI", "komputer atau HP bila ada, kartu alur", "merancang solusi"],
        makassar: ["percakapan, cerita, atau ungkapan berbahasa Makassar", "kelas, dengan penutur di lingkungan sekitar", "tuturan atau teks berbahasa Makassar", "teks, rekaman suara, kartu kosakata", "berbahasa daerah"],
        pai: ["kisah atau peristiwa yang dekat dengan kehidupan murid", "kelas, musala, atau masjid terdekat", "praktik ibadah, bacaan, atau rencana pembiasaan", "Al-Qur'an, buku teks, lembar pembiasaan", "pemahaman dan pembiasaan"]
    };
    const DIMENSI = ["Keimanan dan ketakwaan", "Kewargaan", "Penalaran kritis", "Kreativitas", "Kolaborasi", "Kemandirian", "Kesehatan", "Komunikasi"];

    function isiUmum(key, m) {
        const p = PM[key], j = "<strong>" + esc(m[1]) + "</strong>", f = esc(m[3]);
        return {
            umum: true, cp: null,
            tujuan: ["menjelaskan konsep utama " + j + " dengan bahasa sendiri dan memberi contoh dari lingkungan sekitar", esc(tpTeks(m)), "menyajikan " + p[2] + " dan memperbaikinya berdasarkan umpan balik"],
            prasyarat: "Isi pengetahuan atau keterampilan yang sudah harus dikuasai murid.", kesiapan: ["Kesiapan murid dipetakan melalui tanya jawab atau 3 sampai 5 soal singkat pada pertemuan pertama."],
            karakter: ["Materi menekankan " + p[4] + ", dengan fokus pada " + f + "."], dimensi: [["Penalaran kritis", "memberi alasan dan bukti untuk pendapatnya"], ["Kolaborasi", "membagi tugas dan membantu kawan sekelompok"]],
            pemantik: ["Di mana kamu menemukan " + esc(m[1]) + " dalam kehidupan sehari-hari?"],
            kerangka: [["Praktik pedagogis", "Murid mengamati masalah nyata, bekerja dalam kelompok, lalu menyajikan hasil"], ["Lingkungan pembelajaran", p[1]], ["Kemitraan pembelajaran", "Tutor sebaya, dan orang tua atau warga yang relevan dengan materi"], ["Pemanfaatan digital", "Sesuai sarana. Kuis akhir dikerjakan di MAPPATABE'"]],
            lintas: [], alat: p[3].charAt(0).toUpperCase() + p[3].slice(1) + ".",
            awal: ["Doa, presensi, dan menanyakan kabar murid (berkesadaran). Guru menyampaikan tujuan dan pertanyaan pemantik, lalu memeriksa pengetahuan awal.", "Doa, presensi, dan mengulas hasil pertemuan sebelumnya melalui tanya jawab singkat. Guru menyampaikan tujuan hari ini (berkesadaran)."],
            refleksi: ["Murid menuliskan satu hal yang dipahami dan satu hal yang masih membingungkan (bermakna).", "Kelompok menilai cara kerjanya dan menyebutkan perbaikan. Murid mengisi refleksi 3-2-1."],
            tutup: ["Simpulan oleh murid, tugas tindak lanjut, dan doa.", "Simpulan, penghargaan atas usaha murid, doa, dan informasi kuis di MAPPATABE'."],
            kegiatan: [
                { f: "Memahami", m: 15, p: 1, tp: 1, t: "Murid mengamati " + p[0] + " yang berkaitan dengan " + j + ", lalu menyusun pertanyaan." },
                { f: "Memahami", m: 15, p: 1, tp: 1, t: "Guru dan murid membahas konsep utama. Murid menjelaskannya kembali dengan contoh sendiri." },
                { f: "Mengaplikasi", m: 25, p: 1, tp: 2, t: "Kelompok mengerjakan LKPD: menerapkan " + j + " dengan fokus " + f + "." },
                { f: "Mengaplikasi", m: 15, p: 3, tp: 2, t: "Latihan bertingkat sesuai kesiapan murid, dengan pendampingan guru dan tutor sebaya." },
                { f: "Memahami", m: 10, p: 4, tp: 1, t: "Guru meluruskan kesalahan yang muncul dan memberi satu contoh baru." },
                { f: "Mengaplikasi", m: 20, p: 2, tp: 3, t: "Kelompok menyusun " + p[2] + "." },
                { f: "Mengaplikasi", m: 20, p: 2, tp: 3, t: "Kelompok menyajikan hasil. Kawan memberi dua pujian dan satu saran (menggembirakan)." },
                { f: "Mengaplikasi", m: 15, p: 5, tp: 3, t: "Kelompok memperbaiki hasil kerjanya berdasarkan saran." },
                { f: "Mengaplikasi", m: 25, p: 6, tp: 2, t: "Murid menerapkan materi pada masalah baru dari lingkungan sekitar." },
                { f: "Mengaplikasi", m: 25, p: 7, tp: 2, t: "Remedial dan pengayaan sesuai hasil asesmen." }],
            dif: [["Perlu bimbingan", "Contoh lebih konkret", "Langkah dipecah, didampingi guru", "Tugas dengan bantuan"], ["Sesuai tujuan", "Materi sesuai tujuan", "Bekerja dalam kelompok", "Tugas utama"], ["Mahir", "Masalah yang lebih menantang", "Bekerja mandiri atau menjadi tutor sebaya", "Tugas pengembangan"]],
            hambatan: [], aman: [], asesmen: [["Awal", "Tanya jawab atau 3 sampai 5 soal singkat", "Memetakan kesiapan murid"], ["Proses", "Pengamatan dan catatan guru", "Memberi umpan balik"], ["Akhir", "Penilaian hasil kerja dan kuis MAPPATABE'", "Menilai ketercapaian tujuan"]],
            rubrik: [["Pemahaman (TP1)", "Belum dapat menjelaskan", "Menjelaskan sebagian", "Menjelaskan dengan benar", "Menjelaskan dan memberi contoh baru"], ["Penerapan (TP2)", "Perlu dibimbing di setiap langkah", "Benar di sebagian langkah", "Benar secara mandiri", "Benar dan dapat membantu kawan"], ["Penyajian (TP3)", "Belum selesai", "Selesai, belum runtut", "Runtut dan jelas", "Runtut, jelas, dan disertai bukti"], ["Kerja sama", "Belum terlibat", "Terlibat jika diminta", "Aktif membantu", "Mengatur dan mengajak kawan"]],
            remedial: [["TP1", "Penjelasan ulang dengan contoh konkret", "3 pertanyaan lisan"], ["TP2", "Latihan bersama tutor sebaya", "1 tugas serupa"], ["TP3", "Memperbaiki hasil kerja dengan panduan", "Hasil perbaikan"]],
            pengayaan: "Murid menyelesaikan masalah baru dan menjelaskan caranya kepada kawan.",
            bacaan: "", lkpd: "<h4>Kegiatan 1. Mengamati (TP1)</h4><p>Yang saya ketahui: ........................................</p><p>Yang ingin saya ketahui: ........................................</p><h4>Kegiatan 2. Menerapkan (TP2)</h4><table><tr><th>Langkah</th><th>Hasil</th><th>Alasan</th></tr><tr><td>1.</td><td></td><td></td></tr><tr><td>2.</td><td></td><td></td></tr><tr><td>3.</td><td></td><td></td></tr></table><h4>Kegiatan 3. Menyajikan (TP3)</h4><p>Simpulan kelompok kami: ........................................</p>"
        };
    }

    /* ---------- pembagian waktu: jumlah pertemuan dan jam bebas, total menit selalu pas ---------- */
    function jadwal(isi, n, T) {
        const r5 = x => Math.round(x / 5) * 5, awal = Math.min(15, Math.max(5, r5(T * 0.14))), ref = Math.min(15, Math.max(5, r5(T * 0.12))), tutup = 5, inti = T - awal - ref - tutup, total = inti * n;
        const urut = isi.kegiatan.map((k, i) => ({ k, i })).sort((a, b) => a.k.p - b.k.p || a.i - b.i), pilih = [];
        let jml = 0;
        for (const x of urut) { if (pilih.length && jml + x.k.m * 0.7 > total && pilih.length >= n) break; pilih.push(x); jml += x.k.m; }
        pilih.sort((a, b) => a.i - b.i);
        let mulai = 0; const skala = total / jml, rent = pilih.map(x => { const a = mulai, b = a + x.k.m * skala; mulai = b; return { k: x.k, a, b }; });
        const hari = Array.from({ length: n }, () => []);
        rent.forEach(x => hari[Math.min(n - 1, Math.floor((x.a + x.b) / 2 / inti))].push({ k: x.k, m: x.b - x.a }));
        hari.forEach((h, i) => { if (!h.length) { const tengah = (i + 0.5) * inti, x = rent.find(z => z.a <= tengah && z.b >= tengah) || rent[rent.length - 1]; h.push({ k: x.k, m: inti, lanjut: hari.slice(0, i).some(q => q.some(z => z.k === x.k)) }); } });
        const pertemuan = hari.map((h, i) => {
            const s = h.reduce((a, x) => a + x.m, 0);
            h.forEach(x => { x.menit = Math.max(5, r5(x.m * inti / s)); });
            let beda = inti - h.reduce((a, x) => a + x.menit, 0), jaga = 0;
            while (beda && jaga++ < 200) { const t = h.reduce((a, x) => (x.menit > a.menit ? x : a), h[0]), d = beda > 0 ? Math.min(5, beda) : -Math.min(5, -beda); if (t.menit + d < 1) break; t.menit += d; beda -= d; }
            return { no: i + 1, awal, ref, tutup, inti: h, tp: [...new Set(h.map(x => x.k.tp))].sort() };
        });
        const tpAda = new Set(pertemuan.flatMap(p => p.tp));
        return { pertemuan, kurang: isi.tujuan.map((_, i) => i + 1).filter(x => !tpAda.has(x)) };
    }

    /* ---------- gambar ---------- */
    const GBR = {
        operan() {
            const c = "#1d4ed8", h = "#0f172a", l = "#94a3b8", org = (x, g, w, ax, ay, bx, by) => `<g fill="none" stroke="${w}" stroke-width="2.5" stroke-linecap="round"><circle cx="${x}" cy="${g - 78}" r="10"/><path d="M${x} ${g - 68}V${g - 32}L${x - 12} ${g}M${x} ${g - 32}L${x + 12} ${g}M${x} ${g - 60}L${x + ax} ${g - ay}M${x} ${g - 60}L${x + bx} ${g - by}"/></g>`;
            const pjg = (x, y, a) => `<path d="M${x} ${y}l-11 -5l2 ${a}z" fill="${c}"/>`, tx = (y, a, b, d) => `<text x="10" y="${y - 66}" font-size="14" font-weight="700" fill="${h}">${a}</text><text x="10" y="${y - 46}" font-size="12" fill="#475569">${b}</text><text x="10" y="${y - 28}" font-size="12" fill="#475569">${d}</text>`;
            const t = g => `<path d="M210 ${g}H660" stroke="#cbd5e1"/>`, a = 110, b = 270, d = 446;
            return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 480" width="680" height="480" font-family="Arial, sans-serif"><rect width="680" height="480" fill="#fff"/>${t(a)}${org(235, a, h, 24, 56, 22, 50)}${org(635, a, h, -24, 58, -22, 50)}<circle cx="265" cy="${a - 54}" r="7" fill="${c}"/><path d="M277 ${a - 54}H598" stroke="${c}" stroke-width="2"/><path d="M604 ${a - 54}l-11 -5v10z" fill="${c}"/>${tx(a, "Chest pass", "Jalur ke kawan terbuka", "Bola lurus ke arah dada")}${t(b)}${org(235, b, h, 24, 54, 22, 46)}${org(395, b, l, -14, 108, 14, 108)}${org(635, b, h, -26, 46, -24, 38)}<circle cx="265" cy="${b - 50}" r="7" fill="${c}"/><path d="M276 ${b - 47}L487 ${b - 5}L596 ${b - 41}" fill="none" stroke="${c}" stroke-width="2"/><path d="M602 ${b - 43}l-12 -1l3 9z" fill="${c}"/>${tx(b, "Bounce pass", "Tangan lawan terangkat", "Bola lewat bawah")}<text x="487" y="${b + 17}" font-size="12" fill="#475569" text-anchor="middle">pantul di dua pertiga jarak</text>${t(d)}${org(235, d, h, 4, 98, 14, 98)}${org(430, d, l, -18, 38, 18, 38)}${org(635, d, h, -18, 92, -8, 94)}<circle cx="247" cy="${d - 106}" r="7" fill="${c}"/><path d="M258 ${d - 111}Q435 ${d - 158} 602 ${d - 100}" fill="none" stroke="${c}" stroke-width="2"/><path d="M609 ${d - 97}l-9 -8l-4 9z" fill="${c}"/>${tx(d, "Overhead pass", "Lawan rendah, kawan jauh", "Bola lewat atas")}<text x="660" y="470" font-size="12" fill="#475569" text-anchor="end">Orang berwarna pudar adalah lawan</text></svg>`;
        },
        pos4() {
            const c = "#1d4ed8", h = "#0f172a", g = "#64748b", kot = (x, y, a, b) => `<rect x="${x}" y="${y}" width="310" height="130" rx="8" fill="none" stroke="${g}"/><text x="${x + 14}" y="${y + 24}" font-size="14" font-weight="700" fill="${h}">${a}</text><text x="${x + 14}" y="${y + 43}" font-size="12" fill="#475569">${b}</text>`;
            const m = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="${h}"/>`, j = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="${h}" stroke-width="2"/>`, p = (d, k) => `<path d="${d}" fill="none" stroke="${k || c}" stroke-width="2"/>`, u = (d, k) => `<path d="${d}" fill="${k || c}"/>`;
            return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 340" width="680" height="340" font-family="Arial, sans-serif"><rect width="680" height="340" fill="#fff"/>${kot(10, 10, "Pos 1: Chest pass", "Kenai sasaran di dinding, 3 meter")}${m(50, 100)}<rect x="260" y="76" width="9" height="48" fill="${g}"/>${p("M64 100H248")}${u("M256 100l-11 -5v10z")}${kot(360, 10, "Pos 2: Bounce pass", "Lewati satu penjaga diam")}${m(400, 92)}${j(480, 92)}${m(610, 92)}${p("M412 99L545 127L597 101")}${u("M602 98l-12 0l4 9z")}${kot(10, 180, "Pos 4: Pengamat", "Isi lembar cek untuk satu kawan")}${m(50, 270)}${m(80, 270)}<rect x="110" y="248" width="32" height="42" rx="3" fill="none" stroke="${g}"/><path d="M116 260h20M116 269h20M116 278h12" stroke="${g}"/>${kot(360, 180, "Pos 3: Overhead pass", "Lewati penjaga yang tangannya di bawah")}${m(400, 288)}${j(505, 288)}${m(610, 288)}${p("M406 276Q505 228 600 273")}${u("M607 277l-8 -9l-5 9z")}${p("M324 75H346", g)}${u("M354 75l-11 -5v10z", g)}${p("M515 144V166", g)}${u("M515 174l-5 -11h10z", g)}${p("M356 245H334", g)}${u("M326 245l11 -5v10z", g)}${p("M165 176V154", g)}${u("M165 146l-5 11h10z", g)}<circle cx="18" cy="327" r="7" fill="${h}"/><text x="32" y="331" font-size="12" fill="#475569">murid</text><circle cx="92" cy="327" r="7" fill="none" stroke="${h}" stroke-width="2"/><text x="106" y="331" font-size="12" fill="#475569">penjaga</text>${p("M172 327H198")}${u("M206 327l-11 -5v10z")}<text x="214" y="331" font-size="12" fill="#475569">arah bola</text></svg>`;
        }
    };

    /* ---------- susunan modul ---------- */
    const tabel = (kep, baris) => `<table>${kep ? `<tr>${kep.map(k => `<th>${k}</th>`).join("")}</tr>` : ""}${baris.map(b => `<tr>${b.map(s => `<td>${s}</td>`).join("")}</tr>`).join("")}</table>`;
    const daftar = (a, t) => a.length ? `<${t || "ul"}>${a.map(x => `<li>${x}</li>`).join("")}</${t || "ul"}>` : "";
    const ambil = (a, i, n) => (n > 1 && i < n - 1 ? a[0] : a[a.length - 1]);

    function modul(d) {
        const s = d.isi, w = d.jad, n = d.pertemuan;
        const titik = v => esc(v) || "................................";
        return `<h1>MODUL AJAR ${esc(d.mapel.s.toUpperCase())}</h1><p class="tengah"><strong>${esc(d.materi[1])}</strong></p>` +
            tabel(null, [["Satuan pendidikan", titik(d.sekolah)], ["Penyusun", titik(d.guru)], ["Mata pelajaran", esc(d.mapel.n)], ["Fase, kelas, semester", `Fase D, kelas ${d.romawi}, ${d.semester.toLowerCase()}`], ["Tahun pelajaran", titik(d.tahun)], ["Alokasi waktu", `${n} pertemuan, masing-masing ${d.jp} x ${d.menit} menit`], ["Jumlah murid", d.siswa + " orang"]]) +
            `<h2>1. Identifikasi</h2><h3>Kesiapan murid</h3>${daftar(s.kesiapan)}<p><strong>Prasyarat:</strong> ${s.prasyarat}</p><h3>Karakteristik materi</h3>${daftar(s.karakter)}<h3>Dimensi profil lulusan</h3>${tabel(["Dimensi", "Terlihat ketika murid"], s.dimensi)}` +
            `<h2>2. Desain pembelajaran</h2><h3>Capaian pembelajaran</h3>${daftar(s.cp.map(c => `<strong>${esc(c[0])}:</strong> ${c[1]}`))}<h3>Tujuan pembelajaran</h3>${tabel(["Kode", "Setelah pembelajaran, murid mampu"], s.tujuan.map((t, i) => ["TP" + (i + 1), t]))}<h3>Pertanyaan pemantik</h3>${daftar(s.pemantik, "ol")}<h3>Kerangka pembelajaran</h3>${tabel(["Komponen", "Rencana"], s.kerangka)}${s.lintas.length ? `<h3>Kaitan dengan mapel lain</h3>${daftar(s.lintas)}` : ""}<h3>Alat dan bahan</h3><p>${s.alat}</p>` +
            `<h2>3. Pengalaman belajar</h2><p>Kata di dalam kurung menunjukkan prinsip yang menonjol: berkesadaran, bermakna, atau menggembirakan.</p>` +
            w.pertemuan.map((p, i) => {
                const denah = p.inti.some(x => x.k.denah && !x.lanjut) && s.denah;
                return `<h3>Pertemuan ${p.no} (${p.tp.map(t => "TP" + t).join(", ")})</h3>` + tabel(["Tahap", "Menit", "Kegiatan"], [["Awal", p.awal, i === 0 ? s.awal[0] : s.awal[s.awal.length - 1]]].concat(
                    p.inti.map(x => [x.k.f, x.menit, (x.lanjut ? "<strong>Lanjutan.</strong> " : "") + x.k.t.replace("{pos}", Math.max(1, Math.floor((x.menit - 2) / (x.k.pos || 1))))]),
                    [["Merefleksi", p.ref, ambil(s.refleksi, i, n)], ["Penutup", p.tutup, i === n - 1 ? s.tutup[s.tutup.length - 1] : s.tutup[0]]])) + (denah ? `<div class="gbr">${GBR[s.denah]()}</div>` : "");
            }).join("") +
            `<h3>Penyesuaian untuk kebutuhan yang berbeda</h3>${tabel(["Kesiapan murid", "Konten", "Proses", "Produk"], s.dif)}${s.hambatan.length ? tabel(["Hambatan yang sering muncul", "Yang dilakukan guru"], s.hambatan) : ""}${s.aman.length ? `<h3>Keselamatan</h3>${daftar(s.aman)}` : ""}` +
            `<h2>4. Asesmen</h2>${tabel(["Waktu", "Teknik", "Dipakai untuk"], s.asesmen)}<h3>Rubrik</h3>${tabel(["Kriteria", "1: Perlu bimbingan", "2: Berkembang", "3: Cakap", "4: Mahir"], s.rubrik)}<p>Nilai = jumlah skor dibagi ${s.rubrik.length * 4}, lalu dikalikan 100.</p><h3>Ketercapaian dan tindak lanjut</h3>${tabel(["Nilai", "Arti", "Tindak lanjut"], INTERVAL)}<p>Batas nilai ini contoh. Sesuaikan dengan kesepakatan sekolah.</p><h3>Remedial dan pengayaan</h3>${tabel(["Tujuan yang belum tercapai", "Kegiatan", "Dinilai ulang dengan"], s.remedial)}<p><strong>Pengayaan:</strong> ${s.pengayaan}</p>` +
            `<h3>Refleksi guru</h3>${daftar(["Apakah semua murid mendapat kesempatan belajar yang cukup?", "Bagian mana yang waktunya kurang atau berlebih?", "Siapa yang perlu didampingi pada pertemuan berikutnya?"], "ol")}<h3>Jurnal mengajar</h3>${tabel(["Tanggal", "Pertemuan", "Hadir", "Tercapai", "Kendala dan tindak lanjut"], w.pertemuan.map(p => ["", p.no, "", "", ""]))}` +
            `<table class="ttd"><tr><td>Mengetahui,<br>Kepala Sekolah<br><br><br><br><strong>${titik(d.kepsek)}</strong><br>NIP ${titik(d.nipKepsek)}</td><td>${titik(d.tempat)}<br>Guru ${esc(d.mapel.s)}<br><br><br><br><strong>${titik(d.guru)}</strong><br>NIP ${titik(d.nip)}</td></tr></table>` +
            `<h2>Lampiran 1. Bahan bacaan murid</h2>${s.bacaan ? s.bacaan.replace("{gambar}", s.gambar ? `<div class="gbr">${GBR[s.gambar]()}</div>` : "") : "<p>Belum tersedia untuk materi ini. Susun dengan bantuan AI, lalu tempel di sini setelah diperiksa.</p>"}` +
            `<h2>Lampiran 2. LKPD</h2><p>Nama atau kelompok: ........................................ Kelas: ............</p>${s.lkpd}<h4>Refleksi 3-2-1</h4>${daftar(["3 hal yang saya pelajari: ........................................", "2 hal yang membantu saya belajar: ........................................", "1 hal yang akan saya perbaiki: ........................................"])}`;
    }

    /* ---------- prompt AI ---------- */
    const FORMAT = {
        PG: ["PILIHAN GANDA", "1. Teks soal …\nA. …\nB. …\nC. …\nD. …\nKunci: B\n{info}\nPembahasan: alasan singkat"],
        PGK: ["PILIHAN GANDA KOMPLEKS", "11. Teks soal …{pgk}\nA. …\nB. …\nC. …\nD. …\nKunci: A, C\n{info}\nPembahasan: …"],
        BS: ["BENAR ATAU SALAH", "14. Satu pernyataan utuh dalam satu baris.\nKunci: Salah\n{info}\nPembahasan: …"],
        JODOH: ["MENJODOHKAN", ""],
        ISIAN: ["ISIAN SINGKAT", "18. Pertanyaan dengan satu jawaban pasti (angka atau 1 sampai 3 kata).\nKunci: jawaban | tulisan lain yang juga benar\n{info}\nPembahasan: …"],
        ESSAY: ["URAIAN", "20. Pertanyaan yang meminta alasan, bukti, atau cara kerja.\nKunci: pedoman penskoran dalam satu baris, rinci per skor\nSkor: 4\n{info}\nPembahasan: …"]
    };
    const JENIS = Object.keys(FORMAT), TINGKAT = ["mudah", "sedang", "sulit"], UNSUR = ["literasi", "numerasi", "materi"];
    const RASIO_LV = [["40:40:20", "Lebih mudah"], ["30:40:30", "Seimbang"], ["20:40:40", "Lebih menantang"]];
    const RASIO_UN = [["50:50:0", "Literasi dan numerasi seimbang"], ["70:30:0", "Lebih banyak literasi"], ["30:70:0", "Lebih banyak numerasi"], ["40:30:30", "Campuran dengan soal materi biasa"], ["60:10:30", "Cocok untuk mapel bahasa"]];
    const UJIAN = ["Sumatif lingkup materi", "Sumatif tengah semester", "Sumatif akhir semester", "Formatif", "Remedial"];
    const infoBaris = r => `TP${r.tp}; ${r.un}; ${r.lv}; konteks personal`;
    const contohJodoh = (a, b, kisi) => `| No. | Pernyataan | Pilihan |\n| --- | --- | --- |\n${Array.from({ length: Math.min(3, b - a + 1) }, (_, i) => `| ${a + i} | pernyataan | ${"ABC"[i]}. jawaban |`).join("\n")}\n| | | ${"ABCD"[Math.min(3, b - a + 1)]}. pengecoh |\nKunci: ${a}. B${b > a ? `, ${a + 1}. A` : ""}\n${kisi.slice(a - 1, Math.min(b, a + 1)).map(r => `Info ${r.no}: ${infoBaris(r)}`).join("\n")}\n(satu tabel untuk semua nomor, satu baris Info untuk setiap nomor, urutan pilihan diacak, paling banyak 9 pilihan termasuk 1 pengecoh)`;
    function bagi(n, bobot) { const s = bobot.reduce((a, b) => a + b, 0), r = bobot.map(b => Math.floor(n * b / s)); let k = n - r.reduce((a, b) => a + b, 0); for (let i = 0; k > 0; i = (i + 1) % r.length) if (bobot[i]) { r[i]++; k--; } return r; }

    const jumlahSoal = o => JENIS.reduce((a, k) => a + o[k], 0);
    /* Samakan jumlah per tingkat dan per unsur dengan jumlah soal. Angka yang diketik sendiri dibiarkan sampai jumlah soal berubah. */
    function rapikanSoal(o) {
        const N = jumlahSoal(o);
        [["lv", RASIO_LV], ["un", RASIO_UN]].forEach(([x, R]) => {
            const kini = [0, 1, 2].map(i => jepit(o[x + i], 0, 208, 0)), preset = R.some(r => r[0] === o[x]);
            if (!preset) o[x] = "sendiri";
            const isi = preset ? bagi(N, o[x].split(":").map(Number)) : o.nS !== N && kini.some(Boolean) ? bagi(N, kini) : kini;
            isi.forEach((v, i) => { o[x + i] = v; });
        });
        o.nS = N;
        if (!["tidak", "rata", "nomor"].includes(o.gbr)) o.gbr = "tidak";
        o.gJml = jepit(o.gJml, 1, 40, 3); o.gNo = String(o.gNo || "").slice(0, 200);
        if (!["pendek", "sedang", "panjang"].includes(o.bacaan)) o.bacaan = "sedang";
        if (!UJIAN.includes(o.uji)) o.uji = UJIAN[0];
        if (!o.materi || typeof o.materi !== "object" || Array.isArray(o.materi)) o.materi = {};
    }
    /* Draf indikator. Guru bisa mengubahnya, sendiri atau dengan bantuan AI. */
    const sidik = (r, t) => [r.k, t.m[0], t.tp.length, r.un, r.lv, r.gbr ? 1 : 0].join("|");
    function indikator(r, t) {
        const u = (S && S.ki && S.ki[kunciKisi()] || {})[r.no]; if (u && u[0] === sidik(r, t)) return u[1];
        const M = t.m[1].replace(/^(?:Permainan (?:Invasi|Net|Lapangan)[^:]*|Atletik|Bela Diri|Senam[^:]*|Kesehatan[^:]*): /, "").trim(), i = TINGKAT.indexOf(r.lv);
        const awal = r.gbr ? "Disajikan gambar" + (r.un === "literasi" ? " dan bacaan pendek" : r.un === "numerasi" ? " yang memuat data atau ukuran" : "") : { literasi: "Disajikan bacaan", numerasi: "Disajikan tabel atau data", materi: "Disajikan situasi singkat" }[r.un];
        const inti = {
            literasi: ["menemukan informasi tentang", "menyimpulkan isi bacaan tentang", "menilai pernyataan atau tindakan dengan bukti dari bacaan tentang"],
            numerasi: ["membaca data tentang", "menghitung dan membandingkan data tentang", "menarik kesimpulan beserta alasannya dari data tentang"],
            materi: ["mengenali bagian atau pengertian dalam", "menentukan cara yang tepat dalam", "menganalisis kesalahan dan memilih perbaikannya dalam"]
        }[r.un][i];
        const cara = { BS: "menentukan benar atau salahnya pernyataan setelah ", JODOH: "memasangkan pernyataan dengan jawabannya setelah " }[r.k] || "";
        return `${awal}, murid dapat ${cara}${inti} ${M}.`;
    }

    /* Ketentuan tiap nomor: jenis, tujuan, unsur, tingkat, dan gambar. Dipakai di prompt dan ditampilkan ke guru. */
    function kisi(o, T) {
        const N = jumlahSoal(o), salah = [], baris = [], lv = [0, 1, 2].map(i => o["lv" + i]), un = [0, 1, 2].map(i => o["un" + i]), jml = a => a.reduce((x, y) => x + y, 0);
        if (!T.length) salah.push("Pilih paling sedikit satu materi yang diujikan.");
        if (!N) salah.push("Isi jumlah soal paling sedikit pada satu jenis soal.");
        if (salah.length) return { N, baris, salah, gambar: [], T, kosong: [] };
        const cek = (nama, a) => { const j = jml(a); if (j !== N) salah.push(`${nama} berjumlah ${j}, seharusnya ${N}. ${j < N ? "Tambah " + (N - j) : "Kurangi " + (j - N)}.`); };
        cek("Mudah, sedang, dan sulit", lv); cek("Literasi, numerasi, dan materi biasa", un);
        JENIS.forEach(k => { for (let i = 0; i < o[k]; i++) baris.push({ no: baris.length + 1, k, tp: 1, un: "", lv: "", gbr: false }); });
        if (!salah.length) {
            // Soal sulit diutamakan untuk uraian dan PG kompleks, soal mudah untuk benar-salah dan menjodohkan.
            const berat = { BS: 0, JODOH: 0, PG: 1, ISIAN: 1, PGK: 2, ESSAY: 3 }, kelompok = [0, 1, 2, 3].map(w => baris.filter(r => berat[r.k] === w)), jatah = {}; let sisa = lv.slice();
            const isi = (k, urut) => { const c = [0, 0, 0]; let n = k; urut.forEach(i => { const x = Math.min(n, sisa[i]); c[i] += x; sisa[i] -= x; n -= x; }); return c; };
            const n = kelompok.map(g => g.length), jt = [];
            jt[3] = isi(n[3], [2, 1, 0]); jt[0] = isi(n[0], [0, 1, 2]); jt[2] = isi(n[2], [2, 1, 0]); jt[1] = sisa;
            // Selang-seling di dalam satu jenis supaya tingkat sulit tidak menumpuk di satu bagian.
            const sebar = (rs, c, beri) => { const pakai = c.map(() => 0); rs.forEach((r, i) => { let b = -1, v = -Infinity; c.forEach((x, k) => { if (pakai[k] < x) { const d = x * (i + 1) / rs.length - pakai[k]; if (d > v + 1e-9) { v = d; b = k; } } }); pakai[b]++; beri(r, b); }); };
            kelompok.forEach((g, w) => sebar(g, jt[w], (r, k) => { r.lv = TINGKAT[k]; }));
            sebar(baris, un, (r, k) => { r.un = UNSUR[k]; });
            // Kelompokkan unsur yang sama agar satu bacaan bisa dipakai beberapa nomor.
            JENIS.forEach(k => { const g = baris.filter(r => r.k === k), u = g.map(r => r.un).sort((a, b) => UNSUR.indexOf(a) - UNSUR.indexOf(b)); g.forEach((r, i) => { r.un = u[i]; }); });
            // Tujuan dibagi menurut JP, lalu nomor yang unsurnya sama diurutkan per tujuan supaya bisa berbagi satu bacaan.
            sebar(baris, bagi(N, T.map(t => t.jp || 1)), (r, k) => { r.tp = k + 1; });
            JENIS.forEach(k => UNSUR.forEach(u => { const g = baris.filter(r => r.k === k && r.un === u), t = g.map(r => r.tp).sort((a, b) => a - b); g.forEach((r, i) => { r.tp = t[i]; }); }));
        }
        const boleh = baris.filter(r => r.k !== "JODOH"); let gambar = [];
        if (o.gbr === "rata") {
            const n = Math.min(o.gJml, boleh.length), utama = boleh.filter(r => r.k !== "BS"), dari = utama.length >= n ? utama : boleh;
            for (let i = 0; i < n; i++) gambar.push(dari[Math.floor((i + 0.5) * dari.length / n)].no);
        } else if (o.gbr === "nomor") {
            const minta = new Set(); (o.gNo.match(/\d+\s*(?:-|–|sampai|s\.?d\.?)\s*\d+|\d+/g) || []).forEach(x => { const [a, b] = x.match(/\d+/g).map(Number); for (let i = a; i <= Math.min(b || a, 300); i++) minta.add(i); });
            const tak = [...minta].filter(x => x < 1 || x > N), jd = [...minta].filter(x => baris[x - 1] && baris[x - 1].k === "JODOH");
            if (!minta.size) salah.push("Tulis nomor soal yang memerlukan gambar, misalnya 2, 5, 8-10.");
            if (tak.length) salah.push(`Nomor ${tak.slice(0, 5).join(", ")} tidak ada. Soal hanya sampai nomor ${N}.`);
            if (jd.length) salah.push(`Nomor ${jd.join(", ")} adalah soal menjodohkan, jadi tidak bisa diberi gambar.`);
            gambar = [...minta].filter(x => !tak.includes(x) && !jd.includes(x)).sort((a, b) => a - b);
        }
        gambar.forEach(x => { baris[x - 1].gbr = true; });
        baris.forEach(r => { r.ind = indikator(r, T[r.tp - 1]); });
        return { N, baris, salah, gambar, T, kosong: T.map((_, i) => i + 1).filter(i => !baris.some(r => r.tp === i)) };
    }
    /* Bahasa Makassar: soalnya berbahasa Makassar. Aksara Lontara dibuat aplikasi dari huruf Latin, bukan oleh AI. */
    const pakaiLontara = d => d.key === "makassar" && (d.soal.aksara === "lontara" || (d.soal.aksara !== "latin" && /lontara/i.test(tujuanUji().map(t => t.m[1] + t.m[3]).join(" "))));
    const aturanMakassar = d => `
BAHASA SOAL: BAHASA MAKASSAR (paling penting)
- Tulis bacaan, pertanyaan, pernyataan, pilihan jawaban, isi tabel, dan jawaban isian dalam bahasa Makassar (Basa Mangkasara'), dialek Lakiung, memakai huruf Latin. Jangan menulis soal dalam bahasa Indonesia, dan jangan memakai bahasa Bugis.
- Susun kalimatnya langsung dengan tata bahasa Makassar, bukan bahasa Indonesia yang diganti kata demi kata. Pakai imbuhan dan penanda orang yang wajar (-a', -ko, -ki', -i) serta akhiran penentu (-a, -ya, -ka).
- Pilih kalimat pendek dan kosakata sehari-hari yang dikenal murid SMP. Untuk menyapa orang yang dihormati gunakan bentuk sopan katte dan -ki', bukan kau dan -ko.
- Ejaan: hentian glotal ditulis dengan tanda petik lurus, misalnya balla', baji', appa'. Tulis ng dan ny seperti biasa. Pakai ejaan yang sama untuk kata yang sama di semua soal.
- Kata Indonesia hanya boleh dipakai untuk nama orang, nama tempat, dan istilah yang memang tidak ada padanannya, misalnya komputer.
- Rujukan kata tanya: apa (apa), nai (siapa), kemae (di mana), siapa (berapa), antekamma (bagaimana), angngapa (mengapa), ringapanna (kapan, sudah lewat), siapayya (kapan, akan datang).
- Rujukan kata lain: anne (ini), anjo (itu), ri (di, pada), na (dan), siagang (dengan), punna (kalau), tena (tidak), ngaseng (semua), jai (banyak), maraeng (lain). Bilangan: se're, rua, tallu, appa', lima, annang, tuju, sangantuju, salapang, sampulo.
- Awas kata yang tampak sama tetapi artinya berbeda: siapa berarti berapa, jarang berarti kuda.
- Yang tetap berbahasa Indonesia hanya judul bagian (PILIHAN GANDA dan seterusnya), awal baris "Bacaan untuk soal nomor …:", serta baris Kunci untuk benar-salah, Info, Gambar, dan Pembahasan.
- Awali setiap Pembahasan dengan arti soalnya dalam bahasa Indonesia, supaya guru bisa memeriksa. Contoh: Pembahasan: Arti: Di mana rumah Daeng Baso? Alasan: …
- Jawaban isian ditulis dengan ejaan lain yang juga lazim, misalnya: Kunci: balla' | ballak
- Jangan mengarang pappasang, kelong, paruntuk kana, atau rupama lalu menyebutnya warisan leluhur. Pakai yang benar-benar Anda kenal, atau buat teks baru tanpa menyebutnya tradisional.
- Beri tanda [PERIKSA] tepat sesudah kata atau kalimat bahasa Makassar yang tidak Anda yakini benar.${pakaiLontara(d) ? `
- Aksara Lontara: pada soal yang menguji membaca atau menulis aksara, tulis kata Latinnya di dalam tanda {lontara: …}, misalnya {lontara: sipakatau}. Aplikasi akan mengubahnya menjadi aksara Lontara. Jangan mengetik aksara Lontara sendiri.
- Tanda {lontara: …} boleh dipakai di bacaan, soal, dan pilihan jawaban, tetapi tidak di kunci isian. Usahakan sepertiga sampai setengah jumlah soal memakainya.
- Aksara Lontara tidak menuliskan konsonan penutup dan tanda glotal, sehingga balla' dan bala terlihat sama. Pastikan pilihan jawaban tetap berbeda sesudah diubah, dan jangan menulis bentuk Latinnya di soal jika itu membocorkan jawaban.` : ""}
`;

    function promptSoal(d) {
        const o = d.soal, T = tujuanUji(), H = kisi(o, T), N = H.N, banyak = T.some(t => t.kode), mks = d.key === "makassar";
        if (H.salah.length) return "Lengkapi dulu kisi-kisinya:\n" + H.salah.map(t => "- " + t).join("\n");
        const jenis = JENIS.filter(k => o[k] > 0), nomor = {}, hit = f => H.baris.filter(f).length, un = i => o["un" + i], jodoh = o.JODOH > 0;
        jenis.forEach(k => { const g = H.baris.filter(r => r.k === k); nomor[k] = [g[0].no, g[g.length - 1].no]; });
        const kata = { pendek: "40 sampai 80", sedang: "80 sampai 150", panjang: "150 sampai 250" }[o.bacaan];
        const satu = banyak ? null : ISI[T[0].m[0]] || {};
        const ringkas = satu && satu.bacaan ? polos(satu.bacaan.replace("{gambar}", "").replace(/<\/(td|th)>/g, " | </$1>").replace(/<\/(tr|p|table)>/g, "\n</$1>")).replace(/ *\n\s*/g, "\n") : "";
        const khusus = { pai: "- Jangan mengarang ayat, hadis, atau terjemahannya. Tulis rujukannya saja, misalnya Q.S. Al-Hujurat ayat 13, lalu beri tanda [PERIKSA].", binggris: "- Teks stimulus dan soal berbahasa Inggris setara A1 sampai A2. Kunci, info, dan pembahasan tetap berbahasa Indonesia.", pjok: "- Soal tentang cedera dan pertolongan pertama harus mengikuti prosedur yang aman dan lazim diajarkan di sekolah.", ipa: "- Gunakan satuan SI dan data percobaan yang masuk akal.", matematika: "- Semua soal memerlukan penalaran. Soal literasi berupa membaca informasi, tabel, atau argumen matematis." }[d.key] || "";
        const bentuk = k => {
            if (k === "JODOH") return contohJodoh(nomor[k][0], nomor[k][1], H.baris);
            const r = H.baris[nomor[k][0] - 1], adaG = H.baris.some(x => x.k === k && x.gbr);
            return FORMAT[k][1].replace(/^\d+/, r.no).replace("{pgk}", mks ? "" : " (Jawaban lebih dari satu)").replace("{info}", "Info: " + infoBaris(r) + (adaG ? "\nGambar: uraian gambar (hanya pada nomor yang ditandai)" : ""));
        };
        return `Anda adalah penulis soal asesmen berpengalaman untuk SMP di Indonesia dan memahami kerangka literasi dan numerasi pada Asesmen Nasional${mks ? ", sekaligus penutur dan guru bahasa Makassar" : ""}. Susun ${N} soal siap pakai berdasarkan kisi-kisi berikut.
${mks ? aturanMakassar(d) : ""}
DATA PEMBELAJARAN
- Mata pelajaran: ${d.mapel.n}
- Kelas dan semester: ${d.romawi} (Fase D), semester ${d.semester.toLowerCase()}
${banyak ? `- Jenis asesmen: ${o.uji}, mencakup ${T.length} materi. Jangan menanyakan hal di luar materi ini.
- Tujuan pembelajaran yang diujikan:
${T.map((t, i) => `  TP${i + 1}: murid mampu ${t.tp}. Materi: ${t.m[1]}.`).join("\n")}` : `- Jenis asesmen: ${o.uji}
- Materi: ${T[0].m[1]}
- Fokus: ${T[0].m[3]}. Jangan menanyakan hal di luar lingkup ini.
- Tujuan pembelajaran:
${T.map((t, i) => `  TP${i + 1}: murid mampu ${t.tp}.`).join("\n")}`}
${ringkas ? "\nBAHAN YANG DIPELAJARI MURID (jadikan rujukan utama)\n" + ringkas + "\n" : ""}
KOMPOSISI WAJIB
${jenis.map(k => `- ${FORMAT[k][0]}: ${o[k]} soal (nomor ${nomor[k][0]}${o[k] > 1 ? " sampai " + nomor[k][1] : ""})`).join("\n")}
- Tingkat kesulitan: ${TINGKAT.map((t, i) => `${t} ${o["lv" + i]} soal`).join(", ")}.
- Unsur: ${UNSUR.map((t, i) => `${t}${i === 2 ? " biasa" : ""} ${un(i)} soal`).join(", ")}.
- Soal bergambar: ${H.gambar.length ? `${H.gambar.length} soal, yaitu nomor ${H.gambar.join(", ")}` : "tidak ada"}.

KISI-KISI (ikuti persis, setiap nomor harus sesuai indikatornya)
| No. | Jenis | Tujuan | Unsur | Tingkat | Gambar | Indikator soal |
| --- | --- | --- | --- | --- | --- | --- |
${H.baris.map(r => `| ${r.no} | ${FORMAT[r.k][0].toLowerCase()} | TP${r.tp} | ${r.un} | ${r.lv} | ${r.gbr ? "ya" : "-"} | ${r.ind.replace(/\|/g, "/")} |`).join("\n")}

ARTI TINGKAT KESULITAN
- Mudah: menemukan, mengenali, atau menjelaskan satu hal yang sudah dipelajari. Kira-kira 8 dari 10 murid bisa menjawab.
- Sedang: menerapkan pengetahuan pada situasi baru yang dekat dengan contoh di kelas, dengan 1 sampai 2 langkah berpikir.
- Sulit: membandingkan, menalar, atau mengambil keputusan dari beberapa informasi. Sulit karena perlu bernalar, bukan karena kalimatnya rumit atau materinya belum diajarkan.
${un(0) ? `
KETENTUAN LITERASI
- Murid harus membaca stimulus untuk bisa menjawab. Bentuknya bacaan ${kata} kata, percakapan, pengumuman, petunjuk, atau infografik dalam bentuk teks.
- Sebar kemampuannya: menemukan informasi, menafsirkan dan menyimpulkan, serta menilai atau merefleksikan isi teks.
- Satu stimulus dipakai untuk 2 sampai 3 nomor literasi yang berurutan. Jawaban tidak boleh bisa ditebak tanpa membaca. Untuk nomor literasi yang berdiri sendiri, cukup stimulus pendek 30 sampai 60 kata.
` : ""}${un(1) ? `
KETENTUAN NUMERASI
- Murid harus memakai angka, tabel, ukuran, perbandingan, persentase, peluang, atau pola yang benar-benar berkaitan dengan materi. Jangan menempelkan hitungan yang tidak ada hubungannya.
- Sajikan data dalam tabel. Sebar kemampuannya: membaca data, menghitung untuk menyelesaikan masalah, serta menafsirkan dan menilai kesimpulan dari data.
- Angka realistis dan setara kemampuan kelas ${d.romawi}. Hitung ulang setiap jawaban sebelum menulis kunci.
` : ""}${un(2) ? `
KETENTUAN SOAL MATERI BIASA
- Langsung mengukur pengetahuan atau keterampilan pada materi, tanpa bacaan panjang dan tanpa hitungan. Situasi pendek 1 sampai 2 kalimat boleh dipakai.
` : ""}${H.gambar.length ? `
KETENTUAN GAMBAR
- Hanya nomor ${H.gambar.join(", ")} yang memakai gambar. Nomor lain harus bisa dijawab tanpa gambar.
- Jangan membuat atau menempelkan gambarnya. Tulis baris Gambar berisi uraian yang cukup rinci untuk digambar atau dicari guru: jenisnya (foto, ilustrasi, grafik, atau peta), isinya, jumlah dan letak benda, serta tulisan atau angka yang harus ada.
- Gambar harus benar-benar diperlukan untuk menjawab, bukan hiasan. Teks soalnya menyebut gambar itu${mks ? " dalam bahasa Makassar" : ', misalnya "Perhatikan gambar berikut."'}. Uraian pada baris Gambar tidak terlihat oleh murid.
- Pilih gambar yang mudah dibuat atau difoto di sekitar sekolah, tanpa wajah orang terkenal, tokoh kartun, atau merek.
` : ""}
KONTEKS
- Dekat dengan kehidupan murid SMP di ${o.konteks || "daerah pedesaan Sulawesi Selatan"}. Sebar konteks personal, sosial budaya, dan saintifik.
- Gunakan nama dan situasi yang beragam. Hindari merek dagang, SARA, kekerasan, politik praktis, dan stereotip.

MUTU BUTIR SOAL
- Tujuan yang berupa praktik diukur lewat pengetahuan tentang cara kerja, analisis kesalahan, atau data hasil praktik.
- Satu soal mengukur satu kemampuan. Kalimatnya jelas, baku, dan ringkas.
- Pilihan jawaban setara panjang dan jenisnya. Pengecoh berasal dari kesalahan yang memang sering dibuat murid.
- Jangan memakai "semua benar", "semua salah", atau kalimat negatif ganda. Letak kunci A, B, C, dan D tersebar merata.
- Pilihan ganda tepat 4 pilihan. Pilihan ganda kompleks memiliki 2 atau 3 jawaban benar.${H.gambar.length ? "" : "\n- Jangan membuat soal yang memerlukan gambar."}
- Jika ada fakta, angka resmi, atau kutipan yang tidak Anda yakini, beri tanda [PERIKSA]. Jangan mengarang sumber.${khusus ? "\n" + khusus : ""}
${o.catatan ? "- Permintaan khusus guru: " + o.catatan + "\n" : ""}
FORMAT JAWABAN (ikuti persis, karena hasilnya dibaca aplikasi)
- Tulis seluruh soal di dalam SATU blok kode teks. Jangan menulis apa pun di dalamnya selain soal.
- Penomoran berurutan dari 1 sampai ${N}, tidak diulang di setiap bagian. Tanpa huruf tebal, tanpa LaTeX. Tulis pecahan sebagai 3/4 dan pangkat sebagai m².
- Baris Info setiap soal berisi tujuan, unsur, tingkat, dan konteks sesuai kisi-kisi.
- Stimulus ditulis sebelum soalnya, diawali baris: Bacaan untuk soal nomor 1-2: Judul bacaan
- Di dalam stimulus jangan memakai daftar bernomor atau berhuruf. Gunakan tanda hubung.
- Tabel ditulis dengan tanda |, misalnya:
| Hari | Jumlah |
| --- | --- |
| Senin | 12 |
- Judul bagian dan bentuk tiap soal:

${jenis.map(k => FORMAT[k][0] + "\n" + bentuk(k)).join("\n\n")}

PEMERIKSAAN AKHIR (lakukan sebelum menjawab, jangan ditulis)
1. Kerjakan setiap soal sendiri dan cocokkan dengan kuncinya.
2. Cocokkan setiap nomor dengan kisi-kisi: jenis, tujuan, unsur, tingkat, gambar, dan indikatornya.
3. Pastikan hanya ada satu jawaban benar pada pilihan ganda.
4. Pastikan setiap soal memiliki baris Kunci dan Info${H.gambar.length ? ", dan hanya nomor " + H.gambar.join(", ") + " yang memiliki baris Gambar" : ""}.${mks ? "\n5. Baca ulang setiap bacaan, soal, dan pilihan. Jika masih ada kalimat berbahasa Indonesia, ganti ke bahasa Makassar." : ""}`;
    }

    function promptIndikator(d) {
        const T = tujuanUji(), H = kisi(d.soal, T);
        return `Anda adalah penyusun kisi-kisi asesmen SMP. Tulis ulang indikator soal pada kisi-kisi berikut agar lebih khusus dan terukur.

DATA
- Mata pelajaran: ${d.mapel.n}, kelas ${d.romawi}, semester ${d.semester.toLowerCase()}
- Jenis asesmen: ${d.soal.uji}
- Lingkungan murid: ${d.soal.konteks || "daerah pedesaan Sulawesi Selatan"}
- Tujuan pembelajaran:
${T.map((t, i) => `  TP${i + 1}: murid mampu ${t.tp}. Materi: ${t.m[1]}. Fokus: ${t.m[3]}.`).join("\n")}

KISI-KISI
| No. | Jenis | Tujuan | Unsur | Tingkat | Gambar | Indikator sementara |
| --- | --- | --- | --- | --- | --- | --- |
${H.baris.map(r => `| ${r.no} | ${FORMAT[r.k][0].toLowerCase()} | TP${r.tp} | ${r.un} | ${r.lv} | ${r.gbr ? "ya" : "-"} | ${r.ind.replace(/\|/g, "/")} |`).join("\n")}

KETENTUAN
- Satu kalimat untuk setiap nomor, paling banyak 30 kata, berbahasa Indonesia baku. Polanya: Disajikan …, murid dapat ….
- Sebutkan bentuk stimulusnya dan hal khusus yang diukur. Pakai satu kata kerja yang bisa diamati.
- Mudah berarti menemukan atau menjelaskan, sedang berarti menerapkan, sulit berarti menalar atau menilai.
- Nomor literasi berurutan dengan tujuan yang sama boleh memakai satu bacaan. Nomor numerasi harus memakai data atau hitungan yang berkaitan dengan materi.
- Nomor bertanda gambar ya harus diawali "Disajikan gambar". Nomor lain tidak boleh memerlukan gambar.
- Jangan mengubah nomor, jenis, tujuan, unsur, dan tingkat. Jangan menulis soalnya.

FORMAT JAWABAN
Tulis hanya daftar bernomor dari 1 sampai ${H.N}, satu baris untuk setiap nomor, tanpa judul dan tanpa penjelasan:
1. Disajikan …, murid dapat ….`;
    }

    function promptModul(d) {
        return `Anda adalah pengembang kurikulum SMP yang memahami Kurikulum Merdeka, Permendikdasmen Nomor 1 Tahun 2026 tentang Standar Proses, dan pendekatan pembelajaran mendalam. Lengkapi modul ajar berikut sampai siap dipakai mengajar.

DATA
- Mata pelajaran: ${d.mapel.n}
- Kelas dan semester: ${d.romawi} (Fase D), semester ${d.semester.toLowerCase()}
- Materi: ${d.materi[1]}
- Elemen capaian: ${d.materi[2]}
- Fokus: ${d.materi[3]}
- Waktu: ${d.pertemuan} pertemuan, masing-masing ${d.jp} x ${d.menit} menit (${d.jp * d.menit} menit)
- Jumlah murid: ${d.siswa}. Sarana terbatas, sekolah berada di ${d.soal.konteks || "daerah pedesaan Sulawesi Selatan"}.
- Tujuan pembelajaran sementara:
${d.isi.tujuan.map((t, i) => `  TP${i + 1}: murid mampu ${polos(t)}.`).join("\n")}

YANG HARUS DITULIS
1. Identifikasi: kesiapan murid, kesalahan konsep yang sering terjadi, karakteristik materi, dan 2 sampai 4 dimensi profil lulusan yang relevan. Pilih dari: ${DIMENSI.join(", ")}.
2. Tujuan pembelajaran yang terukur, dengan kata kerja yang bisa diamati dan batas keberhasilannya.
3. Kerangka: praktik pedagogis, lingkungan, kemitraan, dan pemanfaatan digital, beserta cara tanpa perangkat digital.
4. Langkah tiap pertemuan dalam tabel Tahap, Menit, Kegiatan. Urutannya awal, memahami, mengaplikasi, merefleksi, penutup. Jumlah menit setiap pertemuan harus tepat ${d.jp * d.menit}. Tandai kegiatan yang berkesadaran, bermakna, atau menggembirakan.
5. Diferensiasi konten, proses, dan produk untuk murid yang perlu bimbingan, sesuai tujuan, dan mahir, serta murid dengan hambatan.
6. Asesmen awal, proses, dan akhir. Rubrik 4 tingkat dengan ukuran yang bisa diamati, bukan kata "baik" atau "cukup" saja.
7. Remedial untuk setiap tujuan, dan satu pengayaan.
8. Bahan bacaan murid 300 sampai 500 kata dengan bahasa kelas ${d.romawi}, tabel ringkasan, dan glosarium.
9. LKPD yang memuat satu kegiatan literasi (membaca lalu memberi alasan) dan satu kegiatan numerasi (mengolah data atau angka yang berkaitan dengan materi), ditambah kartu tugas bertingkat A, B, dan C.

KETENTUAN
- Isinya harus khusus untuk materi ini. Jangan memakai kalimat umum yang bisa dipakai untuk materi apa saja.
- Gunakan contoh dari kehidupan setempat dan alat yang mudah didapat.
${d.key === "makassar" ? "- Bahan bacaan murid, contoh kalimat, dan soal pada LKPD ditulis dalam bahasa Makassar huruf Latin, bukan bahasa Indonesia. Sertakan artinya dalam bahasa Indonesia di bawahnya. Bagian lain berbahasa Indonesia. Beri tanda [PERIKSA] pada kalimat Makassar yang tidak Anda yakini." : "- Tulis dalam bahasa Indonesia baku."}
- Kalimat pendek, tanpa pembuka dan penutup basa-basi.
- Jika ada fakta atau rujukan yang tidak Anda yakini, beri tanda [PERIKSA]. Jangan mengarang sumber.`;
    }

    /* ---------- unduh Word (.docx) dari isi yang tampil, termasuk suntingan guru ---------- */
    const x = v => String(v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
    function svgKePng(svg) {
        return new Promise((ok, gagal) => {
            const b = svg.viewBox.baseVal, i = new Image();
            i.onload = () => { const c = document.createElement("canvas"); c.width = b.width * 2; c.height = b.height * 2; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); ok({ data: c.toDataURL("image/png").split(",")[1], w: b.width, h: b.height }); };
            i.onerror = gagal; i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
        });
    }
    async function docx(akar) {
        const LEMBAR = Array.isArray(akar) ? akar : [akar];
        if (!window.JSZip) await new Promise((ok, g) => { const s = document.createElement("script"); s.src = "aset/jszip.min.js"; s.onload = ok; s.onerror = () => g(new Error("Pembuat Word gagal dimuat. Periksa koneksi internet.")); document.head.append(s); });
        const media = []; let LEBAR = 9638;
        const teks = (n, g) => {
            let o = "";
            n.childNodes.forEach(c => {
                if (c.nodeType === 3) { const t = c.textContent.replace(/\s+/g, " "); if (t) o += `<w:r>${g.b || g.i ? `<w:rPr>${g.b ? "<w:b/>" : ""}${g.i ? "<w:i/>" : ""}</w:rPr>` : ""}<w:t xml:space="preserve">${x(t)}</w:t></w:r>`; }
                else if (c.nodeType === 1) { if (c.tagName === "BR") o += "<w:r><w:br/></w:r>"; else o += teks(c, { b: g.b || /^(STRONG|B|TH)$/.test(c.tagName), i: g.i || /^(EM|I)$/.test(c.tagName) }); }
            });
            return o;
        };
        const par = (isi, pr) => `<w:p><w:pPr>${pr || ""}</w:pPr>${isi}</w:p>`;
        const BLOK = /^(P|DIV|UL|OL|TABLE|H[1-4]|SVG|IMG)$/i;
        async function blok(el, g) {
            let o = "", inline = null;
            const tumpah = () => { if (inline && inline.textContent.trim()) o += par(teks(inline, g || {}), '<w:spacing w:after="80"/>'); inline = null; };
            for (const c of [...el.childNodes]) {
                if (c.nodeType !== 1 || !BLOK.test(c.tagName)) { if (c.nodeType === 1 || c.textContent.trim()) { inline = inline || document.createElement("span"); inline.append(c.cloneNode(true)); } continue; }
                tumpah();
                const T = c.tagName.toUpperCase();
                if (/^H[1-4]$/.test(T)) o += par(teks(c, {}), `<w:pStyle w:val="Judul${T[1]}"/>`);
                else if (T === "P") o += par(teks(c, g || {}), (c.className === "tengah" ? '<w:spacing w:after="120"/><w:jc w:val="center"/>' : '<w:spacing w:after="120"/>'));
                else if (T === "UL" || T === "OL") { let i = 0; for (const li of c.children) { i++; o += par(`<w:r><w:t xml:space="preserve">${T === "OL" ? i + "." : "•"}</w:t></w:r><w:r><w:tab/></w:r>` + teks(li, {}), '<w:tabs><w:tab w:val="left" w:pos="360"/></w:tabs><w:spacing w:after="60"/><w:ind w:left="360" w:hanging="360"/>'); } }
                else if (T === "TABLE") {
                    const ttd = c.className === "ttd", R0 = [...c.rows], k = Math.max(...R0.map(r => r.cells.length)), R = R0.filter(r => r.cells.length === k), rapat = k > 15;
                    const bobot = Array.from({ length: k }, (_, j) => Math.max(5, Math.min(38, Math.max(...R.map(r => r.cells[j] ? Math.sqrt(r.cells[j].textContent.length) * 4 : 0), ...R.map(r => r.cells[j] ? Math.max(0, ...r.cells[j].textContent.split(/\s+/).map(z => z.length)) * 2.1 : 0))))), jm = bobot.reduce((a, b) => a + b, 0), lb = bobot.map(b => Math.round(b * LEBAR / jm));
                    if (rapat) { const kc = 400, sisa = LEBAR - kc * (k - 3); lb.fill(kc); lb[0] = 640; lb[2] = 560; lb[1] = sisa - 1200; }
                    if (ttd) lb.fill(Math.round(LEBAR / 2));
                    const gr = ttd ? "nil" : "single";
                    o += `<w:tbl><w:tblPr><w:tblW w:w="${LEBAR}" w:type="dxa"/><w:tblBorders>${["top", "left", "bottom", "right", "insideH", "insideV"].map(z => `<w:${z} w:val="${gr}" w:sz="4" w:space="0" w:color="94A3B8"/>`).join("")}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="50" w:type="dxa"/><w:left w:w="${rapat ? 40 : 90}" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="${rapat ? 40 : 90}" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${lb.map(w => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>`;
                    for (const r of R0) { const kep = r.cells[0] && r.cells[0].tagName === "TH"; o += `<w:tr><w:trPr><w:cantSplit/>${kep ? "<w:tblHeader/>" : ""}</w:trPr>`; for (let j = 0, q = 0; j < r.cells.length; j++) { const s = r.cells[j], n = s.colSpan || 1, w = lb.slice(q, q + n).reduce((a, b) => a + b, 0), wr = kep ? "E8EEF8" : s.classList.contains("mati") ? "CBD5E1" : s.classList.contains("isi") ? "BFDBFE" : ""; q += n; o += `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${n > 1 ? `<w:gridSpan w:val="${n}"/>` : ""}${wr ? `<w:shd w:val="clear" w:color="auto" w:fill="${wr}"/>` : ""}</w:tcPr>${par(teks(s, { b: kep }), s.classList.contains("mg") ? '<w:jc w:val="center"/>' : "")}</w:tc>`; } o += "</w:tr>"; }
                    o += "</w:tbl>" + par("", '<w:spacing w:after="60"/>');
                }
                else if (T === "SVG") {
                    const p = await svgKePng(c), id = media.push(p), w = 5760000, h = Math.round(w * p.h / p.w);
                    o += par(`<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${w}" cy="${h}"/><wp:docPr id="${id}" name="Gambar ${id}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${id}" name="gambar${id}.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="g${id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${w}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`, '<w:spacing w:before="120" w:after="120"/><w:jc w:val="center"/>');
                }
                else o += await blok(c, g);
            }
            tumpah();
            return o;
        }
        let badan = "";
        for (let i = 0; i < LEMBAR.length; i++) {
            const ls = !!LEMBAR[i].dataset.lanskap; LEBAR = ls ? 14570 : 9638;
            const sp = `<w:sectPr><w:pgSz ${ls ? 'w:w="16838" w:h="11906" w:orient="landscape"' : 'w:w="11906" w:h="16838"'}/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr>`;
            let isi = await blok(LEMBAR[i]); const kosong = par("", '<w:spacing w:after="60"/>');
            if (isi.endsWith(kosong)) isi = isi.slice(0, -kosong.length);
            badan += isi + (i < LEMBAR.length - 1 ? `<w:p><w:pPr><w:spacing w:after="0" w:line="20" w:lineRule="exact"/>${sp}</w:pPr></w:p>` : par("", '<w:spacing w:after="0" w:line="20" w:lineRule="exact"/>') + sp);
        }
        const z = new JSZip(), jd = (n, s, a, k) => `<w:style w:type="paragraph" w:styleId="Judul${n}"><w:name w:val="heading ${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="${a}" w:after="80"/>${n === 1 ? '<w:jc w:val="center"/>' : ""}<w:outlineLvl w:val="${n - 1}"/></w:pPr><w:rPr><w:b/><w:color w:val="${k}"/><w:sz w:val="${s}"/></w:rPr></w:style>`;
        const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"', H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
        z.file("[Content_Types].xml", H + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>');
        z.file("_rels/.rels", H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
        z.file("word/_rels/document.xml.rels", H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="s1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' + media.map((_, i) => `<Relationship Id="g${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/g${i + 1}.png"/>`).join("") + "</Relationships>");
        media.forEach((m, i) => z.file(`word/media/g${i + 1}.png`, m.data, { base64: true }));
        z.file("word/styles.xml", H + `<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="22"/><w:lang w:val="id-ID"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>${jd(1, 32, 0, "0F1E3D")}${jd(2, 27, 320, "0F1E3D")}${jd(3, 23, 220, "1D4ED8")}${jd(4, 22, 160, "0F172A")}</w:styles>`);
        z.file("word/document.xml", H + `<w:document ${NS}><w:body>${badan}</w:body></w:document>`);
        return z.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", compression: "DEFLATE" });
    }

    /* ---------- perencanaan: CP, TP, ATP, KKTP, hari efektif, prota, promes ---------- */
    const P = window.PERANGKAT, ROM = { 7: "VII", 8: "VIII", 9: "IX" }, BLN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const tgl = s => new Date(s + "T00:00:00Z"), iso = d => d.toISOString().slice(0, 10), geser = (s, n) => { const d = tgl(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
    const senin = s => geser(s, -((tgl(s).getUTCDay() + 6) % 7)), pendek = s => tgl(s).getUTCDate() + " " + BLN[tgl(s).getUTCMonth()].slice(0, 3);
    const slot = sem => S.key + "-" + S.kelas + "-" + sem, SEM = ["Ganjil", "Genap"];
    const DIM = { pjok: ["Kesehatan", "Kolaborasi"], matematika: ["Penalaran kritis", "Kemandirian"], ipa: ["Penalaran kritis", "Kolaborasi"], ips: ["Penalaran kritis", "Kewargaan"], bindo: ["Komunikasi", "Penalaran kritis"], binggris: ["Komunikasi", "Kemandirian"], pancasila: ["Kewargaan", "Kolaborasi"], informatika: ["Penalaran kritis", "Kreativitas"], seni: ["Kreativitas", "Komunikasi"], kka: ["Penalaran kritis", "Kreativitas"], makassar: ["Komunikasi", "Kewargaan"], pai: ["Keimanan dan ketakwaan", "Kemandirian"] };

    function daftarMateri(sem) { return K[S.key].m[S.kelas][sem].concat(S.tambah[slot(sem)] || []); }
    const tpAsli = m => P.tp[m[0]] || (/^(me|ber)/i.test(m[3]) ? m[3] : "menjelaskan dan menerapkan " + m[3]);
    const tpTeks = m => S.tp[m[0]] || tpAsli(m);
    const jpm = () => jepit(S.jpm[S.key + S.kelas], 1, 10, P.jp[S.key]);

    /* Perkiraan awal dari kalender pendidikan. Guru cukup mengubah angka per bulan. */
    function kalenderAwal(sem) {
        const kunci = S.tahun + "|" + sem, th = parseInt(S.tahun, 10) || new Date().getFullYear(), resmi = (P.kaldik[S.tahun] || {})[sem];
        let dasar = resmi;
        if (!dasar) {
            const a = sem === "Ganjil" ? senin(th + "-07-16") : senin((th + 1) + "-01-08"), z = geser(senin(sem === "Ganjil" ? th + "-12-18" : (th + 1) + "-06-18"), 4), w = senin(z);
            dasar = { mulai: a, akhir: z, off: { [w]: "Kegiatan akhir semester dan rapor", [geser(w, -7)]: "Remedial dan pengolahan nilai", [geser(w, -14)]: "Sumatif akhir semester", [geser(w, -21)]: "Sumatif akhir semester" } };
            if (sem === "Ganjil") dasar.off[a] = "MPLS";
        }
        const u = S.he[kunci] || {}, mulai = u.mulai || dasar.mulai, akhir = u.akhir || dasar.akhir, off = Object.assign({}, dasar.off, u.off), M = [];
        for (let w = senin(mulai); w <= akhir && M.length < 40; w = geser(w, 7)) {
            const libur = []; let hari = 0;
            for (let i = 0; i < S.hari; i++) { const t = geser(w, i); if (t < mulai || t > akhir) continue; if (P.libur[t]) libur.push(pendek(t) + " " + P.libur[t]); else hari++; }
            const ket = off[w] || "", bln = tgl(geser(w, 2)).getUTCMonth();
            M.push({ w, bln, efektif: !ket && hari > 0, hari: ket ? 0 : hari, ket: ket || (hari ? "" : "Libur"), libur });
        }
        const bulan = []; M.forEach(x => { let b = bulan[bulan.length - 1]; if (!b || b.bln !== x.bln) bulan.push(b = { bln: x.bln, m: [] }); b.m.push(x); });
        return { kunci, bulan, resmi: !!resmi };
    }
    function kalender(sem) {
        const a = kalenderAwal(sem), ub = (S.he[a.kunci] || {}).b || {}, M = [];
        const bulan = (sem === "Ganjil" ? [6, 7, 8, 9, 10, 11] : [0, 1, 2, 3, 4, 5]).map(bln => {
            const asal = (a.bulan.find(x => x.bln === bln) || { m: [] }).m, u = ub[bln] || {}, mk = jepit(u.mk, 0, 6, asal.length), pola = Array.from({ length: mk }, (_, i) => (asal[i] ? asal[i].efektif : true));
            const mte = Math.min(mk, jepit(u.mte, 0, 6, pola.filter(x => !x).length)), awal = bln === 6 || bln === 0;
            for (let n = pola.filter(x => !x).length; n !== mte;) { const i = n < mte ? (awal ? pola.indexOf(true) : pola.lastIndexOf(true)) : (awal ? pola.lastIndexOf(false) : pola.indexOf(false)); pola[i] = !pola[i]; n += n < mte ? 1 : -1; }
            const me = mk - mte, lb = jepit(u.libur, 0, 31, Math.min(me * S.hari, asal.filter(x => x.efektif).reduce((q, x) => q + x.libur.length, 0)));
            const ket = u.ket !== undefined ? u.ket : [...new Set(asal.filter(x => !x.efektif).map(x => x.ket))].concat(asal.filter(x => x.efektif).flatMap(x => x.libur)).join("; ");
            const m = pola.map((ef, i) => ({ w: bln + "-" + (i + 1), bln, ke: i + 1, efektif: ef, ket })); M.push(...m);
            return { bln, m, mk, mte, me, libur: lb, hari: Math.max(0, me * S.hari - lb), ket };
        });
        return { kunci: a.kunci, resmi: a.resmi, M, bulan, efektif: M.filter(x => x.efektif).length };
    }

    /* Minggu tiap tujuan dibagi otomatis dari minggu efektif. Angka yang diubah guru dipertahankan. */
    function alur(sem) {
        const l = daftarMateri(sem), urut = S.urut[slot(sem)] || [], semua = urut.map(id => l.find(m => m[0] === id)).filter(Boolean).concat(l.filter(m => !urut.includes(m[0])));
        const pakai = semua.filter(m => !S.buang[m[0]]), buang = semua.filter(m => S.buang[m[0]]), kal = kalender(sem), cad = jepit(S.cadangan, 0, 6, 1), ada = Math.max(0, kal.efektif - cad);
        const tetap = pakai.filter(m => S.minggu[m[0]] !== undefined), bebas = pakai.filter(m => S.minggu[m[0]] === undefined), sisa = Math.max(bebas.length, ada - tetap.reduce((a, m) => a + S.minggu[m[0]], 0)), rata = bebas.length ? bagi(sisa, Array(bebas.length).fill(1)) : [];
        const awal = sem === "Genap" ? daftarMateri("Ganjil").filter(m => !S.buang[m[0]]).length : 0;
        const baris = pakai.map((m, i) => { const minggu = S.minggu[m[0]] !== undefined ? S.minggu[m[0]] : rata[bebas.indexOf(m)]; return { m, id: m[0], kode: S.kelas + "." + (awal + i + 1), tp: tpTeks(m), minggu, jp: minggu * jpm() }; });
        return { baris, buang, semua, kal, cad, ada, jumlah: baris.reduce((a, b) => a + b.minggu, 0) };
    }
    const jpAtp = id => { const b = SEM.map(alur).flatMap(a => a.baris).find(z => z.id === id); return b ? b.jp : 0; };

    /* ---------- KKTP ---------- */
    function kriteria(m) {
        if (S.kk[m[0]]) return S.kk[m[0]];
        if (S.key === "pjok") {
            const t = m[1], ks = /Kesehatan/.test(t) && !/^Kebugaran/.test(t);
            if (ks) return ["Menyebutkan sebagian informasi dengan bantuan guru", "Menjelaskan informasi utama, tetapi penerapannya belum tepat", "Menjelaskan dengan benar dan menerapkannya pada satu kasus nyata", "Menerapkannya pada beberapa kasus, memberi alasan, dan mengajak kawan"];
            if (/^Kebugaran/.test(t)) return ["Mengikuti latihan dengan pendampingan, belum mencatat hasil", "Mengikuti latihan dan mencatat sebagian data", "Menyelesaikan latihan, mencatat data dengan benar, dan menafsirkannya", "Menyusun latihan sesuai data dirinya dan menjelaskan alasannya"];
            if (/^Permainan/.test(t)) return ["Gerakan berhasil 0 sampai 4 dari 10 percobaan dengan bimbingan", "Berhasil 5 sampai 6 dari 10, belum stabil saat bergerak", "Berhasil 7 sampai 8 dari 10 dan dipakai tepat dalam permainan", "Berhasil 9 sampai 10 dari 10, memilih strategi yang tepat, dan membantu kawan"];
            return ["Melakukan sebagian tahap gerak dengan bantuan", "Melakukan semua tahap, tetapi masih ada dua kesalahan atau lebih", "Melakukan semua tahap dengan aman dan paling banyak satu kesalahan", "Melakukan semua tahap dengan lancar dan mampu mengoreksi gerakan kawan"];
        }
        return ["Belum mampu, atau hanya mampu di langkah awal dengan bimbingan penuh", "Mampu sebagian, masih memerlukan contoh atau petunjuk", "Mampu secara mandiri dengan hasil yang benar", "Mampu pada situasi baru serta menjelaskan alasan atau caranya"];
    }
    const INTERVAL = [["0 sampai 40", "Belum mencapai", "Remedial di seluruh bagian dengan pendampingan"], ["41 sampai 65", "Cukup, belum tuntas", "Remedial pada bagian yang belum dikuasai"], ["66 sampai 85", "Baik, sudah tuntas", "Melanjutkan ke tujuan berikutnya"], ["86 sampai 100", "Sangat baik", "Pengayaan atau menjadi tutor sebaya"]];

    /* ---------- dokumen ---------- */
    const kaki = d => `<table class="ttd"><tr><td>Mengetahui,<br>Kepala Sekolah<br><br><br><br><strong>${esc(d.kepsek) || "................................"}</strong><br>NIP ${esc(d.nipKepsek) || "................................"}</td><td>${esc(d.tempat) || "................................"}<br>Guru ${esc(d.mapel.s)}<br><br><br><br><strong>${esc(d.guru)}</strong><br>NIP ${esc(d.nip) || "................................"}</td></tr></table>`;
    const kepala = (d, judul, sem) => `<h1>${judul}</h1>${tabel(null, [["Satuan pendidikan", esc(d.sekolah)], ["Mata pelajaran", esc(d.mapel.n)], ["Fase dan kelas", `Fase D, kelas ${d.romawi}${sem ? ", semester " + sem.toLowerCase() : ""}`], ["Tahun pelajaran", esc(d.tahun)]])}`;
    const sunt = (jenis, id, isi) => `<td contenteditable="true" class="sunt" data-e="${jenis}" data-id="${esc(id)}">${esc(isi)}</td>`;
    const besar = t => t.charAt(0).toUpperCase() + t.slice(1);
    /* Materi yang diujikan. Satu materi memakai tujuan modulnya, beberapa materi memakai tujuan dari ATP. */
    function materiUji() {
        const B = alur(S.semester).baris, l = S.soal.materi && S.soal.materi[slot(S.semester)];
        const ada = l ? l.filter(x => B.some(b => b.id === x)) : [];
        return l && (ada.length || !l.length) ? ada : B.some(b => b.id === S.id) ? [S.id] : B.slice(0, 1).map(b => b.id);
    }
    function tujuanUji() {
        const ids = materiUji(), B = alur(S.semester).baris.filter(b => ids.includes(b.id));
        if (B.length === 1) return (ISI[B[0].id] || isiUmum(S.key, B[0].m)).tujuan.map(t => ({ tp: polos(t).replace(/\.$/, ""), m: B[0].m }));
        return B.map(b => ({ tp: b.tp.replace(/\.$/, ""), m: b.m, kode: b.kode, jp: b.jp }));
    }
    const kunciKisi = () => slot(S.semester) + "|" + materiUji().join(",");
    const namaJenis = k => FORMAT[k][0].charAt(0) + FORMAT[k][0].slice(1).toLowerCase();
    const DOK = {
        kisi(d) {
            const o = S.soal, T = tujuanUji(), H = kisi(o, T);
            if (H.salah.length) return "";
            const L = { mudah: "L1", sedang: "L2", sulit: "L3" }, pakai = JENIS.filter(k => o[k]), jml = f => H.baris.filter(f).length;
            return `${kepala(d, "KISI-KISI SOAL", S.semester).replace("</table>", `<tr><td>Jenis asesmen</td><td>${esc(o.uji)}</td></tr><tr><td>Jumlah soal</td><td>${H.N} soal</td></tr></table>`)}
            <table class="kisi"><tr><th>No. soal</th><th>Tujuan pembelajaran</th><th>Materi</th><th>Indikator soal</th><th>Unsur</th><th>Level</th><th>Bentuk soal</th></tr>${H.baris.map(r => { const t = T[r.tp - 1]; return `<tr><td>${r.no}</td><td>${t.kode ? `<strong>${t.kode}</strong> ` : ""}${esc(besar(t.tp))}</td><td>${esc(t.m[1])}</td>${sunt("ki", r.no, r.ind)}<td>${besar(r.un)}</td><td>${L[r.lv]}, ${r.lv}</td><td>${namaJenis(r.k)}${r.gbr ? ", bergambar" : ""}</td></tr>`; }).join("")}</table>
            <h2>Rekap</h2><table><tr><th>Bentuk soal</th><th>Mudah (L1)</th><th>Sedang (L2)</th><th>Sulit (L3)</th><th>Jumlah</th></tr>${pakai.map(k => `<tr><td>${namaJenis(k)}</td>${TINGKAT.map(l => `<td>${jml(r => r.k === k && r.lv === l)}</td>`).join("")}<td>${o[k]}</td></tr>`).join("")}<tr><td><strong>Jumlah</strong></td>${TINGKAT.map(l => `<td><strong>${jml(r => r.lv === l)}</strong></td>`).join("")}<td><strong>${H.N}</strong></td></tr></table>
            <p>Unsur: ${UNSUR.map((u, i) => `${u} ${o["un" + i]} soal`).join(", ")}. L1 pengetahuan dan pemahaman, L2 penerapan, L3 penalaran.</p>${kaki(d)}`;
        },
        cp(d) {
            const c = P.cp[S.key], resmi = c.el.every((_, i) => S.cp[S.key + i]);
            return `${c.daerah ? `<div class="catatan alat">CP bahasa daerah ditetapkan pemerintah daerah atau sekolah. Teks di bawah hanya usulan. Ganti dengan rumusan yang berlaku.</div>` : c.r && !resmi ? `<div class="catatan alat">Teks di bawah adalah ringkasan, bukan salinan naskah resmi. Untuk dokumen resmi, klik kolomnya lalu tempel rumusan dari ${esc(c.sk)}.</div>` : ""}${kepala(d, "CAPAIAN PEMBELAJARAN")}<p><strong>Acuan:</strong> ${esc(c.sk)}</p><p>Capaian berikut dicapai pada akhir Fase D, yaitu akhir kelas IX.</p><table><tr><th>Elemen</th><th>Capaian pembelajaran</th></tr>${c.el.map((e, i) => `<tr><td><strong>${esc(e[0])}</strong></td>${sunt("cp", S.key + i, S.cp[S.key + i] || e[1])}</tr>`).join("")}</table>${kaki(d)}`;
        },
        tp(d) {
            const A = SEM.map(alur);
            return `<div class="catatan alat">Centang tujuan yang akan diajarkan. Hanya yang dicentang yang masuk ATP, KKTP, prota, dan promes.</div>${kepala(d, "TUJUAN PEMBELAJARAN")}` + SEM.map((s, i) => {
                const a = A[i], pakai = new Map(a.baris.map(b => [b.id, b])), semua = a.semua;
                return `<h2>Semester ${s.toLowerCase()} <span class="alat hitung">${a.baris.length} dari ${semua.length} dipakai</span></h2><table><tr><th class="alat">Masuk ATP</th><th>Kode</th><th>Elemen</th><th>Lingkup materi</th><th>Murid mampu</th></tr>${semua.map(m => { const b = pakai.get(m[0]); return `<tr class="${b ? "" : "alat lepas"}"><td class="alat"><input type="checkbox" data-pakai="${esc(m[0])}" ${b ? "checked" : ""} aria-label="Masukkan ${esc(m[1])} ke ATP"></td><td>${b ? b.kode : ""}</td><td>${esc(m[2])}</td><td>${esc(m[1])}${/^x/.test(m[0]) ? ` <button type="button" class="tk alat" data-g="hapusTambah" data-id="${esc(m[0])}" data-sem="${s}">Hapus</button>` : ""}</td>${sunt("tp", m[0], tpTeks(m))}</tr>`; }).join("")}</table><div class="alat aksi"><button type="button" data-g="tambah" data-sem="${s}">Tambah tujuan sendiri</button></div>`;
            }).join("") + kaki(d);
        },
        atp(d) {
            const a = alur(S.semester), n = a.baris.length;
            return `${a.jumlah > a.ada ? `<div class="catatan alat">Alur ini memerlukan ${a.jumlah} minggu, sedangkan yang tersedia ${a.ada} minggu. Kurangi minggunya, atau hilangkan centang materi yang tidak diajarkan di menu TP.</div>` : a.jumlah < a.ada ? `<div class="catatan alat">Masih ada ${a.ada - a.jumlah} minggu efektif yang belum terpakai.</div>` : ""}${kepala(d, "ALUR TUJUAN PEMBELAJARAN", S.semester)}<table><tr><th>Kode</th><th>Materi</th><th>Tujuan pembelajaran</th><th>Dimensi profil lulusan</th><th>Asesmen</th><th>Minggu</th><th>JP</th><th class="alat">Urutan</th></tr>${a.baris.map((b, i) => `<tr><td>${b.kode}</td><td><strong>${esc(b.m[1])}</strong><br>${esc(b.m[2])}</td>${sunt("tp", b.id, b.tp)}<td>${DIM[S.key].join(", ")}</td><td>${S.key === "pjok" && !/^Kesehatan/.test(b.m[1]) ? "Unjuk kerja dan pengamatan" : "Tes tertulis dan penilaian hasil kerja"}</td><td><input type="number" min="0" max="20" data-m="${esc(b.id)}" value="${b.minggu}" aria-label="Minggu untuk ${esc(b.m[1])}"></td><td>${b.jp}</td><td class="alat atur"><button type="button" data-g="naik" data-id="${esc(b.id)}" ${i ? "" : "disabled"} aria-label="Naikkan">↑</button><button type="button" data-g="turun" data-id="${esc(b.id)}" ${i < n - 1 ? "" : "disabled"} aria-label="Turunkan">↓</button></td></tr>`).join("")}<tr><td></td><td><strong>Jumlah</strong></td><td></td><td></td><td></td><td><strong>${a.jumlah}</strong></td><td><strong>${a.jumlah * jpm()}</strong></td><td class="alat"></td></tr></table><p>Cadangan ${a.cad} minggu untuk remedial, pengayaan, atau hari libur yang mengenai jadwal.</p>
            <div class="alat aksi"><button type="button" data-g="keTp">Pilih tujuan untuk ATP</button><button type="button" data-g="rata">Bagi ulang minggu otomatis</button></div>${a.buang.length ? `<p class="alat">${a.buang.length} tujuan tidak dipakai. Lihat di menu TP.</p>` : ""}${kaki(d)}`;
        },
        kktp(d) {
            return `${kepala(d, "KRITERIA KETERCAPAIAN TUJUAN PEMBELAJARAN", S.semester)}<h2>1. Interval nilai</h2>${tabel(["Nilai", "Kategori", "Tindak lanjut"], INTERVAL)}<h2>2. Kriteria tiap tujuan</h2><table><tr><th>Kode dan tujuan</th>${INTERVAL.map(i => `<th>${i[0]}</th>`).join("")}</tr>${alur(S.semester).baris.map(b => `<tr><td><strong>${b.kode}</strong> ${esc(besar(b.tp))}</td>${kriteria(b.m).map((t, i) => sunt("kk", b.id + "|" + i, t)).join("")}</tr>`).join("")}</table><p>Batas nilai ini contoh. Sesuaikan dengan kesepakatan sekolah.</p>${kaki(d)}`;
        },
        hari(d) {
            const k = kalender(S.semester), jp = jpm(), cad = jepit(S.cadangan, 0, 6, 1), jm = f => k.bulan.reduce((a, x) => a + x[f], 0), al = alur(S.semester), pakai = (al.jumlah + cad) * jp, ada = k.efektif * jp;
            const isian = (b, f, maks, nama) => `<input type="number" min="0" max="${maks}" data-hb="${b.bln}|${f}" value="${b[f]}" aria-label="${nama} ${BLN[b.bln]}">`;
            return `<div class="alat dua" style="display:grid;gap:0 14px;grid-template-columns:repeat(auto-fit,minmax(190px,1fr))"><label class="f">Hari sekolah<select data-s="hari">${pil([[5, "5 hari (Senin sampai Jumat)"], [6, "6 hari (Senin sampai Sabtu)"]], S.hari)}</select></label><label class="f">JP tiap minggu<input type="number" min="1" max="10" data-jpm value="${jp}"></label><label class="f">Minggu cadangan<input type="number" min="0" max="6" data-s="cadangan" value="${cad}"></label></div>
            <div class="catatan alat"><strong>${k.efektif} minggu efektif x ${jp} JP = ${ada} JP.</strong> ATP dan cadangan memakai ${pakai} JP. ${pakai > ada ? `Kelebihan ${pakai - ada} JP, kurangi minggu di ATP.` : pakai < ada ? `Tersisa ${ada - pakai} JP.` : "Pas."}<br>${k.resmi ? "Angka awal mengikuti kalender pendidikan Sulawesi Selatan 2026/2027. Ubah jika sekolah Anda berbeda." : "Angka awal hanya perkiraan. Sesuaikan dengan kalender sekolah, terutama libur keagamaan."}</div>
            ${kepala(d, "PERHITUNGAN MINGGU DAN HARI EFEKTIF", S.semester)}<table><tr><th>Bulan</th><th>Jumlah minggu</th><th>Minggu tidak efektif</th><th>Minggu efektif</th><th>Hari libur</th><th>Hari efektif</th><th>Keterangan</th></tr>${k.bulan.map(b => `<tr><td>${BLN[b.bln]}</td><td>${isian(b, "mk", 6, "Jumlah minggu")}</td><td>${isian(b, "mte", 6, "Minggu tidak efektif")}</td><td><strong>${b.me}</strong></td><td>${isian(b, "libur", 31, "Hari libur")}</td><td><strong>${b.hari}</strong></td><td><input type="text" data-hb="${b.bln}|ket" value="${esc(b.ket)}" aria-label="Keterangan ${BLN[b.bln]}"></td></tr>`).join("")}<tr><td><strong>Jumlah</strong></td><td><strong>${jm("mk")}</strong></td><td><strong>${jm("mte")}</strong></td><td><strong>${jm("me")}</strong></td><td><strong>${jm("libur")}</strong></td><td><strong>${jm("hari")}</strong></td><td>${ada} JP tersedia</td></tr></table>
            <p>Hari libur adalah tanggal merah di dalam minggu efektif. Hari efektif = minggu efektif x ${S.hari} hari, dikurangi hari libur. JP yang dihitung adalah jam intrakurikuler.</p><div class="alat aksi"><button type="button" data-g="resetHari">Kembalikan angka awal</button></div>${kaki(d)}`;
        },
        prota(d) {
            const A = SEM.map(alur), t = A.reduce((a, x) => a + x.jumlah, 0) * jpm();
            return `${kepala(d, "PROGRAM TAHUNAN")}<table><tr><th>Semester</th><th>Kode</th><th>Materi</th><th>Tujuan pembelajaran</th><th>JP</th></tr>${A.map((a, i) => a.baris.map(b => `<tr><td>${SEM[i]}</td><td>${b.kode}</td><td>${esc(b.m[1])}</td><td>${esc(besar(b.tp))}</td><td>${b.jp}</td></tr>`).join("") + `<tr><td>${SEM[i]}</td><td></td><td>Cadangan</td><td>Remedial, pengayaan, dan hari libur</td><td>${a.cad * jpm()}</td></tr><tr><td></td><td></td><td><strong>Jumlah semester ${SEM[i].toLowerCase()}</strong></td><td>${a.kal.efektif} minggu efektif</td><td><strong>${(a.jumlah + a.cad) * jpm()}</strong></td></tr>`).join("")}<tr><td></td><td></td><td><strong>Jumlah setahun</strong></td><td></td><td><strong>${t + A.reduce((a, x) => a + x.cad, 0) * jpm()}</strong></td></tr></table>${kaki(d)}`;
        },
        promes(d) {
            const a = alur(S.semester), k = a.kal, jp = jpm(), ef = k.M.filter(x => x.efektif), isi = {}; let p = 0;
            a.baris.forEach(b => { for (let i = 0; i < b.minggu; i++) { const w = ef[p++]; if (w) isi[w.w] = b.id; } });
            const lebih = p > ef.length;
            const sel = (id) => k.M.map(x => x.efektif ? `<td class="mg${isi[x.w] === id ? " isi" : ""}">${isi[x.w] === id ? jp : ""}</td>` : `<td class="mg mati"></td>`).join("");
            return `${lebih ? `<div class="catatan alat">Alur melebihi minggu efektif, jadi sebagian jam tidak tergambar. Atur ulang minggunya di menu ATP.</div>` : ""}${kepala(d, "PROGRAM SEMESTER", S.semester)}<table class="promes"><tr><th></th><th></th><th></th>${k.bulan.filter(b => b.mk).map(b => `<th class="mg" colspan="${b.m.length}">${b.m.length > 1 ? BLN[b.bln] : BLN[b.bln].slice(0, 3)}</th>`).join("")}</tr><tr><th>Kode</th><th>Materi</th><th>JP</th>${k.bulan.map(b => b.m.map((_, i) => `<th class="mg">${i + 1}</th>`).join("")).join("")}</tr>${a.baris.map(b => `<tr><td>${b.kode}</td><td>${esc(b.m[1])}</td><td>${b.jp}</td>${sel(b.id)}</tr>`).join("")}<tr><td></td><td>Cadangan</td><td>${a.cad * jp}</td>${k.M.map(x => { const c = x.efektif && ef.indexOf(x) >= p && ef.indexOf(x) < p + a.cad; return `<td class="mg${x.efektif ? c ? " isi" : "" : " mati"}">${c ? jp : ""}</td>`; }).join("")}</tr></table>
            <p>Kolom abu-abu adalah minggu tidak efektif:</p>${daftar(k.bulan.filter(b => b.mte).map(b => `${BLN[b.bln]}, minggu ke-${b.m.filter(x => !x.efektif).map(x => x.ke).join(", ")}${b.ket ? ": " + esc(b.ket) : ""}`))}${kaki(d)}`;
        }
    };
    /* ---------- kokurikuler ---------- */
    const BENTUK = { lintas: "Pembelajaran kolaboratif lintas disiplin ilmu", kaih: "Gerakan Tujuh Kebiasaan Anak Indonesia Hebat (G7KAIH)", lain: "Cara lain sesuai kebijakan sekolah" };
    const KAIH = ["Bangun pagi", "Beribadah", "Berolahraga", "Makan sehat dan bergizi", "Gemar belajar", "Bermasyarakat", "Tidur cepat"];
    const PERAN = { pai: "nilai dan pembiasaan yang mendasari kegiatan", pancasila: "musyawarah, pembagian tugas, dan kepedulian", bindo: "wawancara, laporan, dan penyajian", matematika: "pengolahan data, biaya, dan ukuran", ipa: "pengamatan, percobaan, dan penjelasan ilmiah", ips: "kaitan dengan masyarakat dan lingkungan setempat", binggris: "istilah dan ringkasan berbahasa Inggris", pjok: "kebugaran, kesehatan, dan keselamatan", informatika: "pencarian informasi dan media digital", seni: "poster, pertunjukan, dan tampilan karya" };
    const TAHAP = ["Mengenali", "Merancang", "Melaksanakan", "Menyajikan", "Merefleksikan"];
    const RUBDIM = {
        "Keimanan dan ketakwaan": ["Perlu diingatkan untuk bersikap baik", "Bersikap baik pada sebagian kegiatan", "Bersikap baik secara konsisten", "Menjadi teladan dan mengajak kawan"],
        "Kewargaan": ["Belum ikut menjaga kepentingan bersama", "Ikut jika diminta", "Aktif menjaga kepentingan bersama", "Memulai tindakan yang bermanfaat bagi orang lain"],
        "Penalaran kritis": ["Menyebutkan masalah tanpa alasan", "Memberi alasan, belum didukung bukti", "Memberi alasan dengan bukti yang tepat", "Membandingkan beberapa bukti dan menilai pilihan terbaik"],
        "Kreativitas": ["Meniru contoh yang ada", "Mengubah sedikit contoh yang ada", "Menghasilkan gagasan sendiri yang bisa dijalankan", "Mengembangkan gagasan baru dan memperbaikinya setelah dicoba"],
        "Kolaborasi": ["Belum menjalankan tugasnya", "Menjalankan tugas jika diingatkan", "Menjalankan tugas dan membantu kawan", "Mengatur kerja kelompok dan melibatkan semua anggota"],
        "Kemandirian": ["Memerlukan bimbingan di setiap langkah", "Mandiri pada sebagian langkah", "Menyelesaikan tugas sendiri tepat waktu", "Mengatur jadwalnya sendiri dan mengevaluasi hasilnya"],
        "Kesehatan": ["Belum menerapkan kebiasaan sehat", "Menerapkan kadang-kadang", "Menerapkan secara teratur", "Menerapkan secara teratur dan mengajak keluarga atau kawan"],
        "Komunikasi": ["Menyampaikan sebagian kecil gagasan", "Menyampaikan gagasan, belum runtut", "Menyampaikan gagasan dengan runtut dan santun", "Menyesuaikan cara penyampaian dengan pendengar dan menjawab pertanyaan"]
    };
    const CONTOH = [
        { judul: "Sekolah Bersih, Sampah Berdaya", tema: "Peduli lingkungan", b: "lintas", dim: ["Kewargaan", "Penalaran kritis", "Kolaborasi"], mp: ["ipa", "matematika", "bindo", "seni"], tujuan: "mengurangi sampah sekolah melalui pendataan, pemilahan, dan pengolahan yang dirancang bersama", produk: "Data sampah sebelum dan sesudah kegiatan, barang olahan, dan poster ajakan", lokasi: "Kelas, halaman sekolah, dan lingkungan sekitar", mitra: "Petugas kebersihan, orang tua, dan pemerintah desa", alat: "Timbangan, sarung tangan, kantong pilah, bahan bekas, dan alat tulis", alur: ["Murid menimbang sampah sekolah selama satu minggu, mencatat jenisnya, dan mencari penyebab terbanyak.", "Kelompok menghitung persentase tiap jenis sampah, lalu menyusun rencana pengurangan dan pembagian tugas.", "Kelompok memilah sampah, membuat kompos atau barang guna, dan mencatat perkembangannya setiap minggu.", "Kelompok memamerkan hasil, menampilkan grafik sebelum dan sesudah, serta mengajak kelas lain ikut serta.", "Murid menilai kebiasaan yang berubah dan menentukan satu kebiasaan yang diteruskan."] },
        { judul: "Tujuh Kebiasaan, Tubuh Bugar", tema: "Generasi sehat dan bugar", b: "kaih", dim: ["Kesehatan", "Kemandirian", "Keimanan dan ketakwaan"], mp: ["pjok", "ipa", "pai", "matematika"], tujuan: "membangun kebiasaan sehat yang dilakukan setiap hari dan memantau perkembangannya sendiri", produk: "Jurnal kebiasaan, grafik perkembangan diri, dan kesepakatan kelas", lokasi: "Rumah, kelas, dan lapangan sekolah", mitra: "Orang tua, puskesmas, dan pemuka agama setempat", alat: "Jurnal kebiasaan, jam atau stopwatch, alat olahraga, dan bekal sehat", alur: ["Murid mencatat kebiasaannya selama tiga hari tanpa penilaian, lalu menemukan kebiasaan yang ingin diperbaiki.", "Murid menetapkan sasaran pribadi yang ringan dan menyepakati cara saling mengingatkan.", "Murid menjalankan dan mengisi jurnal setiap hari. Setiap minggu ada olahraga bersama dan bekal sehat.", "Murid menyajikan grafik perkembangannya sendiri dan menceritakan cara mengatasi hambatan. Data pribadi hanya dibagikan jika murid bersedia.", "Murid memilih kebiasaan yang diteruskan dan membahasnya dengan orang tua."] },
        { judul: "Jejak Budaya Kampungku", tema: "Kearifan lokal", b: "lintas", dim: ["Kewargaan", "Komunikasi", "Kreativitas"], mp: ["ips", "bindo", "seni", "pjok"], tujuan: "mengenal, mendokumentasikan, dan menampilkan satu warisan budaya di lingkungannya", produk: "Buku kecil atau video hasil wawancara dan pertunjukan kelas", lokasi: "Sekolah dan kampung sekitar", mitra: "Tokoh masyarakat, perajin, dan orang tua", alat: "Pedoman wawancara, kamera atau HP guru, alat permainan tradisional, dan alat tulis", alur: ["Murid mendata permainan, makanan, cerita, atau kerajinan yang dikenal keluarganya.", "Kelompok memilih satu warisan, menyusun pertanyaan wawancara, dan meminta izin kepada narasumber.", "Kelompok mewawancarai narasumber, mempraktikkan atau membuatnya, dan mendokumentasikan prosesnya.", "Kelompok menampilkan hasilnya dalam gelar budaya yang dihadiri orang tua dan narasumber.", "Murid menuliskan nilai yang dipelajari dan cara menjaga warisan itu."] },
        { judul: "Hasil Kebun Naik Nilai", tema: "Kewirausahaan", b: "lintas", dim: ["Kreativitas", "Kemandirian", "Kolaborasi"], mp: ["ips", "matematika", "ipa", "informatika"], tujuan: "mengolah bahan pangan setempat menjadi produk yang layak dijual dan menghitung hasilnya dengan jujur", produk: "Contoh produk, perhitungan biaya, dan laporan penjualan", lokasi: "Sekolah dan pasar atau kebun terdekat", mitra: "Petani, pelaku usaha kecil, dan orang tua", alat: "Bahan pangan setempat, alat masak sederhana, kemasan, dan lembar perhitungan", alur: ["Murid mendata hasil kebun di sekitarnya dan mencari produk yang dibutuhkan warga.", "Kelompok memilih produk, menghitung modal dan harga jual, serta merancang kemasan.", "Kelompok membuat contoh produk secara bersih dan aman, meminta pendapat pencicip, lalu memperbaikinya. Guru mendampingi pemakaian alat panas dan tajam.", "Kelompok menjual produk dalam hari pasar sekolah dan mencatat semua transaksi.", "Murid membandingkan rencana dengan hasil, lalu membahas kejujuran dan pembagian keuntungan."] },
        { judul: "Cerdas dan Aman di Dunia Digital", tema: "Kecakapan digital", b: "lintas", dim: ["Penalaran kritis", "Komunikasi", "Kewargaan"], mp: ["informatika", "bindo", "pancasila", "binggris"], tujuan: "memeriksa kebenaran informasi dan menggunakan media digital secara aman serta santun", produk: "Panduan singkat, poster, atau video ajakan", lokasi: "Kelas atau ruang komputer", mitra: "Orang tua dan narasumber setempat", alat: "Contoh pesan atau berita, komputer atau HP bila ada, dan kertas poster", alur: ["Murid mendata kebiasaan memakai HP dan mengumpulkan contoh pesan yang meragukan.", "Kelompok menyusun langkah memeriksa informasi dan memilih sasaran kampanye.", "Kelompok menguji langkah itu pada beberapa contoh, lalu membuat panduan atau video.", "Kelompok menyampaikan panduannya kepada adik kelas atau orang tua.", "Murid menyepakati aturan pribadi tentang waktu layar, sandi, dan data diri."] },
        { judul: "Siaga di Sekolah dan di Rumah", tema: "Tanggap bencana", b: "lintas", dim: ["Penalaran kritis", "Kolaborasi", "Kesehatan"], mp: ["ips", "ipa", "pjok", "matematika"], tujuan: "mengenali risiko bencana di lingkungannya dan menjalankan prosedur keselamatan", produk: "Peta risiko, jalur evakuasi, dan simulasi", lokasi: "Lingkungan sekolah", mitra: "BPBD, puskesmas, dan pemerintah desa", alat: "Denah sekolah, kertas besar, peluit, dan kotak P3K", alur: ["Murid mendata bencana yang pernah terjadi dan bagian sekolah yang berisiko.", "Kelompok membuat peta risiko, jalur evakuasi, dan pembagian peran, lalu memeriksanya bersama guru atau petugas.", "Kelas berlatih evakuasi dan pertolongan pertama sederhana, lalu mengukur waktunya.", "Kelas menjalankan simulasi untuk seluruh sekolah dan menjelaskan peta risikonya.", "Murid memperbaiki prosedur dan menyusun rencana darurat bersama keluarga."] },
        { judul: "Judul kegiatan", tema: "Tema kegiatan", b: "lintas", dim: ["Kolaborasi", "Penalaran kritis"], mp: [], tujuan: "isi tujuan kegiatan di sini", produk: "Isi hasil kegiatan", lokasi: "Isi lokasi", mitra: "Isi mitra", alat: "Isi alat dan bahan", alur: ["Murid mengenali masalah di sekitarnya.", "Kelompok menyusun rencana dan membagi tugas.", "Kelompok menjalankan rencana dan mencatat perkembangannya.", "Kelompok menyajikan hasilnya kepada warga sekolah.", "Murid menilai proses dan menentukan tindak lanjut."] }];
    const slotKo = () => S.kelas + "-" + S.semester + "-" + S.tahun, daftarKo = () => S.koku[slotKo()] || [];
    const jpKo = () => (S.kelas === "9" ? 16 : 18);
    function koAktif() { const l = daftarKo(); return l.find(k => k.id === S.koId) || l[0] || null; }
    function buatKo(i) {
        const c = JSON.parse(JSON.stringify(CONTOH[i])); if (PERAN[S.key] && !c.mp.includes(S.key)) c.mp.unshift(S.key);
        c.id = "k" + Date.now().toString(36); c.jp = Math.max(1, c.mp.length) * jpKo(); (S.koku[slotKo()] = S.koku[slotKo()] || []).push(c); S.koId = c.id;
    }
    const centang = (g, v, t, on) => `<label class="cek"><input type="checkbox" data-kc="${g}" value="${esc(v)}" ${on ? "checked" : ""}>${esc(t)}</label>`;
    function dokKo(d) {
        const k = koAktif(), l = daftarKo();
        const pilihan = `<div class="contoh">${CONTOH.map((c, i) => `<button type="button" data-g="kobuat" data-i="${i}"><strong>${i === CONTOH.length - 1 ? "Mulai dari kosong" : esc(c.judul)}</strong><span>${i === CONTOH.length - 1 ? "Isi sendiri semua bagian" : esc(c.tema)}</span></button>`).join("")}</div>`;
        if (!k) return `<div class="alat"><h2 style="margin-top:0">Pilih kegiatan kokurikuler</h2><p>Kokurikuler memperkuat dimensi profil lulusan dan biasanya dikerjakan beberapa mapel bersama. Pilih contoh, lalu sesuaikan isinya.</p>${pilihan}</div>`;
        const tersedia = k.mp.length * jpKo(), jp = bagi(k.jp, [15, 15, 45, 15, 10]), jpm2 = k.mp.length ? bagi(k.jp, k.mp.map(() => 1)) : [], ed = (f, v) => sunt("ko", f, v !== undefined ? v : k[f]);
        return `<div class="alat kotak" style="margin-bottom:14px"><div class="dua" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))"><label class="f">Kegiatan<select data-ko="id">${pil(l.map(x => [x.id, x.judul]), k.id)}</select></label><label class="f">Bentuk<select data-ko="b">${pil(Object.entries(BENTUK), k.b)}</select></label><label class="f">Alokasi waktu (JP)<input type="number" min="5" max="360" data-ko="jp" value="${k.jp}"></label></div>
            <fieldset><legend>Dimensi profil lulusan yang dikuatkan</legend>${DIMENSI.map(x => centang("dim", x, x, k.dim.includes(x))).join("")}</fieldset><fieldset><legend>Mapel yang terlibat</legend>${Object.keys(PERAN).map(x => centang("mp", x, K[x].s, k.mp.includes(x))).join("")}</fieldset>
            <details><summary>Tambah kegiatan lain</summary>${pilihan}</details><div class="aksi" style="margin:12px 0 0"><button type="button" data-g="kohapus">Hapus kegiatan ini</button></div></div>
            ${k.jp > tersedia ? `<div class="catatan alat">Waktu ${k.jp} JP melebihi jam kokurikuler ${k.mp.length} mapel dalam satu semester, yaitu ${tersedia} JP. Tambah mapel atau kurangi waktunya.</div>` : ""}${k.dim.length > 3 || !k.dim.length ? `<div class="catatan alat">Sebaiknya pilih satu sampai tiga dimensi supaya kegiatannya terarah.</div>` : ""}
            <h1>PERENCANAAN KOKURIKULER</h1><table><tr><td>Satuan pendidikan</td><td>${esc(d.sekolah)}</td></tr><tr><td>Kelas, semester, tahun</td><td>${d.romawi}, ${d.semester.toLowerCase()}, ${esc(d.tahun)}</td></tr><tr><td>Judul kegiatan</td>${ed("judul")}</tr><tr><td>Tema</td>${ed("tema")}</tr><tr><td>Bentuk kegiatan</td><td>${BENTUK[k.b]}</td></tr><tr><td>Alokasi waktu</td><td>${k.jp} JP</td></tr><tr><td>Lokasi</td>${ed("lokasi")}</tr></table>
            <h2>1. Dimensi dan tujuan</h2><table><tr><td>Dimensi profil lulusan</td><td>${esc(k.dim.join(", "))}</td></tr><tr><td>Tujuan: murid mampu</td>${ed("tujuan")}</tr><tr><td>Hasil kegiatan</td>${ed("produk")}</tr></table>
            <h2>2. Mata pelajaran yang terlibat</h2>${tabel(["Mata pelajaran", "JP", "Peran dalam kegiatan"], k.mp.map((m, i) => [esc(K[m].s), jpm2[i], besar(PERAN[m])]))}
            <h2>3. Alur kegiatan</h2><table><tr><th>Tahap</th><th>JP</th><th>Kegiatan</th></tr>${TAHAP.map((t, i) => `<tr><td>${t}</td><td>${jp[i]}</td>${ed("alur|" + i, k.alur[i])}</tr>`).join("")}</table>
            <h2>4. Dukungan</h2><table><tr><td>Kemitraan</td>${ed("mitra")}</tr><tr><td>Alat dan bahan</td>${ed("alat")}</tr><tr><td>Pendampingan</td><td>Guru memeriksa keamanan tempat dan alat, membagi kelompok secara beragam, dan menyesuaikan peran untuk murid yang memerlukan dukungan.</td></tr></table>
            <h2>5. Asesmen</h2>${tabel(["Waktu", "Cara", "Dipakai untuk"], [["Selama kegiatan", "Pengamatan, jurnal, dan catatan kemajuan kelompok", "Memberi umpan balik dan memperbaiki kerja"], ["Akhir kegiatan", "Penilaian hasil, penyajian, dan refleksi diri", "Menyusun deskripsi perkembangan murid"]])}<h3>Rubrik</h3>${tabel(["Dimensi", "Mulai berkembang", "Berkembang", "Cakap", "Mahir"], k.dim.map(x => [x].concat(RUBDIM[x])))}
            <h3>Contoh deskripsi untuk rapor</h3><p>Ananda menunjukkan perkembangan pada dimensi ${esc((k.dim[0] || "").toLowerCase())} melalui kegiatan "${esc(k.judul)}", dan perlu terus dilatih pada dimensi ${esc((k.dim[1] || k.dim[0] || "").toLowerCase())}.</p>
            <h2>6. Evaluasi dan tindak lanjut</h2>${daftar(["Bagian mana yang berjalan sesuai rencana?", "Siapa yang belum banyak terlibat, dan mengapa?", "Kebiasaan atau hasil apa yang akan diteruskan setelah kegiatan selesai?"], "ol")}${kaki(d)}
            <h2>Lampiran. ${k.b === "kaih" ? "Jurnal tujuh kebiasaan" : "Catatan kemajuan kelompok"}</h2>${k.b === "kaih" ? `<p>Nama: ........................................ Minggu ke: ............</p>${tabel(["Kebiasaan", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"], KAIH.map(x => [x, "", "", "", "", "", "", ""]))}<p>Kebiasaan yang paling membantu saya minggu ini: ........................................</p>` : tabel(["Tanggal", "Yang dikerjakan", "Kendala", "Langkah berikutnya"], Array.from({ length: 5 }, () => ["", "", "", ""]))}`;
    }

    DOK.koku = dokKo;
    /* Urutan ini juga dipakai menu kiri (data.js). */
    const LANGKAH = window.LANGKAH_AJAR, posisi = () => LANGKAH.findIndex(l => l[0] === (tab === "pmodul" ? "modul" : tab));
    const NAMADOK = { cp: "CP", tp: "TP", atp: "ATP", kktp: "KKTP", hari: "Hari efektif", prota: "Prota", promes: "Promes", koku: "Kokurikuler", kisi: "Kisi-kisi soal" }, LANSKAP = { kisi: 1, atp: 1, kktp: 1, promes: 1 };
    /* Salinan bersih untuk Word dan cetak: alat dibuang, isian angka menjadi teks. */
    function bersihDok(el, nama) {
        const c = el.cloneNode(true);
        c.querySelectorAll(".alat").forEach(e => e.remove());
        c.querySelectorAll("input").forEach(e => e.replaceWith(e.value));
        c.querySelectorAll("[contenteditable]").forEach(e => e.removeAttribute("contenteditable"));
        c.className = "dok-modul"; if (LANSKAP[nama]) c.dataset.lanskap = "1";
        return c;
    }
    function dokBaru(nama) { const e = document.createElement("div"); e.innerHTML = DOK[nama](data()); return bersihDok(e, nama); }

    /* ---------- layar ---------- */
    const CSS = `
    .mj{display:grid;grid-template-columns:320px minmax(0,1fr);gap:20px;align-items:start}
    .mj .kotak{background:#fff;border:1px solid #cbd5e1;border-radius:16px;padding:18px}
    .mj label.f{display:block;font-size:13px;font-weight:600;color:#334155;margin-bottom:12px}
    .mj input:not([type=radio]),.mj select,.mj textarea{display:block;width:100%;margin-top:5px;padding:9px 11px;min-height:42px;border:1px solid #94a3b8;border-radius:10px;background:#fff;font:inherit;font-size:15px;font-weight:500;color:#0f172a}
    .mj .dua{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
    .mj .tiga{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 12px}.mj [data-bila][hidden]{display:none}.mj .kisi{border-collapse:collapse;width:100%;font-size:14px}.mj .kisi th,.mj .kisi td{border:1px solid #cbd5e1;padding:5px 9px;text-align:left}.mj .kisi th{background:#e8eef8}.mj .aksi button:disabled{opacity:.5;cursor:not-allowed}
    .mj .materi{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr))}.mj .materi .cek{padding:8px 12px;line-height:1.35}.dok-modul .kisi td:first-child{text-align:center}
    .mj h2.jd{font-size:16px;font-weight:800;margin:4px 0 12px}
    .mj details{border-top:1px solid #e2e8f0;padding-top:12px;margin-top:4px}.mj summary{cursor:pointer;font-weight:700;font-size:14px;margin-bottom:12px}
    .mj .tb{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px}
    .mj .tb button,.mj .aksi button{min-height:42px;padding:0 15px;border:1px solid #94a3b8;border-radius:10px;background:#fff;font-weight:600;font-size:14px;cursor:pointer}
    .mj .tb button.on{background:#0f1e3d;border-color:#0f1e3d;color:#fff}.mj .aksi button.utama{background:#1d4ed8;border-color:#1d4ed8;color:#fff}
    .mj .aksi{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
    .mj .catatan{background:#fffbeb;border:1px solid #fcd34d;color:#78350f;border-radius:12px;padding:11px 14px;font-size:14px;line-height:1.5;margin-bottom:12px}
    .mj .pakai{min-height:34px;padding:0 10px;border:1px solid #94a3b8;border-radius:8px;background:#fff;font-weight:600;font-size:13px;cursor:pointer}
    .mj .total{font-size:14px;color:#334155;margin:-2px 0 14px}
    .mj pre{white-space:pre-wrap;word-break:break-word;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:14px;font:13px/1.6 ui-monospace,Consolas,monospace;max-height:440px;overflow:auto;margin:0}
    .mj textarea{min-height:200px;font:13px/1.6 ui-monospace,Consolas,monospace;resize:vertical}
    .dok-modul{color:#0f172a;font-size:15px;line-height:1.6;outline:none}
    .dok-modul h1{font-size:22px;font-weight:800;text-align:center;margin:0}.dok-modul h2{font-size:19px;font-weight:800;margin:26px 0 8px;color:#0f1e3d}.dok-modul h3{font-size:16px;font-weight:700;margin:18px 0 6px;color:#1d4ed8}.dok-modul h4{font-size:15px;font-weight:700;margin:14px 0 6px}
    .dok-modul p{margin:0 0 8px}.dok-modul .tengah{text-align:center;margin-bottom:12px}.dok-modul ul{list-style:disc;padding-left:22px;margin:0 0 8px}.dok-modul ol{list-style:decimal;padding-left:24px;margin:0 0 8px}
    .dok-modul table{width:100%;border-collapse:collapse;margin:6px 0 12px}.dok-modul td,.dok-modul th{border:1px solid #94a3b8;padding:6px 9px;text-align:left;vertical-align:top}.dok-modul th{background:#e8eef8;font-weight:700}
    .dok-modul .ttd td{border:0;width:50%;padding-top:18px}.dok-modul .gbr{margin:10px 0}.dok-modul svg{max-width:100%;height:auto;display:block;margin:0 auto}
    #lembarModul{overflow-x:auto}
    .mj.luas{grid-template-columns:minmax(0,1fr);gap:14px}.mj.luas [data-form]{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:0 14px;padding-bottom:6px}.mj.luas [data-form]>h2,.mj.luas [data-form]>p,.mj.luas [data-form]>details{grid-column:1/-1}.mj.luas [data-form]>.dua{display:contents}
    .mj .grup{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.mj .grup>span{font-size:13px;font-weight:700;color:#475569;min-width:92px}.mj .tb{flex-direction:column;align-items:flex-start}
    .dok-modul .sunt{cursor:text}.dok-modul .sunt:hover{background:#eff6ff}.dok-modul .sunt:focus{outline:2px solid #1d4ed8;outline-offset:-2px;background:#fff}
    .dok-modul td input[type=number]{width:62px;min-height:36px;margin:0;padding:4px 6px}.dok-modul .atur{white-space:nowrap}.dok-modul .atur button,.dok-modul .tk{min-height:36px;min-width:36px;padding:0 8px;margin:0 4px 4px 0;border:1px solid #94a3b8;border-radius:8px;background:#fff;font-size:13px;font-weight:600;cursor:pointer}.dok-modul button:disabled{opacity:.4;cursor:default}
    .dok-modul .mg{text-align:center;padding:5px 2px;min-width:24px}.dok-modul .mati{background:#cbd5e1}.dok-modul .isi{background:#bfdbfe;font-weight:700}
    .dok-modul .lepas td{color:#64748b;background:#f8fafc}.dok-modul td input[type=checkbox],.mj .cek input{width:22px;height:22px;min-height:0;margin:0;display:block;accent-color:#1d4ed8;flex:none}.dok-modul .hitung{font-size:14px;font-weight:600;color:#475569}
    .mj fieldset{border:0;padding:0;margin:0 0 12px;display:flex;flex-wrap:wrap;gap:8px}.mj legend{font-size:13px;font-weight:600;color:#334155;margin-bottom:6px}.mj .cek{display:flex;gap:8px;align-items:center;min-height:42px;padding:0 12px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer}
    .mj .contoh{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}.mj .contoh button{text-align:left;padding:14px;border:1px solid #94a3b8;border-radius:12px;background:#fff;cursor:pointer}.mj .contoh button:hover{border-color:#1d4ed8;background:#eff6ff}.mj .contoh span{display:block;font-size:14px;color:#475569;margin-top:2px}
    .mj label.langkah-hp{display:none;margin:0;width:100%}.side-collapsed + main .mj label.langkah-hp{display:block;max-width:360px}
    .mj .lanjut{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;margin-top:18px}.mj .lanjut button{min-height:46px;padding:0 18px;border:1px solid #94a3b8;border-radius:10px;background:#fff;font-weight:600;font-size:15px;cursor:pointer}.mj .lanjut .utama{background:#1d4ed8;border-color:#1d4ed8;color:#fff}
    @media(max-width:1023px){.mj label.langkah-hp{display:block}.mj .lanjut button{flex:1 1 200px}}
    .dok-modul td input[type=text]{min-height:38px;margin:0;padding:5px 8px;min-width:190px;font-size:14px}
    @media print{.dok-modul+.dok-modul{break-before:page}.dok-modul .mati,.dok-modul .isi{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
    @media(max-width:1023px){.mj{grid-template-columns:minmax(0,1fr)}}
    @media print{#printCardsArea .dok-modul{font-size:11pt}.dok-modul h2,.dok-modul h3,.dok-modul h4{break-after:avoid}.dok-modul tr,.dok-modul .gbr{break-inside:avoid}.dok-modul tr:first-child{break-after:avoid}.dok-modul th{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;

    const PETA = [[/pjok|jasmani|olahraga/i, "pjok"], [/matematika/i, "matematika"], [/pengetahuan sosial|\bips\b/i, "ips"], [/pengetahuan alam|\bipa\b/i, "ipa"], [/bahasa indonesia|\bb\.? ?indo/i, "bindo"], [/bahasa inggris|\bb\.? ?ing/i, "binggris"], [/koding|artifisial|\bkka\b/i, "kka"], [/informatika|\btik\b/i, "informatika"], [/makassar|mangkasar|bahasa daerah|muatan lokal|mulok/i, "makassar"], [/pancasila|ppkn|pkn|kewarganegaraan/i, "pancasila"], [/seni|prakarya/i, "seni"], [/agama islam|\bpai\b|budi pekerti/i, "pai"]];
    let tunggu = 0, S = null, box = null, tab = "cp", hasil = "", sunting = false;
    /* ---------- simpan ke akun guru. Salinan di perangkat dipakai saat internet putus. ---------- */
    let L = {}, SEK = {}, pemilik = "", tKirim = 0, sibuk = false, belumPasang = false, konflik = null, tModul = 0, urutUbah = 1;
    const kunciL = () => "matabe_perangkat_v2_" + pemilik, isiL = k => (L[k] ? L[k].d : null) || null, modulK = () => "modul|" + S.id;
    const tulisL = () => { try { localStorage.setItem(kunciL(), JSON.stringify(L)); return true; } catch (e) { return false; } };
    function muatL() {
        pemilik = activeTeacher.id; L = {}; SEK = {}; konflik = null; belumPasang = false; clearTimeout(tKirim); clearTimeout(tModul);
        try { L = JSON.parse(localStorage.getItem(kunciL()) || "null") || {}; if (!L["atur|"]) { const lama = JSON.parse(localStorage.getItem("matabe_modul_v1_" + pemilik) || "null"); if (lama) L["atur|"] = { d: lama, versi: 0, kotor: urutUbah++ }; } } catch (e) { L = {}; }
    }
    function status(t, tombol) { const e = box && box.querySelector("[data-status]"); if (e) e.innerHTML = esc(t) + (tombol ? ` <button type="button" class="pakai" data-g="${tombol[0]}">${tombol[1]}</button>` : ""); }
    function ubah(k, d) {
        L[k] = { d, versi: L[k] ? L[k].versi : 0, kotor: urutUbah++ + Date.now() };
        const lokal = tulisL();
        if (belumPasang) { status(lokal ? "Tersimpan di perangkat ini saja. Penyimpanan akun belum dipasang." : "Belum tersimpan. Unduh Word agar tidak hilang."); return; }
        if (konflik) { status("Ada versi lain dari perangkat berbeda, jadi perubahan di sini belum tersimpan ke akun.", ["punyaku", "Pakai yang di layar ini"]); return; }
        status("Menyimpan…"); clearTimeout(tKirim); tKirim = setTimeout(kirim, 1200);
    }
    const milikku = p => pemilik === p && activeTeacher && activeTeacher.id === p;
    function gagal(e) {
        const m = String((e && e.message) || e);
        if (/PGRST202|^404/.test(m)) { belumPasang = true; status("Tersimpan di perangkat ini saja. Penyimpanan akun belum dipasang."); return; }
        if (/^401|^403|Login guru|sesi/i.test(m)) { status("Tersimpan di perangkat ini. Masuk ulang agar tersimpan ke akun."); return; }
        if (/terlalu besar|batas/.test(m)) { status("Belum tersimpan ke akun karena datanya terlalu besar. Unduh Word sebagai cadangan."); return; }
        status("Tersimpan di perangkat ini. Pengiriman ke akun dicoba lagi otomatis."); clearTimeout(tKirim); tKirim = setTimeout(kirim, 15000);
    }
    async function kirim() {
        if (sibuk || konflik || belumPasang) return;
        const p = pemilik; if (!milikku(p)) return;
        sibuk = true;
        try {
            for (;;) {
                const k = Object.keys(L).find(x => L[x].kotor); if (!k) break;
                const o = L[k], tanda = o.kotor, i = k.indexOf("|");
                const r = await sbRpc("matabe_perangkat_simpan", { p_jenis: k.slice(0, i), p_kunci: k.slice(i + 1), p_data: o.d, p_versi: o.versi });
                if (!milikku(p)) return;
                if (r && r.konflik) { tanya(k, r); return; }
                const kini = L[k]; kini.versi = r.versi; if (kini.kotor === tanda) { kini.kotor = 0; if (!kini.d) delete L[k]; }
                tulisL();
            }
            status("Tersimpan di akun Anda.");
        } catch (e) { if (milikku(p)) gagal(e); }
        finally { sibuk = false; if (pemilik !== p) kirim(); }
    }
    function tanya(k, r) {
        konflik = { k, r }; status("Ada versi lain dari perangkat berbeda, jadi perubahan di sini belum tersimpan ke akun.", ["punyaku", "Pakai yang di layar ini"]);
        openDialog({ title: "Data Sudah Diubah di Perangkat Lain", message: (k === "atur|" ? "Perencanaan" : "Modul ini") + " sudah diubah dari HP atau laptop lain. Muat versi terbaru? Perubahan yang belum tersimpan di layar ini akan diganti.", showCancel: true, confirmText: "Muat versi terbaru", onConfirm: () => { if (!konflik || konflik.r !== r) return; terima(k, r); konflik = null; segar(); kirim(); } });
    }
    const terima = (k, r) => { if (r.data) L[k] = { d: r.data, versi: r.versi, kotor: 0 }; else delete L[k]; tulisL(); };
    function segar() { const t = tab; S = awalS(); tab = t; sunting = false; rapikan(); gambarForm(); gambar(); }
    async function ambilAkun() {
        const p = pemilik; let berubah = false, r;
        try { r = await sbRpc("matabe_perangkat_ambil"); } catch (e) { if (milikku(p)) gagal(e); return false; }
        if (!milikku(p) || !r) return false;
        if (JSON.stringify(SEK) !== JSON.stringify(r.sekolah || {})) { SEK = r.sekolah || {}; berubah = true; }
        belumPasang = false;
        const ada = {};
        for (const x of r.isi || []) { const k = x.jenis + "|" + x.kunci; ada[k] = 1; if (!L[k] || (!L[k].kotor && L[k].versi !== x.versi)) { terima(k, x); berubah = true; } }
        Object.keys(L).forEach(k => { if (!ada[k] && !L[k].kotor) { delete L[k]; berubah = true; } else if (!ada[k]) L[k].versi = 0; });
        tulisL(); status("Tersimpan di akun Anda."); if (!konflik) kirim();
        return berubah;
    }
    /* Isi modul berasal dari ketikan guru sendiri, tetapi tetap dibersihkan sebelum ditampilkan. */
    function aman(h) {
        const d = new DOMParser().parseFromString(String(h || ""), "text/html");
        d.querySelectorAll("script,style,iframe,object,embed,link,meta,base,form,input,button,textarea,select,foreignObject,animate,set,use,a,img,video,audio").forEach(e => (e.localName === "a" ? e.replaceWith(...e.childNodes) : e.remove()));
        d.querySelectorAll("*").forEach(e => [...e.attributes].forEach(a => { if (/^on|href$|^src|^style$/i.test(a.name)) e.removeAttribute(a.name); }));
        return d.body.innerHTML;
    }
    function simpanModul() {
        clearTimeout(tModul); if (!sunting || tab !== "modul") return;
        const e = box.querySelector(".dok-modul"); if (!e) return; sunting = false;
        ubah(modulK(), { html: aman(e.innerHTML), pertemuan: S.pertemuan, jp: S.jp, menit: S.menit, waktu: new Date().toISOString() });
    }

    function awalS() {
        const cocok = PETA.find(p => p[0].test(activeTeacher.subject || "")), kini = new Date(), b = kini.getMonth(), th = kini.getFullYear() - (b < 6 ? 1 : 0);
        const tk = ((activeTeacher.allowedRombels || []).concat(getKnownRombels()).map(r => /^(IX|9)/i.test(r) ? "9" : /^(VIII|8)/i.test(r) ? "8" : /^(VII|7)/i.test(r) ? "7" : "").filter(Boolean))[0] || "7";
        const dasar = { key: cocok ? cocok[1] : "", kelas: tk, semester: b < 6 ? "Genap" : "Ganjil", id: "", pertemuan: 2, jp: 2, menit: 40, siswa: 26, hari: 5, cadangan: 1, jpm: {}, urut: {}, buang: {}, minggu: {}, tp: {}, kk: {}, cp: {}, he: {}, tambah: {}, koku: {}, koId: "", tahun: th + "/" + (th + 1), nip: "", kepsek: "", nipKepsek: "", tempat: "", soal: { PG: 10, PGK: 3, BS: 3, JODOH: 0, ISIAN: 2, ESSAY: 2, konteks: "daerah pedesaan Kabupaten Jeneponto, Sulawesi Selatan", catatan: "" } };
        const lama = JSON.parse(JSON.stringify(isiL("atur|") || {}));
        const s = Object.assign(dasar, lama, { soal: Object.assign(dasar.soal, lama.soal) });
        if (cocok) s.key = cocok[1];
        if (!s.soal.lv) { // pengaturan versi lama
            const t = s.soal.tingkat, l = Number(s.soal.lit) || 50;
            s.soal.lv = { mudah: "40:40:20", sulit: "20:40:40" }[t] || "30:40:30";
            s.soal.un = l === 50 && ["makassar", "bindo", "binggris"].includes(s.key) ? "60:10:30" : l > 50 ? "70:30:0" : l < 50 ? "30:70:0" : "50:50:0";
            delete s.soal.tingkat; delete s.soal.lit;
        }
        s.guruId = activeTeacher.id;
        return s;
    }
    function rapikan() {
        if (!K[S.key]) S.key = "pjok";
        if (!K[S.key].m[S.kelas]) S.kelas = "7"; if (S.semester !== "Genap") S.semester = "Ganjil";
        const l = daftarMateri(S.semester); if (!l.some(m => m[0] === S.id)) S.id = l[0][0];
        S.pertemuan = jepit(S.pertemuan, 1, 12, 2); S.jp = jepit(S.jp, 1, 6, 2); S.menit = jepit(S.menit, 25, 60, 40); S.siswa = jepit(S.siswa, 1, 60, 26); S.hari = Number(S.hari) === 6 ? 6 : 5; S.cadangan = jepit(S.cadangan, 0, 6, 1); if (!/^\d{4}\/\d{4}$/.test(S.tahun)) { const a = parseInt(S.tahun, 10) || new Date().getFullYear(); S.tahun = a + "/" + (a + 1); }
        ["jpm", "urut", "buang", "minggu", "tp", "kk", "cp", "he", "tambah", "koku", "ki"].forEach(k => { if (!S[k] || typeof S[k] !== "object") S[k] = {}; });
        ["PG", "PGK", "BS", "ISIAN", "ESSAY"].forEach(k => { S.soal[k] = jepit(S.soal[k], 0, 40, 0); }); S.soal.JODOH = jepit(S.soal.JODOH, 0, 8, 0); rapikanSoal(S.soal);
    }
    function data() {
        rapikan();
        const mapel = K[S.key], materi = daftarMateri(S.semester).find(m => m[0] === S.id), isi = Object.assign({}, ISI[S.id] || isiUmum(S.key, materi));
        const C = P.cp[S.key].el, kata = t => new Set(t.toLowerCase().replace(/pengukuran/g, "ukur").match(/[a-z']{4,}/g) || []), punya = kata(materi[2]);
        const cocokEl = C.map((e, i) => [e[0], S.cp[S.key + i] || e[1]]).filter(e => [...kata(e[0])].some(k => punya.has(k)));
        isi.cp = ((cocokEl.length ? cocokEl : C)).map(e => [e[0], esc(e[1])]);
        return Object.assign({}, S, { mapel, materi, isi, romawi: { 7: "VII", 8: "VIII", 9: "IX" }[S.kelas], kepsek: S.kepsek || SEK.kepsek || "", nipKepsek: S.nipKepsek || SEK.nip || "", guru: activeTeacher.name, sekolah: examConfig.schoolName, jad: jadwal(isi, S.pertemuan, S.jp * S.menit) });
    }
    const simpan = () => { const c = JSON.parse(JSON.stringify(S)); delete c.guruId; ubah("atur|", c); };
    const pil = (o, v) => o.map(([a, b]) => `<option value="${esc(a)}"${String(a) === String(v) ? " selected" : ""}>${esc(b)}</option>`).join("");
    const isian = (n, l, a) => `<label class="f">${l}<input data-s="${n}" value="${esc(S[n])}" ${a || ""}></label>`, isianQ = (n, l, a) => `<label class="f">${l}<input data-q="${n}" value="${esc(S.soal[n])}" ${a || ""}></label>`, angka = 'type="number" inputmode="numeric"';

    function form() {
        rapikan();
        const cocok = PETA.some(p => p[0].test(activeTeacher.subject || "")), l = daftarMateri(S.semester);
        return `<h2 class="jd">Pengaturan</h2>${cocok ? `<p class="total">Mapel mengikuti akun Anda: <strong>${esc(K[S.key].s)}</strong></p>` : `<label class="f">Mata pelajaran<select data-s="key">${pil(Object.keys(K).map(k => [k, K[k].s]), S.key)}</select></label>`}
        <div class="dua"><label class="f">Kelas<select data-s="kelas">${pil([["7", "VII"], ["8", "VIII"], ["9", "IX"]], S.kelas)}</select></label><label class="f">Semester<select data-s="semester">${pil([["Ganjil", "Ganjil"], ["Genap", "Genap"]], S.semester)}</select></label></div>
        ${RENCANA() ? "" : `<label class="f">Materi<select data-s="id">${pil(l.map((m, i) => [m[0], (i + 1) + ". " + m[1] + (ISI[m[0]] ? " (lengkap)" : "")]), S.id)}</select></label>`}
        ${RENCANA() ? `<details>` : `<div class="dua">${isian("pertemuan", "Jumlah pertemuan", angka + ' min="1" max="12"')}${isian("jp", "JP tiap pertemuan", angka + ' min="1" max="6"')}${isian("menit", "Menit tiap JP", angka + ' min="25" max="60"')}${isian("siswa", "Jumlah murid", angka + ' min="1" max="60"')}</div>
        <p class="total" data-total></p>${petunjukJp()}
        <details>`}<summary>Identitas dan pengesahan</summary>${isian("nip", "NIP guru")}${isian("kepsek", "Nama kepala sekolah", `placeholder="${esc(SEK.kepsek || "")}"`)}${isian("nipKepsek", "NIP kepala sekolah", `placeholder="${esc(SEK.nip || "")}"`)}${isian("tempat", "Tempat dan tanggal", 'placeholder="Jeneponto, 5 Januari 2027"')}${isian("tahun", "Tahun pelajaran")}</details>`;
    }
    const RENCANA = () => !!DOK[tab] || tab === "soal";
    function petunjukJp() { const j = jpAtp(S.id), p = Math.max(1, Math.round(j / S.jp)); return j ? `<p class="total">ATP memberi ${j} JP untuk materi ini.${j !== S.pertemuan * S.jp ? ` <button type="button" class="pakai" data-g="pakaiJp" data-n="${p}">Pakai ${p} pertemuan</button>` : ""}</p>` : ""; }
    const formKisi = () => { const pilih = materiUji(), B = alur(S.semester).baris; return `<div class="kotak" style="margin-bottom:14px"><h2 class="jd">Susunan soal</h2>
        <label class="f">Jenis asesmen<select data-q="uji">${pil(UJIAN.map(u => [u, u]), S.soal.uji)}</select></label>
        <fieldset class="materi"><legend>Materi yang diujikan</legend>${B.map(b => `<label class="cek"><input type="checkbox" data-lm="${esc(b.id)}" ${pilih.includes(b.id) ? "checked" : ""}><span>${b.kode} ${esc(b.m[1])}</span></label>`).join("")}</fieldset><p class="total">${B.length > 1 ? `<button type="button" class="pakai" data-g="semuaMateri">Pilih semua materi</button> ` : ""}Daftar ini mengikuti ATP semester ${S.semester.toLowerCase()}.</p>
        <div class="dua" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))">${JENIS.map(k => isianQ(k, { PG: "Pilihan ganda", PGK: "PG kompleks", BS: "Benar atau salah", JODOH: "Menjodohkan", ISIAN: "Isian singkat", ESSAY: "Uraian" }[k], angka + ' min="0" max="40"')).join("")}</div>
        <p class="total" data-jumlah></p>
        ${perbandingan("lv", "Tingkat kesulitan", RASIO_LV, ["Mudah", "Sedang", "Sulit"])}
        ${perbandingan("un", "Literasi dan numerasi", RASIO_UN, ["Literasi", "Numerasi", "Materi biasa"])}
        <div class="dua"><label class="f">Soal bergambar<select data-q="gbr">${pil([["tidak", "Tidak ada"], ["rata", "Ada, nomornya dibagi aplikasi"], ["nomor", "Ada, saya tentukan nomornya"]], S.soal.gbr)}</select></label><div data-bila="rata">${isianQ("gJml", "Jumlah soal bergambar", angka + ' min="1" max="40"')}</div><div data-bila="nomor">${isianQ("gNo", "Nomor soal bergambar", 'placeholder="Misalnya: 2, 5, 8-10"')}</div></div>
        <p class="catatan" data-periksa role="status" hidden></p></div>`; };
    const formSoal = () => `<div class="kotak" style="margin-bottom:14px"><h2 class="jd">Kisi-kisi yang dipakai</h2><p class="total" data-jumlah></p><p class="catatan" data-periksa role="status" hidden></p><div class="aksi"><button type="button" data-tab="kisi">Lihat atau ubah kisi-kisi</button></div>
        <h2 class="jd">Cara menulis soal</h2><div class="dua"><label class="f">Panjang bacaan<select data-q="bacaan">${pil([["pendek", "Pendek (40 sampai 80 kata)"], ["sedang", "Sedang (80 sampai 150 kata)"], ["panjang", "Panjang (150 sampai 250 kata)"]], S.soal.bacaan)}</select></label>${S.key === "makassar" ? `<label class="f">Tulisan soal<select data-q="aksara">${pil([["latin", "Bahasa Makassar, huruf Latin"], ["lontara", "Huruf Latin dan aksara Lontara"]], pakaiLontara(data()) ? "lontara" : "latin")}</select></label>` : ""}</div>
        ${isianQ("konteks", "Lingkungan murid, untuk konteks soal")}${isianQ("catatan", "Permintaan khusus (boleh kosong)", 'placeholder="Misalnya: untuk remedial"')}</div>`;

    const perbandingan = (x, judul, R, nama) => `<label class="f" style="margin-bottom:6px">${judul}<select data-q="${x}">${pil(R.map(r => [r[0], r[1] + " (" + r[0].replace(/:/g, " : ") + ")"]).concat([["sendiri", "Atur sendiri jumlahnya"]]), S.soal[x])}</select></label><div class="tiga">${nama.map((n, i) => isianQ(x + i, n, angka + ' min="0" max="200"')).join("")}</div>`;
    /* Perbarui angka, pemeriksaan, dan prompt tanpa menggambar ulang, supaya ketikan dan klik guru tidak terputus. */
    function segarSoal() {
        const d = data(), p = box.querySelector("[data-panel]"), T = tujuanUji(), H = kisi(S.soal, T), rusak = H.salah.length > 0;
        p.querySelectorAll("[data-q]").forEach(e => { if (e.tagName === "SELECT" ? e.dataset.q !== "aksara" : e !== document.activeElement || e.type === "number") if (e.value !== String(S.soal[e.dataset.q])) e.value = S.soal[e.dataset.q]; });
        p.querySelectorAll("[data-bila]").forEach(e => { e.hidden = e.dataset.bila !== S.soal.gbr; });
        let n = 0; const m = [...new Set(T.map(t => t.m[1]))];
        p.querySelector("[data-jumlah]").textContent = (H.N ? `Jumlah ${H.N} soal: ` + JENIS.filter(k => S.soal[k]).map(k => { const a = n + 1; n += S.soal[k]; return `nomor ${a}${n > a ? "-" + n : ""} ${FORMAT[k][0].toLowerCase()}`; }).join(", ") + "." : "") + (tab === "soal" && m.length ? ` Materi: ${m.length > 2 ? m.length + " materi" : m.join("; ")}. Mudah ${S.soal.lv0}, sedang ${S.soal.lv1}, sulit ${S.soal.lv2}. Literasi ${S.soal.un0}, numerasi ${S.soal.un1}, materi biasa ${S.soal.un2}.${H.gambar.length ? ` Bergambar: nomor ${H.gambar.join(", ")}.` : ""}` : "");
        const c = p.querySelector("[data-periksa]"), pesan = rusak ? H.salah : H.kosong.length ? [`${H.kosong.length} tujuan belum mendapat soal karena jumlah soalnya sedikit.`] : [];
        c.hidden = !pesan.length; c.innerHTML = pesan.map(esc).join("<br>");
        if (tab === "kisi") {
            p.querySelector("[data-hasilkisi]").hidden = rusak;
            p.querySelector("[data-dok]").innerHTML = DOK.kisi(d);
        } else {
            p.querySelector("[data-a=salinSoal]").disabled = rusak;
            p.querySelector("[data-teks]").textContent = promptSoal(d);
        }
    }
    /* Indikator dari AI: "1. Disajikan …" atau baris tabel. */
    function pakaiIndikator(teks) {
        const H = kisi(S.soal, tujuanUji()), k = kunciKisi(), u = S.ki[k] || {}; let n = 0;
        String(teks).split("\n").forEach(b => {
            const x = b.replace(/\*\*|`/g, "").trim(), sel = /^\|/.test(x) ? x.replace(/^\||\|$/g, "").split("|").map(v => v.trim()) : null;
            const m = sel ? /^\d+\.?$/.test(sel[0]) && [0, sel[0], sel[sel.length - 1]] : x.match(/^(\d{1,3})\s*[.)]\s*(.+)$/), r = m && H.baris[parseInt(m[1], 10) - 1];
            if (!r || m[2].length < 15) return;
            u[r.no] = [sidik(r, H.T[r.tp - 1]), m[2].slice(0, 400)]; n++;
        });
        if (n) simpanKi(k, u);
        return [n, H.N];
    }
    function simpanKi(k, u) { delete S.ki[k]; S.ki[k] = u; Object.keys(S.ki).slice(0, -12).forEach(x => { delete S.ki[x]; }); }

    function gambarForm() { const sv = tab === "modul" && S.id && isiL(modulK()); if (sv) ["pertemuan", "jp", "menit"].forEach(k => { if (sv[k]) S[k] = sv[k]; }); box.querySelector("[data-form]").innerHTML = form(); const w = S.jp * S.menit, t = box.querySelector("[data-total]"); box.firstElementChild.classList.toggle("luas", RENCANA()); if (t) t.textContent = `Total ${S.pertemuan} x ${w} menit = ${S.pertemuan * w} menit.`; }
    function gambar() {
        const d = data(), p = box.querySelector("[data-panel]");
        const li = posisi(), sb = LANGKAH[li - 1], sd = LANGKAH[li + 1]; box.querySelector("[data-langkah]").value = LANGKAH[li][0];
        box.querySelector(".lanjut").innerHTML = (sb ? `<button type="button" data-tab="${sb[0]}">Sebelumnya: ${sb[1]}</button>` : "<span></span>") + (sd ? `<button type="button" class="utama" data-tab="${sd[0]}">Lanjut: ${sd[1]}</button>` : "");
        document.dispatchEvent(new CustomEvent("langkah-ajar", { detail: LANGKAH[li][0] }));
        if (tab === "kisi") {
            p.innerHTML = formKisi() + `<div data-hasilkisi><div class="aksi"><button type="button" class="utama" data-a="wordDok">Unduh Word</button><button type="button" data-a="cetakDok">Cetak</button></div><p class="total">Klik kolom indikator untuk mengubahnya. Perubahan tersimpan otomatis.</p>
                <details class="kotak" style="margin:0 0 14px;padding:14px 18px"><summary>Perjelas indikator dengan AI</summary><p class="total">Indikator di tabel masih draf umum. Salin prompt ini ke ChatGPT, Gemini, atau Claude, lalu tempel jawabannya di bawah.</p><div class="aksi"><button type="button" data-a="salinInd">Salin prompt indikator</button></div><textarea data-ind style="min-height:110px" aria-label="Jawaban AI" placeholder="1. Disajikan …, murid dapat …"></textarea><div class="aksi" style="margin:12px 0 0"><button type="button" data-a="pakaiInd">Pakai indikator ini</button></div></details>
                <div class="kotak" id="lembarModul"><div class="dok-modul" data-dok></div></div></div>`;
            segarSoal();
        } else if (DOK[tab]) {
            p.innerHTML = `<div class="aksi"><button type="button" class="utama" data-a="wordDok">Unduh Word</button><button type="button" data-a="cetakDok">Cetak</button><button type="button" data-a="semua">Unduh semua perangkat</button></div><p class="total">${{ hari: "Ubah angkanya langsung di tabel. ATP, prota, dan promes ikut menyesuaikan.", prota: "Disusun otomatis dari ATP.", promes: "Disusun otomatis dari ATP dan minggu efektif.", tp: "Klik isi kolom Murid mampu untuk mengubahnya. Perubahan tersimpan otomatis." }[tab] || "Klik isi kolom untuk mengubahnya. Perubahan tersimpan otomatis."}</p><div class="kotak" id="lembarModul"><div class="dok-modul" data-dok>${DOK[tab](d)}</div></div>`;
        } else if (tab === "modul") {
            sunting = false; const sv = isiL(modulK());
            p.innerHTML = (sv ? `<div class="catatan">Ini modul yang sudah Anda ubah${sv.waktu ? " pada " + new Date(sv.waktu).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : ""}. <button type="button" class="pakai" data-g="ulang">Susun ulang dari awal</button></div>` : "") + (d.isi.umum && !sv ? `<div class="catatan"><strong>Isi umum.</strong> Bahan bacaan dan LKPD khusus untuk materi ini belum disusun. Lengkapi dengan tombol Lengkapi dengan AI, atau pilih materi bertanda "lengkap".</div>` : "") +
                (d.jad.kurang.length && !sv ? `<div class="catatan">Waktunya belum cukup untuk ${d.jad.kurang.map(t => "TP" + t).join(" dan ")}. Tambah pertemuan atau JP, atau hapus tujuan itu dari modul.</div>` : "") +
                `<div class="aksi"><button type="button" class="utama" data-a="word">Unduh Word</button><button type="button" data-a="cetak">Cetak</button><button type="button" data-tab="pmodul">Lengkapi dengan AI</button></div><p class="total">Klik teks mana pun untuk mengubahnya. Perubahan tersimpan otomatis.</p><div class="kotak" id="lembarModul"><div class="dok-modul" contenteditable="true" spellcheck="false" role="textbox" aria-multiline="true" aria-label="Isi modul ajar">${sv ? aman(sv.html) : modul(d)}</div></div>`;
        } else if (tab === "pmodul") {
            p.innerHTML = `<div class="kotak"><p class="total">Salin prompt ini ke ChatGPT, Gemini, atau Claude untuk memperkaya modul. Periksa hasilnya sebelum dipakai.</p><div class="aksi"><button type="button" class="utama" data-a="salinModul">Salin prompt</button><button type="button" data-tab="modul">Kembali ke modul</button></div><pre data-teks>${esc(promptModul(d))}</pre></div>`;
        } else {
            p.innerHTML = formSoal() + `<div class="kotak" style="margin-bottom:14px"><h2 class="jd">1. Salin prompt</h2><p class="total">Tempel ke ChatGPT, Gemini, atau Claude. Prompt sudah memuat kisi-kisi Anda.</p><div class="aksi"><button type="button" class="utama" data-a="salinSoal">Salin prompt soal</button></div><pre data-teks style="max-height:260px"></pre></div>
                <div class="kotak"><h2 class="jd">2. Tempel hasilnya</h2><p class="total">Salin jawaban AI seluruhnya, lalu tempel di sini. Soal belum tersimpan sebelum Anda memeriksanya.</p><textarea data-hasil aria-label="Hasil dari AI" placeholder="PILIHAN GANDA&#10;Bacaan untuk soal nomor 1-2: …"></textarea><div class="aksi" style="margin-top:12px"><button type="button" class="utama" data-a="periksa">Periksa soal</button></div></div>`;
            p.querySelector("[data-hasil]").value = hasil; segarSoal();
        }
    }
    function salin(t, b) {
        const ok = () => { const l = b.textContent; b.textContent = "Tersalin"; setTimeout(() => { b.textContent = l; }, 1800); };
        const manual = () => { const a = document.createElement("textarea"); a.value = t; a.style.position = "fixed"; document.body.append(a); a.select(); try { if (document.execCommand("copy")) ok(); } finally { a.remove(); } };
        navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).then(ok, manual) : manual();
    }
    const word = b => unduh(b, [box.querySelector(".dok-modul")], "Modul Ajar", data().materi[1]);
    function pindah(ke) {
        if (ke === tab || !(DOK[ke] || ["modul", "soal", "pmodul"].includes(ke))) return;
        simpanModul(); tab = ke; gambarForm(); gambar(); window.scrollTo(0, 0);
    }
    function formTambah(sl, p) {
        p.innerHTML = `<div class="kotak" style="width:100%"><label class="f">Nama materi<input id="mjJudul" maxlength="150"></label><label class="f">Elemen<select id="mjEl">${pil(P.cp[S.key].el.map(e => [e[0], e[0]]), "")}</select></label><label class="f">Murid mampu<input id="mjTp" maxlength="300" placeholder="menjelaskan …"></label><div class="aksi" style="margin:0"><button type="button" class="utama" id="mjOk">Tambahkan</button><button type="button" id="mjBatal">Batal</button></div></div>`;
        p.querySelector("#mjJudul").focus(); p.querySelector("#mjBatal").onclick = () => gambar();
        p.querySelector("#mjOk").onclick = () => { const j = p.querySelector("#mjJudul").value.trim(), t = p.querySelector("#mjTp").value.trim().replace(/^murid mampu\s+/i, "").replace(/\.$/, ""); if (!j || !t) { openDialog({ title: "Belum Lengkap", message: "Isi nama materi dan tujuannya." }); return; } const id = "x" + Date.now().toString(36); (S.tambah[sl] = S.tambah[sl] || []).push([id, j, p.querySelector("#mjEl").value, t]); S.tp[id] = t; gambar(); simpan(); };
    }
    async function unduh(b, lembar, nama, materi) {
        const l = b.textContent; b.disabled = true; b.textContent = "Menyiapkan…";
        try {
            const d = data(), f = await docx(lembar), u = URL.createObjectURL(f), a = document.createElement("a");
            a.href = u; a.download = `${nama} ${d.mapel.s} ${d.romawi} ${materi || (nama === "CP" || nama === "TP" || nama === "Prota" ? "" : d.semester) + " " + d.tahun.replace("/", "-")}`.replace(/[^\w .-]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 90) + ".docx";
            document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
        } catch (e) { console.error(e); openDialog({ title: "Word Belum Bisa Dibuat", message: e.message || "Coba lagi." }); }
        finally { b.disabled = false; b.textContent = l; }
    }
    function cetak(dok) {
        const pa = document.getElementById("printCardsArea"), g = document.createElement("style"), ls = dok && dok.dataset.lanskap;
        g.textContent = `@page{size:A4 ${ls ? "landscape" : "portrait"};margin:15mm}`; document.head.append(g);
        pa.innerHTML = '<div class="dok-modul">' + (dok || box.querySelector(".dok-modul")).innerHTML + "</div>"; window.print(); setTimeout(() => { pa.innerHTML = ""; g.remove(); }, 1500);
    }

    function pasang(el) {
        box = el;
        document.head.append(Object.assign(document.createElement("style"), { textContent: CSS }));
        box.innerHTML = `<div class="mj"><div class="tb" style="grid-column:1/-1;margin:0"><label class="f langkah-hp">Langkah kerja<select data-langkah>${LANGKAH.map((l, i) => `<option value="${l[0]}">${i + 1}. ${l[1]}</option>`).join("")}</select></label><p class="total" data-status role="status" style="margin:0"></p></div><div class="kotak" data-form></div><div style="min-width:0"><div data-panel></div><nav class="lanjut" aria-label="Pindah langkah"></nav></div></div>`;
        box.addEventListener("input", e => { if (e.target.matches("[data-hasil]")) hasil = e.target.value; const c = e.target.closest("[data-e]");
            if (c) { const t = c.textContent.replace(/\s+/g, " ").trim(), id = c.dataset.id; if (c.dataset.e === "kk") { const [a, i] = id.split("|"), m = SEM.flatMap(daftarMateri).find(x => x[0] === a); S.kk[a] = kriteria(m).slice(); S.kk[a][i] = t; } else if (c.dataset.e === "ko") { const k = koAktif(), [f, i] = id.split("|"); if (k && t) { if (i !== undefined) k[f][i] = t; else k[f] = t; } } else if (c.dataset.e === "ki") { const H = kisi(S.soal, tujuanUji()), r = H.baris[id - 1], k = kunciKisi(), u = S.ki[k] || {}; if (r) { if (t) u[id] = [sidik(r, H.T[r.tp - 1]), t.slice(0, 400)]; else delete u[id]; simpanKi(k, u); } } else if (t) S[c.dataset.e][id] = t; else delete S[c.dataset.e][id]; clearTimeout(tunggu); tunggu = setTimeout(simpan, 400); }
            else if (tab === "modul" && e.target.closest(".dok-modul")) { sunting = true; clearTimeout(tModul); tModul = setTimeout(simpanModul, 900); } });
        box.addEventListener("focusout", e => { if (e.target.matches && e.target.matches("[data-e]")) { clearTimeout(tunggu); simpan(); if (!e.target.textContent.trim()) gambar(); } });
        box.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("[data-e]")) { e.preventDefault(); e.target.blur(); } });
        box.addEventListener("paste", e => { if (!e.target.closest || !e.target.closest("[contenteditable]")) return; e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text/plain").replace(e.target.closest("[data-e]") ? /\s+/g : /\r/g, e.target.closest("[data-e]") ? " " : "")); });
        box.addEventListener("change", e => {
            const t = e.target, s = t.dataset.s, q = t.dataset.q; if (t.dataset.langkah !== undefined) { pindah(t.value); return; }
            if (t.dataset.pakai) { if (t.checked) delete S.buang[t.dataset.pakai]; else S.buang[t.dataset.pakai] = 1; gambar(); simpan(); const n = box.querySelector(`[data-pakai="${t.dataset.pakai}"]`); if (n) n.focus(); return; }
            if (t.dataset.ko || t.dataset.kc) {
                const k = koAktif(); if (!k) return; const f = t.dataset.ko, c = t.dataset.kc;
                if (f === "id") S.koId = t.value; else if (f === "jp") k.jp = jepit(t.value, 5, 360, 36); else if (f) k[f] = t.value;
                else { const urut = c === "dim" ? DIMENSI : Object.keys(PERAN); k[c] = urut.filter(x => (x === t.value ? t.checked : k[c].includes(x))); }
                const sl = f ? `[data-ko="${f}"]` : `[data-kc="${c}"][value="${t.value}"]`; gambar(); simpan(); const n = box.querySelector(sl); if (n) n.focus(); return;
            }
            if (t.dataset.m || t.dataset.hb || t.dataset.jpm !== undefined) {
                if (t.dataset.m) S.minggu[t.dataset.m] = jepit(t.value, 0, 20, 1);
                else if (t.dataset.jpm !== undefined) S.jpm[S.key + S.kelas] = jepit(t.value, 1, 10, P.jp[S.key]);
                else { const k = kalender(S.semester), u = S.he[k.kunci] = S.he[k.kunci] || {}, [b, f] = t.dataset.hb.split("|"); u.b = u.b || {}; const x = u.b[b] = u.b[b] || {}; if (f === "ket") x.ket = t.value.trim(); else if (t.value === "") delete x[f]; else x[f] = jepit(t.value, 0, f === "libur" ? 31 : 6, 0); }
                const kn = x => (x && x.dataset ? (x.dataset.hb ? `[data-hb="${x.dataset.hb}"]` : x.dataset.m ? `[data-m="${x.dataset.m}"]` : "") : ""); simpan();
                setTimeout(() => { const a = kn(document.activeElement); gambar(); const n = a && box.querySelector(a); if (n) n.focus(); }, 120);
                return;
            }
            if (t.dataset.lm) {
                const l = new Set(materiUji()); if (t.checked) l.add(t.dataset.lm); else l.delete(t.dataset.lm);
                S.soal.materi[slot(S.semester)] = alur(S.semester).baris.map(b => b.id).filter(x => l.has(x)); segarSoal(); simpan(); return;
            }
            if (!s && !q) return;
            const terap = () => { S[s] = t.value; { gambarForm(); if (["nip", "kepsek", "nipKepsek", "tempat", "tahun"].includes(s)) box.querySelector("details").open = true; } gambar(); simpan(); };
            if (q) {
                S.soal[q] = t.value;
                if (/^(lv|un)\d$/.test(q)) S.soal[q.slice(0, 2)] = "sendiri";
                segarSoal(); simpan(); return;
            }
            simpanModul();
            if (tab === "modul" && s && !["kelas", "semester", "id", "key"].includes(s) && isiL(modulK())) { gambarForm(); openDialog({ title: "Susun Ulang Modul?", message: "Modul ini sudah Anda ubah. Jika pengaturannya diganti, modul disusun ulang dan perubahan itu hilang.", showCancel: true, confirmText: "Ya, susun ulang", onConfirm: () => { ubah(modulK(), null); terap(); } }); }
            else terap();
        });
        box.addEventListener("click", e => {
            const b = e.target.closest("button"); if (!b) return;
            if (b.dataset.tab) { pindah(b.dataset.tab); return; }
            const a = b.dataset.a, g = b.dataset.g, id = b.dataset.id;
            if (g) {
                const sl = slot(S.semester);
                if (g === "punyaku") { if (konflik) { L[konflik.k].versi = konflik.r.versi; konflik = null; status("Menyimpan…"); kirim(); } return; }
                if (g === "ulang") { openDialog({ title: "Susun Ulang Modul?", message: "Perubahan yang Anda ketik di modul ini akan dihapus.", showCancel: true, confirmText: "Ya, susun ulang", onConfirm: () => { sunting = false; clearTimeout(tModul); ubah(modulK(), null); gambarForm(); gambar(); } }); return; }
                if (g === "pakaiJp") { const p = box.querySelector("[data-s=pertemuan]"); p.value = b.dataset.n; p.dispatchEvent(new Event("change", { bubbles: true })); return; }
                if (g === "naik" || g === "turun") { const u = alur(S.semester).baris.map(x => x.id), i = u.indexOf(id), k = i + (g === "naik" ? -1 : 1); [u[i], u[k]] = [u[k], u[i]]; S.urut[sl] = u; }
                else if (g === "resetHari") { openDialog({ title: "Kembalikan Angka Awal?", message: "Perubahan pada tabel hari efektif semester ini akan dihapus.", showCancel: true, confirmText: "Ya, kembalikan", onConfirm: () => { delete S.he[kalender(S.semester).kunci]; gambar(); simpan(); } }); return; }
                else if (g === "keTp") { pindah("tp"); return; }
                else if (g === "hapusTambah") { openDialog({ title: "Hapus Tujuan Ini?", message: "Tujuan yang Anda tambahkan sendiri akan dihapus.", showCancel: true, confirmText: "Ya, hapus", onConfirm: () => { const k = slot(b.dataset.sem); S.tambah[k] = (S.tambah[k] || []).filter(m => m[0] !== id); ["tp", "kk", "buang", "minggu"].forEach(x => { delete S[x][id]; }); gambar(); simpan(); } }); return; }
                else if (g === "kobuat") buatKo(+b.dataset.i);
                else if (g === "kohapus") { const k = koAktif(); openDialog({ title: "Hapus Kegiatan?", message: `Kegiatan "${k.judul}" akan dihapus.`, showCancel: true, confirmText: "Ya, hapus", onConfirm: () => { S.koku[slotKo()] = daftarKo().filter(x => x.id !== k.id); gambar(); simpan(); } }); return; }
                else if (g === "semuaMateri") S.soal.materi[sl] = alur(S.semester).baris.map(b => b.id);
                else if (g === "rata") daftarMateri(S.semester).forEach(m => { delete S.minggu[m[0]]; });
                else if (g === "tambah") { formTambah(slot(b.dataset.sem), b.parentElement); return; }
                gambar(); simpan(); return;
            }
            if (tab === "koku" && !koAktif() && (a === "wordDok" || a === "cetakDok")) { openDialog({ title: "Belum Ada Kegiatan", message: "Pilih contoh kegiatan kokurikuler dulu." }); return; }
            if (a === "word") word(b); else if (a === "wordDok") unduh(b, [bersihDok(box.querySelector("[data-dok]"), tab)], NAMADOK[tab]);
            else if (a === "semua") unduh(b, LANGKAH.map(l => l[0]).filter(k => DOK[k]).filter(k => k !== "koku" || koAktif()).filter(k => k !== "kisi" || !kisi(S.soal, tujuanUji()).salah.length).map(dokBaru), "Perangkat Ajar"); else if (a === "cetakDok") cetak(bersihDok(box.querySelector("[data-dok]"), tab)); else if (a === "cetak") cetak(null);
            else if (a === "salinSoal" || a === "salinModul") salin(box.querySelector("[data-teks]").textContent, b);
            else if (a === "salinInd") salin(promptIndikator(data()), b);
            else if (a === "pakaiInd") {
                const [n, N] = pakaiIndikator(box.querySelector("[data-ind]").value);
                if (n) { simpan(); gambar(); }
                openDialog({ title: n ? "Indikator Dipasang" : "Indikator Tidak Terbaca", message: n ? `${n} dari ${N} indikator dipasang. Periksa isinya di tabel kisi-kisi.` : "Tempel jawaban AI yang bernomor, misalnya: 1. Disajikan bacaan, murid dapat menemukan …" });
            }
            else if (a === "periksa") { const o = S.soal, H = kisi(o, tujuanUji()); ImporSoal.bukaTeks(hasil, "Soal dari AI", { bahasa: S.key, minta: H.salah.length ? null : { soal: H.N, mudah: o.lv0, sedang: o.lv1, sulit: o.lv2, literasi: o.un0, numerasi: o.un1, bergambar: H.gambar.length } }); }
        });
    }
    window.ModulAjar = {
        buka(ke) { if (S && milikku(pemilik)) pindah(ke); },
        async tampil(el, ke) {
            if (!activeTeacher) return; if (!box) pasang(el);
            const baru = pemilik !== activeTeacher.id || !S;
            if (baru) { muatL(); hasil = ""; tab = ke || "cp"; sunting = false; box.firstElementChild.style.visibility = "hidden"; }
            else if (ke) pindah(ke);
            const p = activeTeacher.id, sinkron = ambilAkun();
            if (!baru) { if (await sinkron && milikku(p) && !sunting && !box.contains(document.activeElement)) segar(); return; }
            // Tunggu data akun sebentar supaya guru tidak mengubah salinan lama. Jika lambat, pakai salinan perangkat dulu.
            const cepat = await Promise.race([sinkron.then(() => true), new Promise(k => setTimeout(() => k(false), 6000))]);
            if (!milikku(p)) return;
            segar(); box.firstElementChild.style.visibility = "";
            if (!cepat) sinkron.then(b => { if (b && milikku(p) && !sunting && !box.contains(document.activeElement)) segar(); });
        },
        uji: { L: () => L, kirim, alur, kalender, dokBaru, buka: t => { tab = t; gambarForm(); gambar(); }, S: () => S, jadwal, data, promptSoal, promptIndikator, tujuanUji, kisi, promptModul, docx, set: o => { Object.assign(S, o); gambarForm(); gambar(); } }
    };
})();
