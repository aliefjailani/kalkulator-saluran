const test = require('node:test');
const assert = require('node:assert');
const {
  hitungPenampang, bulatkanAtas, cariTinggiAir,
  bacaAngka, periksaMasukan, formatAngka, formatPersen,
} = require('./hitung.js');

const dasar = { b: 0.6, h: 0.4, z: 1, S: 0.001, n: 0.013, w: 0.15 };
const dekat = (a, b, tol = 0.0005) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);

test('contoh acuan', () => {
  const r = hitungPenampang(dasar);
  dekat(r.A, 0.400); dekat(r.P, 1.731); dekat(r.R, 0.231);
  dekat(r.V, 0.916); dekat(r.Q, 0.366); dekat(r.H, 0.55, 1e-9);
});

test('z = 0 menjadi segi empat', () => {
  const r = hitungPenampang({ ...dasar, z: 0 });
  dekat(r.A, 0.24, 1e-9); dekat(r.P, 1.4, 1e-9);
});

test('pembulatan H', () => {
  dekat(bulatkanAtas(0.4 + 0.15), 0.55, 1e-9);
  dekat(bulatkanAtas(0.35 + 0.15), 0.50, 1e-9);
  dekat(bulatkanAtas(0.551), 0.60, 1e-9);
});

test('hasil meluap menjadi null', () => {
  assert.strictEqual(hitungPenampang({ ...dasar, b: 1e308, h: 1e308 }), null);
});

test('biseksi mengembalikan h semula', () => {
  const { Q } = hitungPenampang(dasar);
  dekat(cariTinggiAir({ ...dasar, Q }), 0.4, 1e-6);
});

test('debit sangat besar dan sangat kecil', () => {
  for (const Q of [1000, 1e-6]) {
    const h = cariTinggiAir({ ...dasar, Q });
    assert.ok(h > 0);
    dekat(hitungPenampang({ ...dasar, h }).Q / Q, 1, 1e-6);
  }
});

test('baca angka', () => {
  assert.strictEqual(bacaAngka('0,60'), 0.6);
  assert.strictEqual(bacaAngka('0.60'), 0.6);
  assert.strictEqual(bacaAngka(' 1 '), 1);
  assert.strictEqual(bacaAngka('-1'), -1);
  for (const t of ['', 'abc', '1.000,5', '1,2,3', '1e3']) assert.strictEqual(bacaAngka(t), null, t);
});

test('periksa masukan', () => {
  assert.deepStrictEqual(periksaMasukan(dasar, 'h'), []);
  assert.deepStrictEqual(periksaMasukan({ ...dasar, z: 0, w: 0 }, 'h'), []);
  assert.deepStrictEqual(periksaMasukan({ ...dasar, b: 0, S: null }, 'h'), ['b', 'S']);
  assert.deepStrictEqual(periksaMasukan({ ...dasar, h: null, Q: 0.3 }, 'Q'), []);
  assert.deepStrictEqual(periksaMasukan({ ...dasar, Q: null }, 'Q'), ['Q']);
});

test('format', () => {
  assert.strictEqual(formatAngka(0.91587, 3), '0,916');
  assert.strictEqual(formatPersen(0.001), '0,1 %');
  assert.strictEqual(formatPersen(0.1), '10 %');
});

test('nilai kecil tidak tampil sebagai nol', () => {
  assert.strictEqual(formatAngka(0.000286, 3), '0,000286');
  assert.strictEqual(formatAngka(0.0015, 3), '0,00150');
  assert.strictEqual(formatAngka(0.012, 3), '0,012');
  assert.strictEqual(formatAngka(0, 3), '0,000');
});

test('H cocok dengan h yang tampil', () => {
  // Q = 0,3664 memberi h = 0,40003 yang tampil sebagai 0,400; H harus 0,55, bukan 0,60.
  const h = cariTinggiAir({ ...dasar, Q: 0.3664 });
  assert.strictEqual(formatAngka(h, 3), '0,400');
  dekat(hitungPenampang({ ...dasar, h }).H, 0.55, 1e-9);
  dekat(hitungPenampang({ ...dasar, h: 0.401 }).H, 0.60, 1e-9);
});

test('H tidak pernah nol', () => {
  dekat(hitungPenampang({ ...dasar, h: 0.0003, w: 0 }).H, 0.05, 1e-9);
});

test('nilai negatif dan debit nol ditolak', () => {
  assert.deepStrictEqual(periksaMasukan({ ...dasar, z: -1, w: -1 }, 'h'), ['z', 'w']);
  assert.deepStrictEqual(periksaMasukan({ ...dasar, Q: 0 }, 'Q'), ['Q']);
  assert.deepStrictEqual(periksaMasukan({ ...dasar, Q: -1 }, 'Q'), ['Q']);
});
