# Picohydro (picohydro.scientaz.id)

Situs tiga bahasa (Indonesia, Inggris, Arab) untuk artikel penelitian "Implementasi Generator Pico-Hidro sebagai Catu Daya Node Sensor LoRa dan Penerangan Area Reservoir", KMI Pondok Modern Tazakka. Berisi Beranda, Artikel (15 halaman + PDF), Tim Peneliti, Institusi, Galeri, Dashboard dengan kalkulator neraca energi, dan Testimoni.

Situs statis (HTML, CSS, JavaScript) tanpa proses build. Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `picohydro.scientaz.id` (lihat `CNAME`).

## Backend (Supabase)

Proyek Supabase: **Website science** (`rxfmwgubbmwlyxeefbdk`). Skema ada di `supabase/picohydro.sql`. Situs memanggil REST API Supabase langsung dari `js/backend.js` memakai kunci *publishable* (publik, aman di browser). Jangan pernah memasukkan service_role / secret key ke repo ini.

| Tabel | Isi | Aturan akses publik |
|---|---|---|
| `picohydro_testimoni` | Testimoni pengunjung | Kirim: boleh (status otomatis `menunggu`). Baca: hanya yang `disetujui`. Ubah/hapus: tidak. |
| `picohydro_skenario` | Skenario kalkulator (debit, head, jam aliran, energi/hari) yang dibagikan pengunjung | Kirim: boleh. Baca: hanya yang `tampil = true`. Ubah/hapus: tidak. |

Keduanya dibatasi maksimal 20 kiriman per 10 menit.

### Moderasi

- **Menyetujui testimoni:** Supabase -> Table Editor -> `picohydro_testimoni` -> ubah kolom `status` dari `menunggu` ke `disetujui` (atau `ditolak`).
- **Menyembunyikan skenario:** Table Editor -> `picohydro_skenario` -> ubah `tampil` menjadi `false`, atau hapus barisnya.

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.
