# DESIGN - Segesta Library

## Masalah dan pengguna
- Masalah yang ingin saya selesaikan: Mencatat daftar bacaan, memantau status progres (belum dibaca, sedang dibaca, selesai), menyimpan buku favorit, dan mencari referensi judul baru di satu tempat tanpa perlu menyiapkan database atau backend sendiri.
- Pengguna utama: Pelajar, santri, dan pembaca mandiri yang mengelola koleksi bacaan pribadi.
- Aksi utama pengguna: Melihat ringkasan statistik & grafik bacaan, mencari/memfilter buku, mencari buku lewat Open Library, serta menambah, mengubah, memfavoritkan, dan menghapus buku.

## Fitur
- Fitur wajib yang akan saya buat: Pencatatan koleksi buku (tambah, edit, hapus), pencarian & filter, statistik/ringkasan data, penyimpanan otomatis ke `localStorage`, serta halaman informasi (`About`).
- Fitur unik pilihan saya: Integrasi pencarian katalog eksternal **Open Library Search API** untuk menyimpan judul buku ke koleksi lokal, penanda favorit, serta grafik donat distribusi kategori menggunakan Chart.js.
- Tambahan jika semua fitur wajib sudah lolos uji: Tombol reset koleksi ke data awal (`initialBooks`) dan pemantauan cepat buku yang sedang dibaca maupun favorit di Dashboard.

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| / | Ringkasan kartu statistik, grafik donat kategori, serta daftar buku sedang dibaca dan favorit | Memantau progres bacaan dan berpindah ke halaman Explore atau Kelola |
| /explore | Pencarian & filter koleksi lokal serta panel pencarian Open Library API | Memfilter buku berdasarkan kata kunci/kategori/status/favorit dan menyimpan hasil API ke koleksi |
| /explore/:id | Detail buku (jika rute detail dipakai) atau kembali ke daftar koleksi | Melihat detail buku atau kembali ke halaman utama/explore |
| /manage | Form tambah/edit buku (`BookForm`) dan daftar kartu manajemen buku (`BookCard`) | Menambah buku baru, mengedit data buku, menandai favorit, menghapus buku, atau mereset data |
| /about | Informasi aplikasi, cara kerja penyimpanan lokal, pencarian katalog, dan tech stack | Membaca ringkasan aplikasi dan teknologi yang digunakan |
| * | Halaman tidak ditemukan / fallback rute | Kembali ke halaman utama (`/`), Explore, atau Kelola |

Alur utama: Buka aplikasi (`/`) -> ke halaman Kelola (`/manage`) -> tambah/edit buku -> cek perubahan di Explore (`/explore`) & Dashboard (`/`) -> refresh halaman -> pastikan data tetap tersimpan.

## Sketsa tampilan
- Desktop: `Navbar` di bagian atas dengan tautan `Dashboard`, `Explore`, `Kelola`, dan `About`; konten utama di tengah (maks. lebar `6xl`) dengan susunan grid kartu statistik, grafik, form, dan daftar buku.
- Mobile: Navigasi menyesuaikan layar sempit, kartu statistik dan daftar buku bertumpuk vertikal ke bawah, serta form input dan tombol tersusun rapi agar mudah ditekan di layar ponsel.
- Gaya: Tema gelap bernuansa ungu/gelap (`#09080f` dan `#f5f3ff`) dengan gaya *Tailwind CSS*, ikon *Lucide React*, dan grafik *Chart.js*.
- Kondisi UI: Menampilkan pesan/tampilan saat daftar atau hasil filter kosong, validasi saat input form tidak lengkap/tidak valid, status *loading* atau pesan *error* saat mengambil data dari Open Library API, serta konfirmasi saat menghapus item.

## Model data
- Nama entitas utama: `Book` (Buku)
- Field dan tipe data: `id` (`string`), `judul` (`string`), `penulis` (`string`), `kategori` (`string`), `status` (`"Belum Dibaca" | "Sedang Dibaca" | "Selesai"`), `favorit` (`boolean`), `catatan` (`string`).
- Contoh satu item:
  ```json
  {
    "id": "bk-1700000000000",
    "judul": "Bumi Manusia",
    "penulis": "Pramoedya Ananta Toer",
    "kategori": "Sastra",
    "status": "Sedang Dibaca",
    "favorit": true,
    "catatan": "Bacaan sastra klasik favorit"
  }
  ```
- Sumber data awal: `initialBooks` (`src/data/initialBooks.js`)
- Key localStorage: `segesta_library_books_v1`
- API baca-saja dan lokasi tampilannya: Open Library Search API (`openlibrary.org/search.json`), ditampilkan dan disimpan lewat halaman `ExplorePage` (`/explore`).

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| `Navbar` | Menampilkan navigasi antar rute aplikasi | - |
| `StatCard` | Menampilkan satu kartu ringkasan statistik | `label`, `value`, `icon` (sesuai prop komponen) |
| `SearchBar` | Menerima input pencarian teks | `value`, `onChange`, `placeholder` |
| `BookCard` | Menampilkan informasi satu buku dan aksi terkait | `book`, `onToggleFavorite`, `onEdit`, `onDelete`, `onSave` |
| `BookForm` | Menerima input form tambah/edit buku dan memvalidasi isian | `initialData`, `onSubmit`, `onCancel` |

- Pemilik state daftar: State utama `books` berada di `App.jsx`.
- Setelah form disimpan: State `books` diperbarui di `App.jsx` (tambah item baru atau perbarui item yang diedit) dan otomatis tersimpan ke `localStorage`.
- Hook yang dipakai: `useLocalStorage` (dan hook standar React seperti `useState` / `useEffect`).
- Angka ringkasan dan grafik dihitung dari: Array `books` yang sedang aktif di state (total buku, jumlah per status bacaan, jumlah favorit, dan distribusi per kategori).

## Kriteria selesai
- [ ] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [ ] Perubahan tetap ada setelah refresh.
- [ ] Search, filter, detail, statistik, dan fitur unik berfungsi.
- [ ] Loading/error API, input invalid, dan rute tidak valid bisa didemokan.
- [ ] Tampilan ponsel dan desktop sudah diuji.