# 🎓 Management Mahasiswa

Aplikasi **Management Mahasiswa** adalah sistem manajemen akademik modern berbasis web yang dibangun menggunakan **Vite + React** dengan pendekatan **clean UI** dan **modern design**. Aplikasi ini menyediakan fitur lengkap untuk mengelola data mahasiswa, dosen, dan mata kuliah dengan sistem autentikasi admin.

## ✨ Fitur Utama

### 🔐 Autentikasi
- Login admin dengan username dan password
- Protected routes untuk keamanan
- Session management menggunakan Local Storage
- Logout yang menghapus sesi login

### 📊 Dashboard Admin
- Statistik total data (Mahasiswa, Dosen, Mata Kuliah)
- Sidebar navigasi responsif
- Informasi sistem dan panduan cepat
- UI modern dengan animasi smooth

### 👨‍🎓 CRUD Mahasiswa
- Tambah, edit, dan hapus data mahasiswa
- Field: NIM, Nama, Jurusan, Angkatan
- Pencarian data mahasiswa
- Validasi input

### 👨‍🏫 CRUD Dosen
- Tambah, edit, dan hapus data dosen
- Field: NIDN, Nama, Fakultas
- Pencarian data dosen
- Validasi input

### 📚 CRUD Mata Kuliah
- Tambah, edit, dan hapus data mata kuliah
- Field: Kode MK, Nama MK, SKS, Dosen Pengampu
- Dropdown dosen pengampu dari data dosen
- Pencarian data mata kuliah
- Validasi input

## 🛠️ Teknologi yang Digunakan

- **Vite** - Build tool modern dan super cepat
- **React 18** - Library UI dengan Functional Components
- **React Hooks** - useState, useEffect, useContext
- **React Router DOM v6** - Routing dan navigasi
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library modern
- **Local Storage** - Penyimpanan data di browser
- **Google Fonts (Inter)** - Typography modern

## 📦 Struktur Project

```
management-mahasiswa/
├── public/
├── src/
│   ├── components/
│   │   ├── DashboardLayout.jsx    # Layout dengan sidebar
│   │   └── ProtectedRoute.jsx     # Route guard
│   ├── context/
│   │   └── AuthContext.jsx        # Authentication context
│   ├── pages/
│   │   ├── Login.jsx              # Halaman login
│   │   ├── Dashboard.jsx          # Dashboard utama
│   │   ├── Mahasiswa.jsx          # CRUD Mahasiswa
│   │   ├── Dosen.jsx              # CRUD Dosen
│   │   └── MataKuliah.jsx         # CRUD Mata Kuliah
│   ├── utils/
│   │   └── storage.js             # Helper Local Storage
│   ├── index.css                  # Global styles
│   ├── main.jsx                   # Entry point
│   └── App.jsx                    # Main app component
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Cara Menjalankan Aplikasi

### 1. Install Dependencies

**Pastikan Node.js dan npm sudah terinstall di sistem Anda.**

```bash
npm install
```

### 2. Jalankan Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

### 3. Build untuk Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

## 🔑 Login Credentials

Gunakan kredensial berikut untuk login:

- **Username:** `admin`
- **Password:** `admin123`

## 💾 Penyimpanan Data

Aplikasi ini menggunakan **Local Storage** untuk menyimpan semua data:
- Data autentikasi admin
- Data mahasiswa
- Data dosen
- Data mata kuliah

**Catatan:** Data akan tersimpan di browser dan tidak akan hilang meskipun aplikasi ditutup, namun akan hilang jika Local Storage dibersihkan.

## 🎨 Fitur UI/UX

### Design System
- Color palette modern dengan primary blue
- Custom animations (fade-in, slide-in)
- Responsive design (mobile, tablet, desktop)
- Typography dengan Inter font

### Components
- Button variants (primary, secondary, danger, icon)
- Input fields dengan validasi visual
- Cards dengan hover effects
- Tables responsif
- Modal dengan backdrop blur
- Sidebar dengan collapsible menu

### Interaksi
- Smooth transitions
- Hover effects
- Loading states
- Error handling
- Confirmation dialogs
- Toast notifications (via browser alerts)

## 📱 Responsive Design

Aplikasi fully responsive untuk berbagai ukuran layar:
- **Mobile** (< 768px): Sidebar collapsible, stack layout
- **Tablet** (768px - 1024px): Hybrid layout
- **Desktop** (> 1024px): Full sidebar, grid layout

## 🔒 Keamanan

- Protected routes menggunakan React Router
- Session validation
- Auto-redirect jika tidak terautentikasi
- Logout functionality yang aman

## 📝 Pengembangan Lebih Lanjut

Aplikasi ini dibangun sebagai **MVP (Minimum Viable Product)** yang mudah dikembangkan dengan:

### Fitur yang Bisa Ditambahkan:
1. **Backend Integration** - Connect ke REST API atau GraphQL
2. **Database** - PostgreSQL, MySQL, MongoDB
3. **Advanced Search** - Filter berdasarkan berbagai kriteria
4. **Export/Import** - Export ke Excel/PDF, Import dari CSV
5. **User Roles** - Admin, Dosen, Mahasiswa dengan hak akses berbeda
6. **Email Notifications** - Notifikasi via email
7. **Reports** - Generate laporan akademik
8. **Dashboard Charts** - Grafik statistik dengan Chart.js
9. **Profile Management** - Edit profile user
10. **Jadwal Kuliah** - Manajemen jadwal perkuliahan

### Technology Upgrades:
- TypeScript untuk type safety
- React Query untuk data fetching
- Zustand/Redux untuk state management
- React Hook Form untuk form handling
- Zod untuk validation schema
- Framer Motion untuk advanced animations

## 🐛 Troubleshooting

### Port sudah digunakan
```bash
# Ubah port di vite.config.js atau kill process
lsof -ti:3000 | xargs kill -9
```

### Dependencies error
```bash
# Hapus node_modules dan install ulang
rm -rf node_modules package-lock.json
npm install
```

### Build error
```bash
# Clear cache
npm cache clean --force
```

## 📄 License

MIT License - Feel free to use this project for learning purposes.

## 👨‍💻 Author

Developed with ❤️ using Vite + React + Tailwind CSS

---

**Happy Coding! 🚀**
