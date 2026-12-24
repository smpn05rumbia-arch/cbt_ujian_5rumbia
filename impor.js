/* =========================================================================
   IMPOR SOAL DARI WORD (.docx) DAN PDF
   Berkas dibaca di browser guru, tidak dikirim ke layanan lain.
   Alur: berkas -> daftar blok (paragraf, gambar, tabel) -> butir soal -> pratinjau -> bank soal.
   ========================================================================= */
(function () {
    "use strict";

    const muatan = {};
    function muatSkrip(src) {
        if (!muatan[src]) muatan[src] = new Promise((ok, gagal) => {
            const s = document.createElement("script");
            s.src = src; s.onload = ok;
            s.onerror = () => { delete muatan[src]; gagal(new Error("Gagal memuat pembaca berkas. Periksa koneksi internet, lalu coba lagi.")); };
            document.head.appendChild(s);
        });
        return muatan[src];
    }
    const rapi = s => String(s || "").replace(/[ \t\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim();

    /* ---------- pola teks ---------- */
    const KATA = "pilihan\\s+ganda(?:\\s+kompleks)?|pg\\s+kompleks|benar\\s*(?:[-/–—]|atau|dan)?\\s*salah|menjodohkan|jodohkan|isian(?:\\s+singkat)?|jawaban\\s+singkat|uraian|ess?ay|esai";
    const RE_BAGIAN = new RegExp("^(?:(?:bagian\\s+)?(?:[A-H]|[IVX]{1,4}|\\d)\\s*[.):]\\s*)?(?:bagian\\s+[A-H]\\s*[.:]?\\s*)?(?:soal\\s+)?(" + KATA + ")\\s*(?:[.:(–—-].*|&.*|/.*)?$", "i");
    const RE_KUNCI_JUDUL = /^(?:[A-Z\d]{1,3}[.)]\s*)?(?:kunci\s+jawaban|kunci\s+dan\s+pedoman|pedoman\s+pen(?:skoran|ilaian))\b(?!\s*[:=]\s*\S)/i;
    const RE_KUNCI_BARIS = /^\(?\s*(?:kunci(?:\s+jawaban)?|jawaban(?:\s+benar)?|jawab)\s*[:=]\s*(.+?)\)?$/i;
    const RE_NOMOR = /^(\d{1,3})\s*[.)](?!\d)\s*([\s\S]*)$/;
    const RE_OPSI = /^\(?([A-Ea-e])\s*[.)]\s*([\s\S]*)$/;
    const RE_PETUNJUK = /^(pilihlah|pilih\s+(?:satu|salah)|berilah|beri\s+tanda|jawablah|tentukan\s+apakah|tentukanlah|jodohkan|pasangkan|isilah|kerjakan)/i;
    const RE_CAPTION = /^(gambar|tabel|grafik|diagram|bagan|peta)\s*(\d+)\b/i;
    const RE_UNTUK = /\(?\s*(?:teks\s+|bacaan\s+)?untuk\s+(?:menjawab\s+)?soal\s*(?:nomor|no\.?)?\s*(\d+)(?:\s*(?:-|–|—|s\.?\s?d\.?|sampai(?:\s+dengan)?|dan|&)\s*(\d+))?\s*\)?\s*[.:]?/i;

    const RE_STIMULUS = /^(?:bacaan|teks|stimulus|wacana|data|tabel|infografik|percakapan)\b.{0,40}?\buntuk\s+(?:menjawab\s+)?soal\b/i;
    const RE_INFO = /^(?:info(?:rmasi)?|tag)(?:\s+(?:nomor\s+|no\.?\s*)?(\d{1,3}))?\s*:\s*(?=.*(?:literasi|numerasi|\bTP\s*\d))(.+)$/i;
    const RE_GAMBAR = /^(?:perlu\s+|uraian\s+|deskripsi\s+)?gambar\s*:\s*(.+)$/i;
    const RE_BAHAS = /^pembahasan\s*:\s*(.*)$/i;
    const RE_SKOR = /^(?:skor|bobot)(?:\s+maksimal)?\s*[:=]\s*(\d+(?:[.,]\d+)?)\.?$/i;

    function jenisBagian(t) {
        const m = t.length < 110 && t.match(RE_BAGIAN);
        if (!m) return null;
        const k = m[1].toLowerCase();
        if (/kompleks/.test(k)) return "PGK";
        if (/^pilihan/.test(k)) return "PG";
        if (/^benar/.test(k)) return "BS";
        if (/jodoh/.test(k)) return "JODOH";
        if (/isian|singkat/.test(k)) return "ISIAN";
        return "ESSAY";
    }

    /* ---------- pembaca Word ---------- */
    const NAIK = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "+": "⁺", "n": "ⁿ" };
    const TURUN = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "-": "₋", "+": "₊" };
    const naikkan = (s, peta, tanda) => [...s].every(c => peta[c]) ? [...s].map(c => peta[c]).join("") : (s.trim() ? tanda + "(" + s + ")" : s);
    const anak = (el, nama) => el ? [...el.children].filter(c => c.localName === nama) : [];
    const satu = (el, ...jalur) => jalur.reduce((e, n) => e && ([...e.children].find(c => c.localName === n) || null), el);
    const atr = (el, nama) => { if (!el) return null; for (const a of el.attributes) if (a.localName === nama) return a.value; return null; };

    function rumus(el) {
        const isi = e => e ? [...e.children].map(rumus).join("") : "";
        const kur = s => /^[\w.,√²³]*$/.test(s) ? s : "(" + s + ")";
        switch (el.localName) {
            case "t": return el.textContent;
            case "f": return kur(isi(satu(el, "num"))) + "/" + kur(isi(satu(el, "den")));
            case "sSup": return isi(satu(el, "e")) + naikkan(isi(satu(el, "sup")), NAIK, "^");
            case "sSub": return isi(satu(el, "e")) + naikkan(isi(satu(el, "sub")), TURUN, "_");
            case "rad": { const d = isi(satu(el, "deg")); return (d && d !== "2" ? naikkan(d, NAIK, "^") : "") + "√" + kur(isi(satu(el, "e"))); }
            case "d": return "(" + anak(el, "e").map(isi).join("; ") + ")";
            case "rPr": case "ctrlPr": case "fPr": case "radPr": case "dPr": case "sSupPr": case "sSubPr": return "";
            default: return isi(el);
        }
    }
    const huruf = n => { let s = ""; while (n > 0) { n--; s = String.fromCharCode(65 + n % 26) + s; n = Math.floor(n / 26); } return s; };
    const romawi = n => [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, "");

    async function bacaDocx(buf) {
        await muatSkrip("aset/jszip.min.js");
        let zip;
        try { zip = await JSZip.loadAsync(buf); } catch (e) { throw new Error("Berkas Word tidak bisa dibuka. Buka di Word, lalu simpan ulang sebagai .docx."); }
        const xml = async p => { const f = zip.file(p); return f ? new DOMParser().parseFromString(await f.async("string"), "application/xml") : null; };
        const doc = await xml("word/document.xml");
        if (!doc) throw new Error("Berkas ini bukan dokumen Word yang valid.");
        const rel = {}, relDoc = await xml("word/_rels/document.xml.rels");
        if (relDoc) [...relDoc.documentElement.children].forEach(r => { rel[r.getAttribute("Id")] = r.getAttribute("Target"); });

        // Penomoran otomatis Word: "1." dan "A." tidak tertulis di teks, jadi dihitung di sini.
        const abs = {}, nums = {}, gaya = {}, hitung = {}, pernah = {};
        const nd = await xml("word/numbering.xml");
        if (nd) {
            const lv = l => ({ fmt: atr(satu(l, "numFmt"), "val"), teks: atr(satu(l, "lvlText"), "val") || "", mulai: +(atr(satu(l, "start"), "val") || 1) });
            anak(nd.documentElement, "abstractNum").forEach(a => { const o = {}; anak(a, "lvl").forEach(l => { o[atr(l, "ilvl")] = lv(l); }); abs[atr(a, "abstractNumId")] = o; });
            anak(nd.documentElement, "num").forEach(n => {
                const o = { abs: atr(satu(n, "abstractNumId"), "val"), ganti: {} };
                anak(n, "lvlOverride").forEach(v => { const s = satu(v, "startOverride"); if (s) o.ganti[atr(v, "ilvl")] = +atr(s, "val"); });
                nums[atr(n, "numId")] = o;
            });
        }
        const sd = await xml("word/styles.xml");
        if (sd) anak(sd.documentElement, "style").forEach(s => { gaya[atr(s, "styleId")] = { num: satu(s, "pPr", "numPr"), dasar: atr(satu(s, "basedOn"), "val") }; });
        function label(p) {
            const pr = satu(p, "pPr");
            let np = satu(pr, "numPr"), g = atr(satu(pr, "pStyle"), "val"), aman = 0;
            while (!np && g && gaya[g] && aman++ < 10) { np = gaya[g].num; g = gaya[g].dasar; }
            if (!np) return "";
            const id = atr(satu(np, "numId"), "val"), lvl = +(atr(satu(np, "ilvl"), "val") || 0), n = nums[id];
            if (!n || id === "0" || !abs[n.abs] || !abs[n.abs][lvl]) return "";
            const L = abs[n.abs], c = hitung[n.abs] = hitung[n.abs] || {};
            if (!pernah[id]) { pernah[id] = true; for (const k in n.ganti) c[k] = n.ganti[k] - 1; }
            c[lvl] = (c[lvl] === undefined ? L[lvl].mulai - 1 : c[lvl]) + 1;
            for (const k in c) if (+k > lvl) delete c[k];
            if (L[lvl].fmt === "bullet" || L[lvl].fmt === "none") return "";
            return L[lvl].teks.replace(/%(\d)/g, (_, k) => {
                const v = c[k - 1] === undefined ? (L[k - 1] ? L[k - 1].mulai : 1) : c[k - 1], f = L[k - 1] && L[k - 1].fmt;
                return f === "upperLetter" ? huruf(v) : f === "lowerLetter" ? huruf(v).toLowerCase() : f === "upperRoman" ? romawi(v) : f === "lowerRoman" ? romawi(v).toLowerCase() : v;
            });
        }
        async function gambar(id, tanda) {
            const t = rel[id];
            if (!t || /^https?:/i.test(t)) return;
            const p = t.startsWith("/") ? t.slice(1) : "word/" + t.replace(/^\.\//, ""), f = zip.file(p), ext = p.split(".").pop().toLowerCase();
            const mime = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", bmp: "image/bmp", webp: "image/webp", svg: "image/svg+xml" }[ext];
            if (!f) return;
            if (!mime) { tanda.gagal = true; return; }
            tanda.imgs.push("data:" + mime + ";base64," + await f.async("base64"));
        }
        async function paragraf(p) {
            const o = { k: "p", t: "", imgs: [], tebal: false, rumus: false, gagal: false }, ids = [], kotak = [];
            let kuat = 0, total = 0;
            const telusur = (el, tegas) => {
                for (const c of el.children) {
                    const n = c.localName;
                    if (n === "r") {
                        const pr = satu(c, "rPr"), nyala = x => { const e = satu(pr, x); return !!e && !["0", "false", "none"].includes(atr(e, "val")); };
                        const warna = atr(satu(pr, "color"), "val"), posisi = atr(satu(pr, "vertAlign"), "val");
                        const kuatkah = nyala("b") || nyala("highlight") || nyala("u") || (!!warna && !/^(auto|000000)$/i.test(warna));
                        let s = "";
                        for (const x of c.children) {
                            if (x.localName === "t") s += x.textContent;
                            else if (x.localName === "tab") s += "\t";
                            else if (x.localName === "br" || x.localName === "cr") s += "\n";
                            else if (x.localName === "noBreakHyphen") s += "-";
                            else if (["drawing", "pict", "object", "AlternateContent"].includes(x.localName)) media(x);
                        }
                        if (posisi === "superscript") s = naikkan(s, NAIK, "^");
                        if (posisi === "subscript") s = naikkan(s, TURUN, "_");
                        const b = s.trim().length; total += b; if (kuatkah) kuat += b;
                        o.t += s;
                    } else if (n === "oMath" || n === "oMathPara") { o.t += rumus(c); o.rumus = true; }
                    else if (["hyperlink", "ins", "smartTag", "sdt", "sdtContent", "fldSimple"].includes(n)) telusur(c, tegas);
                }
            };
            const media = el => {
                if (el.localName === "Fallback") return;
                if (el.localName === "blip") { const id = atr(el, "embed"); if (id) ids.push(id); }
                else if (el.localName === "imagedata") { const id = atr(el, "id"); if (id) ids.push(id); }
                else if (el.localName === "txbxContent") { kotak.push(el); return; }
                for (const c of el.children) media(c);
            };
            telusur(p, false);
            for (const id of ids) await gambar(id, o);
            o.t = rapi(o.t);
            o.tebal = total > 0 && kuat / total > 0.6;
            const lb = label(p);
            if (lb && (o.t || o.imgs.length)) o.t = lb.trim() + " " + o.t;
            const hasil = [];
            for (const k of kotak) hasil.push(...await wadah(k));
            if (o.t || o.imgs.length || o.gagal) hasil.push(o);
            return hasil;
        }
        async function tabel(t) {
            const rows = [];
            for (const r of anak(t, "tr")) {
                const row = [];
                for (const c of anak(r, "tc")) {
                    const vm = satu(c, "tcPr", "vMerge"), isi = await wadah(c);
                    row.push({ isi: vm && atr(vm, "val") !== "restart" ? [] : isi, lebar: +(atr(satu(c, "tcPr", "gridSpan"), "val") || 1) });
                }
                rows.push(row);
            }
            return { k: "tbl", rows };
        }
        async function wadah(el) {
            const out = [];
            for (const c of el.children) {
                if (c.localName === "p") out.push(...await paragraf(c));
                else if (c.localName === "tbl") out.push(await tabel(c));
                else if (c.localName === "sdt") out.push(...await wadah(satu(c, "sdtContent") || c));
            }
            return out;
        }
        return wadah(satu(doc.documentElement, "body"));
    }

    /* ---------- pembaca PDF ---------- */
    async function bacaPdf(buf) {
        await muatSkrip("aset/pdf.min.js");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "aset/pdf.worker.min.js";
        let pdf;
        // isEvalSupported:false menutup celah keamanan pembaca PDF lewat huruf yang disisipi kode.
        try { pdf = await pdfjsLib.getDocument({ data: buf, isEvalSupported: false }).promise; }
        catch (e) { throw new Error(e && e.name === "PasswordException" ? "PDF ini dikunci kata sandi. Simpan ulang tanpa kata sandi, lalu coba lagi." : "Berkas PDF tidak bisa dibuka atau rusak."); }
        const SKALA = 2, hal = [];
        for (let n = 1; n <= pdf.numPages; n++) {
            const page = await pdf.getPage(n), vp = page.getViewport({ scale: 1 }), tc = await page.getTextContent();
            const seg = []; let s = null;
            for (const i of tc.items) {
                if (i.str === undefined || (!i.str.trim() && !s)) continue;
                const [x, yy] = vp.convertToViewportPoint(i.transform[4], i.transform[5]), fs = Math.hypot(i.transform[2], i.transform[3]) || 10;
                const sebaris = s && Math.abs(s.y - yy) < fs * 0.45, jarak = s ? x - s.x2 : 0;
                if (!i.str.trim()) { if (sebaris && jarak < fs) { s.t += " "; s.x2 = Math.max(s.x2, x + Math.min(i.width, fs)); } continue; }
                if (sebaris && jarak > -fs && jarak < fs * 1.1) { if (jarak > fs * 0.18 && !/\s$/.test(s.t)) s.t += " "; s.t += i.str; s.x2 = x + i.width; }
                else { s = { x, x2: x + i.width, y: yy, fs, t: i.str, hal: n }; seg.push(s); }
            }
            seg.forEach(q => { q.t = rapi(q.t); });
            // posisi gambar tempel di halaman
            const ops = await page.getOperatorList(), O = pdfjsLib.OPS, U = pdfjsLib.Util, kotak = [];
            let m = [1, 0, 0, 1, 0, 0]; const tumpuk = [];
            ops.fnArray.forEach((f, k) => {
                const a = ops.argsArray[k];
                if (f === O.save) tumpuk.push(m);
                else if (f === O.restore) m = tumpuk.pop() || m;
                else if (f === O.transform) m = U.transform(m, a);
                else if (f === O.paintFormXObjectBegin) { tumpuk.push(m); if (a && a[0]) m = U.transform(m, a[0]); }
                else if (f === O.paintFormXObjectEnd) m = tumpuk.pop() || m;
                else if (f === O.paintImageXObject || f === O.paintInlineImageXObject || f === O.paintJpegXObject) {
                    const r = U.getAxialAlignedBoundingBox([0, 0, 1, 1], U.transform(vp.transform, m));
                    if (r[2] - r[0] > 45 && r[3] - r[1] > 35) kotak.push({ x: r[0], y: r[1], x2: r[2], y2: r[3] });
                }
            });
            hal.push({ page, vp, seg: seg.filter(q => q.t), kotak });
        }
        if (hal.reduce((n, h) => n + h.seg.reduce((a, s) => a + s.t.length, 0), 0) < 40 * hal.length)
            throw new Error("PDF ini berupa hasil pindaian (foto), jadi teksnya tidak bisa dibaca. Gunakan berkas Word aslinya, atau PDF yang disimpan langsung dari Word.");

        // kepala dan kaki halaman yang berulang
        const kunciTepi = s => s.t.replace(/\d+/g, "#"), ulang = {};
        hal.forEach(h => new Set(h.seg.filter(s => s.y < h.vp.height * 0.09 || s.y > h.vp.height * 0.91).map(kunciTepi)).forEach(k => { ulang[k] = (ulang[k] || 0) + 1; }));
        const tepi = (s, h) => (s.y < h.vp.height * 0.09 || s.y > h.vp.height * 0.91) && (ulang[kunciTepi(s)] > 1 || /^\d+$/.test(s.t));

        async function potong(h, r) {
            if (!h.kanvas) {
                const vp = h.page.getViewport({ scale: SKALA }); h.kanvas = document.createElement("canvas");
                h.kanvas.width = vp.width; h.kanvas.height = vp.height;
                await h.page.render({ canvasContext: h.kanvas.getContext("2d"), viewport: vp }).promise;
            }
            const x = Math.max(0, r.x * SKALA), y = Math.max(0, r.y * SKALA), w = Math.min(h.kanvas.width - x, (r.x2 - r.x) * SKALA), t = Math.min(h.kanvas.height - y, (r.y2 - r.y) * SKALA);
            const c = document.createElement("canvas"); c.width = Math.max(1, w); c.height = Math.max(1, t);
            c.getContext("2d").drawImage(h.kanvas, x, y, w, t, 0, 0, w, t);
            return c.toDataURL("image/png");
        }

        // gabungkan potongan menjadi baris
        const baris = [];
        for (const h of hal) {
            const isi = h.seg.filter(s => !tepi(s, h)), L = [];
            for (const s of isi) {
                const p = L[L.length - 1];
                if (p && Math.abs(p.y - s.y) < s.fs * 0.45 && s.x > p.x) p.seg.push(s); else L.push({ x: s.x, y: s.y, fs: s.fs, seg: [s], h });
            }
            h.kotak.forEach(k => { let i = L.findIndex(l => l.y > k.y2 - 4); if (i < 0) i = L.length; L.splice(i, 0, { kotak: k, x: k.x, y: k.y2, fs: 10, seg: [], h }); });
            L.forEach(l => {
                // "1." atau "A." menyatu dengan teks di sebelahnya
                for (let i = 0; i < l.seg.length - 1; i++) if (/^\(?(\d{1,3}|[A-Za-z])[.)]$/.test(l.seg[i].t)) {
                    const a = l.seg[i], b = l.seg[i + 1]; l.seg.splice(i, 2, Object.assign({}, a, { t: a.t + " " + b.t, x2: b.x2, xt: b.x }));
                }
            });
            baris.push(...L);
        }

        const out = []; let bag = null, i = 0;
        const teks = l => l.seg.map(s => s.t).join(" ");
        while (i < baris.length) {
            const l = baris[i];
            if (l.kotak) { out.push({ k: "p", t: "", imgs: [await potong(l.h, l.kotak)] }); i++; continue; }
            const t = teks(l), b = jenisBagian(t);
            if (b) { bag = b; out.push({ k: "p", t, imgs: [] }); i++; continue; }
            if (RE_KUNCI_JUDUL.test(t)) bag = "KUNCI";
            // tabel Benar/Salah dan Menjodohkan
            if ((bag === "BS" || bag === "JODOH") && l.seg.length >= 2 && /^no\b/i.test(t)) {
                const rows = []; let j = i + 1, xKanan = Infinity;
                const badan = [];
                while (j < baris.length && !(baris[j].seg.length && (jenisBagian(teks(baris[j])) || RE_KUNCI_JUDUL.test(teks(baris[j]))))) { if (!baris[j].kotak) badan.push(...baris[j].seg); j++; }
                if (bag === "JODOH") {
                    const xs = badan.filter(s => /^[A-Z]\s*[.)]\s*\S/.test(s.t)).map(s => s.x); if (xs.length) xKanan = Math.min(...xs) - 6;
                }
                const kiri = [], pool = [];
                const nomor = s => s.t.match(/^(\d{1,3})\.?(?:\s+([\s\S]+))?$/);
                const xNo = Math.min(...badan.filter(nomor).map(s => s.x));
                for (const s0 of badan) {
                    let s = s0, mm = s.t.match(/^(.*?)\(\s*[.…\s_]*\s*\)\s*(.*)$/);
                    if (bag === "JODOH" && mm) {
                        if (mm[1].trim()) kiri.length && (kiri[kiri.length - 1].t += " " + mm[1].trim());
                        if (!mm[2].trim()) continue;
                        s = Object.assign({}, s, { t: mm[2].trim(), x: xKanan + 6 });
                    }
                    if (s.x >= xKanan) { if (/^[A-Z]\s*[.)]/.test(s.t)) pool.push(s.t); else if (pool.length) pool[pool.length - 1] += " " + s.t; continue; }
                    const n = s.x < xNo + 14 && nomor(s);
                    if (n) { kiri.push({ no: n[1], t: n[2] || "" }); continue; }
                    if (!/[a-z0-9]/i.test(s.t) || !kiri.length) continue;
                    kiri[kiri.length - 1].t += " " + s.t;
                }
                const sel = t2 => ({ isi: t2 ? [{ k: "p", t: rapi(t2), imgs: [] }] : [], lebar: 1 });
                rows.push(["No.", "Pernyataan", bag === "BS" ? "Benar" : "Jawab", bag === "BS" ? "Salah" : "Pilihan"].map(sel));
                for (let r = 0; r < Math.max(kiri.length, pool.length); r++) rows.push([kiri[r] ? kiri[r].no : "", kiri[r] ? kiri[r].t : "", "", pool[r] || ""].map(sel));
                out.push({ k: "tbl", rows }); i = j; continue;
            }
            // tabel data: beberapa baris berkolom, dipotong sebagai gambar supaya bentuknya utuh
            const kolom = x => !x.kotak && x.seg.length >= 3 && !x.seg.some(s => RE_OPSI.test(s.t));
            if (bag !== "KUNCI" && kolom(l)) {
                let j = i, akhir = i;
                while (j < baris.length && baris[j].h === l.h && !baris[j].kotak && baris[j].y - baris[akhir].y < l.fs * 4) { if (kolom(baris[j])) akhir = j; else if (RE_NOMOR.test(teks(baris[j])) || teks(baris[j]).length > 70) break; j++; }
                if (akhir > i) {
                    // kepala tabel yang kolomnya rapat sempat terbaca sebagai kalimat
                    const atas = baris[i - 1], pt = out[out.length - 1];
                    if (atas && pt && pt.k === "p" && !pt.imgs.length && atas.h === l.h && !atas.kotak && l.y - atas.y < l.fs * 2.6 && !/[.:?!]$/.test(teks(atas)) && pt.t.endsWith(teks(atas)) && !RE_NOMOR.test(teks(atas))) {
                        pt.t = pt.t.slice(0, -teks(atas).length).trim(); if (!pt.t) out.pop(); i--;
                    }
                    const g = baris.slice(i, akhir + 1).flatMap(x => x.seg);
                    const r = { x: Math.min(...g.map(s => s.x)) - 8, x2: Math.max(...g.map(s => s.x2)) + 14, y: Math.min(...g.map(s => s.y - s.fs)) - 5, y2: Math.max(...g.map(s => s.y)) + l.fs * 0.6 };
                    out.push({ k: "p", t: "", imgs: [await potong(l.h, r)], tabel: true }); i = akhir + 1; continue;
                }
            }
            // paragraf: sambung baris lanjutan
            const bagian = l.seg.length > 1 && l.seg.every(s => RE_OPSI.test(s.t)) ? l.seg.map(s => s.t) : [t];
            const p = { k: "p", t: bagian.join("\n"), imgs: [] }; out.push(p);
            const xt = l.seg[0].xt || l.x, berlabel = RE_NOMOR.test(t) || RE_OPSI.test(t);
            let akhir = l; i++;
            while (bag !== "KUNCI" && bagian.length === 1 && i < baris.length) {
                const n = baris[i], tn = n.kotak ? "" : teks(n), dy = n.h === akhir.h ? n.y - akhir.y : 0;
                if (n.kotak || RE_NOMOR.test(tn) || RE_OPSI.test(tn) || RE_CAPTION.test(tn) || RE_KUNCI_BARIS.test(tn) || jenisBagian(tn) || RE_KUNCI_JUDUL.test(tn) || kolom(n)) break;
                if (dy < 0 || dy > n.fs * 1.75 || Math.abs(n.fs - l.fs) > 1.2 || (berlabel && n.x < xt - 4)) break;
                if (akhir.seg[akhir.seg.length - 1].x2 < l.h.vp.width * 0.6 && n.x <= l.x + 2 && !berlabel) p.t += "\n" + tn; else p.t += " " + tn;
                akhir = n; i++;
            }
            p.t = rapi(p.t);
        }
        return out;
    }

    /* ---------- kunci jawaban ---------- */
    const teksSel = c => rapi(c.isi.map(b => b.k === "p" ? b.t : "").join("\n"));
    function bacaKunci(blok) {
        const kunci = []; let sec = null;
        const tambah = (no, v, skor) => { v = rapi(v); if (v) kunci.push({ sec, no: +no, v, skor }); };
        const PENDEK = /^(?:[A-Ea-e](?:\s*[,|&]\s*[A-Ea-e])*|benar|salah|b|s)$/i;
        let deretNomor = null;
        const barisTeks = t => {
            const j = jenisBagian(t); if (j) { sec = j; return; }
            const kata = t.split(/\s+/);
            if (kata.length > 1 && kata.every((x, i) => /^\d{1,3}\.?$/.test(x) && (!i || parseInt(x, 10) === parseInt(kata[i - 1], 10) + 1)) && !(kata.length === 2 && /\.$/.test(kata[0]) && !/\.$/.test(kata[1]))) { deretNomor = kata; return; }
            if (deretNomor && kata.length === deretNomor.length && kata.every(x => PENDEK.test(x))) { deretNomor.forEach((n, i) => tambah(parseInt(n, 10), kata[i])); deretNomor = null; return; }
            deretNomor = null;
            // "1. C  2. A", "1C 2A", "16 Benar (…) 21 C (…)"
            const re = /(?:^|[\s,;])(\d{1,3})\s*[.):=-]?\s*(benar|salah|[A-Ha-h](?:\s*[,|&]\s*[A-Ea-e])*)(?=$|[\s,;.(])/gi, g = [...t.matchAll(re)];
            const m = t.match(/^(\d{1,3})\s*[.):]?\s+(.+)$/s) || t.match(RE_NOMOR);
            if (m && (!g.length || (sec === "ESSAY" || sec === "ISIAN"))) tambah(m[1], m[2]);
            else if (g.length) g.forEach(x => tambah(x[1], x[2]));
            else if (kunci.length && (sec === "ESSAY") && !/^(total|catatan|nilai)/i.test(t)) kunci[kunci.length - 1].v += "\n" + t;
        };
        for (const b of blok) {
            if (b.k === "p") { b.t.split("\n").forEach(x => x.trim() && barisTeks(x.trim())); continue; }
            const R = b.rows.map(r => r.map(teksSel)), kep = (R[0] || []).map(x => x.toLowerCase());
            const kolNo = kep.map((x, i) => /^(no|nomor)\b/.test(x) ? i : -1).filter(i => i >= 0);
            if (kolNo.length && !/^\d/.test(kep[1] || "")) {
                const kolSkor = kep.findIndex(x => /skor|bobot|nilai/.test(x));
                R.slice(1).forEach(r => kolNo.forEach(k => { if (/^\d+\.?$/.test(r[k] || "")) tambah(parseInt(r[k], 10), r[k + 1], kolSkor > k + 1 ? parseFloat(String(r[kolSkor]).replace(",", ".")) : undefined); }));
                continue;
            }
            for (let i = 0; i < R.length; i++) {
                const nb = R[i].map((x, k) => /^\d{1,3}\.?$/.test(x) ? k : -1).filter(k => k >= 0);
                if (nb.length > 1 && R[i + 1] && nb.every(k => /[A-Za-z]/.test(R[i + 1][k] || ""))) { nb.forEach(k => tambah(parseInt(R[i][k], 10), R[i + 1][k])); i++; }
                else for (let k = 0; k + 1 < R[i].length; k++) if (/^\d{1,3}\.?$/.test(R[i][k]) && /[A-Za-z]/.test(R[i][k + 1])) tambah(parseInt(R[i][k], 10), R[i][k + 1]);
                    else if (/^\d{1,3}\s*[.)]\s*[A-Ea-e]$/.test(R[i][k])) barisTeks(R[i][k]);
            }
        }
        return kunci;
    }
    function pakaiKunci(soal, kunci) {
        const banyak = {}; soal.forEach(q => (q.type === "JODOH" ? q.kiri.map(k => k.no) : [q.no]).forEach(n => { banyak[n] = (banyak[n] || 0) + 1; }));
        const cari = (sec, no) => { const c = kunci.filter(k => k.no === no); return c.find(k => k.sec === sec) || (banyak[no] === 1 ? c[0] : null) || c.find(k => !k.sec) || null; };
        let n = 0;
        soal.forEach(q => {
            if (q.type === "JODOH") { q.kiri.forEach(k => { const c = cari("JODOH", k.no), m = c && c.v.match(/^([A-Za-z])\b/); if (m && q.pool.some(p => p.h === m[1].toUpperCase())) { k.kunci = m[1].toUpperCase(); n++; } }); return; }
            const c = cari(q.type, q.no); if (!c) return;
            if (isiKunci(q, c.v)) n++;
            if (c.skor > 0) q.bobot = c.skor;
        });
        return n;
    }
    function isiKunci(q, v) {
        v = rapi(v);
        if (q.type === "PG") {
            const m = v.match(/^\(?([A-Ea-e])(?:[.)\s]|$)/), hrf = (v.split(/[.(]/)[0].match(/\b[A-Ea-e]\b/g) || []);
            if (hrf.length > 1 && /^[A-Ea-e](\s*(,|\||&|dan)\s*[A-Ea-e])+$/i.test(v.split(/[.(]/)[0].trim())) { q.type = "PGK"; q.kunci = hrf.join("|").toUpperCase(); }
            else if (m) q.kunci = m[1].toUpperCase(); else return false;
        } else if (q.type === "PGK") { const h = v.split("(")[0].toUpperCase().match(/\b[A-E]\b/g); if (!h) return false; q.kunci = h.join("|"); }
        else if (q.type === "BS") { if (/^(b|benar)\b/i.test(v)) q.kunci = "A"; else if (/^(s|salah)\b/i.test(v)) q.kunci = "B"; else return false; }
        else if (q.type === "ISIAN" && q.ai) q.kunci = v.split("|").map(rapi).filter(Boolean).join("|");
        else if (q.type === "ISIAN") q.kunci = v.split(/(?<!\d)\s*\/\s*|\s*\/\s*(?!\d)|\s+atau\s+|\|/i).map(rapi).filter(Boolean).join("|");
        else q.kunci = v;
        q.tebakan = false;
        return true;
    }

    /* ---------- blok -> butir soal ---------- */
    /* ai = true untuk teks yang ditempel dari AI: bentuknya tetap, jadi batas tiap soal dibaca dari baris Kunci. */
    function susun(blok, ai) {
        let ladang = "", jodohAkhir = null;
        const soal = [], grup = [], blokKunci = []; let sec = null, cur = null, tunda = [], modeKunci = false, awalBagian = true, gambarAkhir = null;
        const terbuka = q => q && (q.ai ? !q.tutup : q.type === "PG" || q.type === "PGK" ? q.opsi.length === 0 : q.buka);
        const menggantung = t => /(:|\bberikut(?:\s+ini)?\s*[.!:]*)$/i.test(t.trim());
        function tempel(q, isi) {
            const awal = [];
            isi.forEach(b => { if (b.k === "img") q.gbr.push(b); else if (b.k === "tbl") q.gbr.push(b); else awal.push(b.t); });
            if (awal.length) q.t = awal.join("\n") + "\n\n" + q.t;
        }
        function bagiTunda() {
            let g = null; const sisa = [];
            tunda.forEach(b => {
                const m = b.k === "p" && b.t.match(RE_UNTUK);
                if (m) { g = { a: +m[1], b: +(m[2] || m[1]), isi: [] }; grup.push(g); const t = rapi(b.t.replace(RE_UNTUK, " ")); if (t.length > 3) g.isi.push({ k: "p", t }); return; }
                (g ? g.isi : sisa).push(b);
            });
            tunda = [];
            return sisa;
        }
        function baru(no, t, type) {
            const q = { no, t: rapi(t), type: type || sec || "PG", opsi: [], opsiGbr: {}, gbr: [], kunci: "", bobot: 1, kiri: [], pool: [], tanda: new Set(), ambigu: !sec, tebal: [] };
            q.buka = menggantung(q.t); q.tambah = []; q.ai = !!ai; ladang = "";
            // bacaan sesudah soal essay ternyata milik soal berikutnya
            if (cur && !tunda.length && cur.tambah && cur.tambah.length && /\bdi\s+atas\b|berdasarkan\s+(teks|wacana|catatan|kutipan|bacaan|cerita)/i.test(q.t)) {
                tunda = cur.tambah.map(x => ({ k: "p", t: x })); cur.t = cur.t.slice(0, -("\n" + cur.tambah.join("\n")).length); cur.tambah = [];
            }
            // kop ulangan ("Nama: …", "Ulangan Harian") di atas soal pertama bukan bagian soal
            if (!soal.length && !sec) tunda = tunda.filter(b => b.k !== "p" || b.t.length > 120 || RE_UNTUK.test(b.t));
            tempel(q, bagiTunda()); soal.push(q); cur = q; awalBagian = false;
            return q;
        }
        const masuk = b => { if (ai && terbuka(cur) && cur.opsi.length && b.k === "p") { cur.opsi[cur.opsi.length - 1] += " " + b.t; return; } if (terbuka(cur)) { if (b.k === "p") { cur.t += "\n" + b.t; cur.buka = menggantung(b.t); } else cur.gbr.push(b); } else tunda.push(b); };
        const visual = b => { gambarAkhir = b; masuk(b); };

        function barisP(t, b) {
            t = t.trim(); if (!t) return;
            const j = jenisBagian(t);
            if (j) {
                // nomor sebelum judul bagian pertama biasanya petunjuk umum, bukan soal
                if (!sec) for (let i = soal.length - 1; i >= 0; i--) if (!soal[i].opsi.length) soal.splice(i, 1);
                const st = ai ? tunda.findIndex(x => x.k === "p" && RE_STIMULUS.test(x.t)) : -1;
                sec = j; cur = null; tunda = st >= 0 ? tunda.slice(st) : []; awalBagian = true; jodohAkhir = null; return;
            }
            const milik = cur ? [cur] : jodohAkhir || [];
            const inf = t.match(RE_INFO), bh = t.match(RE_BAHAS), sk = t.match(RE_SKOR);
            if (milik.length && inf) { milik.forEach(q => { if (!inf[1] || +inf[1] === q.no) q.info = inf[2]; }); ladang = ""; return; }
            const gb = ai && cur && !tunda.length && t.match(RE_GAMBAR);
            if (gb) { if (!/^(?:tidak(?:\s+(?:ada|perlu))?|tanpa\s+gambar|[-–—])\s*\.?$/i.test(gb[1])) cur.perluGbr = gb[1]; ladang = ""; return; }
            if (milik.length && bh) { milik.forEach(q => { q.bahas = bh[1]; }); ladang = "bahas"; if (cur) cur.tutup = true; return; }
            if (milik.length && sk) { milik.forEach(q => { q.bobot = parseFloat(sk[1].replace(",", ".")); }); ladang = ""; return; }
            const kb = t.match(RE_KUNCI_BARIS);
            if (ai && !cur && jodohAkhir && kb) { blokKunci.push({ k: "p", t: kb[1] }); return; }
            if (ai && cur && !kb && /^(?:kunci(?:\s+jawaban)?|pedoman(?:\s+penskoran)?|jawaban)\s*:?$/i.test(t)) { cur.tutup = true; ladang = "kunci"; return; }
            if (kb && cur && !(ai && /^[.…_\s]+$/.test(kb[1]))) { isiKunci(cur, kb[1]); cur.tutup = true; ladang = cur.type === "ESSAY" ? "kunci" : ""; return; }
            if (ai && RE_STIMULUS.test(t)) { if (cur) cur.tutup = true; ladang = ""; tunda.push({ k: "p", t }); return; }
            const nm = t.match(RE_NOMOR), lanjutNo = nm && cur && +nm[1] === cur.no + 1;
            if (ai && ladang && cur && !lanjutNo) {
                if (ladang === "bahas") cur.bahas = rapi(cur.bahas + "\n" + t);
                else if (cur.type === "ESSAY") cur.kunci = rapi(cur.kunci + "\n" + t); else if (isiKunci(cur, t)) ladang = "";
                return;
            }
            const stim = ai && tunda.map(x => x.k === "p" && RE_STIMULUS.test(x.t) && x.t.match(RE_UNTUK)).filter(Boolean).pop();
            if (b.daftar || (stim && nm && +nm[1] !== +stim[1])) { tunda.push({ k: "p", t }); return; }
            const pg = !sec || sec === "PG" || sec === "PGK";
            if (cur && pg && cur.type !== "JODOH" && !(ai && cur.tutup)) {
                const o = t.match(RE_OPSI);
                if (o && cur.opsi.length < 5) {
                    const h = o[1].toUpperCase().charCodeAt(0) - 65;
                    if (h === cur.opsi.length || cur.opsi.length === 0 || b.otomatis) {
                        // beberapa pilihan dalam satu baris: "A. x   B. y"
                        let sisa = o[2], huruf2 = cur.opsi.length + 1; const p = [];
                        for (;;) { const m = sisa.match(new RegExp("^([\\s\\S]*?)(?:\\s+)" + String.fromCharCode(65 + huruf2) + "\\s*[.)]\\s+([\\s\\S]*)$", o[1] >= "a" ? "i" : "")); if (!m) break; p.push(m[1]); sisa = m[2]; huruf2++; }
                        p.push(sisa);
                        p.forEach(x => { cur.opsi.push(rapi(x)); });
                        if (p.length === 1 && b.tebal) cur.tebal.push(cur.opsi.length - 1);
                        if (b.imgs && b.imgs.length && p.length === 1) cur.opsiGbr[cur.opsi.length - 1] = b.imgs.splice(0, 1)[0];
                        if (b.rumus) cur.tanda.add("rumus");
                        return;
                    }
                }
            }
            const n = t.match(RE_NOMOR);
            if (n) {
                const no = +n[1], lalu = soal.length ? soal[soal.length - 1].no : 0;
                if (!cur || no === cur.no + 1 || (no > lalu && no <= lalu + 3 && !terbuka(cur)) || (no === 1 && !sec && cur.opsi.length >= 4)) {
                    const q = baru(no, n[2]);
                    if (b.rumus) q.tanda.add("rumus"); if (b.gagal) q.tanda.add("gambar");
                    return;
                }
            }
            if (awalBagian && !stim && RE_PETUNJUK.test(t)) return;
            const c = t.match(RE_CAPTION);
            if (!ai && c && gambarAkhir && !gambarAkhir.ket) { gambarAkhir.ket = t; gambarAkhir.ref = c[1].toLowerCase() + c[2]; return; }
            if (b.gagal && cur) cur.tanda.add("gambar");
            if (!ai && cur && cur.type === "ESSAY" && !b.wacana && !/^(perhatikan|bacalah|cermati|amati|simak)/i.test(t) && !tunda.length) {
                if (/^[a-z\d]\s*[.)]/.test(t) || cur.buka) cur.tambah = []; else cur.tambah.push(t);
                cur.t += "\n" + t; cur.buka = menggantung(t); return; }
            masuk({ k: "p", t });
        }

        function tabel(b) {
            const R = b.rows.map(r => r.map(teksSel)), kep = (R[0] || []).join(" ").toLowerCase(), rata = b.rows.flat();
            if (rata.length === 1) { rata[0].isi.forEach(x => blokIsi(Object.assign(x, { wacana: true }))); return; }
            const barisNo = R.filter(r => /^\d{1,3}\.?$/.test(r[0]));
            const kolNo = r => /^\d{1,3}\.?$/.test(r[0]);
            if (ai && sec !== "JODOH") { visual({ k: "tbl", rows: R }); return; }
            if (barisNo.length && (sec === "BS" || (/benar/.test(kep) && /salah/.test(kep)))) {
                const lama = sec; sec = "BS";
                const mulai = tunda; tunda = mulai;
                R.forEach((r, i) => {
                    if (!kolNo(r) || !r[1]) return;
                    const q = baru(parseInt(r[0], 10), r[1], "BS");
                    b.rows[i][1].isi.forEach(x => (x.imgs || []).forEach(s => q.gbr.push({ k: "img", src: s })));
                });
                sec = lama || "BS"; cur = null; return;
            }
            if (barisNo.length >= (ai ? 1 : 2) && (sec === "JODOH" || /kolom\s*b|pilihan|pasangan/.test(kep))) {
                const q = baru(parseInt(barisNo[0][0], 10), "Pasangkan setiap pernyataan dengan jawaban yang tepat.", "JODOH");
                const akhir = Math.max(...R.map(r => r.length)) - 1;
                R.forEach((r, i) => {
                    if (i === 0 && !kolNo(r)) return;
                    if (kolNo(r) && r[1]) q.kiri.push({ no: parseInt(r[0], 10), t: r[1].replace(/\n/g, " "), kunci: "" });
                    const p = r[r.length - 1]; if (r.length - 1 < 2 && akhir >= 2) return;
                    if (p && !/^\(?[\s.…_]*\)?$/.test(p)) p.split(/\n(?=[A-Z]\s*[.)])/).forEach(x => { const m = x.match(/^([A-Z])\s*[.)]\s*([\s\S]+)$/); q.pool.push({ h: m ? m[1] : String.fromCharCode(65 + q.pool.length), t: rapi(m ? m[2] : x).replace(/\n/g, " ") }); });
                });
                // Setiap pernyataan tetap menjadi nomor sendiri, dengan daftar pilihan yang sama.
                const pecah = q.kiri.map((k, n) => Object.assign({}, q, { no: k.no, t: k.t, kiri: [k], pool: q.pool.map(p => Object.assign({}, p)), gbr: n ? [] : q.gbr, tanda: new Set(q.tanda), bobot: 1 }));
                soal.splice(soal.indexOf(q), 1, ...pecah); cur = null; jodohAkhir = pecah; return;
            }
            // tabel yang hanya dipakai untuk menata pilihan atau butir soal
            const adaOpsi = R.flat().filter(x => /^\(?[A-Ea-e]\s*[.)]/.test(x)).length;
            if (adaOpsi >= 2) {
                b.rows.forEach((r, i) => {
                    if (kolNo(R[i])) { const s = r.slice(1).flatMap(c => c.isi); const p = s.find(x => x.k === "p"); if (p) p.t = R[i][0].replace(/\.?$/, ". ") + p.t; s.forEach(blokIsi); }
                    else {
                        const c = R[i];
                        for (let k = 0; k < c.length; k++) if (/^\(?[A-Ea-e]\s*[.)]?$/.test(c[k]) && c[k + 1]) { const p = r[k + 1].isi.find(x => x.k === "p"); if (p) p.t = c[k].replace(/[.)]?$/, ". ") + p.t; r[k].isi = []; }
                        r.flatMap(x => x.isi).forEach(blokIsi);
                    }
                });
                return;
            }
            if (!R.flat().some(Boolean)) { rata.flatMap(c => c.isi).forEach(blokIsi); return; }
            visual({ k: "tbl", rows: R });
        }
        function blokIsi(b) {
            if (b.k === "tbl") { tabel(b); return; }
            const adaNomor = RE_NOMOR.test(b.t) || RE_OPSI.test(b.t);
            const ambil = () => { (b.imgs || []).forEach(s => visual({ k: "img", src: s })); b.imgs = []; };
            if (!adaNomor) ambil();
            b.t.split("\n").forEach(x => barisP(x, b));
            ambil();
        }
        // Daftar bernomor di dalam bacaan bukan soal: soalnya adalah nomor awal yang terakhir sebelum pilihan atau kunci.
        if (ai) blok.forEach((b, i) => {
            const m = b.k === "p" && RE_STIMULUS.test(b.t) && b.t.match(RE_UNTUK); if (!m) return;
            const calon = [];
            for (let j = i + 1; j < blok.length; j++) {
                const x = blok[j]; if (x.k !== "p") continue;
                if (RE_OPSI.test(x.t) || RE_KUNCI_BARIS.test(x.t) || RE_STIMULUS.test(x.t)) break;
                if (RE_NOMOR.test(x.t)) calon.push(x);
            }
            const soalnya = calon.filter(x => parseInt(x.t, 10) === +m[1]).pop();
            if (soalnya) calon.slice(0, calon.indexOf(soalnya)).forEach(x => { x.daftar = true; });
        });
        for (const b of blok) {
            if (b.k === "kosong") { ladang = ""; if (cur && cur.opsi.length >= 4) cur.tutup = true; continue; }
            if (ai && cur && !cur.kunci && b.k === "p" && /^(?:kunci\s+jawaban|pedoman\s+pen\w+)\s*:?$/i.test(b.t)) {
                const n = blok.slice(blok.indexOf(b) + 1).find(x => x.k !== "kosong");
                if (n && n.k === "p" && !/^\d+\s*[.)]/.test(n.t) && !jenisBagian(n.t)) { barisP(b.t, b); continue; }
            }
            if (!modeKunci && b.k === "p" && b.t.length < 200 && RE_KUNCI_JUDUL.test(b.t) && soal.length) { modeKunci = true; continue; }
            if (modeKunci) blokKunci.push(b); else blokIsi(b);
        }
        bagiTunda();

        // wacana untuk beberapa nomor, dan gambar yang dirujuk nomor lain
        grup.forEach(g => soal.forEach(q => { if (q.no >= g.a && q.no <= g.b) tempel(q, g.isi.map(x => Object.assign({}, x))); }));
        const ref = {}; soal.forEach(q => q.gbr.forEach(g => { if (g.ref) ref[g.ref] = g; }));
        soal.forEach(q => {
            for (const m of q.t.matchAll(/\b(gambar|tabel|grafik|diagram|bagan|peta)\s+(\d+)\b/gi)) { const r = m[1].toLowerCase() + m[2]; if (ref[r] && !q.gbr.includes(ref[r])) q.gbr.push(ref[r]); }
            if (q.ambigu && !q.opsi.length && q.type === "PG") q.type = "ESSAY";
            if (q.type === "ESSAY") q.t = q.t.replace(/([.!?;])\s*([b-h])\.\s+(?=[A-Z])/g, "$1\n$2. ");
            q.t = rapi(q.t);
        });
        const kunci = bacaKunci(blokKunci);
        pakaiKunci(soal, kunci);
        soal.forEach(q => { if (q.type === "PG" && !q.kunci && q.tebal.length === 1) { q.kunci = String.fromCharCode(65 + q.tebal[0]); q.tebakan = true; } });
        return soal;
    }

    /* ---------- gambar soal: satu soal menampung satu gambar, jadi semuanya ditumpuk ---------- */
    const muatGbr = src => new Promise((ok, g) => { const i = new Image(); i.onload = () => ok(i); i.onerror = g; i.src = src; });
    function bungkus(ctx, teks, lebar) {
        const out = []; String(teks).split("\n").forEach(par => { let b = ""; par.split(" ").forEach(k => { const c = b ? b + " " + k : k; if (ctx.measureText(c).width > lebar && b) { out.push(b); b = k; } else b = c; }); out.push(b); });
        return out;
    }
    function gambarTabel(rows) {
        const W = 720, F = "24px 'Plus Jakarta Sans', sans-serif", c = document.createElement("canvas"), x = c.getContext("2d"), n = Math.max(...rows.map(r => r.length)), P = 10, T = 32;
        x.font = F;
        const minta = Array.from({ length: n }, (_, k) => Math.max(60, ...rows.map(r => Math.min(260, x.measureText(r[k] || "").width + P * 2 + 6)))), jml = minta.reduce((a, b) => a + b, 0), lebar = minta.map(w => w * W / jml);
        const isi = rows.map((r, i) => { x.font = (i ? "" : "600 ") + F; return lebar.map((w, k) => bungkus(x, r[k] || "", w - P * 2)); }), tinggi = isi.map(r => Math.max(...r.map(s => s.length)) * T + P * 2);
        c.width = W; c.height = tinggi.reduce((a, b) => a + b, 0) + 2;
        x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.textBaseline = "middle"; let y = 1;
        isi.forEach((r, i) => { let px = 0; r.forEach((s, k) => { if (!i) { x.fillStyle = "#e8eef8"; x.fillRect(px, y, lebar[k], tinggi[i]); } x.strokeStyle = "#64748b"; x.lineWidth = 1.5; x.strokeRect(px + 1, y, lebar[k] - 2, tinggi[i]); x.fillStyle = "#0f172a"; x.font = (i ? "" : "600 ") + F; s.forEach((b, j) => x.fillText(b, px + P, y + P + T * (j + 0.5))); px += lebar[k]; }); y += tinggi[i]; });
        return c;
    }
    async function satukan(gbr) {
        const isi = [];
        for (const g of gbr) { try { isi.push({ i: g.k === "tbl" ? gambarTabel(g.rows) : await muatGbr(g.src), ket: g.ket }); } catch (e) { /* dilewati, ditandai pemanggil */ } }
        if (!isi.length) return "";
        const W = Math.min(720, Math.max(...isi.map(o => o.i.naturalWidth || o.i.width))), c = document.createElement("canvas"), x = c.getContext("2d"), F = "20px 'Plus Jakarta Sans', sans-serif";
        let H = 0; x.font = F;
        isi.forEach(o => { const w = o.i.naturalWidth || o.i.width, h = o.i.naturalHeight || o.i.height; o.w = Math.min(W, w); o.h = Math.round(h * o.w / w); o.b = o.ket ? bungkus(x, o.ket, W - 16) : []; H += o.h + o.b.length * 27 + (o.b.length ? 10 : 0) + 8; });
        c.width = W; c.height = H - 8; x.fillStyle = "#fff"; x.fillRect(0, 0, W, H); x.imageSmoothingQuality = "high"; let y = 0;
        isi.forEach(o => { x.drawImage(o.i, (W - o.w) / 2, y, o.w, o.h); y += o.h; if (o.b.length) { x.fillStyle = "#334155"; x.font = F; x.textAlign = "center"; x.textBaseline = "top"; y += 6; o.b.forEach(b => { x.fillText(b, W / 2, y); y += 27; }); y += 4; } y += 8; });
        const p = c.toDataURL("image/png"), j = c.toDataURL("image/jpeg", 0.82);
        return p.length < j.length ? p : j;
    }

    /* ---------- bahasa Makassar ---------- */
    const bahasaIndonesia = t => (t.replace(/^.*untuk\s+soal.*$/gim, "").toLowerCase().match(/\b(yang|adalah|dengan|untuk|dari|tidak|pada|berikut|apakah|manakah|dalam|tersebut|karena|oleh|akan|dan|atau|ini|itu|tentang|berdasarkan|mengapa|bagaimana)\b/g) || []).length >= 3;
    const LON = { k: "ᨀ", g: "ᨁ", ng: "ᨂ", p: "ᨄ", b: "ᨅ", m: "ᨆ", t: "ᨈ", d: "ᨉ", n: "ᨊ", c: "ᨌ", j: "ᨍ", ny: "ᨎ", y: "ᨐ", r: "ᨑ", l: "ᨒ", w: "ᨓ", s: "ᨔ", h: "ᨖ" }, VOK = { a: "", i: "\u1A17", u: "\u1A18", e: "\u1A19", o: "\u1A1A" };
    /* Latin Makassar ke aksara Lontara. Konsonan penutup dan hentian glotal memang tidak ditulis dalam aksara ini. */
    function keLontara(t) {
        return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’‘ʼ`-]/g, "").replace(/[a-z]+/g, kata => {
            let o = "", awal = "", i = 0;
            while (i < kata.length) {
                const h = kata[i];
                if (h in VOK) { o += (awal ? LON[awal] : "ᨕ") + VOK[h]; awal = ""; i++; continue; }
                const dua = kata.substr(i, 2), k = dua === "ng" || dua === "ny" ? dua : h;
                if (!LON[k]) return kata + " [PERIKSA]";
                awal = k; i += k.length;
            }
            return o || kata + " [PERIKSA]";
        }).replace(/\s*[.,;]+/g, "᨞").trim();
    }

    /* ---------- pemeriksaan ---------- */
    function periksa(q) {
        const s = [], w = [];
        if (!q.t) s.push("Pertanyaan masih kosong.");
        if (/\[\s*periksa\s*\]/i.test([q.t, q.kunci].concat(q.opsi, q.pool.map(p => p.t)).join(" "))) s.push("Ada tanda [PERIKSA] dari AI. Pastikan isinya benar, lalu hapus tandanya.");
        if (q.type === "PG" || q.type === "PGK") {
            const ada = q.opsi.slice(0, 4).filter((o, i) => o || q.opsiGbr[i]).length;
            if (ada < 4) s.push("Pilihan A sampai D belum lengkap.");
            else if (q.opsi.slice(0, 4).some(o => !o)) s.push("Pilihan yang hanya berupa gambar tetap perlu teks singkat, misalnya \"Gambar A\".");
            if (q.opsi.length > 4) s.push("Ada pilihan E, sedangkan aplikasi hanya memakai A sampai D. Hapus satu pilihan.");
            if (!q.kunci) s.push("Kunci belum ada. Pilih jawaban yang benar.");
            if (q.type === "PGK" && q.kunci && q.kunci.split("|").length < 2) s.push("PG kompleks perlu paling sedikit 2 jawaban benar.");
            const d = q.opsi.map(o => o.toLowerCase()).filter(Boolean); if (new Set(d).size < d.length) w.push("Ada dua pilihan yang isinya sama.");
            if (q.tebakan) w.push("Kunci ditebak dari tulisan tebal atau berwarna. Pastikan benar.");
        }
        if (q.type === "BS" && !q.kunci) s.push("Kunci belum ada. Pilih Benar atau Salah.");
        if (q.type === "ISIAN" && !q.kunci) s.push("Jawaban isian belum ada.");
        if (q.type === "ESSAY" && !q.kunci) w.push("Pedoman jawaban kosong. Boleh dilewati.");
        if (q.type === "JODOH") {
            if (q.pool.length < 2) s.push("Pilihan jawabannya kurang dari 2.");
            if (!q.kiri[0].kunci) s.push("Pasangan belum ada. Pilih jawaban yang benar.");
            if (q.pool.length > 9) w.push("Pilihan lebih dari 9. Hanya 9 yang ditampilkan ke siswa.");
        }
        if (q.perluGbr) s.push("Soal ini memerlukan gambar. Tambahkan gambarnya, atau tekan Tanpa gambar jika soalnya tetap bisa dijawab.");
        if (S && S.bahasa === "makassar" && bahasaIndonesia([q.t].concat(q.opsi).join(" "))) w.push("Soal ini tampaknya masih berbahasa Indonesia. Ganti ke bahasa Makassar, atau minta AI memperbaikinya.");
        else if (!q.perluGbr && /\b(gambar|grafik|diagram|bagan|peta)\s+(\d+|di atas|berikut|di bawah|tersebut)/i.test(q.t) && !q.image) w.push("Soal menyebut gambar, tetapi gambarnya tidak ditemukan. Tambahkan lewat tombol gambar.");
        if (q.tanda.has("rumus")) w.push("Rumus diubah menjadi teks. Periksa penulisannya.");
        if (q.tanda.has("gambar")) w.push("Ada gambar yang formatnya tidak didukung. Tambahkan sebagai JPG atau PNG.");
        return { s, w };
    }

    /* ---------- layar pratinjau ---------- */
    const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
    const NAMA = { PG: "Pilihan ganda", PGK: "PG kompleks", BS: "Benar / salah", ISIAN: "Isian singkat", ESSAY: "Essay", JODOH: "Menjodohkan" };
    let S = null, el = null;

    const CSS = `
    #imporSoal{position:fixed;inset:0;z-index:45;background:#f1f5f9;display:flex;flex-direction:column;color:#0f172a;font-size:15px}
    #imporSoal[hidden]{display:none}
    #imporSoal header,#imporSoal footer{background:#fff;padding:14px 18px;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center}
    #imporSoal header{border-bottom:1px solid #cbd5e1}#imporSoal footer{border-top:1px solid #cbd5e1}
    #imporSoal h2{margin:0;font-size:19px;font-weight:800}
    #imporSoal .ringkas{flex:1 1 240px;font-size:14px;color:#475569}
    #imporSoal .isi{flex:1;overflow:auto;padding:16px 18px}
    #imporSoal .lajur{max-width:860px;margin:0 auto;display:grid;gap:14px}
    #imporSoal .btn{min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #94a3b8;background:#fff;font-weight:600;font-size:14px;cursor:pointer;display:inline-flex;align-items:center}
    #imporSoal .btn.utama{background:#1d4ed8;border-color:#1d4ed8;color:#fff}#imporSoal .btn:disabled{opacity:.5;cursor:not-allowed}
    #imporSoal .btn.kecil{min-height:36px;padding:0 12px;font-size:13px}
    #imporSoal .kartu{background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:16px;display:grid;gap:12px}
    #imporSoal .kartu.salah{border-color:#e11d48}#imporSoal .kartu.lewat>:not(.atas){display:none}
    #imporSoal .atas{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}
    #imporSoal .atas label{display:flex;align-items:center;gap:8px;font-weight:700}
    #imporSoal .atas .kanan{margin-left:auto;display:flex;gap:8px;align-items:center;font-size:14px}
    #imporSoal textarea,#imporSoal input[type=text],#imporSoal input[type=number],#imporSoal select{border:1px solid #94a3b8;border-radius:9px;padding:9px 11px;background:#fff;font:inherit;color:inherit;min-height:42px}
    #imporSoal textarea{width:100%;resize:vertical;line-height:1.5}#imporSoal input[type=number]{width:74px}
    #imporSoal .opsi{display:grid;gap:8px}#imporSoal .opsi>div{display:flex;gap:10px;align-items:center}
    #imporSoal .opsi label{display:flex;gap:7px;align-items:center;font-weight:700;min-width:46px;cursor:pointer}
    #imporSoal .opsi input[type=text]{flex:1;min-width:0}#imporSoal .opsi img{height:44px;border:1px solid #cbd5e1;border-radius:6px}
    #imporSoal .benar input[type=text]{border-color:#059669;background:#ecfdf5}
    #imporSoal input[type=radio],#imporSoal input[type=checkbox]{width:20px;height:20px;accent-color:#1d4ed8;flex:none}
    #imporSoal .pesan{margin:0;padding:0;list-style:none;font-size:14px;display:grid;gap:4px}
    #imporSoal .pesan .s{color:#be123c;font-weight:600}#imporSoal .pesan .w{color:#92400e}
    #imporSoal .gbr{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end}#imporSoal .gbr img{max-width:min(100%,420px);max-height:260px;border:1px solid #cbd5e1;border-radius:8px}
    #imporSoal .kelas{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#imporSoal .kelas label{display:flex;gap:7px;align-items:center;border:1px solid #94a3b8;border-radius:10px;padding:0 12px;min-height:42px;font-weight:600;cursor:pointer}
    #imporSoal .dorong{margin-left:auto;display:flex;flex-wrap:wrap;gap:10px}
    #imporSoal .alat{background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:12px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:14px}
    #imporSoal .alat input[type=text]{flex:1 1 220px}
    @media(max-width:640px){#imporSoal .dorong,#imporSoal .dorong .btn{width:100%;justify-content:center;margin:0}#imporSoal .atas .kanan{margin-left:0}}
    #imporSoal .info-soal{margin:0;font-size:14px;color:#334155;white-space:pre-line}#imporSoal .info-soal summary{cursor:pointer;font-weight:600}
    #imporSoal .beda{margin:0;background:#fffbeb;border:1px solid #fcd34d;color:#78350f;border-radius:12px;padding:11px 14px;font-size:14px}#imporSoal .beda[hidden]{display:none}
    #questionText{white-space:pre-line}
    #examQuestionImage{max-height:min(70vh,560px)}`;

    function kartu(q, i) {
        const c = periksa(q); q.salah = c.s.length > 0;
        let badan = "";
        if (q.type === "PG" || q.type === "PGK") {
            const n = Math.max(4, q.opsi.length), kk = q.kunci.split("|");
            badan = `<div class="opsi" role="group" aria-label="Pilihan dan kunci">` + Array.from({ length: n }, (_, k) => {
                const h = String.fromCharCode(65 + k), on = kk.includes(h);
                return `<div class="${on ? "benar" : ""}"><label><input type="${q.type === "PG" ? "radio" : "checkbox"}" name="k${i}" data-a="kunci" data-h="${h}" ${on ? "checked" : ""} aria-label="Kunci ${h}">${h}</label><input type="text" data-a="opsi" data-k="${k}" value="${esc(q.opsi[k])}" aria-label="Isi pilihan ${h}">${q.opsiGbr[k] ? `<img src="${q.opsiGbr[k]}" alt="Gambar pilihan ${h}">` : ""}${q.opsi.length > 4 ? `<button type="button" class="btn kecil" data-a="buangOpsi" data-k="${k}">Hapus</button>` : ""}</div>`;
            }).join("") + `</div>`;
        } else if (q.type === "BS") {
            badan = `<div class="kelas">` + [["A", "Benar"], ["B", "Salah"]].map(([h, t]) => `<label><input type="radio" name="k${i}" data-a="kunci" data-h="${h}" ${q.kunci === h ? "checked" : ""}>${t}</label>`).join("") + `</div>`;
        } else if (q.type === "JODOH") {
            badan = `<select data-a="pasang" data-k="0" aria-label="Pasangan yang benar" style="width:100%"><option value="">Pilih pasangan yang benar</option>${q.pool.map(p => `<option value="${p.h}" ${p.h === q.kiri[0].kunci ? "selected" : ""}>${esc(p.h + ". " + p.t)}</option>`).join("")}</select>`;
        } else {
            badan = `<textarea rows="${q.type === "ESSAY" ? 3 : 1}" data-a="teksKunci" placeholder="${q.type === "ESSAY" ? "Pedoman jawaban" : "Jawaban, pisahkan dengan | jika lebih dari satu"}" aria-label="Kunci">${esc(q.kunci)}</textarea>`;
        }
        return `<section class="kartu ${q.pakai && q.salah ? "salah" : ""} ${q.pakai ? "" : "lewat"}" data-i="${i}">
            <div class="atas"><label><input type="checkbox" data-a="pakai" ${q.pakai ? "checked" : ""}>Soal ${q.no}</label>
            <div class="kanan">${q.type === "JODOH" ? "Menjodohkan" : `<select data-a="tipe" aria-label="Jenis soal">${["PG", "PGK", "BS", "ISIAN", "ESSAY"].map(t => `<option value="${t}" ${t === q.type ? "selected" : ""}>${NAMA[t]}</option>`).join("")}</select>`}<label style="font-weight:600">Bobot <input type="number" min="0" step="0.5" data-a="bobot" value="${q.bobot}"></label></div></div>
            ${c.s.length + c.w.length ? `<ul class="pesan">${c.s.map(x => `<li class="s">${esc(x)}</li>`).join("")}${c.w.map(x => `<li class="w">${esc(x)}</li>`).join("")}</ul>` : ""}
            <textarea rows="${Math.min(9, 2 + Math.floor(q.t.length / 95) + (q.t.match(/\n/g) || []).length)}" data-a="teks" aria-label="Pertanyaan">${esc(q.t)}</textarea>
            ${q.info ? `<p class="info-soal">${esc(q.info)}</p>` : ""}
            ${q.perluGbr ? `<div class="info-soal"><strong>Gambar yang diperlukan:</strong> ${esc(q.perluGbr)}</div>` : ""}
            <div class="gbr">${q.image ? `<img src="${q.image}" alt="Gambar soal">` : ""}<label class="btn kecil">${q.image && !q.perluGbr ? "Ganti gambar" : "Tambah gambar"}<input type="file" accept="image/*" data-a="gambar" hidden></label>${q.image ? `<button type="button" class="btn kecil" data-a="hapusGambar">Hapus gambar</button>` : ""}${q.perluGbr ? `<button type="button" class="btn kecil" data-a="salinGambar">Salin perintah gambar</button><button type="button" class="btn kecil" data-a="tanpaGambar">Tanpa gambar</button>` : ""}</div>
            ${badan}${q.bahas ? `<details class="info-soal"><summary>Pembahasan (tidak ikut disimpan)</summary>${esc(q.bahas)}</details>` : ""}</section>`;
    }
    function ringkas() {
        const p = S.soal.filter(q => q.pakai), b = p.filter(q => q.salah).length, k = [...S.rombel];
        el.querySelector(".ringkas").textContent = `${S.nama}: ${S.soal.length} butir terbaca, ${p.length} dipilih` + (b ? `, ${b} harus diperbaiki.` : ". Semua sudah lengkap.");
        if (p.some(q => q.info)) el.querySelector(".ringkas").textContent += ` Literasi ${p.filter(q => /literasi/i.test(q.info || "")).length}, numerasi ${p.filter(q => /numerasi/i.test(q.info || "")).length}.`;
        const beda = el.querySelector(".beda"); beda.hidden = true;
        if (p.some(q => q.info)) {
            const n = r => p.filter(q => r.test(q.info || "")).length, ada = { soal: p.length, mudah: n(/\bmudah\b/i), sedang: n(/\bsedang\b/i), sulit: n(/\bsulit\b/i), literasi: n(/literasi/i), numerasi: n(/numerasi/i), bergambar: p.filter(q => q.perluGbr || q.gbrLama).length };
            if (ada.mudah + ada.sedang + ada.sulit) el.querySelector(".ringkas").textContent += ` Mudah ${ada.mudah}, sedang ${ada.sedang}, sulit ${ada.sulit}.`;
            const L = S.minta ? Object.keys(ada).filter(k => ada[k] !== S.minta[k]).map(k => `${k} ${ada[k]} (diminta ${S.minta[k]})`) : [];
            if (L.length) { beda.hidden = false; beda.textContent = "Tidak sama dengan pengaturan Anda: " + L.join(", ") + ". Boleh tetap dipakai, atau minta AI memperbaikinya."; }
        }
        const t = el.querySelector("[data-a=simpan]");
        t.disabled = !p.length || b > 0 || !k.length;
        t.textContent = `Tambahkan ${p.length} soal`;
        el.querySelector(".info").textContent = b ? "Perbaiki soal bertanda merah atau hilangkan centangnya." : !k.length ? "Pilih kelas yang mendapat soal ini." : k.length > 1 ? `Disimpan untuk ${k.length} kelas, total ${p.length * k.length} butir.` : "";
    }
    function gambarUlang() { el.querySelector(".daftar").innerHTML = S.soal.map((q, i) => S.saring && !q.salah ? "" : kartu(q, i)).join("") || `<p>Tidak ada soal yang perlu diperbaiki.</p>`; ringkas(); }
    function segarkan(i) { const k = el.querySelector(`.kartu[data-i="${i}"]`); if (k) k.outerHTML = kartu(S.soal[i], i); ringkas(); }

    function buatLayar() {
        el = document.createElement("div"); el.id = "imporSoal"; el.hidden = true; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Periksa soal");
        el.innerHTML = `<header><h2>Periksa soal</h2><span class="ringkas"></span><label style="display:flex;gap:8px;align-items:center;font-size:14px;font-weight:600"><input type="checkbox" data-a="saring">Hanya yang harus diperbaiki</label></header>
            <div class="isi"><div class="lajur"><div class="alat"><strong>Kunci terpisah?</strong><input type="text" data-a="kunciCepat" placeholder="Tempel di sini, contoh: 1C 2A 3B" aria-label="Kunci jawaban"><button type="button" class="btn kecil" data-a="pakaiCepat">Pakai</button><label class="btn kecil">Ambil dari berkas<input type="file" accept=".docx,.pdf" data-a="berkasKunci" hidden></label></div><p class="beda" hidden></p><div class="daftar lajur" style="width:100%"></div></div></div>
            <footer><div class="kelas"></div><span class="info" style="font-size:14px;color:#92400e"></span><div class="dorong"><button type="button" class="btn" data-a="batal">Batal</button><button type="button" class="btn utama" data-a="simpan"></button></div></footer>`;
        document.body.appendChild(el);
        const idx = e => { const k = e.target.closest(".kartu"); return k ? +k.dataset.i : -1; };
        el.addEventListener("input", e => {
            const a = e.target.dataset.a, q = S && S.soal[idx(e)]; if (!q) return;
            if (a === "teks") q.t = e.target.value; else if (a === "opsi") q.opsi[+e.target.dataset.k] = e.target.value;
            else if (a === "teksKunci") q.kunci = e.target.value; else if (a === "bobot") q.bobot = e.target.value;
        });
        el.addEventListener("change", async e => {
            const t = e.target, a = t.dataset.a, i = idx(e), q = S.soal[i];
            if (a === "saring") { S.saring = t.checked; gambarUlang(); return; }
            if (a === "kelas") { t.checked ? S.rombel.add(t.value) : S.rombel.delete(t.value); ringkas(); return; }
            if (a === "berkasKunci") {
                const f = t.files[0]; t.value = ""; if (!f) return;
                try { const b = await baca(f), awal = b.findIndex(x => x.k === "p" && RE_KUNCI_JUDUL.test(x.t)); terapkanKunci(bacaKunci(awal >= 0 ? b.slice(awal + 1) : b)); } catch (err) { openDialog({ title: "Kunci Tidak Terbaca", message: err.message }); }
                return;
            }
            if (!q) return;
            if (a === "pakai") q.pakai = t.checked;
            else if (a === "kunci") { q.tebakan = false; if (q.type === "PGK") { const s = new Set(q.kunci.split("|").filter(Boolean)); t.checked ? s.add(t.dataset.h) : s.delete(t.dataset.h); q.kunci = [...s].sort().join("|"); } else q.kunci = t.dataset.h; }
            else if (a === "tipe") { q.type = t.value; q.kunci = ""; q.tebakan = false; }
            else if (a === "pasang") q.kiri[+t.dataset.k].kunci = t.value;
            else if (a === "gambar") { if (!t.files[0]) return; try { const g = await compressImageFile(t.files[0], 720, 0.82); q.image = q.perluGbr && q.image ? await satukan([{ k: "img", src: q.image }, { k: "img", src: g }]) : g; if (q.perluGbr) { q.gbrLama = q.perluGbr; q.perluGbr = ""; } } catch (err) { openDialog({ title: "Gambar Gagal Dimuat", message: err.message }); } }
            else if (!["teks", "opsi", "teksKunci", "bobot"].includes(a)) return;
            // Tunggu sebentar supaya klik ke tombol lain tidak hilang karena kartu digambar ulang.
            setTimeout(() => { if (!S) return; const f = document.activeElement, d = f && f.closest && f.closest(`.kartu[data-i="${i}"]`) && f !== t ? `[data-a="${f.dataset.a}"]` + (f.dataset.k ? `[data-k="${f.dataset.k}"]` : "") + (f.dataset.h ? `[data-h="${f.dataset.h}"]` : "") : ""; segarkan(i); if (d) { const n = el.querySelector(`.kartu[data-i="${i}"] ${d}`); if (n) n.focus(); } }, 150);
        });
        el.addEventListener("click", e => {
            const b = e.target.closest("button[data-a]"); if (!b) return; const a = b.dataset.a, i = idx(e), q = S.soal[i];
            if (a === "batal") openDialog({ title: "Batalkan Impor?", message: "Hasil pembacaan dan perbaikan di layar ini tidak disimpan.", showCancel: true, confirmText: "Ya, batalkan", onConfirm: tutup });
            else if (a === "simpan") simpan();
            else if (a === "pakaiCepat") terapkanKunci(bacaKunci([{ k: "p", t: el.querySelector("[data-a=kunciCepat]").value }]));
            else if (a === "hapusGambar") { q.image = ""; if (q.gbrLama) { q.perluGbr = q.gbrLama; q.gbrLama = ""; } segarkan(i); }
            else if (a === "tanpaGambar") { q.perluGbr = ""; segarkan(i); }
            else if (a === "salinGambar") {
                const t = `Buat satu gambar untuk soal ujian SMP.\nIsi gambar: ${q.perluGbr}\nGaya: ilustrasi sederhana dan jelas, garis tegas, latar putih, tetap terbaca di layar HP. Jangan menambahkan tulisan selain yang disebut di atas. Tanpa logo, merek, atau tokoh kartun. Jangan menampilkan jawaban soal.`;
                const ok = () => { b.textContent = "Tersalin"; setTimeout(() => { b.textContent = "Salin perintah gambar"; }, 1800); }, manual = () => { const x = document.createElement("textarea"); x.value = t; x.style.position = "fixed"; el.append(x); x.select(); try { if (document.execCommand("copy")) ok(); } finally { x.remove(); } };
                navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).then(ok, manual) : manual();
            }
            else if (a === "buangOpsi") {
                const k = +b.dataset.k, h = String.fromCharCode(65 + k); q.opsi.splice(k, 1);
                const g = {}; Object.keys(q.opsiGbr).forEach(n => { if (+n !== k) g[+n > k ? n - 1 : n] = q.opsiGbr[n]; }); q.opsiGbr = g;
                q.kunci = q.kunci.split("|").filter(x => x && x !== h).map(x => x > h ? String.fromCharCode(x.charCodeAt(0) - 1) : x).join("|"); segarkan(i);
            }
        });
    }
    function terapkanKunci(k) {
        const n = pakaiKunci(S.soal, k); S.soal.forEach(q => { q.salah = periksa(q).s.length > 0; }); gambarUlang();
        openDialog({ title: n ? "Kunci Dipasang" : "Kunci Tidak Terbaca", message: n ? `${n} kunci dipasang. Periksa beberapa soal untuk memastikan nomornya cocok.` : "Tidak ada kunci yang cocok dengan nomor soal. Contoh penulisan: 1C 2A 3B." });
    }
    function tutup() { S = null; el.hidden = true; document.body.style.overflow = ""; }
    async function simpan() {
        const guru = S.guru, pilih = S.soal.filter(q => q.pakai);
        if (!activeTeacher || activeTeacher.id !== guru) { openDialog({ title: "Sesi Berubah", message: "Akun guru yang aktif sudah berganti. Ulangi unggahan soal." }); return; }
        if (pilih.some(q => periksa(q).s.length)) { S.soal.forEach(q => { q.salah = periksa(q).s.length > 0; }); gambarUlang(); return; }
        const subj = getActiveTeacherSubject(), baru = [];
        [...S.rombel].forEach(r => pilih.forEach(q => {
            const h = ["A", "B", "C", "D"], o = {}, og = {}; h.forEach((x, k) => { o[x] = q.opsi[k] || ""; og[x] = q.opsiGbr[k] || ""; });
            const isi = k => (q.pool.find(p => p.h === k) || { t: "" }).t;
            baru.push(normalizeQuestionRecord({ teacherId: guru, subject: subj, rombel: r, question: q.t, image: q.image || "", type: q.type, weight: q.bobot, options: o, optionImages: og, answer: q.kunci,
                pairs: q.kiri.map(k => ({ left: q.t, right: isi(k.kunci) })), distractors: q.pool.filter(p => !q.kiri.some(k => k.kunci === p.h)).map(p => p.t) }));
        }));
        const rusak = baru.filter(q => !isValidQuestion(q)).length;
        if (rusak) { openDialog({ title: "Belum Bisa Disimpan", message: `${rusak} soal belum lengkap. Periksa kembali isian dan kuncinya.` }); return; }
        questions = questions.concat(baru); tutup(); saveQuestionsToStorage();
        openDialog({ title: "Soal Ditambahkan", message: `${baru.length} butir soal ${subj} masuk ke bank soal. Buka satu dua soal di daftar untuk memastikan tampilannya.` });
    }

    async function baca(f) {
        const n = f.name.toLowerCase();
        if (n.endsWith(".docx")) return bacaDocx(await f.arrayBuffer());
        if (n.endsWith(".pdf")) return bacaPdf(await f.arrayBuffer());
        throw new Error("Gunakan berkas .docx atau .pdf. Berkas .doc lama: buka di Word, pilih Simpan Sebagai, lalu pilih .docx.");
    }
    async function tampilkan(soal, nama, ops) {
        if (soal.some(q => q.gbr.some(g => g.k === "tbl" && /[\u1A00-\u1A1F]/.test(JSON.stringify(g.rows))))) { try { await document.fonts.load("24px 'Plus Jakarta Sans'", "ᨀ"); } catch (e) { /* pakai huruf bawaan perangkat */ } }
        for (const q of soal) {
            q.image = q.gbr.length ? await satukan(q.gbr) : ""; if (q.gbr.length && !q.image) q.tanda.add("gambar");
            for (const k in q.opsiGbr) q.opsiGbr[k] = await satukan([{ k: "img", src: q.opsiGbr[k] }]);
            q.pakai = true;
        }
        const rombel = getKnownRombels(), izin = (activeTeacher.allowedRombels || []).map(normalizeRombelValue);
        S = { bahasa: ops && ops.bahasa, minta: ops && ops.minta, soal, nama, guru: activeTeacher.id, saring: false, rombel: new Set(rombel.length === 1 ? rombel : []) };
        soal.forEach(q => { q.salah = periksa(q).s.length > 0; });
        if (!el) buatLayar();
        el.querySelector("[data-a=saring]").checked = false; el.querySelector("[data-a=kunciCepat]").value = "";
        el.querySelector(".kelas").innerHTML = "<strong>Untuk kelas</strong>" + (rombel.length ? rombel.map(r => `<label><input type="checkbox" data-a="kelas" value="${esc(r)}" ${S.rombel.has(r) ? "checked" : ""}>${esc(r)}${izin.length && !izin.includes(r) ? " (belum diizinkan ikut)" : ""}</label>`).join("") : "Belum ada data kelas. Minta admin mengisinya dulu.");
        closeDialog(); el.hidden = false; document.body.style.overflow = "hidden"; gambarUlang(); el.querySelector(".isi").scrollTop = 0;
    }
    async function buka(f) {
        if (!activeTeacher) return;
        openDialog({ title: "Membaca Berkas", message: "Mohon tunggu, soal sedang dibaca…" });
        try {
            const soal = susun(await baca(f));
            if (!soal.length) throw new Error("Tidak ada soal yang dikenali. Pastikan soal bernomor 1, 2, 3 dan pilihannya ditulis A, B, C, D.");
            await tampilkan(soal, f.name);
        } catch (e) { console.error(e); openDialog({ title: "Berkas Tidak Bisa Dibaca", message: e.message || "Terjadi kesalahan saat membaca berkas." }); }
    }

    /* ---------- teks yang ditempel, misalnya jawaban AI ---------- */
    function bacaTeks(teks) {
        let t = String(teks || "").replace(/\r\n?/g, "\n");
        t = t.replace(/\{\s*lontara['’]?\s*:\s*([^{}\n]*)\}/gi, (_, a) => keLontara(a));
        const pagar = [...t.matchAll(/^[ \t]*```[^\n]*\n([\s\S]*?)^[ \t]*```[ \t]*$/gm)].map(m => m[1]).filter(x => /^\W*\d{1,3}[.)|\s]/m.test(x));
        if (pagar.length) t = pagar.join("\n\n");
        const BIN = { times: "×", cdot: "·", div: "÷", leq: "≤", le: "≤", geq: "≥", ge: "≥", neq: "≠", approx: "≈", pi: "π", circ: "°", rightarrow: "→", to: "→", pm: "±" };
        const latex = x => x.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, (_, a, b) => (/^[\w.,]*$/.test(a) ? a : "(" + a + ")") + "/" + (/^[\w.,]*$/.test(b) ? b : "(" + b + ")")).replace(/\\sqrt\s*\{([^{}]*)\}/g, (_, a) => "√" + (/^\w*$/.test(a) ? a : "(" + a + ")")).replace(/\\(?:text|mathrm|mathbf)\s*\{([^{}]*)\}/g, "$1")
            .replace(/\^\{?\\circ\}?/g, "°").replace(/\\([a-z]+)/gi, (m, k) => BIN[k] || m).replace(/\^\{([^{}]+)\}/g, (_, a) => naikkan(a, NAIK, "^")).replace(/\^(-?\d+|n\b)/g, (_, a) => naikkan(a, NAIK, "^")).replace(/_\{?(\d+)\}?/g, (_, a) => naikkan(a, TURUN, "_")).replace(/\\([%&#_${}])/g, "$1");
        t = t.replace(/\\[([]\s*([\s\S]*?)\s*\\[)\]]/g, (_, a) => latex(a)).replace(/\$\$?([^$\n]*[\\^_{][^$\n]*)\$\$?/g, (_, a) => latex(a)).replace(/\\[dt]?frac\s*\{[^{}]*\}\s*\{[^{}]*\}|\\(?:times|div|cdot)\b/g, latex);
        const bersih = x => x.replace(/^\s*#{1,6}\s+/, "").replace(/^\s*>\s?/, "").replace(/\*\*/g, "").replace(/(^|[\s(])\*(?=\S)([^*\n]*\S)\*(?=[\s).,;:?!]|$)/g, "$1$2").replace(/`/g, "").replace(/\\([.)*#|_-])/g, "$1").replace(/&nbsp;/g, " ")
            .replace(/^\s*[-*•]\s+(?=\(?[A-E]\s*[.)]\s|(?:kunci|info|skor|pembahasan)\b)/i, "").replace(/^\s*[*•]\s+/, "- ").replace(/^\s*soal\s+(?:nomor\s+)?(\d{1,3})\s*[.:)]\s*/i, "$1. ")
            .replace(/(untuk\s+(?:menjawab\s+)?soal\s*(?:nomor|no\.?)?\s*)(\d+)((?:\s*,\s*\d+)*\s*,?\s*(?:dan|&)\s*)(\d+)/i, "$1$2-$4").trim();
        const L = t.split("\n"), out = [], GARIS = /^[\s|:+-]*-[\s|:+-]*$/, sel = x => x.trim().replace(/^\|/, "").replace(/\|$/, "").split("|");
        const buatTabel = R => { const n = Math.max(...R.map(r => r.length)); out.push({ k: "tbl", rows: R.map(r => Array.from({ length: n }, (_, i) => { const v = bersih((r[i] || "").replace(/<br\s*\/?>/gi, " ")); return { isi: v ? [{ k: "p", t: v, imgs: [] }] : [], lebar: 1 }; })) }); };
        for (let i = 0; i < L.length; i++) {
            const x = L[i];
            if (!x.trim()) { out.push({ k: "kosong" }); continue; }
            const pipa = y => y !== undefined && /^\s*\|.*\|\s*$/.test(y), pisah = y => y !== undefined && y.includes("|") && y.includes("-") && GARIS.test(y);
            if (pipa(x) || (x.includes("|") && pisah(L[i + 1]))) {
                const R = []; while (i < L.length && L[i].includes("|") && L[i].trim() && (pipa(x) ? pipa(L[i]) || pisah(L[i]) : true)) { if (!pisah(L[i])) R.push(sel(L[i])); i++; }
                i--; buatTabel(R); continue;
            }
            const tab = y => y !== undefined && y.includes("\t") && !RE_OPSI.test(y.trim()) && !/^\s*\d{1,3}\s*[.)]\s/.test(y);
            if (tab(x) && tab(L[i + 1])) { const R = []; while (tab(L[i])) { R.push(L[i].split("\t")); i++; } i--; buatTabel(R); continue; }
            if (/^\s*([-*_=])\1{2,}\s*$/.test(x) || /^\s*```/.test(x)) continue;
            x.split(/<br\s*\/?>/i).map(bersih).filter(Boolean).forEach(y => out.push({ k: "p", t: y, imgs: [] }));
        }
        return out;
    }
    async function bukaTeks(teks, nama, ops) {
        if (!activeTeacher) return;
        try {
            const soal = susun(bacaTeks(teks), true);
            if (!soal.length) throw new Error("Tidak ada soal yang dikenali. Salin seluruh jawaban AI, termasuk judul bagian seperti PILIHAN GANDA dan nomor soalnya.");
            await tampilkan(soal, nama || "Teks tempel", ops);
        } catch (e) { console.error(e); openDialog({ title: "Soal Tidak Terbaca", message: e.message || "Terjadi kesalahan saat membaca teks." }); }
    }

    document.head.appendChild(Object.assign(document.createElement("style"), { textContent: CSS }));
    const lama = window.handleQuestionFileUpload;
    window.handleQuestionFileUpload = function (ev) {
        const f = ev.target.files[0];
        if (f && /\.(docx?|pdf)$/i.test(f.name)) { ev.target.value = ""; buka(f); return; }
        return lama(ev);
    };
    window.ImporSoal = { buka, bukaTeks, uji: { keLontara, bacaTeks, baca, susun, bacaKunci, pakaiKunci, periksa, layar: () => S } };
})();
