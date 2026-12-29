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
  const H = bulatkanAtas(h + w);
  const hasil = { A, P, R, V, Q, H };
  return Object.values(hasil).every(Number.isFinite) ? hasil : null;
}

if (typeof module !== 'undefined') {
  module.exports = { hitungPenampang, bulatkanAtas };
}
