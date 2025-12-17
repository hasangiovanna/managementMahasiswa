# 📊 Dokumentasi Struktur Data

Dokumentasi ini menjelaskan struktur data yang digunakan dalam aplikasi Management Mahasiswa.

## Local Storage Keys

```javascript
const STORAGE_KEYS = {
  AUTH: 'auth_user',           // Data autentikasi user
  MAHASISWA: 'mahasiswa_data', // Data mahasiswa
  DOSEN: 'dosen_data',         // Data dosen
  MATAKULIAH: 'matakuliah_data' // Data mata kuliah
};
```

## Data Models

### 1. User Authentication

```typescript
interface AuthUser {
  username: string;      // Username admin
  role: string;          // Role user (admin)
  loginTime: string;     // ISO timestamp login
}
```

**Contoh:**
```json
{
  "username": "admin",
  "role": "admin",
  "loginTime": "2024-12-17T20:30:00.000Z"
}
```

### 2. Mahasiswa

```typescript
interface Mahasiswa {
  id: string;           // Unique identifier (timestamp)
  nim: string;          // Nomor Induk Mahasiswa
  nama: string;         // Nama lengkap mahasiswa
  jurusan: string;      // Nama jurusan
  angkatan: string;     // Tahun angkatan
}
```

**Contoh:**
```json
{
  "id": "1702826400000",
  "nim": "M001",
  "nama": "Ahmad Fauzi",
  "jurusan": "Teknik Informatika",
  "angkatan": "2022"
}
```

### 3. Dosen

```typescript
interface Dosen {
  id: string;           // Unique identifier (timestamp)
  nidn: string;         // Nomor Induk Dosen Nasional
  nama: string;         // Nama lengkap dosen
  fakultas: string;     // Nama fakultas
}
```

**Contoh:**
```json
{
  "id": "1702826500000",
  "nidn": "D001",
  "nama": "Dr. Budi Santoso, M.Kom",
  "fakultas": "Fakultas Teknik"
}
```

### 4. Mata Kuliah

```typescript
interface MataKuliah {
  id: string;           // Unique identifier (timestamp)
  kodeMk: string;       // Kode mata kuliah
  namaMk: string;       // Nama mata kuliah
  sks: string;          // Jumlah SKS
  dosenPengampu: string; // Nama dosen pengampu
}
```

**Contoh:**
```json
{
  "id": "1702826600000",
  "kodeMk": "TI101",
  "namaMk": "Algoritma dan Pemrograman",
  "sks": "3",
  "dosenPengampu": "Dr. Budi Santoso, M.Kom"
}
```

## API Functions (Local Storage)

### Storage Utilities

```javascript
// Mendapatkan data dari localStorage
getFromStorage(key: string): any | null

// Menyimpan data ke localStorage
saveToStorage(key: string, data: any): boolean

// Menghapus data dari localStorage
removeFromStorage(key: string): boolean

// Inisialisasi storage dengan data default
initializeStorage(): void
```

### Contoh Penggunaan

```javascript
import { STORAGE_KEYS, getFromStorage, saveToStorage } from './utils/storage';

// Get all mahasiswa
const mahasiswaList = getFromStorage(STORAGE_KEYS.MAHASISWA) || [];

// Add new mahasiswa
const newMahasiswa = {
  id: Date.now().toString(),
  nim: 'M003',
  nama: 'Budi Hartono',
  jurusan: 'Sistem Informasi',
  angkatan: '2023'
};
const updatedList = [...mahasiswaList, newMahasiswa];
saveToStorage(STORAGE_KEYS.MAHASISWA, updatedList);

// Update mahasiswa
const updatedMahasiswa = mahasiswaList.map(m => 
  m.id === '1702826400000' 
    ? { ...m, nama: 'Ahmad Fauzi Updated' } 
    : m
);
saveToStorage(STORAGE_KEYS.MAHASISWA, updatedMahasiswa);

// Delete mahasiswa
const filteredList = mahasiswaList.filter(m => m.id !== '1702826400000');
saveToStorage(STORAGE_KEYS.MAHASISWA, filteredList);
```

## Context API

### Auth Context

```javascript
// Hook untuk menggunakan auth context
const { user, login, logout, loading, isAuthenticated } = useAuth();

// Login
const result = login('admin', 'admin123');
if (result.success) {
  // Login berhasil
}

// Logout
logout();

// Check authentication
if (isAuthenticated) {
  // User sudah login
}
```

## Routes Structure

```
/                           → Redirect to /login
/login                      → Login page (public)
/dashboard                  → Dashboard page (protected)
/dashboard/mahasiswa        → Mahasiswa CRUD (protected)
/dashboard/dosen            → Dosen CRUD (protected)
/dashboard/matakuliah       → Mata Kuliah CRUD (protected)
```

## Form Validation Rules

### Mahasiswa Form
- **NIM**: Required, non-empty string
- **Nama**: Required, non-empty string
- **Jurusan**: Required, non-empty string
- **Angkatan**: Required, non-empty string

### Dosen Form
- **NIDN**: Required, non-empty string
- **Nama**: Required, non-empty string
- **Fakultas**: Required, non-empty string

### Mata Kuliah Form
- **Kode MK**: Required, non-empty string
- **Nama MK**: Required, non-empty string
- **SKS**: Required, number between 1-6
- **Dosen Pengampu**: Required, must select from existing dosen

## Sample Data

Aplikasi menyediakan sample data default saat pertama kali dijalankan:

**Mahasiswa:** 2 entries
**Dosen:** 2 entries
**Mata Kuliah:** 2 entries

## Extending to Backend API

Jika ingin menghubungkan ke backend API, ganti fungsi di `storage.js` dengan API calls:

```javascript
// Example with fetch API
export const getMahasiswa = async () => {
  const response = await fetch('http://localhost:5000/api/mahasiswa');
  return await response.json();
};

export const addMahasiswa = async (data) => {
  const response = await fetch('http://localhost:5000/api/mahasiswa', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return await response.json();
};

// Atau menggunakan axios
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const mahasiswaAPI = {
  getAll: () => axios.get(`${API_URL}/mahasiswa`),
  create: (data) => axios.post(`${API_URL}/mahasiswa`, data),
  update: (id, data) => axios.put(`${API_URL}/mahasiswa/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/mahasiswa/${id}`)
};
```

## State Management Flow

```
User Action
    ↓
Component Handler (handleSubmit, handleEdit, handleDelete)
    ↓
Update Local State (useState)
    ↓
Update Local Storage (saveToStorage)
    ↓
Re-render Component with New Data
```

## Performance Considerations

- Local Storage memiliki limit ~5-10MB per domain
- Data disimpan sebagai string (JSON.stringify/parse)
- Synchronous operations (blocking)
- Clear data jika aplikasi menjadi lambat
- Untuk production, gunakan backend database

---

**Dokumentasi ini akan membantu dalam pengembangan dan scaling aplikasi! 📚**
