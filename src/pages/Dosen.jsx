import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';
import { STORAGE_KEYS, getFromStorage, saveToStorage } from '../utils/storage';

const Dosen = () => {
    const [dosenList, setDosenList] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [formData, setFormData] = useState({
        nidn: '',
        nama: '',
        fakultas: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        loadDosen();
    }, []);

    const loadDosen = () => {
        const data = getFromStorage(STORAGE_KEYS.DOSEN) || [];
        setDosenList(data);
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
        if (!formData.nidn.trim()) newErrors.nidn = 'NIDN harus diisi';
        if (!formData.nama.trim()) newErrors.nama = 'Nama harus diisi';
        if (!formData.fakultas.trim()) newErrors.fakultas = 'Fakultas harus diisi';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        if (editMode) {
            const updatedList = dosenList.map(item =>
                item.id === currentId ? { ...formData, id: currentId } : item
            );
            saveToStorage(STORAGE_KEYS.DOSEN, updatedList);
            setDosenList(updatedList);
        } else {
            const newDosen = {
                ...formData,
                id: Date.now().toString()
            };
            const updatedList = [...dosenList, newDosen];
            saveToStorage(STORAGE_KEYS.DOSEN, updatedList);
            setDosenList(updatedList);
        }

        resetForm();
    };

    const handleEdit = (item) => {
        setFormData({
            nidn: item.nidn,
            nama: item.nama,
            fakultas: item.fakultas
        });
        setCurrentId(item.id);
        setEditMode(true);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
            const updatedList = dosenList.filter(item => item.id !== id);
            saveToStorage(STORAGE_KEYS.DOSEN, updatedList);
            setDosenList(updatedList);
        }
    };

    const resetForm = () => {
        setFormData({ nidn: '', nama: '', fakultas: '' });
        setCurrentId(null);
        setEditMode(false);
        setShowModal(false);
        setErrors({});
    };

    const filteredDosen = dosenList.filter(item =>
        item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.nidn.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.fakultas.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in max-w-7xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Data Dosen</h1>
                    <p className="text-gray-600 mt-1">Kelola data dosen dengan mudah</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn btn-primary"
                >
                    <Plus className="w-4 h-4" />
                    Tambah Dosen
                </button>
            </div>

            {/* Search Bar & Stats */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari berdasarkan nama, NIDN, atau fakultas..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        />
                    </div>
                    <div className="bg-accent/10 px-6 py-3 rounded-xl border border-accent/20">
                        <p className="text-sm text-gray-600 font-medium">Total Dosen</p>
                        <p className="text-2xl font-bold text-gray-900">{dosenList.length}</p>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">NIDN</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Nama</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Fakultas</th>
                                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredDosen.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                                        {searchTerm ? 'Data tidak ditemukan' : 'Belum ada data dosen'}
                                    </td>
                                </tr>
                            ) : (
                                filteredDosen.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{item.nidn}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{item.nama}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.fakultas}</td>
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
                                {editMode ? 'Edit Dosen' : 'Tambah Dosen'}
                            </h3>
                            <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div>
                                <label htmlFor="nidn" className="block text-sm font-semibold text-gray-900 mb-2">NIDN *</label>
                                <input
                                    id="nidn"
                                    type="text"
                                    name="nidn"
                                    value={formData.nidn}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${errors.nidn ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                    placeholder="Contoh: D001"
                                />
                                {errors.nidn && <p className="text-red-600 text-xs mt-1.5">{errors.nidn}</p>}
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
                                    placeholder="Contoh: Dr. Budi Santoso, M.Kom"
                                />
                                {errors.nama && <p className="text-red-600 text-xs mt-1.5">{errors.nama}</p>}
                            </div>

                            <div>
                                <label htmlFor="fakultas" className="block text-sm font-semibold text-gray-900 mb-2">Fakultas *</label>
                                <input
                                    id="fakultas"
                                    type="text"
                                    name="fakultas"
                                    value={formData.fakultas}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${errors.fakultas ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                    placeholder="Contoh: Fakultas Teknik"
                                />
                                {errors.fakultas && <p className="text-red-600 text-xs mt-1.5">{errors.fakultas}</p>}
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

export default Dosen;
