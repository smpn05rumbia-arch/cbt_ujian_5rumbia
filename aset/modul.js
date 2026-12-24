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
            umum: true, cp: [[m[2], "Lihat rumusan capaian Fase D untuk elemen ini, lalu sesuaikan dengan tujuan di bawah."]],
            tujuan: ["menjelaskan konsep utama " + j + " dengan bahasa sendiri dan memberi contoh dari lingkungan sekitar", "menerapkan " + j + ", terutama " + f, "menyajikan " + p[2] + " dan memperbaikinya berdasarkan umpan balik"],
            prasyarat: "Isi pengetahuan atau keterampilan yang sudah harus dikuasai murid.", kesiapan: ["Kesiapan murid dipetakan melalui tanya jawab atau 3 sampai 5 soal singkat pada pertemuan pertama."],
            karakter: ["Materi menekankan " + p[4] + ", dengan fokus pada " + f + "."], dimensi: [["Penalaran kritis", "memberi alasan dan bukti untuk pendapatnya"], ["Kolaborasi", "membagi tugas dan membantu kawan sekelompok"]],
            pemantik: ["Di mana kamu menemukan " + esc(m[1]) + " dalam kehidupan sehari-hari?"],
            kerangka: [["Praktik pedagogis", "Murid mengamati masalah nyata, bekerja dalam kelompok, lalu menyajikan hasil"], ["Lingkungan pembelajaran", p[1]], ["Kemitraan pembelajaran", "Tutor sebaya, dan orang tua atau warga yang relevan dengan materi"], ["Pemanfaatan digital", "Sesuai sarana. Kuis akhir dikerjakan di MATABE'"]],
            lintas: [], alat: p[3].charAt(0).toUpperCase() + p[3].slice(1) + ".",
            awal: ["Doa, presensi, dan menanyakan kabar murid (berkesadaran). Guru menyampaikan tujuan dan pertanyaan pemantik, lalu memeriksa pengetahuan awal.", "Doa, presensi, dan mengulas hasil pertemuan sebelumnya melalui tanya jawab singkat. Guru menyampaikan tujuan hari ini (berkesadaran)."],
            refleksi: ["Murid menuliskan satu hal yang dipahami dan satu hal yang masih membingungkan (bermakna).", "Kelompok menilai cara kerjanya dan menyebutkan perbaikan. Murid mengisi refleksi 3-2-1."],
            tutup: ["Simpulan oleh murid, tugas tindak lanjut, dan doa.", "Simpulan, penghargaan atas usaha murid, doa, dan informasi kuis di MATABE'."],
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
            hambatan: [], aman: [], asesmen: [["Awal", "Tanya jawab atau 3 sampai 5 soal singkat", "Memetakan kesiapan murid"], ["Proses", "Pengamatan dan catatan guru", "Memberi umpan balik"], ["Akhir", "Penilaian hasil kerja dan kuis MATABE'", "Menilai ketercapaian tujuan"]],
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
            `<h2>4. Asesmen</h2>${tabel(["Waktu", "Teknik", "Dipakai untuk"], s.asesmen)}<h3>Rubrik</h3>${tabel(["Kriteria", "1: Perlu bimbingan", "2: Berkembang", "3: Cakap", "4: Mahir"], s.rubrik)}<p>Nilai = jumlah skor dibagi ${s.rubrik.length * 4}, lalu dikalikan 100.</p><h3>Ketercapaian dan tindak lanjut</h3>${tabel(["Nilai", "Arti", "Tindak lanjut"], [["0 sampai 49", "Belum tercapai", "Mengulang dari dasar dengan pendampingan guru"], ["50 sampai 69", "Tercapai sebagian", "Mengulang kriteria yang masih bernilai 1 atau 2"], ["70 sampai 84", "Tercapai", "Melanjutkan ke materi berikutnya"], ["85 sampai 100", "Melampaui", "Pengayaan"]])}<p>Batas nilai ini contoh. Sesuaikan dengan kesepakatan sekolah.</p><h3>Remedial dan pengayaan</h3>${tabel(["Tujuan yang belum tercapai", "Kegiatan", "Dinilai ulang dengan"], s.remedial)}<p><strong>Pengayaan:</strong> ${s.pengayaan}</p>` +
            `<h3>Refleksi guru</h3>${daftar(["Apakah semua murid mendapat kesempatan belajar yang cukup?", "Bagian mana yang waktunya kurang atau berlebih?", "Siapa yang perlu didampingi pada pertemuan berikutnya?"], "ol")}<h3>Jurnal mengajar</h3>${tabel(["Tanggal", "Pertemuan", "Hadir", "Tercapai", "Kendala dan tindak lanjut"], w.pertemuan.map(p => ["", p.no, "", "", ""]))}` +
            `<table class="ttd"><tr><td>Mengetahui,<br>Kepala Sekolah<br><br><br><br><strong>${titik(d.kepsek)}</strong><br>NIP ${titik(d.nipKepsek)}</td><td>${titik(d.tempat)}<br>Guru ${esc(d.mapel.s)}<br><br><br><br><strong>${titik(d.guru)}</strong><br>NIP ${titik(d.nip)}</td></tr></table>` +
            `<h2>Lampiran 1. Bahan bacaan murid</h2>${s.bacaan ? s.bacaan.replace("{gambar}", s.gambar ? `<div class="gbr">${GBR[s.gambar]()}</div>` : "") : "<p>Belum tersedia untuk materi ini. Gunakan tab <strong>Prompt modul</strong> untuk menyusunnya, lalu tempel di sini setelah diperiksa.</p>"}` +
            `<h2>Lampiran 2. LKPD</h2><p>Nama atau kelompok: ........................................ Kelas: ............</p>${s.lkpd}<h4>Refleksi 3-2-1</h4>${daftar(["3 hal yang saya pelajari: ........................................", "2 hal yang membantu saya belajar: ........................................", "1 hal yang akan saya perbaiki: ........................................"])}`;
    }

    /* ---------- prompt AI ---------- */
    const FORMAT = {
        PG: ["PILIHAN GANDA", "1. Teks soal …\nA. …\nB. …\nC. …\nD. …\nKunci: B\nInfo: TP1; literasi; L2; konteks personal\nPembahasan: alasan singkat"],
        PGK: ["PILIHAN GANDA KOMPLEKS", "11. Teks soal … (Jawaban lebih dari satu)\nA. …\nB. …\nC. …\nD. …\nKunci: A, C\nInfo: TP2; numerasi; L3; konteks sosial budaya\nPembahasan: …"],
        BS: ["BENAR ATAU SALAH", "14. Satu pernyataan utuh dalam satu baris.\nKunci: Salah\nInfo: TP1; literasi; L1; konteks saintifik\nPembahasan: …"],
        JODOH: ["MENJODOHKAN", ""],
        ISIAN: ["ISIAN SINGKAT", "18. Pertanyaan dengan satu jawaban pasti (angka atau 1 sampai 3 kata).\nKunci: jawaban | tulisan lain yang juga benar\nInfo: TP2; numerasi; L2; konteks personal\nPembahasan: …"],
        ESSAY: ["URAIAN", "20. Pertanyaan yang meminta alasan, bukti, atau cara kerja.\nKunci: pedoman penskoran dalam satu baris, rinci per skor\nSkor: 4\nInfo: TP3; literasi; L3; konteks sosial budaya"]
    };
    const contohJodoh = (a, b) => `| No. | Pernyataan | Pilihan |\n| --- | --- | --- |\n${Array.from({ length: Math.min(3, b - a + 1) }, (_, i) => `| ${a + i} | pernyataan | ${"ABC"[i]}. jawaban |`).join("\n")}\n| | | ${"ABCD"[Math.min(3, b - a + 1)]}. pengecoh |\nKunci: ${a}. B${b > a ? `, ${a + 1}. A` : ""}\nInfo: TP1; literasi; L1; konteks personal\n(satu tabel untuk semua nomor, urutan pilihan diacak, paling banyak 9 pilihan termasuk 1 pengecoh)`;
    function bagi(n, bobot) { const s = bobot.reduce((a, b) => a + b, 0), r = bobot.map(b => Math.floor(n * b / s)); let k = n - r.reduce((a, b) => a + b, 0); for (let i = 0; k > 0; i = (i + 1) % r.length) if (bobot[i]) { r[i]++; k--; } return r; }

    function promptSoal(d) {
        const o = d.soal, jenis = Object.keys(FORMAT).filter(k => o[k] > 0), N = jenis.reduce((a, k) => a + o[k], 0);
        if (!N) return "Isi jumlah soal paling sedikit pada satu jenis soal.";
        const lit = Math.round(N * o.lit / 100), num = N - lit, L = bagi(N, { mudah: [40, 40, 20], seimbang: [30, 40, 30], sulit: [20, 40, 40] }[o.tingkat]), nTP = d.isi.tujuan.length, perTP = bagi(N, Array(nTP).fill(1));
        let no = 1; const nomor = {}; jenis.forEach(k => { nomor[k] = [no, no + o[k] - 1]; no += o[k]; });
        const ringkas = d.isi.bacaan ? polos(d.isi.bacaan.replace("{gambar}", "").replace(/<\/(td|th)>/g, " | </$1>").replace(/<\/(tr|p|table)>/g, "\n</$1>")).replace(/ *\n\s*/g, "\n") : "";
        const khusus = { pai: "- Jangan mengarang ayat, hadis, atau terjemahannya. Tulis rujukannya saja, misalnya Q.S. Al-Hujurat ayat 13, lalu beri tanda [PERIKSA].", makassar: "- Beri tanda [PERIKSA] pada setiap kata atau kalimat bahasa Makassar yang tidak Anda yakini benar.", binggris: "- Teks stimulus dan soal berbahasa Inggris setara A1 sampai A2. Kunci, info, dan pembahasan tetap berbahasa Indonesia.", pjok: "- Soal tentang cedera dan pertolongan pertama harus mengikuti prosedur yang aman dan lazim diajarkan di sekolah.", ipa: "- Gunakan satuan SI dan data percobaan yang masuk akal.", matematika: "- Semua soal memerlukan penalaran. Soal literasi berupa membaca informasi, tabel, atau argumen matematis." }[d.key] || "";
        return `Anda adalah penulis soal asesmen berpengalaman untuk SMP di Indonesia dan memahami kerangka literasi dan numerasi pada Asesmen Nasional. Susun ${N} soal siap pakai berdasarkan data berikut.

DATA PEMBELAJARAN
- Mata pelajaran: ${d.mapel.n}
- Kelas dan semester: ${d.romawi} (Fase D), semester ${d.semester.toLowerCase()}
- Materi: ${d.materi[1]}
- Fokus: ${d.materi[3]}
- Lingkup yang sudah diajarkan: ${d.pertemuan} pertemuan, masing-masing ${d.jp} x ${d.menit} menit. Jangan menanyakan hal di luar lingkup ini.
- Tujuan pembelajaran:
${d.isi.tujuan.map((t, i) => `  TP${i + 1}: murid mampu ${polos(t)}.`).join("\n")}
${ringkas ? "\nBAHAN YANG DIPELAJARI MURID (jadikan rujukan utama)\n" + ringkas + "\n" : ""}
KOMPOSISI WAJIB
${jenis.map(k => `- ${FORMAT[k][0]}: ${o[k]} soal (nomor ${nomor[k][0]}${o[k] > 1 ? " sampai " + nomor[k][1] : ""})`).join("\n")}
- Sebaran tujuan: ${perTP.map((x, i) => `TP${i + 1} ${x} soal`).join(", ")}
- Unsur literasi: ${lit} soal. Unsur numerasi: ${num} soal.
- Tingkat berpikir: L1 mengetahui dan memahami ${L[0]} soal, L2 menerapkan ${L[1]} soal, L3 menalar ${L[2]} soal.

KETENTUAN LITERASI
- Murid harus membaca stimulus untuk bisa menjawab. Bentuknya bacaan 80 sampai 150 kata, percakapan, pengumuman, petunjuk, atau infografik dalam bentuk teks.
- Sebar kemampuannya: menemukan informasi, menafsirkan dan menyimpulkan, serta menilai atau merefleksikan isi teks.
- Satu stimulus dipakai untuk 2 sampai 3 soal. Jawaban tidak boleh bisa ditebak tanpa membaca.

KETENTUAN NUMERASI
- Murid harus memakai angka, tabel, ukuran, perbandingan, persentase, peluang, atau pola yang benar-benar berkaitan dengan materi. Jangan menempelkan hitungan yang tidak ada hubungannya.
- Sajikan data dalam tabel. Sebar kemampuannya: membaca data, menghitung untuk menyelesaikan masalah, serta menafsirkan dan menilai kesimpulan dari data.
- Angka realistis dan setara kemampuan kelas ${d.romawi}. Hitung ulang setiap jawaban sebelum menulis kunci.

KONTEKS
- Dekat dengan kehidupan murid SMP di ${o.konteks || "daerah pedesaan Sulawesi Selatan"}. Sebar konteks personal, sosial budaya, dan saintifik.
- Gunakan nama dan situasi yang beragam. Hindari merek dagang, SARA, kekerasan, politik praktis, dan stereotip.

MUTU BUTIR SOAL
- Tujuan yang berupa praktik diukur lewat pengetahuan tentang cara kerja, analisis kesalahan, atau data hasil praktik.
- Satu soal mengukur satu kemampuan. Kalimatnya jelas, baku, dan ringkas.
- Pilihan jawaban setara panjang dan jenisnya. Pengecoh berasal dari kesalahan yang memang sering dibuat murid.
- Jangan memakai "semua benar", "semua salah", atau kalimat negatif ganda. Letak kunci A, B, C, dan D tersebar merata.
- Pilihan ganda tepat 4 pilihan. Pilihan ganda kompleks memiliki 2 atau 3 jawaban benar.
- Soal L3 meminta alasan, perbandingan, atau keputusan berdasarkan bukti, bukan sekadar soal yang rumit.
- Jangan membuat soal yang memerlukan gambar, karena gambar tidak bisa ikut disalin.
- Jika ada fakta, angka resmi, atau kutipan yang tidak Anda yakini, beri tanda [PERIKSA]. Jangan mengarang sumber.${khusus ? "\n" + khusus : ""}
${o.catatan ? "- Permintaan khusus guru: " + o.catatan + "\n" : ""}
FORMAT JAWABAN (ikuti persis, karena hasilnya dibaca aplikasi)
- Tulis seluruh soal di dalam SATU blok kode teks. Jangan menulis apa pun di dalamnya selain soal.
- Penomoran berurutan dari 1 sampai ${N}, tidak diulang di setiap bagian. Tanpa huruf tebal, tanpa LaTeX. Tulis pecahan sebagai 3/4 dan pangkat sebagai m².
- Stimulus ditulis sebelum soalnya, diawali baris: Bacaan untuk soal nomor 1-2: Judul bacaan
- Di dalam stimulus jangan memakai daftar bernomor atau berhuruf. Gunakan tanda hubung.
- Tabel ditulis dengan tanda |, misalnya:
| Hari | Jumlah |
| --- | --- |
| Senin | 12 |
- Judul bagian dan bentuk tiap soal:

${jenis.map(k => FORMAT[k][0] + "\n" + (k === "JODOH" ? contohJodoh(...nomor[k]) : FORMAT[k][1].replace(/^\d+/, nomor[k][0]))).join("\n\n")}

PEMERIKSAAN AKHIR (lakukan sebelum menjawab, jangan ditulis)
1. Kerjakan setiap soal sendiri dan cocokkan dengan kuncinya.
2. Pastikan jumlah soal, sebaran TP, literasi, numerasi, dan tingkat berpikir sesuai komposisi.
3. Pastikan hanya ada satu jawaban benar pada pilihan ganda.
4. Pastikan setiap soal memiliki baris Kunci dan Info.`;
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
- Tulis dalam bahasa Indonesia baku, kalimat pendek, tanpa pembuka dan penutup basa-basi.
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
        if (!window.JSZip) await new Promise((ok, g) => { const s = document.createElement("script"); s.src = "aset/jszip.min.js"; s.onload = ok; s.onerror = () => g(new Error("Pembuat Word gagal dimuat. Periksa koneksi internet.")); document.head.append(s); });
        const media = [], LEBAR = 9638;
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
                    const ttd = c.className === "ttd", R = [...c.rows], k = Math.max(...R.map(r => r.cells.length));
                    const bobot = Array.from({ length: k }, (_, j) => Math.max(5, Math.min(38, Math.max(...R.map(r => r.cells[j] ? Math.sqrt(r.cells[j].textContent.length) * 4 : 0), ...R.map(r => r.cells[j] ? Math.max(0, ...r.cells[j].textContent.split(/\s+/).map(z => z.length)) * 1.6 : 0))))), jm = bobot.reduce((a, b) => a + b, 0), lb = bobot.map(b => Math.round(b * LEBAR / jm));
                    if (ttd) lb.fill(Math.round(LEBAR / 2));
                    const gr = ttd ? "nil" : "single";
                    o += `<w:tbl><w:tblPr><w:tblW w:w="${LEBAR}" w:type="dxa"/><w:tblBorders>${["top", "left", "bottom", "right", "insideH", "insideV"].map(z => `<w:${z} w:val="${gr}" w:sz="4" w:space="0" w:color="94A3B8"/>`).join("")}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="50" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${lb.map(w => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>`;
                    for (const r of R) { const kep = r.cells[0] && r.cells[0].tagName === "TH"; o += `<w:tr><w:trPr><w:cantSplit/>${kep ? "<w:tblHeader/>" : ""}</w:trPr>`; for (let j = 0; j < r.cells.length; j++) o += `<w:tc><w:tcPr><w:tcW w:w="${lb[j]}" w:type="dxa"/>${kep ? '<w:shd w:val="clear" w:color="auto" w:fill="E8EEF8"/>' : ""}</w:tcPr>${par(teks(r.cells[j], { b: kep }))}</w:tc>`; o += "</w:tr>"; }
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
        const badan = await blok(akar), z = new JSZip(), jd = (n, s, a, k) => `<w:style w:type="paragraph" w:styleId="Judul${n}"><w:name w:val="heading ${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="${a}" w:after="80"/>${n === 1 ? '<w:jc w:val="center"/>' : ""}<w:outlineLvl w:val="${n - 1}"/></w:pPr><w:rPr><w:b/><w:color w:val="${k}"/><w:sz w:val="${s}"/></w:rPr></w:style>`;
        const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"', H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
        z.file("[Content_Types].xml", H + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>');
        z.file("_rels/.rels", H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
        z.file("word/_rels/document.xml.rels", H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="s1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' + media.map((_, i) => `<Relationship Id="g${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/g${i + 1}.png"/>`).join("") + "</Relationships>");
        media.forEach((m, i) => z.file(`word/media/g${i + 1}.png`, m.data, { base64: true }));
        z.file("word/styles.xml", H + `<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="22"/><w:lang w:val="id-ID"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>${jd(1, 32, 0, "0F1E3D")}${jd(2, 27, 320, "0F1E3D")}${jd(3, 23, 220, "1D4ED8")}${jd(4, 22, 160, "0F172A")}</w:styles>`);
        z.file("word/document.xml", H + `<w:document ${NS}><w:body>${badan}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`);
        return z.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", compression: "DEFLATE" });
    }

    /* ---------- layar ---------- */
    const CSS = `
    .mj{display:grid;grid-template-columns:320px minmax(0,1fr);gap:20px;align-items:start}
    .mj .kotak{background:#fff;border:1px solid #cbd5e1;border-radius:16px;padding:18px}
    .mj label.f{display:block;font-size:13px;font-weight:600;color:#334155;margin-bottom:12px}
    .mj input:not([type=radio]),.mj select,.mj textarea{display:block;width:100%;margin-top:5px;padding:9px 11px;min-height:42px;border:1px solid #94a3b8;border-radius:10px;background:#fff;font:inherit;font-size:15px;font-weight:500;color:#0f172a}
    .mj .dua{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
    .mj h2.jd{font-size:16px;font-weight:800;margin:4px 0 12px}
    .mj details{border-top:1px solid #e2e8f0;padding-top:12px;margin-top:4px}.mj summary{cursor:pointer;font-weight:700;font-size:14px;margin-bottom:12px}
    .mj .tb{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px}
    .mj .tb button,.mj .aksi button{min-height:42px;padding:0 15px;border:1px solid #94a3b8;border-radius:10px;background:#fff;font-weight:600;font-size:14px;cursor:pointer}
    .mj .tb button.on{background:#0f1e3d;border-color:#0f1e3d;color:#fff}.mj .aksi button.utama{background:#1d4ed8;border-color:#1d4ed8;color:#fff}
    .mj .aksi{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
    .mj .catatan{background:#fffbeb;border:1px solid #fcd34d;color:#78350f;border-radius:12px;padding:11px 14px;font-size:14px;line-height:1.5;margin-bottom:12px}
    .mj .total{font-size:14px;color:#334155;margin:-2px 0 14px}
    .mj pre{white-space:pre-wrap;word-break:break-word;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:14px;font:13px/1.6 ui-monospace,Consolas,monospace;max-height:440px;overflow:auto;margin:0}
    .mj textarea{min-height:200px;font:13px/1.6 ui-monospace,Consolas,monospace;resize:vertical}
    .dok-modul{color:#0f172a;font-size:15px;line-height:1.6;outline:none}
    .dok-modul h1{font-size:22px;font-weight:800;text-align:center;margin:0}.dok-modul h2{font-size:19px;font-weight:800;margin:26px 0 8px;color:#0f1e3d}.dok-modul h3{font-size:16px;font-weight:700;margin:18px 0 6px;color:#1d4ed8}.dok-modul h4{font-size:15px;font-weight:700;margin:14px 0 6px}
    .dok-modul p{margin:0 0 8px}.dok-modul .tengah{text-align:center;margin-bottom:12px}.dok-modul ul{list-style:disc;padding-left:22px;margin:0 0 8px}.dok-modul ol{list-style:decimal;padding-left:24px;margin:0 0 8px}
    .dok-modul table{width:100%;border-collapse:collapse;margin:6px 0 12px}.dok-modul td,.dok-modul th{border:1px solid #94a3b8;padding:6px 9px;text-align:left;vertical-align:top}.dok-modul th{background:#e8eef8;font-weight:700}
    .dok-modul .ttd td{border:0;width:50%;padding-top:18px}.dok-modul .gbr{margin:10px 0}.dok-modul svg{max-width:100%;height:auto;display:block;margin:0 auto}
    #lembarModul{overflow-x:auto}
    @media(max-width:1023px){.mj{grid-template-columns:minmax(0,1fr)}}
    @media print{#printCardsArea .dok-modul{font-size:11pt}.dok-modul h2,.dok-modul h3,.dok-modul h4{break-after:avoid}.dok-modul tr,.dok-modul .gbr{break-inside:avoid}.dok-modul tr:first-child{break-after:avoid}.dok-modul th{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;

    const PETA = [[/pjok|jasmani|olahraga/i, "pjok"], [/matematika/i, "matematika"], [/pengetahuan sosial|\bips\b/i, "ips"], [/pengetahuan alam|\bipa\b/i, "ipa"], [/bahasa indonesia|\bb\.? ?indo/i, "bindo"], [/bahasa inggris|\bb\.? ?ing/i, "binggris"], [/koding|artifisial|\bkka\b/i, "kka"], [/informatika|\btik\b/i, "informatika"], [/makassar|mangkasar|bahasa daerah|muatan lokal|mulok/i, "makassar"], [/pancasila|ppkn|pkn|kewarganegaraan/i, "pancasila"], [/seni|prakarya/i, "seni"], [/agama islam|\bpai\b|budi pekerti/i, "pai"]];
    let S = null, box = null, tab = "modul", hasil = "", sunting = false;
    const simpanKunci = () => "matabe_modul_v1_" + activeTeacher.id;
    function awalS() {
        const cocok = PETA.find(p => p[0].test(activeTeacher.subject || "")), kini = new Date(), b = kini.getMonth(), th = kini.getFullYear() - (b < 6 ? 1 : 0);
        const tk = ((activeTeacher.allowedRombels || []).concat(getKnownRombels()).map(r => /^(IX|9)/i.test(r) ? "9" : /^(VIII|8)/i.test(r) ? "8" : /^(VII|7)/i.test(r) ? "7" : "").filter(Boolean))[0] || "7";
        const dasar = { key: cocok ? cocok[1] : "", kelas: tk, semester: b < 6 ? "Genap" : "Ganjil", id: "", pertemuan: 2, jp: 2, menit: 40, siswa: 26, tahun: th + "/" + (th + 1), nip: "", kepsek: "", nipKepsek: "", tempat: "", soal: { PG: 10, PGK: 3, BS: 3, JODOH: 0, ISIAN: 2, ESSAY: 2, lit: 50, tingkat: "seimbang", konteks: "daerah pedesaan Kabupaten Jeneponto, Sulawesi Selatan", catatan: "" } };
        let lama = {}; try { lama = JSON.parse(localStorage.getItem(simpanKunci()) || "{}") || {}; } catch (e) { /* dipakai nilai awal */ }
        const s = Object.assign(dasar, lama, { soal: Object.assign(dasar.soal, lama.soal) });
        if (cocok) s.key = cocok[1];
        s.guruId = activeTeacher.id;
        return s;
    }
    function rapikan() {
        if (!K[S.key]) S.key = "pjok";
        if (!K[S.key].m[S.kelas]) S.kelas = "7"; if (S.semester !== "Genap") S.semester = "Ganjil";
        const l = K[S.key].m[S.kelas][S.semester]; if (!l.some(m => m[0] === S.id)) S.id = l[0][0];
        S.pertemuan = jepit(S.pertemuan, 1, 12, 2); S.jp = jepit(S.jp, 1, 6, 2); S.menit = jepit(S.menit, 25, 60, 40); S.siswa = jepit(S.siswa, 1, 60, 26);
        ["PG", "PGK", "BS", "ISIAN", "ESSAY"].forEach(k => { S.soal[k] = jepit(S.soal[k], 0, 40, 0); }); S.soal.JODOH = jepit(S.soal.JODOH, 0, 8, 0); S.soal.lit = jepit(S.soal.lit, 0, 100, 50); if (!["mudah", "seimbang", "sulit"].includes(S.soal.tingkat)) S.soal.tingkat = "seimbang";
    }
    function data() {
        rapikan();
        const mapel = K[S.key], materi = mapel.m[S.kelas][S.semester].find(m => m[0] === S.id), isi = ISI[S.id] || isiUmum(S.key, materi);
        return Object.assign({}, S, { mapel, materi, isi, romawi: { 7: "VII", 8: "VIII", 9: "IX" }[S.kelas], guru: activeTeacher.name, sekolah: examConfig.schoolName, jad: jadwal(isi, S.pertemuan, S.jp * S.menit) });
    }
    const simpan = () => { try { const c = Object.assign({}, S); delete c.guruId; localStorage.setItem(simpanKunci(), JSON.stringify(c)); } catch (e) { /* tidak wajib tersimpan */ } };
    const pil = (o, v) => o.map(([a, b]) => `<option value="${esc(a)}"${String(a) === String(v) ? " selected" : ""}>${esc(b)}</option>`).join("");
    const isian = (n, l, a) => `<label class="f">${l}<input data-s="${n}" value="${esc(S[n])}" ${a || ""}></label>`, isianQ = (n, l, a) => `<label class="f">${l}<input data-q="${n}" value="${esc(S.soal[n])}" ${a || ""}></label>`, angka = 'type="number" inputmode="numeric"';

    function form() {
        rapikan();
        const cocok = PETA.some(p => p[0].test(activeTeacher.subject || "")), l = K[S.key].m[S.kelas][S.semester];
        return `<h2 class="jd">Pengaturan</h2>${cocok ? `<p class="total">Mapel mengikuti akun Anda: <strong>${esc(K[S.key].s)}</strong></p>` : `<label class="f">Mata pelajaran<select data-s="key">${pil(Object.keys(K).map(k => [k, K[k].s]), S.key)}</select></label>`}
        <div class="dua"><label class="f">Kelas<select data-s="kelas">${pil([["7", "VII"], ["8", "VIII"], ["9", "IX"]], S.kelas)}</select></label><label class="f">Semester<select data-s="semester">${pil([["Ganjil", "Ganjil"], ["Genap", "Genap"]], S.semester)}</select></label></div>
        <label class="f">Materi<select data-s="id">${pil(l.map((m, i) => [m[0], (i + 1) + ". " + m[1] + (ISI[m[0]] ? " (lengkap)" : "")]), S.id)}</select></label>
        <div class="dua">${isian("pertemuan", "Jumlah pertemuan", angka + ' min="1" max="12"')}${isian("jp", "JP tiap pertemuan", angka + ' min="1" max="6"')}${isian("menit", "Menit tiap JP", angka + ' min="25" max="60"')}${isian("siswa", "Jumlah murid", angka + ' min="1" max="60"')}</div>
        <p class="total" data-total></p>
        <details><summary>Identitas dan pengesahan</summary>${isian("nip", "NIP guru")}${isian("kepsek", "Nama kepala sekolah")}${isian("nipKepsek", "NIP kepala sekolah")}${isian("tempat", "Tempat dan tanggal", 'placeholder="Jeneponto, 5 Januari 2027"')}${isian("tahun", "Tahun pelajaran")}</details>`;
    }
    const formSoal = () => `<div class="kotak" style="margin-bottom:14px"><h2 class="jd">Susunan soal</h2><div class="dua" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))">${[["PG", "Pilihan ganda"], ["PGK", "PG kompleks"], ["BS", "Benar atau salah"], ["JODOH", "Menjodohkan"], ["ISIAN", "Isian singkat"], ["ESSAY", "Uraian"]].map(j => isianQ(j[0], j[1], angka + ' min="0" max="40"')).join("")}</div>
        <div class="dua"><label class="f">Literasi dan numerasi<select data-q="lit">${pil([[50, "Seimbang (50 : 50)"], [70, "Lebih banyak literasi (70 : 30)"], [30, "Lebih banyak numerasi (30 : 70)"], [85, "Sebagian besar literasi (85 : 15)"]], S.soal.lit)}</select></label><label class="f">Tingkat kesulitan<select data-q="tingkat">${pil([["mudah", "Lebih mudah"], ["seimbang", "Seimbang"], ["sulit", "Lebih menantang"]], S.soal.tingkat)}</select></label></div>
        ${isianQ("konteks", "Lingkungan murid, untuk konteks soal")}${isianQ("catatan", "Permintaan khusus (boleh kosong)", 'placeholder="Misalnya: hanya TP1 dan TP2, atau untuk remedial"')}</div>`;

    function gambarForm() { box.querySelector("[data-form]").innerHTML = form(); const w = S.jp * S.menit; box.querySelector("[data-total]").textContent = `Total ${S.pertemuan} x ${w} menit = ${S.pertemuan * w} menit.`; }
    function gambar() {
        const d = data(), p = box.querySelector("[data-panel]");
        box.querySelectorAll("[data-tab]").forEach(b => { b.classList.toggle("on", b.dataset.tab === tab); b.setAttribute("aria-pressed", b.dataset.tab === tab); });
        if (tab === "modul") {
            sunting = false;
            p.innerHTML = (d.isi.umum ? `<div class="catatan"><strong>Isi umum.</strong> Bahan bacaan dan LKPD khusus untuk materi ini belum disusun. Lengkapi dengan tab Prompt modul, atau pilih materi bertanda "lengkap".</div>` : "") +
                (d.jad.kurang.length ? `<div class="catatan">Waktunya belum cukup untuk ${d.jad.kurang.map(t => "TP" + t).join(" dan ")}. Tambah pertemuan atau JP, atau hapus tujuan itu dari modul.</div>` : "") +
                `<div class="aksi"><button type="button" class="utama" data-a="word">Unduh Word</button><button type="button" data-a="cetak">Cetak</button></div><p class="total">Klik teks mana pun untuk mengubahnya sebelum mengunduh. Perubahan hilang jika pengaturan diganti.</p><div class="kotak" id="lembarModul"><div class="dok-modul" contenteditable="true" spellcheck="false" role="textbox" aria-multiline="true" aria-label="Isi modul ajar">${modul(d)}</div></div>`;
        } else if (tab === "pmodul") {
            p.innerHTML = `<div class="kotak"><p class="total">Salin prompt ini ke ChatGPT, Gemini, atau Claude untuk memperkaya modul. Periksa hasilnya sebelum dipakai.</p><div class="aksi"><button type="button" class="utama" data-a="salinModul">Salin prompt</button></div><pre data-teks>${esc(promptModul(d))}</pre></div>`;
        } else {
            p.innerHTML = formSoal() + `<div class="kotak" style="margin-bottom:14px"><h2 class="jd">1. Salin prompt</h2><p class="total">Tempel ke ChatGPT, Gemini, atau Claude. Prompt ikut berubah mengikuti pengaturan di atas.</p><div class="aksi"><button type="button" class="utama" data-a="salinSoal">Salin prompt soal</button></div><pre data-teks style="max-height:260px">${esc(promptSoal(d))}</pre></div>
                <div class="kotak"><h2 class="jd">2. Tempel hasilnya</h2><p class="total">Salin jawaban AI seluruhnya, lalu tempel di sini. Soal belum tersimpan sebelum Anda memeriksanya.</p><textarea data-hasil aria-label="Hasil dari AI" placeholder="PILIHAN GANDA&#10;Bacaan untuk soal nomor 1-2: …"></textarea><div class="aksi" style="margin-top:12px"><button type="button" class="utama" data-a="periksa">Periksa soal</button></div></div>`;
            p.querySelector("[data-hasil]").value = hasil;
        }
    }
    function salin(t, b) {
        const ok = () => { const l = b.textContent; b.textContent = "Tersalin"; setTimeout(() => { b.textContent = l; }, 1800); };
        const manual = () => { const a = document.createElement("textarea"); a.value = t; a.style.position = "fixed"; document.body.append(a); a.select(); try { if (document.execCommand("copy")) ok(); } finally { a.remove(); } };
        navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).then(ok, manual) : manual();
    }
    async function word(b) {
        const l = b.textContent; b.disabled = true; b.textContent = "Menyiapkan…";
        try {
            const d = data(), f = await docx(box.querySelector(".dok-modul")), u = URL.createObjectURL(f), a = document.createElement("a");
            a.href = u; a.download = `Modul Ajar ${d.mapel.s} ${d.romawi} ${d.materi[1]}`.replace(/[^\w .-]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 90) + ".docx";
            document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
        } catch (e) { console.error(e); openDialog({ title: "Word Belum Bisa Dibuat", message: e.message || "Coba lagi." }); }
        finally { b.disabled = false; b.textContent = l; }
    }
    function cetak() { const pa = document.getElementById("printCardsArea"); pa.innerHTML = '<div class="dok-modul">' + box.querySelector(".dok-modul").innerHTML + "</div>"; window.print(); setTimeout(() => { pa.innerHTML = ""; }, 1500); }

    function pasang(el) {
        box = el;
        document.head.append(Object.assign(document.createElement("style"), { textContent: CSS }));
        box.innerHTML = `<div class="mj"><div class="kotak" data-form></div><div style="min-width:0"><div class="tb" role="group" aria-label="Bagian modul"><button type="button" data-tab="modul">Modul</button><button type="button" data-tab="soal">Buat soal dengan AI</button><button type="button" data-tab="pmodul">Prompt modul</button></div><div data-panel></div></div></div>`;
        box.addEventListener("input", e => { if (e.target.matches("[data-hasil]")) hasil = e.target.value; if (e.target.closest(".dok-modul")) sunting = true; });
        box.addEventListener("change", e => {
            const t = e.target, s = t.dataset.s, q = t.dataset.q; if (!s && !q) return;
            const terap = () => { if (s) S[s] = t.value; else S.soal[q] = t.value; if (s) { gambarForm(); if (["nip", "kepsek", "nipKepsek", "tempat", "tahun"].includes(s)) box.querySelector("details").open = true; } gambar(); simpan(); };
            if (sunting && tab === "modul") { gambarForm(); openDialog({ title: "Ganti Pengaturan?", message: "Modul akan disusun ulang, dan perubahan yang Anda ketik di lembar modul akan hilang.", showCancel: true, confirmText: "Ya, susun ulang", onConfirm: terap }); }
            else terap();
        });
        box.addEventListener("click", e => {
            const b = e.target.closest("button"); if (!b) return;
            if (b.dataset.tab) {
                if (b.dataset.tab === tab) return;
                const ke = () => { tab = b.dataset.tab; gambar(); };
                if (sunting && tab === "modul") openDialog({ title: "Tinggalkan Lembar Modul?", message: "Unduh dulu jika ingin menyimpan perubahan yang Anda ketik.", showCancel: true, confirmText: "Tinggalkan", onConfirm: ke }); else ke();
                return;
            }
            const a = b.dataset.a;
            if (a === "word") word(b); else if (a === "cetak") cetak();
            else if (a === "salinSoal" || a === "salinModul") salin(box.querySelector("[data-teks]").textContent, b);
            else if (a === "periksa") ImporSoal.bukaTeks(hasil, "Soal dari AI");
        });
    }
    window.ModulAjar = {
        tampil(el) { if (!activeTeacher) return; if (!box) pasang(el); if (!S || S.guruId !== activeTeacher.id) { S = awalS(); hasil = ""; tab = "modul"; gambarForm(); gambar(); } },
        uji: { jadwal, data, promptSoal, promptModul, docx, set: o => { Object.assign(S, o); gambarForm(); gambar(); } }
    };
})();
