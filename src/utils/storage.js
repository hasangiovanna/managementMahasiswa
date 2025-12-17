// Local Storage Keys
export const STORAGE_KEYS = {
    AUTH: 'auth_user',
    MAHASISWA: 'mahasiswa_data',
    DOSEN: 'dosen_data',
    MATAKULIAH: 'matakuliah_data',
};

// Get data from localStorage
export const getFromStorage = (key) => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
};

// Save data to localStorage
export const saveToStorage = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
};

// Remove data from localStorage
export const removeFromStorage = (key) => {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Error removing from localStorage:', error);
        return false;
    }
};

// Initialize default data if not exists
export const initializeStorage = () => {
    if (!getFromStorage(STORAGE_KEYS.MAHASISWA)) {
        saveToStorage(STORAGE_KEYS.MAHASISWA, [
            {
                id: '1',
                nim: 'M001',
                nama: 'Ahmad Fauzi',
                jurusan: 'Teknik Informatika',
                angkatan: '2022'
            },
            {
                id: '2',
                nim: 'M002',
                nama: 'Siti Nurhaliza',
                jurusan: 'Sistem Informasi',
                angkatan: '2023'
            }
        ]);
    }

    if (!getFromStorage(STORAGE_KEYS.DOSEN)) {
        saveToStorage(STORAGE_KEYS.DOSEN, [
            {
                id: '1',
                nidn: 'D001',
                nama: 'Dr. Budi Santoso, M.Kom',
                fakultas: 'Fakultas Teknik'
            },
            {
                id: '2',
                nidn: 'D002',
                nama: 'Dr. Ani Wijaya, M.T',
                fakultas: 'Fakultas Teknik'
            }
        ]);
    }

    if (!getFromStorage(STORAGE_KEYS.MATAKULIAH)) {
        saveToStorage(STORAGE_KEYS.MATAKULIAH, [
            {
                id: '1',
                kodeMk: 'TI101',
                namaMk: 'Algoritma dan Pemrograman',
                sks: '3',
                dosenPengampu: 'Dr. Budi Santoso, M.Kom'
            },
            {
                id: '2',
                kodeMk: 'TI102',
                namaMk: 'Struktur Data',
                sks: '3',
                dosenPengampu: 'Dr. Ani Wijaya, M.T'
            }
        ]);
    }
};
