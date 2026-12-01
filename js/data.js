// ===== DATA TOKO & PRODUK (file ini yang paling sering Anda edit) =====

// 1. GANTI dengan link Anda
const IG = "https://www.instagram.com/sinergia_elektrik?hvrq=MWMxcm9xNmo0bmozcA==";
const SHOPEE = " https://id.shp.ee/AvAiTUqn";
const NAMA_TOKO = "Sinergia Elektrik";

// 2. Daftar produk. Salin satu blok { ... } untuk menambah produk.
//    n   = nama produk
//    c   = kategori (tombol filter)
//    p   = harga terendah (isi null kalau harga belum ada -> tampil "Tanya harga")
//    pm  = harga tertinggi (opsional, untuk tampilan kisaran harga)
//    t   = tipe gambar ilustrasi bila belum ada foto (1P / 2P / 3P / KT / TM)
//    img = foto produk (opsional)
//    v   = pilihan varian (angka = ampere, teks = label bebas)
//    vt  = judul pilihan varian (opsional, bawaan "Pilih ampere")
//    d   = deskripsi singkat
//    b   = label kecil di foto (opsional)
//    s   = spesifikasi (berpasangan: nama, isi)
const PRODUK = [
  { n: "MCB Chint NXB-63 1P 6kA", c: "CHINT", p: 47000, pm: 52000, t: "1P", img: "gambar/chint-nxb63.webp",
    v: [1, 2, 4, 6, 10, 16, 20, 25, 32, 40, 50, 63],
    d: "MCB 1 kutub Chint NXB-63, kapasitas 6 kA, kurva C, standar IEC/EN 60898-1.", b: "Terlaris",
    s: ["Merek", "Chint", "Arus nominal (In)", "1 – 63 A", "Tegangan (Ue)", "230/240 VAC", "Kapasitas hubung singkat (Icu)", "6 kA",
        "Kurva", "C", "Kutub", "1P", "Frekuensi", "50/60 Hz", "Umur mekanis", "≥ 20.000 operasi",
        "Umur listrik", "≥ 10.000 operasi", "Standar", "IEC/EN 60898-1", "Mekanisme trip", "Thermo-magnetic", "Indikator", "Jendela ON/OFF"] },

  { n: "MCB New Domae 1P", c: "DOMAE 1P", p: 51000, t: "1P", v: [2, 4, 10, 16, 20, 25, 32, 40, 50, 63], img: "gambar/MCB NEW DOMAE.png",
    d: "MCB Schneider New Domae 1 phase, 6 kA, untuk instalasi rumah dan usaha.",
    s: ["Tipe", "Miniature Circuit Breaker (MCB)", "Seri", "New Domae", "Kutub", "1P (1 Phase)", "Breaking capacity", "6 kA",
        "Kurva trip", "C (magnetis trip 5–10 In)", "Tegangan kerja (Ue)", "230 / 400 V AC", "Frekuensi", "50 / 60 Hz"] },

  { n: "MCB New Domae Schneider 2P", c: "DOMAE 2P", p: 174000, t: "2P", img: "gambar/domae-2p.webp", v: [6, 10, 16, 20, 25, 32, 40, 50, 63],
    d: "MCB Schneider New Domae 2 kutub, 6 kA, memutus fasa dan netral sekaligus.", b: "Favorit",
    s: ["Tipe", "Miniature Circuit Breaker", "Seri", "New Domae", "Kutub", "2P", "Breaking capacity", "6 kA",
        "Kurva trip", "C (5–10 In)", "Tegangan kerja", "230 / 400 V AC", "Frekuensi", "50 / 60 Hz", "Standar", "SNI IEC 60898-1"] },

  { n: "MCB New Domae 3P", c: "DOMAE 3P", p: 260000, t: "3P", v: [6, 10, 16, 20, 25, 32, 40, 50, 63], img: "gambar/MCB NEW DOMAE 3 PHASE.png",
    d: "MCB Schneider New Domae 3 kutub, 6 kA, untuk instalasi 3 fasa.",
    s: ["Seri", "New Domae", "Kutub", "3P", "Standar", "SNI IEC 60898-1:2009", "Kapasitas pemutusan (Icn)", "6000 A (230V 1P, 400V 2-3P)",
        "Kurva", "C (magnetis trip 5–10 In)", "Daya tahan listrik", "10.000 kali", "Daya tahan mekanis", "20.000 kali"] },

  { n: "MCB iC60N 1P (1 Phase)", c: "IC1P", p: 59000, pm: 95000, t: "1P", v: [2, 4, 6, 10, 16, 20, 25, 32, 40, 50, 63], img: "gambar/MCB 1 PHASE IC60N.png",
    d: "MCB Schneider Acti9 iC60N 1 kutub untuk distribusi listrik.",
    s: ["Aplikasi", "Distribution", "Range", "Acti9", "Nama produk", "Acti9 iC60", "Jenis produk", "Miniature Circuit Breaker",
        "Nama singkat", "iC60N", "Kutub", "1P", "Pole terlindungi", "1", "Arus nominal (In)", "Hingga 63 A",
        "Jaringan", "AC dan DC", "Trip unit", "Thermal–magnetic", "Kurva", "C"] },

  { n: "MCB iC60N 2P (2 Phase)", c: "IC2P", p: 195000, pm: 270000, t: "2P", v: [6, 10, 16, 20, 25, 32, 40, 50, 63], img: "gambar/MCB 2 PHASE IC60N.png",
    d: "MCB Schneider Acti9 iC60N 2 kutub, bisa dipakai untuk jaringan DC.",
    s: ["Kutub", "2P", "Kurva", "C (magnetis trip 5–10 In)", "Lebar modul", "18 mm per kutub", "Ketahanan listrik", "10.000 kali",
        "Ketahanan mekanis", "20.000 kali", "Jaringan DC", "1P ≤ 72VDC, 2P ≤ 125VDC, 3P ≤ 180VDC, 4P ≤ 250VDC",
        "Kabel 1–25 A", "Maks 16 mm² serabut / 25 mm² tunggal", "Kabel 32–63 A", "Maks 25 mm² serabut / 35 mm² tunggal"] },

  { n: "MCB iC60N 3P (3 Phase)", c: "IC3P", p: 250000, pm: 405000, t: "3P", v: [6, 10, 16, 20, 32, 40, 50, 63], img: "gambar/MCB 3 PHASE IC60N.png",
    d: "MCB Schneider Acti9 iC60N 3 kutub, 6 kA, untuk panel 3 fasa.",
    s: ["Kutub", "3P", "Jaringan", "AC", "Trip unit", "Thermal-magnetic", "Kurva", "C",
        "Breaking capacity", "6000 A Icn, EN/IEC 60898-1, 230 V AC 50/60 Hz"] },

  { n: "Kontaktor 3 Phase 9A (LC1D09M7)", c: "KONTAKTOR", p: 180000, t: "KT", vt: "Pilihan koil", v: ["AC 220V (M7)"], img: "gambar/KONTAKTOR 3 PHASE 9A.png",
    d: "Magnetic kontaktor 3 kutub 9A, kontrol AC, untuk motor dan pompa.",
    s: ["Tipe", "Magnetic Kontaktor", "Kutub", "3 kutub (3 Phase)", "Arus", "9 A (LC1D09M7)", "Kontak bantu", "1 NO + 1 NC",
        "Kontrol", "AC", "Opsi voltase koil", "24V (B7), 42V (D7), 48V (E7), 110V (F7), 220V (M7), 380V (Q7)"] },

  { n: "Timer Theben SUL181D", c: "TIMER181D", p: null, t: "TM", img: "gambar/timer SUL-181D.png",
    d: "Timer analog otomatis 24 jam untuk lampu, cocok dipasang di panel.",
    s: ["Merek", "Theben", "Seri", "SUL181D", "Tipe", "Timer analog", "Siklus", "Otomatis 24 jam", "Aplikasi", "Lampu, panel"] },

  { n: "Timer Theben SUL181H", c: "TIMER181H", p: null, t: "TM", img: "gambar/timer.png",
    d: "Timer Theben SUL181H untuk panel listrik.",
    s: ["Merek", "Theben", "Seri", "SUL181H", "Aplikasi", "Panel"] }
];
