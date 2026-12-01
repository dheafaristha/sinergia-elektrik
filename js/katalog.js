// ===== KATALOG: menampilkan produk, filter, panel detail, tombol pesan =====

const $ = (id) => document.getElementById(id);
const rupiah = (x) => "Rp " + x.toLocaleString("id-ID");
// Tampilan harga: tunggal, kisaran (p sampai pm), atau "Tanya harga" jika p kosong
const harga = (p) => !p.p ? "Tanya harga" : p.pm ? rupiah(p.p) + " – " + p.pm.toLocaleString("id-ID") : rupiah(p.p);
const labelHarga = (p) => !p.p ? "Harga" : p.pm ? "Kisaran" : "Mulai";
// Varian angka = ampere, varian teks ditampilkan apa adanya
const labelVarian = (a) => (typeof a === "number" ? a + "A" : a);

let kategori = "Semua"; // kategori yang sedang dipilih
let terpilih = null;    // produk yang dibuka di panel
let jumlah = 1;         // jumlah pesanan
let ampere = null;      // varian ampere yang dipilih

// ---------- Gambar ilustrasi (dipakai jika produk belum punya foto) ----------
function gambarIlustrasi(tipe) {
  if (tipe === "KT") {
    return '<svg viewBox="0 0 100 120"><rect x="12" y="10" width="76" height="100" fill="#eef5f0" stroke="#04221a" stroke-width="3"/><rect x="24" y="40" width="52" height="38" fill="#12a150"/><text x="50" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="sans-serif">KONTAKTOR</text></svg>';
  }
  if (tipe === "TM") {
    return '<svg viewBox="0 0 100 120"><rect x="10" y="10" width="80" height="100" fill="#eef5f0" stroke="#04221a" stroke-width="3"/><rect x="20" y="20" width="60" height="30" fill="#04221a"/><text x="50" y="42" text-anchor="middle" font-size="18" font-weight="700" fill="#5ee59a" font-family="monospace">12:00</text><circle cx="50" cy="78" r="16" fill="#12a150"/><path d="M50 78V67M50 78l8 5" stroke="#fff" stroke-width="3" fill="none"/></svg>';
  }
  const kutub = parseInt(tipe), lebar = 22 * kutub + 8;
  let isi = "";
  for (let i = 0; i < kutub; i++) {
    const x = 4 + i * 22;
    isi += `<rect x="${x}" y="8" width="20" height="104" fill="#f4f6f9" stroke="#04221a" stroke-width="2"/><rect x="${x + 5}" y="30" width="10" height="34" fill="#12a150"/>`;
  }
  return `<svg viewBox="0 0 ${lebar} 120">${isi}</svg>`;
}
const gambar = (p) => p.img ? `<img src="${p.img}" alt="${p.n}" loading="lazy">` : gambarIlustrasi(p.t);

// ---------- Pita berjalan (nama kategori) ----------
const namaKategori = PRODUK.map((p) => p.c);
$("track").innerHTML = [...namaKategori, ...namaKategori].map((c) => `<span>⚡ ${c}</span>`).join("");

// ---------- Daftar kategori di samping ----------
function tampilKategori() {
  $("cats").innerHTML = ["Semua", ...namaKategori]
    .map((c) => `<button class="cat${c === kategori ? " on" : ""}">${c}</button>`).join("");
}

// ---------- Kartu produk ----------
function tampilProduk() {
  const kata = $("q").value.toLowerCase().trim();
  const urut = $("so").value;
  let daftar = PRODUK.filter((p) =>
    (kategori === "Semua" || p.c === kategori) && (p.n + p.c).toLowerCase().includes(kata));
  if (urut === "a") daftar.sort((a, b) => (a.p || 1e12) - (b.p || 1e12));
  if (urut === "b") daftar.sort((a, b) => (b.p || 0) - (a.p || 0));

  $("grid").innerHTML = daftar.map((p, i) => `
    <div class="card" style="animation-delay:${i * 40}ms" data-k="${PRODUK.indexOf(p)}" tabindex="0">
      <div class="pic">${p.b ? `<span class="badge">${p.b}</span>` : ""}${gambar(p)}</div>
      <div class="cbody">
        <small>${p.c}</small><h3>${p.n}</h3><p>${p.d}</p>
        <div class="price"><div><em>${labelHarga(p)}</em><b>${harga(p)}</b></div><span>Detail →</span></div>
      </div>
    </div>`).join("");
  $("em").hidden = daftar.length > 0;
}

