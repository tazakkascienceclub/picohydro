# Picohydro (picohydro.scientaz.id)

Situs pameran **Voltage Team** (KMI Pondok Modern Tazakka) untuk karya "Implementation of Pico Hydro Generator as a Power Supply for LoRa Sensor Nodes and Reservoir Area Lighting". Satu halaman (`index.html`) berisi 14 slide: pembukaan, tim, proyek, 5W+1H, cara kerja, reservoir pintar, demo, dashboard, kalkulator potensi, "Rumahku", kuis, dokumentasi, ruang pengunjung (Tanya Volty, foto kenangan, buku tamu), dan penutup. Dwibahasa Indonesia/Inggris.

Situs statis tanpa proses build (Tailwind dimuat dari CDN jsDelivr). Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `picohydro.scientaz.id` (lihat `CNAME`).

Versi lama (artikel 15 halaman, PDF, galeri, testimoni tiga bahasa) masih ada di riwayat git, commit `b9b50b6`.

## Backend (Supabase)

Proyek Supabase: **Website science** (`rxfmwgubbmwlyxeefbdk`). Skema ada di `supabase/picohydro.sql`. Buku tamu memanggil REST API Supabase langsung dari `index.html` (bagian "BUKU TAMU") memakai kunci *publishable* (publik, aman di browser). Jangan pernah memasukkan service_role / secret key ke repo ini.

| Tabel | Isi | Aturan akses publik |
|---|---|---|
| `picohydro_bukutamu` | Buku tamu digital (nama, asal, nilai 1–5 petir, bagian favorit, pesan) | Kirim: boleh, langsung tampil. Baca: hanya yang `tampil = true`. Ubah/hapus: tidak. Maks. 120 kiriman per 10 menit. |
| `picohydro_testimoni`, `picohydro_skenario` | Data dari versi situs lama | Tidak dipakai lagi oleh tampilan baru, dibiarkan sebagai arsip. |

Jika internet di stan pameran putus, kesan disimpan dulu di perangkat (localStorage) dan dikirim otomatis begitu online lagi.

**Menyembunyikan kesan:** Supabase -> Table Editor -> `picohydro_bukutamu` -> ubah `tampil` menjadi `false`, atau hapus barisnya. Tombol "CSV untuk tim" di situs mengunduh semua kesan.

Catatan: foto di slide Dokumentasi dipasang per perangkat (tersimpan di browser itu saja), belum tersimpan online.

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.
