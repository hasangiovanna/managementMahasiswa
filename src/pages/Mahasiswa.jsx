import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';
import { STORAGE_KEYS, getFromStorage, saveToStorage } from '../utils/storage';

const Mahasiswa = () => {
    const [mahasiswaList, setMahasiswaList] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [formData, setFormData] = useState({
        nim: '',
        nama: '',
        jurusan: '',
        angkatan: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        loadMahasiswa();
    }, []);

    const loadMahasiswa = () => {
        const data = getFromStorage(STORAGE_KEYS.MAHASISWA) || [];
        setMahasiswaList(data);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.nim.trim()) newErrors.nim = 'NIM harus diisi';
        if (!formData.nama.trim()) newErrors.nama = 'Nama harus diisi';
        if (!formData.jurusan.trim()) newErrors.jurusan = 'Jurusan harus diisi';
        if (!formData.angkatan.trim()) newErrors.angkatan = 'Angkatan harus diisi';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        if (editMode) {
            const updatedList = mahasiswaList.map(item =>
                item.id === currentId ? { ...formData, id: currentId } : item
            );
            saveToStorage(STORAGE_KEYS.MAHASISWA, updatedList);
            setMahasiswaList(updatedList);
        } else {
            const newMahasiswa = {
                ...formData,
                id: Date.now().toString()
            };
            const updatedList = [...mahasiswaList, newMahasiswa];
            saveToStorage(STORAGE_KEYS.MAHASISWA, updatedList);
            setMahasiswaList(updatedList);
        }

        resetForm();
    };

    const handleEdit = (item) => {
        setFormData({
            nim: item.nim,
            nama: item.nama,
            jurusan: item.jurusan,
            angkatan: item.angkatan
        });
        setCurrentId(item.id);
        setEditMode(true);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
            const updatedList = mahasiswaList.filter(item => item.id !== id);
            saveToStorage(STORAGE_KEYS.MAHASISWA, updatedList);
            setMahasiswaList(updatedList);
        }
    };

    const resetForm = () => {
        setFormData({ nim: '', nama: '', jurusan: '', angkatan: '' });
        setCurrentId(null);
        setEditMode(false);
        setShowModal(false);
        setErrors({});
    };

    const filteredMahasiswa = mahasiswaList.filter(item =>
        item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.nim.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.jurusan.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in max-w-7xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Data Mahasiswa</h1>
                    <p className="text-gray-600 mt-1">Kelola data mahasiswa dengan mudah</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn btn-primary"
                >
                    <Plus className="w-4 h-4" />
                    Tambah Mahasiswa
                </button>
            </div>

            {/* Search Bar & Stats */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari berdasarkan nama, NIM, atau jurusan..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        />
                    </div>
                    <div className="bg-accent/10 px-6 py-3 rounded-xl border border-accent/20">
                        <p className="text-sm text-gray-600 font-medium">Total Mahasiswa</p>
                        <p className="text-2xl font-bold text-gray-900">{mahasiswaList.length}</p>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">NIM</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Nama</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Jurusan</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Angkatan</th>
                                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredMahasiswa.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        {searchTerm ? 'Data tidak ditemukan' : 'Belum ada data mahasiswa'}
                                    </td>
                                </tr>
                            ) : (
                                filteredMahasiswa.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{item.nim}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{item.nama}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.jurusan}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.angkatan}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Hapus"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
                    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={resetForm} />
                    <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between p-6 border-b border-gray-100">
                            <h3 className="text-2xl font-bold text-gray-900">
                                {editMode ? 'Edit Mahasiswa' : 'Tambah Mahasiswa'}
                            </h3>
                            <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div>
                                <label htmlFor="nim" className="block text-sm font-semibold text-gray-900 mb-2">NIM *</label>
                                <input
                                    id="nim"
                                    type="text"
                                    name="nim"
                                    value={formData.nim}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${errors.nim ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                    placeholder="Contoh: M001"
                                />
                                {errors.nim && <p className="text-red-600 text-xs mt-1.5">{errors.nim}</p>}
                            </div>

                            <div>
                                <label htmlFor="nama" className="block text-sm font-semibold text-gray-900 mb-2">Nama Lengkap *</label>
                                <input
                                    id="nama"
                                    type="text"
                                    name="nama"
                                    value={formData.nama}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${errors.nama ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                    placeholder="Contoh: Ahmad Fauzi"
                                />
                                {errors.nama && <p className="text-red-600 text-xs mt-1.5">{errors.nama}</p>}
                            </div>

                            <div>
                                <label htmlFor="jurusan" className="block text-sm font-semibold text-gray-900 mb-2">Jurusan *</label>
                                <input
                                    id="jurusan"
                                    type="text"
                                    name="jurusan"
                                    value={formData.jurusan}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${errors.jurusan ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                    placeholder="Contoh: Teknik Informatika"
                                />
                                {errors.jurusan && <p className="text-red-600 text-xs mt-1.5">{errors.jurusan}</p>}
                            </div>

                            <div>
                                <label htmlFor="angkatan" className="block text-sm font-semibold text-gray-900 mb-2">Angkatan *</label>
                                <input
                                    id="angkatan"
                                    type="text"
                                    name="angkatan"
                                    value={formData.angkatan}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${errors.angkatan ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                    placeholder="Contoh: 2023"
                                />
                                {errors.angkatan && <p className="text-red-600 text-xs mt-1.5">{errors.angkatan}</p>}
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="submit" className="btn btn-primary flex-1">
                                    {editMode ? 'Update Data' : 'Simpan Data'}
                                </button>
                                <button type="button" onClick={resetForm} className="btn btn-secondary flex-1">
                                    Batal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Mahasiswa;