// ---------- Panel detail ----------
function bukaPanel(k) {
  terpilih = PRODUK[k]; jumlah = 1; ampere = terpilih.v ? terpilih.v[0] : null;
  $("dp").innerHTML = gambar(terpilih);
  isiPanel();
  $("dr").classList.add("on"); $("ov").classList.add("on");
  $("dr").setAttribute("aria-hidden", "false");
}
function tutupPanel() {
  $("dr").classList.remove("on"); $("ov").classList.remove("on");
  $("dr").setAttribute("aria-hidden", "true");
}
function isiPanel() {
  const p = terpilih;
  let spesifikasi = "";
  for (let i = 0; i < p.s.length; i += 2) {
    spesifikasi += `<tr><td>${p.s[i]}</td><td>${p.s[i + 1]}</td></tr>`;
  }
  const varian = p.v
    ? `<b>${p.vt || "Pilih ampere"}</b><div class="vs">${p.v.map((a, i) => `<button data-i="${i}" class="${a === ampere ? "on" : ""}">${labelVarian(a)}</button>`).join("")}</div>`
    : "";
  $("db").innerHTML = `
    <small style="color:var(--green);font-weight:800">${p.c}</small>
    <h2>${p.n}</h2>
    <p class="muted">${p.d}</p>
    ${varian}
    <table>${spesifikasi}</table>
    <div class="qty"><span>Jumlah</span><button id="mn">−</button><b>${jumlah}</b><button id="pl">+</button>
      <span style="margin-left:auto;text-align:right"><small class="muted" style="display:block">${labelHarga(p)}</small><b>${harga(p)}</b></span></div>
    <div class="buy">
      <a class="btn ig" id="pesan" href="#">Pesan via Instagram</a>
      <a class="btn shopee" href="${SHOPEE}" target="_blank" rel="noopener">Beli di Shopee</a>
    </div>`;
}

// ---------- Pesan ke Instagram (teks otomatis disalin) ----------
function notif(teks) {
  const t = $("ts"); t.textContent = teks; t.classList.add("on");
  setTimeout(() => t.classList.remove("on"), 2800);
}
function pesanInstagram() {
  const teks = `Halo ${NAMA_TOKO}, saya mau pesan ${terpilih.n}${ampere ? " " + labelVarian(ampere) : ""} sebanyak ${jumlah} pcs. Apakah stok tersedia?`;
  try {
    navigator.clipboard.writeText(teks).then(
      () => notif("Pesan disalin. Tempel di DM Instagram."),
      () => notif("Salin manual: " + teks));
  } catch (e) { notif("Salin manual: " + teks); }
  window.open(IG, "_blank", "noopener");
}

// ---------- Event (aksi klik & ketik) ----------
$("cats").addEventListener("click", (e) => {
  if (!e.target.classList.contains("cat")) return;
  kategori = e.target.textContent; tampilKategori(); tampilProduk();
});
$("q").addEventListener("input", tampilProduk);
$("so").addEventListener("change", tampilProduk);
$("grid").addEventListener("click", (e) => {
  const kartu = e.target.closest(".card"); if (kartu) bukaPanel(kartu.dataset.k);
});
$("grid").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const kartu = e.target.closest(".card"); if (kartu) bukaPanel(kartu.dataset.k);
});
$("db").addEventListener("click", (e) => {
  const t = e.target;
  if (t.dataset.i !== undefined) { ampere = terpilih.v[Number(t.dataset.i)]; isiPanel(); }
  if (t.id === "mn" && jumlah > 1) { jumlah--; isiPanel(); }
  if (t.id === "pl" && jumlah < 99) { jumlah++; isiPanel(); }
  if (t.id === "pesan") { e.preventDefault(); pesanInstagram(); }
});
$("cl").addEventListener("click", tutupPanel);
$("ov").addEventListener("click", tutupPanel);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") tutupPanel(); });

// Pasang link Instagram & Shopee ke semua tombol bertanda data-ig / data-shopee
document.querySelectorAll("[data-ig]").forEach((a) => (a.href = IG));
document.querySelectorAll("[data-shopee]").forEach((a) => (a.href = SHOPEE));

// Tampilkan pertama kali
tampilKategori();
tampilProduk();
