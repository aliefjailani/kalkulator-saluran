const test = require('node:test');
const assert = require('node:assert');
const { hitungPenampang, bulatkanAtas } = require('./hitung.js');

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
