# 📖 Panduan Pengguna - Management Mahasiswa

Panduan lengkap untuk menggunakan aplikasi Management Mahasiswa.

## 🔐 Login

1. Buka aplikasi di browser `http://localhost:3000`
2. Anda akan diarahkan ke halaman login
3. Masukkan kredensial admin:
   - **Username:** admin
   - **Password:** admin123
4. Klik tombol "Login"
5. Jika berhasil, Anda akan diarahkan ke Dashboard Admin

## 🏠 Dashboard

Setelah login, Anda akan melihat:
- **Welcome Banner** dengan greeting message
- **Statistik Cards** menampilkan:
  - Total Mahasiswa
  - Total Dosen
  - Total Mata Kuliah
- **Informasi Sistem** dengan status aplikasi
- **Panduan Cepat** untuk membantu navigasi

### Navigasi Sidebar

Sidebar di sebelah kiri berisi menu:
- **Dashboard** - Halaman utama dengan statistik
- **Mahasiswa** - Kelola data mahasiswa
- **Dosen** - Kelola data dosen
- **Mata Kuliah** - Kelola data mata kuliah
- **Logout** - Keluar dari aplikasi

## 👨‍🎓 Mengelola Data Mahasiswa

### Melihat Daftar Mahasiswa

1. Klik menu "Mahasiswa" di sidebar
2. Anda akan melihat tabel berisi:
   - NIM (Nomor Induk Mahasiswa)
   - Nama
   - Jurusan
   - Angkatan
   - Aksi (Edit/Hapus)

### Mencari Mahasiswa

1. Gunakan kolom pencarian di atas tabel
2. Ketik nama, NIM, atau jurusan
3. Tabel akan otomatis filter hasil

### Menambah Mahasiswa Baru

1. Klik tombol "Tambah Mahasiswa" (warna biru)
2. Modal form akan muncul
3. Isi semua field yang required (*):
   - **NIM**: Contoh "M003"
   - **Nama Lengkap**: Contoh "Budi Hartono"
   - **Jurusan**: Contoh "Teknik Informatika"
   - **Angkatan**: Contoh "2023"
4. Klik tombol "Simpan"
5. Data akan tersimpan dan muncul di tabel

### Mengedit Data Mahasiswa

1. Klik icon pensil (Edit) pada baris mahasiswa yang ingin diedit
2. Modal form akan muncul dengan data yang sudah terisi
3. Ubah data yang diinginkan
4. Klik tombol "Update"
5. Data akan terupdate di tabel

### Menghapus Data Mahasiswa

1. Klik icon tempat sampah (Hapus) pada baris mahasiswa
2. Konfirmasi dialog akan muncul
3. Klik "OK" untuk menghapus atau "Cancel" untuk batal
4. Data akan terhapus dari tabel

## 👨‍🏫 Mengelola Data Dosen

Cara mengelola data dosen sama seperti mahasiswa:

### Menambah Dosen

1. Klik menu "Dosen" di sidebar
2. Klik "Tambah Dosen"
3. Isi form:
   - **NIDN**: Contoh "D003"
   - **Nama Lengkap**: Contoh "Dr. Susi Handayani, M.T"
   - **Fakultas**: Contoh "Fakultas Teknik"
4. Klik "Simpan"

### Mencari, Edit, dan Hapus

Gunakan cara yang sama seperti pada data mahasiswa.

## 📚 Mengelola Data Mata Kuliah

### Menambah Mata Kuliah

1. Klik menu "Mata Kuliah" di sidebar
2. Klik "Tambah Mata Kuliah"
3. Isi form:
   - **Kode Mata Kuliah**: Contoh "TI103"
   - **Nama Mata Kuliah**: Contoh "Basis Data"
   - **SKS**: Pilih angka 1-6 (Contoh: 3)
   - **Dosen Pengampu**: Pilih dari dropdown dosen yang tersedia
4. Klik "Simpan"

**Catatan:** Dropdown Dosen Pengampu akan menampilkan dosen dari data yang sudah ada. Pastikan sudah menambahkan data dosen terlebih dahulu.

### Edit dan Hapus

Gunakan cara yang sama seperti pada data mahasiswa.

## 🔍 Fitur Pencarian

Setiap halaman (Mahasiswa, Dosen, Mata Kuliah) memiliki:
- **Search Bar** untuk filter data
- Pencarian dilakukan secara **real-time**
- Tekan "X" di search bar untuk clear pencarian

## 💡 Tips & Trik

### Keyboard Shortcuts
- **Tab**: Navigasi antar input field
- **Enter**: Submit form
- **Esc**: Tutup modal (jika klik overlay)

### Best Practices
1. **Selalu isi semua field required** untuk menghindari error
2. **Gunakan format konsisten** untuk NIM, NIDN, dll
3. **Backup data** dengan export browser Local Storage
4. **Refresh halaman** jika mengalami masalah loading

### Validasi Input

Aplikasi akan menampilkan error message jika:
- Field required kosong
- Format input tidak sesuai
- Data duplikat (jika ada)

Error akan muncul di bawah field yang bermasalah dengan warna merah.

## ⚠️ Troubleshooting

### Data Hilang Setelah Refresh

Data tersimpan di **Local Storage browser**. Data akan hilang jika:
- Clear browser cache/cookies
- Private/Incognito mode ditutup
- Local Storage manually dihapus

**Solusi:** Jangan clear browser cache atau gunakan backend untuk persistent storage.

### Modal Tidak Menutup

- Klik area gelap di luar modal
- Klik tombol "X" di pojok kanan atas modal
- Klik tombol "Batal"

### Sidebar Tidak Muncul (Mobile)

- Klik icon hamburger (☰) di pojok kiri atas
- Sidebar akan slide dari kiri
- Klik overlay untuk menutup

### Data Tidak Tersimpan

1. Check console browser (F12) untuk error
2. Pastikan Local Storage tidak penuh
3. Refresh halaman dan coba lagi

## 🚪 Logout

1. Klik menu "Logout" di sidebar bawah
2. Anda akan otomatis diarahkan ke halaman login
3. Session akan dihapus dari Local Storage

## 📱 Responsive Design

Aplikasi dapat diakses dari:
- **Desktop** - Full layout dengan sidebar
- **Tablet** - Collapsible sidebar
- **Mobile** - Hamburger menu

## 🔒 Keamanan

- Hanya admin yang bisa login
- Protected routes mencegah akses tanpa login
- Session timeout otomatis saat browser ditutup (jika clear session)

## 🆘 Butuh Bantuan?

Jika mengalami masalah:
1. Periksa dokumentasi README.md
2. Check INSTALLATION.md untuk setup
3. Check DATA_STRUCTURE.md untuk struktur data
4. Hubungi administrator sistem

---

**Selamat menggunakan aplikasi Management Mahasiswa! 🎉**
