# ⚡ Aplikasi Sistem Giliran Listrik Kost

Aplikasi berbasis web (*Web App*) sederhana dan responsif untuk mengelola **giliran pengisian token listrik kost**, melihat **penghuni yang mendapat giliran**, serta mencetak **bukti giliran (PDF)** secara otomatis[cite: 3, 10, 11, 13].

---

## 📌 Fitur Utama Aplikasi

1. **Info ID Pelanggan PLN & Pemilik ID**:
   - Menampilkan **Nomor ID PLN** beserta nama pemilik (**a.n Ade Purkon**)[cite: 10, 12, 13].
   - Fitur **Salin ID Instan** ke *clipboard* dan **Edit ID PLN** via pop-up[cite: 11, 12].

2. **Bukti Download PDF & Rangkuman**:
   - Berkas PDF yang diunduh secara ringkas menampilkan[cite: 10, 13]:
     - **ID PLN** (a.n Ade Purkon)[cite: 10, 12, 13]
     - **Tanggal Isi Listrik**[cite: 10, 13]
     - **Nama Isi (Penghuni yang Mengisi)**[cite: 10, 13]
     - **Giliran Siapa (Penghuni Berikutnya)**[cite: 10, 13]
     - **Tabel Daftar Penghuni Yang Sudah Isi** (dengan pemisah bulan)[cite: 13]
     - **Quote / Kata-Kata Mutiara** seputar kebersamaan dan hemat energi[cite: 13].

3. **Manajemen Urutan & Swap Turn**:
   - Mengatur urutan giliran penghuni[cite: 11].
   - **Tukar Giliran (*Swap Turn*)**: Memudahkan penukaran posisi jika ada penghuni yang berhalangan[cite: 11].

4. **Tampilan & Kenyamanan Penggunaan**:
   - **Pemisah Bulan**: Riwayat pengisian dikelompokkan secara rapi per bulan (contoh: *Bulan: Agustus 2026*)[cite: 13].
   - **Mode Gelap / Terang (*Dark/Light Mode*)**: Mengubah tema warna aplikasi[cite: 11].
   - **Pop-up Konfirmasi Custom**: Modal konfirmasi kustom saat hapus data atau edit ID PLN[cite: 11, 12].
   - **Export Excel (CSV)**: Mengunduh rekap riwayat ke format file CSV[cite: 11].

---

## 📂 Lokasi Penyimpanan File Project

Simpan semua file di dalam folder berikut[cite: 13]:
`D:\Project\Listrik Kost\`[cite: 13]

```text
D:\Project\Listrik Kost\
├── index.html
├── style.css
├── script.js
└── README.md
```[cite: 13]

---

## 🚀 Cara Menjalankan Aplikasi

1. Masuk ke folder `D:\Project\Listrik Kost`[cite: 13].
2. Klik dua kali pada file **`index.html`** untuk membukanya di peramban web (*browser*)[cite: 13].
3. Data giliran dan riwayat pengisian akan tersimpan secara otomatis di peramban (*LocalStorage*)[cite: 11].