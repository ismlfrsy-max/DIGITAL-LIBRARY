# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Segesta Library

Aplikasi web perpustakaan digital personal untuk membantu pembaca mandiri dan pelajar mencatat daftar bacaan, memantau status progres (belum dibaca, sedang dibaca, selesai), menandai buku favorit, melihat statistik kategori, serta mencari judul buku dari katalog Open Library tanpa memerlukan server backend khusus.

## Fitur

- **Dashboard (`/`)**: Ringkasan total buku, buku sedang dibaca, buku selesai, jumlah favorit, grafik donat distribusi kategori (*Chart.js*), serta daftar cepat buku sedang dibaca dan favorit.
- **Explore (`/explore`)**: Pencarian buku berdasarkan judul/penulis/catatan, filter berdasarkan kategori, status bacaan, dan favorit, serta pencarian katalog eksternal lewat **Open Library Search API** untuk disimpan langsung ke koleksi lokal.
- **Kelola Koleksi (`/manage`)**: Tambah buku baru, ubah/edit data buku, tandai favorit, hapus buku, dan kembalikan koleksi ke data awal (`Reset ke Data Awal`).
- **About (`/about`)**: Informasi singkat tentang aplikasi, cara kerja penyimpanan lokal, pencarian katalog, dan teknologi yang dipakai.

## Tech stack

- **React** & **Vite**
- **Tailwind CSS**
- **React Router DOM**
- **Chart.js** & **react-chartjs-2**
- **Lucide React**
- **Browser `localStorage`** & **Open Library Search API**

## Cara menjalankan

1. Clone repo.
2. Jalankan `npm install`.
3. Jalankan `npm run dev`.
4. Untuk cek production build, jalankan `npm run build` lalu `npm run preview`.

## Screenshot dan demo

![Tampilan utama aplikasi](https://i.pinimg.com/1200x/a2/ce/ee/a2ceeeda8b40af013c4498aa8d5f7961.jpg)
- [Demo online](https://digital-library-omega-eosin.vercel.app/)
- [Slide deck proyek](URL-ATAU-PATH-SLIDE)
- [Rekaman presentasi](URL-JAM)

## Dokumen

- [Rancangan proyek](https://github.com/ismlfrsy-max/DIGITAL-LIBRARY/blob/main/DESIGN.md)
- [Catatan penggunaan AI](https://github.com/ismlfrsy-max/DIGITAL-LIBRARY/blob/main/AI-LOG.md)

## Self-assessment

- [✅] Isi form dengan data valid. Item baru tampil dan dapat dibuka di halaman detail.
- [✅] Kirim input kosong atau tidak valid. Aplikasi menampilkan pesan dan tidak menyimpan perubahan.
- [✅] Edit dan hapus satu item. Periksa juga bahwa membatalkan konfirmasi hapus mempertahankan item.
- [✅] Coba search dan filter sendiri-sendiri dan bersama. Periksa pesan saat hasilnya kosong.
- [✅] Refresh setelah perubahan CRUD. Periksa daftar, kartu statistik, dan grafik.
- [✅] Uji API saat normal dan saat request gagal. Periksa pesan loading/error dan fungsi CRUD lokal.
- [✅] Buka langsung URL detail dan refresh pada URL produksi. Jika browser mendapat 404 dari server, cek konfigurasi fallback hosting ke `index.html` sesuai Bab 12.
- [✅] Buka rute yang tidak tersedia dan ID yang tidak ada. Pastikan pengguna bisa kembali.
- [✅] Coba layar ponsel dan desktop, periksa console, lalu jalankan `npm run build` dan `npm run preview`.
- [✅] Deploy ke Vercel atau Netlify dengan build command `npm run build` dan output `dist`. Buka URL produksi dari browser baru dan uji kembali alur utama.
- [✅] Pastikan repo GitHub berisi kode sumber versi demo dan dapat dibuka oleh mentor. Cantumkan URL demo di README.
- [ ] Siapkan slide deck proyek, rekam presentasi individu lewat Jam.dev, lalu pastikan mentor bisa membuka slide dan memutar rekamannya.
