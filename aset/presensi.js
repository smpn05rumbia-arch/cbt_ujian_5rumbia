/* =========================================================================
   PRESENSI SISWA (menu guru). Daftar siswa mengikuti menu Data siswa milik admin.
   Setiap guru punya catatan sendiri per kelas dan tanggal, tersimpan di akunnya.
   ========================================================================= */
(function () {
    "use strict";
    const LIBUR = window.PERANGKAT.libur, BLN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"], HR = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const NAMA = { H: "Hadir", HP: "Hadir, tidak praktik", S: "Sakit", I: "Izin", A: "Alpa" };
    const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
    const dua = n => String(n).padStart(2, "0"), kini = () => { const d = new Date(Date.now() + (window.__srvOffset || 0)); return d.getFullYear() + "-" + dua(d.getMonth() + 1) + "-" + dua(d.getDate()); };
    const hariKe = t => new Date(t + "T00:00:00Z").getUTCDay(), panjang = t => `${HR[hariKe(t)]}, ${+t.slice(8)} ${BLN[+t.slice(5, 7) - 1]} ${t.slice(0, 4)}`, akhirBulan = b => dua(new Date(Date.UTC(+b.slice(0, 4), +b.slice(5), 0)).getUTCDate());
    const libur = t => LIBUR[t] || (hariKe(t) === 0 ? "Hari Minggu" : "");
    const kode = () => (/pjok|jasmani|olahraga/i.test(activeTeacher.subject || "") ? ["H", "HP", "S", "I", "A"] : ["H", "S", "I", "A"]);

    /* D["VII-A|2026-12-24"] = { d: isi server, versi, u: perubahan yang belum terkirim } */
    let box = null, pemilik = "", D = {}, SEK = {}, U = null, tKirim = 0, sibuk = false, belum = false, gagalMuat = false, urut = 0;
    const kLokal = () => "matabe_presensi_v1_" + pemilik, kId = (t, r) => (r || U.rombel) + "|" + t;
    const isi = (t, r) => { const x = D[kId(t, r)]; if (!x) return {}; const o = Object.assign({}, x.d); Object.keys(x.u).forEach(n => { if (x.u[n]) o[n] = x.u[n]; else delete o[n]; }); return o; };
    function simpanLokal() { const o = {}; Object.keys(D).forEach(k => { if (Object.keys(D[k].u).length) o[k] = D[k]; }); try { Object.keys(o).length ? localStorage.setItem(kLokal(), JSON.stringify(o)) : localStorage.removeItem(kLokal()); return true; } catch (e) { return false; } }
    const milikku = p => pemilik === p && activeTeacher && activeTeacher.id === p;
    const siswa = r => registeredStudents.filter(s => normalizeRombelValue(s.className) === r).sort((a, b) => String(a.name).localeCompare(String(b.name), "id"));
    const rombel = () => [...new Set(registeredStudents.map(s => normalizeRombelValue(s.className)).filter(Boolean))].sort((a, b) => a.localeCompare(b, "id"));
    function status(t) { const e = box && box.querySelector("[data-status]"); if (e) e.textContent = t; }
    function pesanGagal(e) {
        const m = String((e && e.message) || e);
        if (/PGRST202|^404/.test(m)) { belum = true; return "Tersimpan di perangkat ini saja. Admin perlu menjalankan tahap5_presensi.sql."; }
        if (/^401|^403|Login guru|sesi/i.test(m)) return "Tersimpan di perangkat ini. Masuk ulang agar terkirim ke akun.";
        clearTimeout(tKirim); tKirim = setTimeout(kirim, 15000); return "Tersimpan di perangkat ini. Pengiriman ke akun dicoba lagi otomatis.";
    }
    function catat(t, n, v) {
        const k = kId(t), x = D[k] = D[k] || { d: {}, versi: 0, u: {} };
        if ((x.d[n] || "") === v && !sibuk) delete x.u[n]; else x.u[n] = v;
    }
    function kirimNanti() { const ok = simpanLokal(); if (belum) { status(ok ? "Tersimpan di perangkat ini saja. Admin perlu menjalankan tahap5_presensi.sql." : "Belum tersimpan. Cetak sebagai cadangan."); return; } status("Menyimpan…"); clearTimeout(tKirim); tKirim = setTimeout(kirim, 900); }
    async function kirim() {
        if (sibuk || belum) return; const p = pemilik; if (!milikku(p)) return; sibuk = true;
        try {
            for (let aman = 0; aman < 500; aman++) {
                const k = Object.keys(D).find(x => Object.keys(D[x].u).length); if (!k) break;
                const x = D[k], i = k.lastIndexOf("|"), u = Object.assign({}, x.u), data = isi(k.slice(i + 1), k.slice(0, i));
                const r = await sbRpc("matabe_presensi_simpan", { p_rombel: k.slice(0, i), p_tanggal: k.slice(i + 1), p_data: data, p_versi: x.versi });
                if (!milikku(p)) return;
                x.versi = r.versi;
                // Diubah dari perangkat lain: pakai isi terbaru, lalu pasang lagi perubahan dari sini.
                if (r.konflik) { x.d = r.data; continue; }
                x.d = data; Object.keys(u).forEach(n => { if (x.u[n] === u[n]) delete x.u[n]; }); simpanLokal();
            }
            status("Tersimpan di akun Anda.");
        } catch (e) { if (milikku(p)) status(pesanGagal(e)); }
        finally { sibuk = false; if (pemilik !== p) kirim(); }
    }
    const rentang = () => (U.lihat === "hari" ? [U.tgl, U.tgl] : U.lihat === "bulan" ? [U.bln + "-01", U.bln + "-" + akhirBulan(U.bln)] : semester());
    function semester() { const th = +U.bln.slice(0, 4), b = +U.bln.slice(5); return b >= 7 ? [th + "-07-01", th + "-12-31"] : [th + "-01-01", th + "-06-30"]; }
    async function muat() {
        if (!U.rombel) { gambar(); return; }
        const p = pemilik, no = ++urut, [a, z] = rentang(), r0 = U.rombel; gagalMuat = false; gambar(true);
        try {
            const r = await sbRpc("matabe_presensi_ambil", { p_rombel: r0, p_dari: a, p_sampai: z }); if (!milikku(p)) return;
            SEK = r.sekolah || {}; belum = false; const ada = {};
            r.isi.forEach(x => { const k = r0 + "|" + x.tanggal; ada[k] = 1; const u = D[k] ? D[k].u : {}; D[k] = { d: x.data, versi: x.versi, u }; });
            Object.keys(D).forEach(k => { const i = k.lastIndexOf("|"), t = k.slice(i + 1); if (k.slice(0, i) === r0 && t >= a && t <= z && !ada[k]) { if (Object.keys(D[k].u).length) { D[k].d = {}; D[k].versi = 0; } else delete D[k]; } });
            if (no !== urut) return; gambar(); status("Tersimpan di akun Anda."); if (Object.keys(D).some(k => Object.keys(D[k].u).length)) kirimNanti();
        } catch (e) { if (!milikku(p) || no !== urut) return; const m = pesanGagal(e); gagalMuat = !belum; gambar(); status(gagalMuat ? "Catatan lama belum bisa dimuat dari akun. Periksa koneksi internet." : m); }
    }

    /* ---------- tampilan ---------- */
    const CSS = `
    .ps .kotak{background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:16px;margin-bottom:14px}
    .ps .atur{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end}.ps .atur label{font-size:13px;font-weight:600;color:#334155;flex:1 1 150px;max-width:260px}.ps select,.ps input[type=date],.ps input[type=month]{display:block;width:100%;margin-top:5px;min-height:44px;padding:8px 11px;border:1px solid #94a3b8;border-radius:10px;background:#fff;font:inherit;font-size:15px}
    .ps .pil{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.ps .btn{min-height:44px;padding:0 16px;border:1px solid #94a3b8;border-radius:10px;background:#fff;font-weight:600;font-size:14px;cursor:pointer}.ps .btn.on{background:#0f1e3d;border-color:#0f1e3d;color:#fff}.ps .btn.utama{background:#1d4ed8;border-color:#1d4ed8;color:#fff}.ps .btn:disabled{opacity:.5;cursor:default}
    .ps p{margin:0 0 10px;font-size:14px;line-height:1.5;color:#475569}.ps .ingat{background:#fffbeb;border:1px solid #fcd34d;color:#78350f;border-radius:12px;padding:11px 14px;font-size:14px;margin-bottom:12px}
    .ps .jml{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:15px;margin-bottom:10px}.ps .org{list-style:none;margin:0;padding:0}.ps .org li{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;padding:10px 0;border-top:1px solid #e2e8f0}.ps .org .nm{flex:1 1 190px;font-weight:600;font-size:15px}.ps .org .nm small{display:block;font-weight:400;font-size:13px;color:#64748b}
    .ps .kd{display:flex;gap:6px}.ps .kd button{min-width:46px;min-height:44px;border:1px solid #94a3b8;border-radius:10px;background:#fff;font-weight:700;font-size:15px;cursor:pointer;color:#334155}
    .ps .H.on,.ps td.H{background:#d1fae5;color:#065f46;border-color:#059669}.ps .HP.on,.ps td.HP{background:#dbeafe;color:#1e40af;border-color:#2563eb}.ps .S.on,.ps td.S{background:#fef3c7;color:#92400e;border-color:#d97706}.ps .I.on,.ps td.I{background:#ede9fe;color:#5b21b6;border-color:#7c3aed}.ps .A.on,.ps td.A{background:#ffe4e6;color:#9f1239;border-color:#e11d48}
    .ps .gulir{overflow:auto;max-height:72vh;border:1px solid #cbd5e1;border-radius:10px}.ps table{border-collapse:separate;border-spacing:0;font-size:13px;background:#fff;width:100%}.ps th,.ps td{border-right:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;padding:5px 4px;text-align:center;white-space:nowrap}.ps thead th{position:sticky;top:0;background:#e8eef8;z-index:2;font-size:13px!important}
    .ps .n{position:sticky;left:0;text-align:left;background:#fff;z-index:1;min-width:150px;max-width:210px;white-space:normal;font-weight:600;padding-left:8px}.ps thead .n{z-index:3;background:#e8eef8}.ps .lb{background:#f1f5f9;color:#94a3b8}.ps td button{width:30px;min-height:32px;border:0;background:transparent;font:inherit;font-weight:700;color:inherit;cursor:pointer;padding:0}.ps .jm{font-weight:700;background:#f8fafc}
    .cetak-ps{color:#000;font-size:9pt}.cetak-ps h1{font-size:13pt;font-weight:700;text-align:center;margin:0 0 6px}.cetak-ps table{border-collapse:collapse;width:100%}.cetak-ps .dt td,.cetak-ps .dt th{border:1px solid #555;padding:2px 3px;text-align:center;font-size:8pt}.cetak-ps .dt .n{text-align:left}.cetak-ps tr{break-inside:avoid}.cetak-ps .lb{background:#ddd;-webkit-print-color-adjust:exact;print-color-adjust:exact}.cetak-ps .ttd td{border:0;width:50%;padding-top:14px;font-size:10pt}
    @media(max-width:640px){.ps .kd{width:100%}.ps .kd button{flex:1}.ps .atur label{max-width:none}}`;
    const hitung = a => { const h = { H: 0, HP: 0, S: 0, I: 0, A: 0 }; a.forEach(v => { if (h[v] !== undefined) h[v]++; }); return h; };
    const persen = h => { const t = h.H + h.HP + h.S + h.I + h.A; return t ? Math.round((h.H + h.HP) * 100 / t) + "%" : "-"; };
    /* Siswa yang sudah pindah kelas tetap muncul bila punya catatan pada rentang itu. */
    function orang(tgls) {
        const l = siswa(U.rombel), ada = new Set(l.map(s => s.nisn)), lain = new Set(); tgls.forEach(t => Object.keys(isi(t)).forEach(n => { if (!ada.has(n)) lain.add(n); }));
        return l.concat([...lain].map(n => { const s = registeredStudents.find(x => x.nisn === n); return { nisn: n, name: (s ? s.name : "NISN " + n) + (s ? " (sekarang " + (normalizeRombelValue(s.className) || "tanpa kelas") + ")" : " (tidak terdaftar lagi)"), lama: true }; }));
    }
    const tglBulan = () => Array.from({ length: +akhirBulan(U.bln) }, (_, i) => U.bln + "-" + dua(i + 1));
    const tglIsi = () => { const [a, z] = rentang(); return Object.keys(D).filter(k => k.slice(0, k.lastIndexOf("|")) === U.rombel).map(k => k.slice(k.lastIndexOf("|") + 1)).filter(t => t >= a && t <= z && Object.keys(isi(t)).length).sort(); };

    function vHari(tunggu) {
        const l = orang([U.tgl]), o = isi(U.tgl), h = hitung(l.map(s => o[s.nisn])), kosong = l.filter(s => !o[s.nisn] && !s.lama).length, lb = libur(U.tgl), depan = U.tgl > kini();
        return `<div class="kotak"><p style="font-size:16px;font-weight:700;color:#0f172a">${panjang(U.tgl)}</p>${lb ? `<div class="ingat">${esc(lb)}. Presensi tetap bisa diisi bila ada pembelajaran.</div>` : ""}${depan ? `<div class="ingat">Tanggal ini belum tiba. Periksa kembali tanggalnya.</div>` : ""}
            <div class="jml">${kode().map(k => `<span>${NAMA[k]}: <b>${h[k]}</b></span>`).join("")}<span>Belum diisi: <b>${kosong}</b></span></div>
            <div class="pil"><button type="button" class="btn utama" data-a="semua" ${tunggu || !kosong ? "disabled" : ""}>${kosong === l.length ? "Tandai semua hadir" : "Tandai sisanya hadir"}</button><button type="button" class="btn" data-a="kosongkan" ${tunggu || !Object.keys(o).length ? "disabled" : ""}>Kosongkan tanggal ini</button></div>
            ${tunggu ? "<p>Memuat catatan…</p>" : `<ul class="org">${l.map((s, i) => `<li><span class="nm">${i + 1}. ${esc(s.name)}<small>NISN ${esc(s.nisn)}</small></span><span class="kd" role="group" aria-label="Presensi ${esc(s.name)}">${kode().map(k => `<button type="button" class="${k}${o[s.nisn] === k ? " on" : ""}" data-n="${esc(s.nisn)}" data-k="${k}" aria-pressed="${o[s.nisn] === k}" title="${NAMA[k]}" aria-label="${NAMA[k]}">${k}</button>`).join("")}</span></li>`).join("")}</ul>`}</div>`;
    }
    function tabelBulan(cetak) {
        const T = tglBulan(), l = orang(T), K = kode(), M = T.map(t => isi(t));
        return `<table class="dt"><thead><tr><th class="n">Nama siswa</th>${T.map(t => `<th class="${libur(t) ? "lb" : ""}" title="${esc(panjang(t) + (libur(t) ? ", " + libur(t) : ""))}">${+t.slice(8)}</th>`).join("")}${K.map(k => `<th>${k}</th>`).join("")}<th>%</th></tr></thead><tbody>${l.map((s, no) => { const v = M.map(m => m[s.nisn] || ""), h = hitung(v); return `<tr><td class="n">${no + 1}. ${esc(s.name)}</td>${v.map((x, i) => `<td class="${x || (libur(T[i]) ? "lb" : "")}">${cetak ? x : `<button type="button" data-n="${esc(s.nisn)}" data-t="${T[i]}" aria-label="${esc(s.name)}, tanggal ${+T[i].slice(8)}: ${x ? NAMA[x] : "belum diisi"}">${x || "·"}</button>`}</td>`).join("")}${K.map(k => `<td class="jm">${h[k]}</td>`).join("")}<td class="jm">${persen(h)}</td></tr>`; }).join("")}</tbody></table>`;
    }
    function tabelSemester() {
        const T = tglIsi(), l = orang(T), K = kode(), M = T.map(t => isi(t));
        return `<table class="dt"><thead><tr><th class="n">Nama siswa</th>${K.map(k => `<th>${NAMA[k]}</th>`).join("")}<th>Jumlah pertemuan</th><th>Kehadiran</th></tr></thead><tbody>${l.map((s, no) => { const v = M.map(m => m[s.nisn] || ""), h = hitung(v); return `<tr><td class="n">${no + 1}. ${esc(s.name)}</td>${K.map(k => `<td>${h[k]}</td>`).join("")}<td>${v.filter(Boolean).length}</td><td class="jm">${persen(h)}</td></tr>`; }).join("")}</tbody></table>`;
    }
    const judulSem = () => { const [a] = semester(), th = +a.slice(0, 4); return a.slice(5, 7) === "07" ? `Semester ganjil ${th}/${th + 1}` : `Semester genap ${th - 1}/${th}`; };
    function gambar(tunggu) {
        const R = rombel(); if (!U.rombel || !R.includes(U.rombel)) U.rombel = R[0] || "";
        if (!R.length) { box.innerHTML = `<div class="ps"><div class="kotak"><p>Belum ada data siswa. Admin bisa mengisinya di menu Data siswa.</p></div></div>`; return; }
        const ps = box.querySelector(".gulir"), kiri = ps ? [ps.scrollLeft, ps.scrollTop] : null, st = (box.querySelector("[data-status]") || {}).textContent || "";
        const unduh = `<div class="pil"><button type="button" class="btn utama" data-a="excel" ${tunggu ? "disabled" : ""}>Unduh Excel</button><button type="button" class="btn" data-a="cetak" ${tunggu ? "disabled" : ""}>Cetak</button></div>`, B = kode().map(k => `${k} = ${NAMA[k].toLowerCase()}`).join(", ");
        const hl = U.lihat === "bulan" ? tglBulan().filter(t => LIBUR[t]).map(t => `${+t.slice(8)} ${BLN[+t.slice(5, 7) - 1]}: ${LIBUR[t]}`) : [];
        box.innerHTML = `<div class="ps"><div class="pil" role="group" aria-label="Tampilan">${[["hari", "Isi presensi"], ["bulan", "Rekap bulanan"], ["semester", "Rekap semester"]].map(x => `<button type="button" class="btn${U.lihat === x[0] ? " on" : ""}" data-l="${x[0]}" aria-pressed="${U.lihat === x[0]}">${x[1]}</button>`).join("")}</div>
            <div class="kotak"><div class="atur"><label>Kelas<select data-u="rombel">${R.map(r => `<option ${r === U.rombel ? "selected" : ""}>${esc(r)}</option>`).join("")}</select></label>${U.lihat === "hari" ? `<label>Tanggal<input type="date" data-u="tgl" value="${U.tgl}"></label>` : `<label>Bulan<select data-u="b">${BLN.map((b, i) => `<option value="${dua(i + 1)}" ${dua(i + 1) === U.bln.slice(5) ? "selected" : ""}>${b}</option>`).join("")}</select></label><label>Tahun<select data-u="y">${[...new Set([+U.bln.slice(0, 4) - 1, +U.bln.slice(0, 4), +U.bln.slice(0, 4) + 1])].map(y => `<option ${y === +U.bln.slice(0, 4) ? "selected" : ""}>${y}</option>`).join("")}</select></label>`}</div><p data-status role="status" style="margin:10px 0 0">${esc(st)}</p></div>
            ${gagalMuat ? `<div class="ingat">Catatan lama belum termuat. Yang Anda isi sekarang tetap aman dan digabung setelah tersambung. <button type="button" class="btn" data-a="ulang">Coba lagi</button></div>` : ""}
            ${U.lihat === "hari" ? vHari(tunggu) : `<div class="kotak">${unduh}<p>${U.lihat === "bulan" ? `Klik kotak tanggal untuk mengganti isinya. ${B}.` : `${judulSem()}, dari ${tglIsi().length} tanggal yang terisi.`}</p>${tunggu ? "<p>Memuat catatan…</p>" : `<div class="gulir">${U.lihat === "bulan" ? tabelBulan() : tabelSemester()}</div>`}${hl.length ? `<p style="margin:10px 0 0"><b>Hari libur:</b> ${esc(hl.join("; "))}.</p>` : ""}</div>`}</div>`;
        const g2 = box.querySelector(".gulir"); if (kiri && g2) { g2.scrollLeft = kiri[0]; g2.scrollTop = kiri[1]; }
    }
    function cetak() {
        const pa = document.getElementById("printCardsArea"), g = document.createElement("style"), bl = U.lihat === "bulan"; let nip = ""; try { nip = (JSON.parse(localStorage.getItem("matabe_perangkat_v2_" + pemilik) || "{}")["atur|"] || { d: {} }).d.nip || ""; } catch (e) { /* boleh kosong */ }
        const t = v => esc(v) || "................................"; g.textContent = `@page{size:A4 ${bl ? "landscape" : "portrait"};margin:12mm}`; document.head.append(g);
        pa.innerHTML = `<div class="cetak-ps"><h1>DAFTAR HADIR SISWA</h1><p>${esc(examConfig.schoolName)}<br>Mata pelajaran: ${esc(normalizeSubjectName(activeTeacher.subject))}, kelas ${esc(U.rombel)}, ${bl ? BLN[+U.bln.slice(5) - 1] + " " + U.bln.slice(0, 4) : judulSem().toLowerCase()}</p>${bl ? tabelBulan(true) : tabelSemester()}<p style="margin-top:4px">${kode().map(k => `${k} = ${NAMA[k].toLowerCase()}`).join(", ")}</p><table class="ttd"><tr><td>Mengetahui,<br>Kepala Sekolah<br><br><br><b>${t(SEK.kepsek)}</b><br>NIP ${t(SEK.nip)}</td><td>................................<br>Guru mata pelajaran<br><br><br><b>${t(activeTeacher.name)}</b><br>NIP ${t(nip)}</td></tr></table></div>`;
        window.print(); setTimeout(() => { pa.innerHTML = ""; g.remove(); }, 1500);
    }
    async function excel(b) {
        b.disabled = true;
        try {
            if (!window.XLSX) await new Promise((ok, g) => { const s = document.createElement("script"); s.src = "aset/xlsx.full.min.js"; s.onload = ok; s.onerror = () => { s.remove(); g(new Error("Pembuat Excel gagal dimuat. Periksa koneksi internet.")); }; document.head.append(s); });
            const K = kode(), bl = U.lihat === "bulan", T = bl ? tglBulan() : tglIsi(), l = orang(T), M = T.map(t => isi(t));
            const baris = [["Daftar hadir " + normalizeSubjectName(activeTeacher.subject) + ", kelas " + U.rombel + ", " + (bl ? BLN[+U.bln.slice(5) - 1] + " " + U.bln.slice(0, 4) : judulSem())], [], ["No", "NISN", "Nama siswa"].concat(T.map(t => (bl ? +t.slice(8) : `${+t.slice(8)}/${+t.slice(5, 7)}`)), K.map(k => NAMA[k]), "Kehadiran")];
            l.forEach((s, i) => { const v = M.map(m => m[s.nisn] || ""), h = hitung(v); baris.push([i + 1, String(s.nisn), s.name].concat(v, K.map(k => h[k]), persen(h))); });
            const ws = XLSX.utils.aoa_to_sheet(baris); ws["!cols"] = [{ wch: 4 }, { wch: 12 }, { wch: 30 }].concat(T.map(() => ({ wch: bl ? 4 : 6 })), K.map(() => ({ wch: 9 })), { wch: 10 });
            const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, "Presensi"); XLSX.writeFile(wb, `Presensi ${U.rombel} ${bl ? U.bln : judulSem()}.xlsx`.replace(/[^\w .-]+/g, "-"));
        } catch (e) { openDialog({ title: "Excel Belum Bisa Dibuat", message: e.message }); } finally { b.disabled = false; }
    }
    function pasang(el) {
        box = el; document.head.append(Object.assign(document.createElement("style"), { textContent: CSS }));
        box.addEventListener("change", e => {
            const u = e.target.dataset.u, v = e.target.value; if (!u) return;
            if (u === "tgl") { if (!v) { gambar(); return; } U.tgl = v; U.bln = v.slice(0, 7); } else if (u === "b") U.bln = U.bln.slice(0, 5) + v; else if (u === "y") U.bln = v + U.bln.slice(4); else U[u] = v;
            muat();
        });
        box.addEventListener("click", e => {
            const b = e.target.closest("button"); if (!b) return; const s = b.dataset;
            if (s.l) { if (s.l !== U.lihat) { U.lihat = s.l; muat(); } return; }
            if (s.k) { const o = isi(U.tgl)[s.n]; catat(U.tgl, s.n, o === s.k ? "" : s.k); gambar(); const f = [...box.querySelectorAll("[data-k]")].find(x => x.dataset.n === s.n && x.dataset.k === s.k); if (f) f.focus({ preventScroll: true }); kirimNanti(); return; }
            if (s.t) { const K = [""].concat(kode()), o = isi(s.t)[s.n] || ""; catat(s.t, s.n, K[(K.indexOf(o) + 1) % K.length]); gambar(); const f = [...box.querySelectorAll("[data-t]")].find(x => x.dataset.n === s.n && x.dataset.t === s.t); if (f) f.focus({ preventScroll: true }); kirimNanti(); return; }
            if (s.a === "semua") { const o = isi(U.tgl); siswa(U.rombel).forEach(x => { if (!o[x.nisn]) catat(U.tgl, x.nisn, "H"); }); gambar(); kirimNanti(); }
            else if (s.a === "kosongkan") openDialog({ title: "Kosongkan Presensi?", message: `Semua isian kelas ${U.rombel} pada ${panjang(U.tgl)} akan dihapus.`, showCancel: true, confirmText: "Ya, kosongkan", onConfirm: () => { Object.keys(isi(U.tgl)).forEach(n => catat(U.tgl, n, "")); gambar(); kirimNanti(); } });
            else if (s.a === "cetak") cetak(); else if (s.a === "excel") excel(b); else if (s.a === "ulang") muat();
        });
    }
    window.Presensi = {
        tampil(el) {
            if (!activeTeacher) return; if (!box) pasang(el);
            if (pemilik !== activeTeacher.id) {
                pemilik = activeTeacher.id; D = {}; SEK = {}; belum = false; clearTimeout(tKirim); box.innerHTML = "";
                try { D = JSON.parse(localStorage.getItem(kLokal()) || "{}") || {}; } catch (e) { D = {}; }
                const t = kini(), izin = (activeTeacher.allowedRombels || []).map(normalizeRombelValue), R = rombel(); U = { lihat: "hari", rombel: R.find(r => izin.includes(r)) || R[0] || "", tgl: t, bln: t.slice(0, 7) };
            }
            muat();
        }, uji: { D: () => D, isi, U: () => U, kirim }
    };
})();
