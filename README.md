# Kalkulator Saluran Trapesium (Manning)

Halaman web satu lembar untuk menghitung saluran terbuka berpenampang trapesium atau segi empat. Tanpa pustaka, tanpa proses build.

## Cara pakai

Buka `index.html` di browser. Pilih apa yang sudah diketahui:

- **Tinggi air diketahui:** isi b, h, z, S, n, dan jagaan w. Hasil utama adalah debit Q.
- **Debit diketahui:** isi Q sebagai ganti h. Tinggi air dicari dengan metode biseksi.

Koma dan titik sama-sama dibaca sebagai desimal. Jangan memakai pemisah ribuan. S diisi dalam m/m (0,001 sama dengan 0,1 %).

## Rumus

| Besaran | Rumus |
|---|---|
| Luas basah | A = (b + z h) h |
| Keliling basah | P = b + 2 h √(1 + z²) |
| Jari-jari hidrolik | R = A / P |
| Kecepatan (Manning) | V = (1/n) R^(2/3) S^(1/2) |
| Debit | Q = V A |
| Tinggi saluran | H = h + w (h dibulatkan ke mm), lalu dibulatkan ke atas ke kelipatan 0,05 m |

z adalah kemiringan talud (mendatar : tegak). z = 0 berarti penampang segi empat.

## Contoh

b = 0,60 m, h = 0,40 m, z = 1, S = 0,001, n = 0,013, w = 0,15 m menghasilkan V = 0,916 m/s, Q = 0,366 m³/s, H = 0,55 m.

## Tes

Perlu Node 20 atau lebih baru:

```
node --test
```

Rumus ada di `hitung.js`, tampilan di `index.html`.

## Batasan

Alat bantu belajar, bukan desain siap konstruksi. Yang tidak dihitung: profil elevasi, kontrol hilir, angka Froude, dan bentuk saluran lain. Hasil tidak bisa disimpan atau diekspor.

## Lisensi

MIT, lihat `LICENSE`.
