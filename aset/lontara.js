/* =========================================================================
   AMBIL DATA SISWA DARI LONTARA (khusus admin). Dimuat saat tombolnya ditekan.
   Hanya membaca dari LONTARA. Kata sandi dipakai sekali untuk masuk dan tidak disimpan.
   ========================================================================= */
(function () {
    "use strict";
    const URL_L = "https://nzxjrvtmfulpafuabwgm.supabase.co", KEY_L = "sb_publishable_PeKzehl-gecaXoyoCG_g5w_q9t0gimc";
    const AKUN = { "admin": "smpn.05.rumbia@gmail.com", "smpn.05.rumbia": "smpn.05.rumbia@gmail.com" };
    const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const STATUS = { lulus: "lulus", pindah: "pindah", keluar: "keluar" };
    const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
    const rapi = v => String(v == null ? "" : v).replace(/\s+/g, " ").trim(), kosong = v => !rapi(v) || rapi(v) === "-";
    const angka = v => rapi(v).replace(/\D/g, ""), kunci = v => { const a = angka(v); return a ? a.padStart(10, "0") : ""; };
    const samaNama = v => rapi(v).toUpperCase().replace(/[^A-Z ]/g, "").replace(/\s+/g, " ").trim();
    function tanggal(v) {
        const s = rapi(v); let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return `${+m[3]} ${BULAN[m[2] - 1] || m[2]} ${m[1]}`;
        m = s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/); return m ? `${+m[1]} ${BULAN[m[2] - 1] || m[2]} ${m[3]}` : s;
    }
    function rombel(v) {
        const s = rapi(v).toUpperCase(), m = s.match(/^(?:KELAS\s*)?(VIII|VII|IX|7|8|9)\s*[-.\s]?\s*([A-Z0-9]{1,2})?$/); if (!m) return normalizeRombelValue(s);
        const r = { 7: "VII", 8: "VIII", 9: "IX" }[m[1]] || m[1]; return m[2] ? r + "-" + m[2] : r;
    }
    const tingkat = r => (/^IX/.test(r) ? 9 : /^VIII/.test(r) ? 8 : /^VII/.test(r) ? 7 : 0);

    async function ambil(akun, sandi, guru) {
        const kirim = (p, o) => fetch(URL_L + p, o).catch(() => { throw new Error("LONTARA tidak terjangkau. Periksa koneksi internet, lalu coba lagi."); });
        const a = AKUN[akun.toLowerCase()] || (akun.includes("@") ? akun : akun.toLowerCase().replace(/[^a-z0-9._-]/g, "") + "@smpn5rumbia.local");
        let r = await kirim("/auth/v1/token?grant_type=password", { method: "POST", headers: { apikey: KEY_L, "Content-Type": "application/json" }, body: JSON.stringify({ email: a, password: sandi }) });
        const s = await r.json().catch(() => ({}));
        if (r.status === 429) throw new Error("Terlalu banyak percobaan masuk. Tunggu beberapa menit.");
        if (!r.ok || !s.access_token) throw new Error(r.status >= 500 ? "Server LONTARA sedang bermasalah. Coba lagi nanti." : "Nama pengguna atau kata sandi salah.");
        const h = { apikey: KEY_L, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" };
        try {
            if (guru) {
                r = await kirim("/rest/v1/erapor_pembelajaran_ref?select=mapel_nama,nama_kelas,guru_nama&order=mapel_nama&limit=2000", { headers: h });
                if (!r.ok) throw new Error("Data pembelajaran LONTARA gagal dibaca (" + r.status + ").");
                const l = await r.json(); if (!l.length) throw new Error("Tidak ada data pembelajaran yang bisa dibaca dengan akun ini. Gunakan akun operator LONTARA, dan pastikan data Dapodik sudah ditarik di LONTARA.");
                return l;
            }
            r = await kirim("/rest/v1/rpc/silima_lontara_siswa?select=nama,nisn,kelas,tempat_lahir,tanggal_lahir,status,sinkron_pada", { method: "POST", headers: h, body: "{}" });
            const t = await r.text();
            if (!r.ok) {
                if (r.status === 404 || /PGRST202|could not find/i.test(t)) throw new Error("Fungsi pengambil data belum terpasang di LONTARA. Jalankan sinkron_lontara_silima.sql di proyek Supabase SILIMA.");
                if (r.status === 403 || /42501|Hanya admin/.test(t)) throw new Error("Akun ini tidak diizinkan mengambil data siswa. Gunakan akun admin atau TU SILIMA.");
                throw new Error("Data LONTARA gagal dibaca (" + r.status + ").");
            }
            return JSON.parse(t) || [];
        } finally { fetch(URL_L + "/auth/v1/logout?scope=local", { method: "POST", headers: h }).catch(() => {}); }
    }

    /* Membandingkan tanpa mengubah apa pun. */
    function banding(sumber, kini, peta) {
        const R = { baru: [], ubah: [], beda: [], hilang: [], tahan: [], sama: 0, tanpa: [], ganda: [], aktif: 0 }, ada = new Map(kini.map(s => [kunci(s.nisn), s])), lihat = new Map(), pakai = new Set(), status = new Map(), sisa = [];
        sumber.forEach(x => { const k = kunci(x.nisn); if (k && (!status.has(k) || x.status === "aktif")) status.set(k, x.status); });
        sumber.filter(x => x.status === "aktif").forEach(x => {
            R.aktif++; const k = kunci(x.nisn);
            if (!k) { R.tanpa.push(x); return; }
            if (lihat.has(k)) { R.ganda.push([lihat.get(k), x]); return; } lihat.set(k, x);
            const kl = rombel(x.kelas), n = { nisn: k, name: rapi(x.nama), className: peta[kl] !== undefined ? peta[kl] : kl, birthPlace: kosong(x.tempat_lahir) ? "" : rapi(x.tempat_lahir), birthDate: kosong(x.tanggal_lahir) ? "" : tanggal(x.tanggal_lahir) };
            const s = ada.get(k); if (!s) { sisa.push(n); return; }
            pakai.add(s); const b = [];
            if (rapi(s.name) !== n.name) b.push(["Nama", s.name, n.name, "name"]);
            if (n.className && normalizeRombelValue(s.className) !== n.className) b.push(["Kelas", s.className || "kosong", n.className, "className"]);
            if (n.birthPlace && rapi(s.birthPlace).toUpperCase() !== n.birthPlace.toUpperCase()) b.push(["Tempat lahir", kosong(s.birthPlace) ? "kosong" : s.birthPlace, n.birthPlace, "birthPlace"]);
            if (n.birthDate && tanggal(s.birthDate).toUpperCase() !== n.birthDate.toUpperCase()) b.push(["Tanggal lahir", kosong(s.birthDate) ? "kosong" : s.birthDate, n.birthDate, "birthDate"]);
            if (b.length) R.ubah.push({ s, n, b }); else R.sama++;
        });
        const bebas = kini.filter(s => !pakai.has(s));
        sisa.forEach(n => { const c = bebas.filter(s => !pakai.has(s) && !status.has(kunci(s.nisn)) && samaNama(s.name) === samaNama(n.name)); if (c.length === 1 && sisa.filter(z => samaNama(z.name) === samaNama(n.name)).length === 1) { pakai.add(c[0]); R.beda.push({ s: c[0], n }); } else R.baru.push({ n }); });
        kini.filter(s => !pakai.has(s)).forEach(s => { const st = status.get(kunci(s.nisn)); if (st === "perlu_konfirmasi") R.tahan.push(s); else R.hilang.push({ s, ket: st ? STATUS[st] || st : "tidak ada di LONTARA" }); });
        return R;
    }
    function petaAwal(sumber) {
        const kenal = getKnownRombels(), p = {};
        [...new Set(sumber.filter(x => x.status === "aktif").map(x => rombel(x.kelas)))].forEach(k => { const c = kenal.filter(r => tingkat(r) && tingkat(r) === tingkat(k)); p[k] = !k || kenal.includes(k) || c.length !== 1 ? k : c[0]; });
        return p;
    }

    /* ---------- guru dan mapel dari data pembelajaran ---------- */
    const MAPEL = [[/agama islam|\bpai\b/i, "pai"], [/agama kristen/i, "pak"], [/agama katolik/i, "katolik"], [/pancasila|ppkn|\bpkn\b|kewarganegaraan/i, "pancasila"], [/bahasa indonesia/i, "bindo"], [/bahasa inggris/i, "binggris"], [/makassar|mangkasar|bahasa daerah|muatan lokal|mulok/i, "makassar"], [/matematika/i, "matematika"], [/pengetahuan alam|\bipa\b/i, "ipa"], [/pengetahuan sosial|\bips\b/i, "ips"], [/jasmani|pjok|olahraga/i, "pjok"], [/koding|artifisial|\bkka\b/i, "kka"], [/informatika|\btik\b/i, "informatika"], [/prakarya/i, "prakarya"], [/seni/i, "seni"]];
    const kMapel = v => (MAPEL.find(m => m[0].test(v || "")) || [0, rapi(v).toLowerCase()])[1];
    /* Gelar dibuang supaya "SITTI, S.Pd." sama dengan "Sitti". */
    const inti = v => rapi(v).split(",")[0].toUpperCase().replace(/\b(DRS|DRA|DR|IR|PROF|HJ|H)\b\.?/g, " ").replace(/[^A-Z ]/g, " ").replace(/\s+/g, " ").trim();
    function bandingGuru(rows, guru, peta) {
        const G = new Map(), R = { ganti: [], tambah: [], baru: [], kelas: [], titip: [], hanya: [], kosong: [], sama: 0 }, pakai = new Set();
        rows.forEach(x => {
            const m = rapi(x.mapel_nama), n = rapi(x.guru_nama), kl = rombel(x.nama_kelas), r = peta[kl] !== undefined ? peta[kl] : kl; if (!m) return;
            if (!inti(n)) { R.kosong.push(`${m}, ${r}`); return; }
            const k = inti(n) + "|" + kMapel(m); if (!G.has(k)) G.set(k, { nama: n, inti: inti(n), mapel: m, km: kMapel(m), rombel: new Set() }); if (r) G.get(k).rombel.add(r);
        });
        const sisa = [], nm = km => (guru.find(t => kMapel(t.subject) === km) || {}).subject;
        G.forEach(g => { g.rombel = [...g.rombel].sort(); const t = guru.find(t => inti(t.name) === g.inti && kMapel(t.subject) === g.km); if (!t) { sisa.push(g); return; } pakai.add(t.id); const a = (t.allowedRombels || []).map(normalizeRombelValue).sort(); if (a.length && a.join() !== g.rombel.join()) R.kelas.push({ t, g, a }); else R.sama++; });
        sisa.forEach(g => {
            // Mapel yang sudah punya guru di MAPPATABE' tidak diganti. Di Dapodik, mapel kadang dititipkan ke guru lain.
            const lain = guru.filter(t => kMapel(t.subject) === g.km && inti(t.name) !== g.inti); if (lain.length) { R.titip.push({ g, lain }); return; }
            const milik = guru.filter(t => inti(t.name) === g.inti), salah = milik.filter(t => !pakai.has(t.id) && !G.has(g.inti + "|" + kMapel(t.subject)));
            g.label = nm(g.km) || g.mapel;
            if (salah.length === 1 && sisa.filter(z => z.inti === g.inti && !guru.some(t => kMapel(t.subject) === z.km && inti(t.name) !== z.inti)).length === 1) { pakai.add(salah[0].id); R.ganti.push({ t: salah[0], g }); }
            else (milik.length ? R.tambah : R.baru).push({ g });
        });
        guru.filter(t => !pakai.has(t.id)).forEach(t => R.hanya.push(t));
        return R;
    }
    function hitungGuru() {
        const R = D.R = bandingGuru(D.d, teachers, D.peta), jml = id => questions.filter(q => q.teacherId === id).length;
        const kl = g => esc(g.rombel.join(", ") || "tanpa kelas");
        el.innerHTML = kepala("", "Cocokkan guru dan mapel dengan LONTARA") + `<div class="isi"><div class="lajur">
            <div class="kotak"><table><tr><td>Sudah sama</td><td><b>${R.sama}</b></td></tr><tr><td>Perlu diputuskan</td><td><b>${R.ganti.length + R.tambah.length + R.baru.length + R.kelas.length}</b></td></tr><tr><td>Mapel titipan atau guru berbeda</td><td><b>${R.titip.length}</b></td></tr></table></div>
            ${kotakPeta()}
            ${grup("ganti", "Mapel berbeda", "Guru yang sama tercatat mengajar mapel lain di LONTARA. Semua soal miliknya ikut berganti label mapel.", R.ganti.map(x => `<b>${esc(x.t.name)}</b><br>${esc(x.t.subject)} menjadi ${esc(x.g.label)}, kelas ${kl(x.g)}${jml(x.t.id) ? `<br>${jml(x.t.id)} soal ikut berubah label` : ""}`), false)}
            ${grup("tambah", "Mapel kedua untuk guru yang sudah ada", "Mapel ditambahkan dengan token dan bank soal sendiri. Loginnya bisa disatukan setelah disimpan. Jangan dicentang jika mapelnya hanya dititipkan di Dapodik.", R.tambah.map(x => `<b>${esc(x.g.nama)}</b><br>${esc(x.g.label)}, kelas ${kl(x.g)}`), false)}
            ${grup("baru", "Guru belum ada di MAPPATABE'", "Ditambahkan tanpa akun login. Buat akunnya di menu Akun guru setelah disimpan.", R.baru.map(x => `<b>${esc(x.g.nama)}</b><br>${esc(x.g.label)}, kelas ${kl(x.g)}`), true)}
            ${grup("kelas", "Kelas berbeda", "Kelas ini menentukan siswa yang boleh mengikuti ujian mapel tersebut.", R.kelas.map(x => `<b>${esc(x.t.name)}</b>, ${esc(x.t.subject)}<br>${esc(x.a.join(", "))} menjadi ${kl(x.g)}`), false)}
            ${info("Mapel titipan atau guru berbeda", "Mapel ini sudah punya guru di MAPPATABE', jadi tidak diubah. Biasanya karena di Dapodik mapelnya dititipkan ke guru lain.", R.titip.map(x => `<span><b>${esc(x.g.mapel)}</b>, kelas ${kl(x.g)}<br>Di LONTARA: ${esc(x.g.nama)}<br>Di MAPPATABE': ${esc(x.lain.map(t => t.name).join(", "))}</span>`))}
            ${info("Hanya ada di MAPPATABE'", "Tidak diubah dan tidak dihapus.", R.hanya.filter(t => !R.titip.some(x => x.lain.includes(t))).map(t => `<span><b>${esc(t.name)}</b>, ${esc(t.subject)}</span>`))}
            ${info("Belum ada gurunya di LONTARA", "Lengkapi di Dapodik atau LONTARA bila perlu.", R.kosong.map(esc))}
            </div></div>` + kakiT;
        jumlah();
    }
    function terapGuru() {
        const P = { ganti: pilih("ganti"), tambah: pilih("tambah").concat(pilih("baru")), kelas: pilih("kelas") };
        openDialog({ title: "Terapkan Perubahan?", message: `${P.ganti.length} guru berganti mapel, ${P.tambah.length} mapel guru ditambahkan, dan ${P.kelas.length} daftar kelas diperbarui. Jangan lakukan saat ujian sedang berlangsung.`, showCancel: true, confirmText: "Ya, terapkan", onConfirm: async () => {
            if ((sbMe() || {}).peran !== "admin") return; let soal = 0;
            P.ganti.forEach(x => { x.t.subject = normalizeSubjectName(x.g.label); if ((x.t.allowedRombels || []).length) x.t.allowedRombels = x.g.rombel.slice(); questions.forEach(q => { if (q.teacherId === x.t.id) { q.subject = x.t.subject; soal++; } }); });
            P.kelas.forEach(x => { x.t.allowedRombels = x.g.rombel.slice(); });
            P.tambah.forEach((x, i) => teachers.push({ id: "guru-" + Date.now() + "-" + i + Math.random().toString(36).slice(2, 6), name: (teachers.find(t => inti(t.name) === x.g.inti) || { name: x.g.nama }).name, subject: normalizeSubjectName(x.g.label), token: generateExamToken(x.g.label), durationMinutes: examConfig.durationMinutes, allowedRombels: x.g.rombel.slice(), active: true }));
            tutup(); migrateQuestions(); if (soal) saveQuestionsToStorage(); saveTeachersToStorage();
            openDialog({ title: "Menyimpan", message: "Data guru sedang disimpan ke server…" });
            const ok = await sbFlush().catch(() => false); Akun.refresh();
            openDialog(ok ? { title: "Data Guru Diperbarui", message: P.tambah.length ? "Buat akun untuk guru baru, atau tekan Satukan login untuk guru yang mengajar lebih dari satu mapel." : "Perubahan sudah tersimpan." } : { title: "Belum Tersimpan ke Server", message: "Periksa koneksi internet dan jangan tutup halaman ini. Muat ulang halaman untuk kembali ke data lama." });
        } });
    }

    let el = null, D = null, mode = "siswa";
    const CSS = `#lontara{position:fixed;inset:0;z-index:45;background:#f1f5f9;display:flex;flex-direction:column;color:#0f172a;font-size:15px}#lontara[hidden]{display:none}
    #lontara header,#lontara footer{background:#fff;padding:14px 18px;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center}#lontara header{border-bottom:1px solid #cbd5e1}#lontara footer{border-top:1px solid #cbd5e1;justify-content:flex-end}
    #lontara h2{margin:0;font-size:19px;font-weight:800}#lontara .isi{flex:1;overflow:auto;padding:16px 18px}#lontara .lajur{max-width:820px;margin:0 auto;display:grid;gap:14px}
    #lontara .kotak{background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:16px}#lontara h3{margin:0 0 4px;font-size:16px;font-weight:800}#lontara p{margin:0 0 10px;font-size:14px;line-height:1.5;color:#475569}
    #lontara label.f{display:block;font-size:14px;font-weight:600;margin-bottom:12px}#lontara input[type=text],#lontara input[type=password],#lontara select{display:block;width:100%;margin-top:5px;min-height:44px;padding:9px 12px;border:1px solid #94a3b8;border-radius:10px;background:#fff;font:inherit;font-weight:500}
    #lontara .btn{min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #94a3b8;background:#fff;font-weight:600;font-size:14px;cursor:pointer}#lontara .btn.utama{background:#1d4ed8;border-color:#1d4ed8;color:#fff}#lontara .btn:disabled{opacity:.5;cursor:not-allowed}
    #lontara ul{list-style:none;margin:0;padding:0;max-height:300px;overflow:auto;border-top:1px solid #e2e8f0}#lontara li label,#lontara li.t{display:flex;gap:10px;padding:9px 4px;border-bottom:1px solid #e2e8f0;font-size:14px;line-height:1.45;cursor:pointer}#lontara li.t{cursor:default}
    #lontara input[type=checkbox]{width:20px;height:20px;flex:none;accent-color:#1d4ed8}#lontara .semua{display:flex;gap:10px;align-items:center;font-size:14px;font-weight:600;padding:6px 4px;cursor:pointer}#lontara .salah{color:#be123c;font-weight:600}
    #lontara table{width:100%;border-collapse:collapse;font-size:14px}#lontara td,#lontara th{text-align:left;padding:7px 4px;border-bottom:1px solid #e2e8f0}`;

    function buat() {
        document.head.append(Object.assign(document.createElement("style"), { textContent: CSS }));
        el = document.createElement("div"); el.id = "lontara"; el.hidden = true; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Ambil data siswa dari LONTARA");
        document.body.append(el);
        el.addEventListener("click", e => { const a = e.target.dataset && e.target.dataset.a; if (a === "tutup") tutup(); else if (a === "terap") (mode === "guru" ? terapGuru : terap)(); });
        el.addEventListener("change", e => {
            const t = e.target;
            if (t.dataset.peta !== undefined) { D.peta[t.dataset.peta] = t.value; (mode === "guru" ? hitungGuru : hitung)(); return; }
            if (t.dataset.semua) el.querySelectorAll(`[data-g="${t.dataset.semua}"]`).forEach(c => { c.checked = t.checked; });
            jumlah();
        });
        el.addEventListener("submit", async e => {
            e.preventDefault(); const f = e.target, b = f.querySelector("button"), s = f.querySelector(".salah"), sandi = f.sandi.value; f.sandi.value = "";
            b.disabled = true; b.textContent = "Mengambil data…"; s.textContent = "";
            try {
                const d = await ambil(rapi(f.akun.value), sandi, mode === "guru"); if (el.hidden) return;
                if (mode === "guru") { D = { d, peta: petaAwal(d.map(x => ({ status: "aktif", kelas: x.nama_kelas }))) }; hitungGuru(); return; }
                if (!d.some(x => x.status === "aktif")) throw new Error("Belum ada siswa aktif di Buku Induk LONTARA. Tarik data Dapodik di LONTARA dulu.");
                D = { d, peta: petaAwal(d) }; hitung();
            } catch (x) { s.textContent = x.message; b.disabled = false; b.textContent = "Ambil dan bandingkan"; }
        });
    }
    function tutup() { D = null; el.hidden = true; el.innerHTML = ""; document.body.style.overflow = ""; }
    const kepala = (t, j) => `<header><h2>${j || "Ambil data siswa dari LONTARA"}</h2><span style="font-size:14px;color:#475569">${t || ""}</span></header>`;
    function mulai(m) {
        mode = m === "guru" ? "guru" : "siswa";
        if ((sbMe() || {}).peran !== "admin") { openDialog({ title: "Khusus Admin", message: "Masuk sebagai admin untuk mengambil data dari LONTARA." }); return; }
        if (!window.__sbPullOk) { openDialog({ title: "Data Belum Lengkap", message: "Data di layar ini belum termuat dari server. Muat ulang halaman, lalu coba lagi." }); return; }
        if (!el) buat(); D = null; el.hidden = false; document.body.style.overflow = "hidden";
        el.innerHTML = kepala("", mode === "guru" ? "Cocokkan guru dan mapel dengan LONTARA" : "") + `<div class="isi"><form class="lajur" autocomplete="off"><div class="kotak"><h3>${mode === "guru" ? "Masuk dengan akun operator LONTARA" : "Masuk dengan akun admin atau TU SILIMA"}</h3><p>Data dibandingkan dulu. Tidak ada yang berubah sebelum Anda menekan Terapkan. Kata sandi tidak disimpan.</p><label class="f">Nama pengguna atau email<input type="text" name="akun" required autocapitalize="none" spellcheck="false"></label><label class="f">Kata sandi<input type="password" name="sandi" required autocomplete="off"></label><p class="salah" role="alert"></p><button class="btn utama">Ambil dan bandingkan</button></div></form></div><footer><button type="button" class="btn" data-a="tutup">Batal</button></footer>`;
        el.querySelector("[name=akun]").focus();
    }
    const kakiT = `<footer><span class="hasil" style="flex:1 1 220px;font-size:14px" role="status"></span><button type="button" class="btn" data-a="tutup">Batal</button><button type="button" class="btn utama" data-a="terap">Terapkan</button></footer>`;
    const grup = (g, j, ket, isi, on) => isi.length ? `<div class="kotak"><h3>${j}: ${isi.length}</h3><p>${ket}</p><label class="semua"><input type="checkbox" data-semua="${g}" ${on ? "checked" : ""}>Pilih semua</label><ul>${isi.map((t, i) => `<li><label><input type="checkbox" data-g="${g}" data-i="${i}" ${on ? "checked" : ""}><span>${t}</span></label></li>`).join("")}</ul></div>` : "";
    const info = (j, ket, isi) => isi.length ? `<div class="kotak"><h3>${j}: ${isi.length}</h3><p>${ket}</p><ul>${isi.map(t => `<li class="t">${t}</li>`).join("")}</ul></div>` : "";
    function kotakPeta() { const kenal = getKnownRombels(), ks = Object.keys(D.peta).sort(); return `<div class="kotak"><h3>Pencocokan kelas</h3><p>Nama kelas harus sama dengan kelas pada bank soal supaya siswa menemukan ujiannya.</p><table><tr><th>Di LONTARA</th><th>Di MAPPATABE'</th></tr>${ks.map(k => `<tr><td>${esc(k || "(kosong)")}</td><td><select data-peta="${esc(k)}" aria-label="Kelas untuk ${esc(k)}">${[...new Set([D.peta[k], k].concat(kenal))].map(r => `<option value="${esc(r)}" ${r === D.peta[k] ? "selected" : ""}>${esc(r || "(kosong)")}${r && !kenal.includes(r) ? " (kelas baru)" : ""}</option>`).join("")}</select></td></tr>`).join("")}</table></div>`; }
    function hitung() {
        const R = D.R = banding(D.d, registeredStudents, D.peta), waktu = D.d.map(x => x.sinkron_pada).filter(Boolean).sort().pop();
        const orang = s => `<b>${esc(s.name || s.nama)}</b>, ${esc(s.className !== undefined ? s.className || "tanpa kelas" : s.kelas || "tanpa kelas")}, NISN ${esc(s.nisn || "kosong")}`;
        el.innerHTML = kepala(waktu ? "Dapodik terakhir ditarik ke LONTARA: " + new Date(waktu).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "") + `<div class="isi"><div class="lajur">
            <div class="kotak"><table><tr><td>Siswa aktif di LONTARA</td><td><b>${R.aktif}</b></td></tr><tr><td>Siswa di MAPPATABE'</td><td><b>${registeredStudents.length}</b></td></tr><tr><td>Sudah sama</td><td><b>${R.sama}</b></td></tr></table></div>
            ${kotakPeta()}
            ${grup("baru", "Siswa baru", "Ada di LONTARA, belum ada di MAPPATABE'.", R.baru.map(x => orang(x.n)), true)}
            ${grup("ubah", "Data berbeda", "Diperbarui mengikuti LONTARA.", R.ubah.map(x => `<b>${esc(x.n.name)}</b><br>${x.b.map(b => `${b[0]}: ${esc(b[1])} menjadi ${esc(b[2])}`).join("<br>")}`), true)}
            ${grup("beda", "Nama sama, NISN berbeda", "Periksa mana yang benar. Jika dicentang, NISN diganti mengikuti LONTARA. Hasil ujian lama tetap tercatat pada NISN lama.", R.beda.map(x => `<b>${esc(x.n.name)}</b>, ${esc(x.n.className)}<br>NISN: ${esc(x.s.nisn)} menjadi ${esc(x.n.nisn)}`), false)}
            ${grup("hilang", "Hanya ada di MAPPATABE'", "Biasanya sudah lulus, pindah, atau salah ketik. Jika dicentang, siswa dihapus dari daftar peserta. Hasil ujiannya tidak ikut dihapus.", R.hilang.map(x => `${orang(x.s)}<br>${esc(x.ket.charAt(0).toUpperCase() + x.ket.slice(1))}`), false)}
            ${info("Perlu dikonfirmasi di LONTARA", "Siswa ini tidak ditemukan pada penarikan Dapodik terakhir, jadi datanya dibiarkan. Pastikan statusnya di Buku Induk LONTARA, lalu ulangi.", R.tahan.map(orang))}
            ${info("Belum punya NISN di LONTARA", "Tidak bisa dimasukkan karena siswa masuk ujian memakai NISN. Lengkapi dulu di Dapodik atau LONTARA.", R.tanpa.map(orang))}
            ${info("NISN dobel di LONTARA", "Hanya siswa pertama yang dipakai. Perbaiki di Dapodik atau LONTARA.", R.ganda.map(g => `<span>${orang(g[0])}<br>${orang(g[1])}</span>`))}
            </div></div>` + kakiT;
        jumlah();
    }
    const pilih = g => [...el.querySelectorAll(`[data-g="${g}"]:checked`)].map(c => D.R[g][+c.dataset.i]);
    function jumlah() {
        if (!D) return;
        if (mode === "guru") { const n = ["ganti", "tambah", "baru", "kelas"].reduce((q, x) => q + pilih(x).length, 0); el.querySelector(".hasil").textContent = n ? n + " perubahan dipilih." : "Belum ada perubahan yang dipilih."; el.querySelector("[data-a=terap]").disabled = !n; return; }
        const b = pilih("baru").length, u = pilih("ubah").length, d = pilih("beda").length, h = pilih("hilang").length, akhir = registeredStudents.length + b - h;
        el.querySelector(".hasil").textContent = `Setelah diterapkan: ${akhir} siswa di MAPPATABE', ${D.R.aktif} siswa aktif di LONTARA.`; el.querySelector("[data-a=terap]").disabled = !(b + u + d + h);
    }
    function terap() {
        const P = { baru: pilih("baru"), ubah: pilih("ubah"), beda: pilih("beda"), hilang: pilih("hilang") };
        openDialog({ title: "Terapkan Perubahan?", message: `${P.baru.length} siswa ditambahkan, ${P.ubah.length + P.beda.length} diperbarui, dan ${P.hilang.length} dihapus dari daftar peserta. Jangan lakukan saat ujian sedang berlangsung.`, showCancel: true, confirmText: "Ya, terapkan", onConfirm: async () => {
            if ((sbMe() || {}).peran !== "admin") return;
            const buang = new Set(P.hilang.map(x => x.s.nisn)), ganti = new Map();
            P.ubah.forEach(x => { const n = Object.assign({}, x.s); x.b.forEach(b => { n[b[3]] = x.n[b[3]]; }); ganti.set(x.s.nisn, n); });
            P.beda.forEach(x => ganti.set(x.s.nisn, Object.assign({}, x.s, { nisn: x.n.nisn, name: x.n.name, className: x.n.className || x.s.className, birthPlace: x.n.birthPlace || x.s.birthPlace, birthDate: x.n.birthDate || x.s.birthDate })));
            registeredStudents = registeredStudents.filter(s => !buang.has(s.nisn)).map(s => ganti.get(s.nisn) || s).concat(P.baru.map(x => Object.assign({}, x.n, { birthPlace: x.n.birthPlace || "-", birthDate: x.n.birthDate || "-" })));
            tutup(); saveRegisteredStudents();
            openDialog({ title: "Menyimpan", message: "Data siswa sedang disimpan ke server…" });
            const ok = await sbFlush().catch(() => false);
            openDialog(ok ? { title: "Data Siswa Diperbarui", message: `Sekarang ada ${registeredStudents.length} siswa di MAPPATABE'. Kartu peserta untuk siswa baru bisa dicetak di menu Kartu peserta.` } : { title: "Belum Tersimpan ke Server", message: "Periksa koneksi internet dan jangan tutup halaman ini. Ubah atau simpan data apa pun untuk mengirim ulang, atau muat ulang halaman untuk kembali ke data lama." });
        } });
    }
    window.Lontara = { mulai, inti, uji: { bandingGuru, banding, petaAwal, rombel, kunci } };
})();
