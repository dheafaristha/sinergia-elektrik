// ===== KALKULATOR AMPERE MCB =====
// Rumus: 1 fasa  -> Arus = Watt / 220
//        3 fasa  -> Arus = Watt / (1,732 x 380 x 0,85)
// Hasil ditambah cadangan 25%, lalu dicocokkan ke ukuran MCB standar.

const UKURAN_MCB = [1, 2, 4, 6, 10, 16, 20, 25, 32, 40, 50, 63];

function hitung() {
  const watt = Number($("w").value);
  const fasa = $("v").value;

  if (!(watt > 0)) {
    $("ia").textContent = "–";
    $("rc").textContent = "–";
    return;
  }

  const arus = fasa === "1" ? watt / 220 : watt / (1.732 * 380 * 0.85);
  const butuh = arus * 1.25;
  const saran = UKURAN_MCB.find((a) => a >= butuh);

  $("ia").textContent = arus.toFixed(1) + " A";
  $("rc").textContent = saran
    ? (fasa === "1" ? "MCB 1P/2P " : "MCB 3P ") + saran + "A"
    : "Di atas 63A, konsultasikan";
}

$("w").addEventListener("input", hitung);
$("v").addEventListener("change", hitung);
hitung();
