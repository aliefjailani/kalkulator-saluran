// Rumus saluran trapesium (Manning). Dipakai browser lewat <script> dan Node untuk tes.

function bulatkanAtas(nilai, kelipatan = 0.05) {
  // Toleransi kecil: 0,4 + 0,15 tersimpan sebagai 0,5500000000000001 dan tidak boleh naik ke 0,60.
  const langkah = Math.ceil(nilai / kelipatan - 1e-9);
  return Number((langkah * kelipatan).toFixed(10));
}

function hitungPenampang({ b, h, z, S, n, w }) {
  const A = (b + z * h) * h;
  const P = b + 2 * h * Math.sqrt(1 + z * z);
  const R = A / P;
  const V = (1 / n) * Math.pow(R, 2 / 3) * Math.sqrt(S);
  const Q = V * A;
  // h dibulatkan ke mm seperti yang tampil di layar, agar H cocok dengan h + w yang terbaca.
  const H = Math.max(0.05, bulatkanAtas(Math.round(h * 1000) / 1000 + w));
  const hasil = { A, P, R, V, Q, H };
  return Object.values(hasil).every(Number.isFinite) ? hasil : null;
}

// Debit naik terus seiring h, jadi h untuk debit tertentu bisa dicari dengan biseksi.
function cariTinggiAir({ Q, b, z, S, n }) {
  // w tidak memengaruhi debit; diisi 0 agar H tetap berupa angka.
  const debit = (h) => hitungPenampang({ b, h, z, S, n, w: 0 })?.Q;

  let bawah = 0;
  let atas = 1;
  for (let i = 0; i < 60 && debit(atas) < Q; i++) atas *= 2;
  if (!(debit(atas) >= Q)) return null;

  for (let i = 0; i < 200; i++) {
    const tengah = (bawah + atas) / 2;
    if (debit(tengah) < Q) bawah = tengah;
    else atas = tengah;
  }
  return atas;
}

// Koma atau titik sebagai desimal, tanpa pemisah ribuan. Selain itu dianggap tidak sah.
function bacaAngka(teks) {
  const bersih = String(teks).trim();
  if (!/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(bersih)) return null;
  const nilai = Number(bersih.replace(',', '.'));
  return Number.isFinite(nilai) ? nilai : null;
}

function periksaMasukan(nilai, mode) {
  const lebihDariNol = (x) => x > 0;
  const tidakNegatif = (x) => x >= 0;
  const aturan = {
    b: lebihDariNol,
    [mode === 'Q' ? 'Q' : 'h']: lebihDariNol,
    z: tidakNegatif,
    S: lebihDariNol,
    n: lebihDariNol,
    w: tidakNegatif,
  };
  return Object.keys(aturan).filter((k) => typeof nilai[k] !== 'number' || !aturan[k](nilai[k]));
}

function formatAngka(nilai, desimal) {
  // Di bawah 0,01 pakai 3 angka penting, agar debit saluran kecil tidak terbaca 0,000.
  const kecil = nilai !== 0 && Math.abs(nilai) < 0.01;
  if (kecil) desimal = Math.min(12, Math.max(desimal, 2 - Math.floor(Math.log10(Math.abs(nilai)))));
  return nilai.toFixed(desimal).replace('.', ',');
}

function formatPersen(S) {
  return `${String(Number((S * 100).toPrecision(5))).replace('.', ',')} %`;
}

if (typeof module !== 'undefined') {
  module.exports = {
    hitungPenampang, bulatkanAtas, cariTinggiAir,
    bacaAngka, periksaMasukan, formatAngka, formatPersen,
  };
}
