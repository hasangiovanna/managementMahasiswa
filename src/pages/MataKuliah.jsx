import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';
import { STORAGE_KEYS, getFromStorage, saveToStorage } from '../utils/storage';

const MataKuliah = () => {
    const [matakuliahList, setMatakuliahList] = useState([]);
    const [dosenList, setDosenList] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [formData, setFormData] = useState({
        kodeMk: '',
        namaMk: '',
        sks: '',
        dosenPengampu: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        loadMatakuliah();
        loadDosen();
    }, []);

    const loadMatakuliah = () => {
        const data = getFromStorage(STORAGE_KEYS.MATAKULIAH) || [];
        setMatakuliahList(data);
    };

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
        if (!formData.kodeMk.trim()) newErrors.kodeMk = 'Kode MK harus diisi';
        if (!formData.namaMk.trim()) newErrors.namaMk = 'Nama MK harus diisi';
        if (!formData.sks.trim()) newErrors.sks = 'SKS harus diisi';
        if (!formData.dosenPengampu.trim()) newErrors.dosenPengampu = 'Dosen Pengampu harus dipilih';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        if (editMode) {
            const updatedList = matakuliahList.map(item =>
                item.id === currentId ? { ...formData, id: currentId } : item
            );
            saveToStorage(STORAGE_KEYS.MATAKULIAH, updatedList);
            setMatakuliahList(updatedList);
        } else {
            const newMatakuliah = {
                ...formData,
                id: Date.now().toString()
            };
            const updatedList = [...matakuliahList, newMatakuliah];
            saveToStorage(STORAGE_KEYS.MATAKULIAH, updatedList);
            setMatakuliahList(updatedList);
        }

        resetForm();
    };

    const handleEdit = (item) => {
        setFormData({
            kodeMk: item.kodeMk,
            namaMk: item.namaMk,
            sks: item.sks,
            dosenPengampu: item.dosenPengampu
        });
        setCurrentId(item.id);
        setEditMode(true);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
            const updatedList = matakuliahList.filter(item => item.id !== id);
            saveToStorage(STORAGE_KEYS.MATAKULIAH, updatedList);
            setMatakuliahList(updatedList);
        }
    };

    const resetForm = () => {
        setFormData({ kodeMk: '', namaMk: '', sks: '', dosenPengampu: '' });
        setCurrentId(null);
        setEditMode(false);
        setShowModal(false);
        setErrors({});
    };

    const filteredMatakuliah = matakuliahList.filter(item =>
        item.namaMk.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.kodeMk.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.dosenPengampu.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in max-w-7xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Data Mata Kuliah</h1>
                    <p className="text-gray-600 mt-1">Kelola data mata kuliah dengan mudah</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn btn-primary"
                >
                    <Plus className="w-4 h-4" />
                    Tambah Mata Kuliah
                </button>
            </div>

            {/* Search Bar & Stats */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari berdasarkan nama, kode MK, atau dosen..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        />
                    </div>
                    <div className="bg-accent/10 px-6 py-3 rounded-xl border border-accent/20">
                        <p className="text-sm text-gray-600 font-medium">Total Mata Kuliah</p>
                        <p className="text-2xl font-bold text-gray-900">{matakuliahList.length}</p>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Kode MK</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Nama Mata Kuliah</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">SKS</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Dosen Pengampu</th>
                                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredMatakuliah.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        {searchTerm ? 'Data tidak ditemukan' : 'Belum ada data mata kuliah'}
                                    </td>
                                </tr>
                            ) : (
                                filteredMatakuliah.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{item.kodeMk}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{item.namaMk}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.sks}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{item.dosenPengampu}</td>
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
                                {editMode ? 'Edit Mata Kuliah' : 'Tambah Mata Kuliah'}
                            </h3>
                            <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div>
                                <label htmlFor="kodeMk" className="block text-sm font-semibold text-gray-900 mb-2">Kode Mata Kuliah *</label>
                                <input
                                    id="kodeMk"
                                    type="text"
                                    name="kodeMk"
                                    value={formData.kodeMk}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${errors.kodeMk ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                    placeholder="Contoh: TI101"
                                />
                                {errors.kodeMk && <p className="text-red-600 text-xs mt-1.5">{errors.kodeMk}</p>}
                            </div>

                            <div>
                                <label htmlFor="namaMk" className="block text-sm font-semibold text-gray-900 mb-2">Nama Mata Kuliah *</label>
                                <input
                                    id="namaMk"
                                    type="text"
                                    name="namaMk"
                                    value={formData.namaMk}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${errors.namaMk ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                    placeholder="Contoh: Algoritma dan Pemrograman"
                                />
                                {errors.namaMk && <p className="text-red-600 text-xs mt-1.5">{errors.namaMk}</p>}
                            </div>

                            <div>
                                <label htmlFor="sks" className="block text-sm font-semibold text-gray-900 mb-2">SKS *</label>
                                <input
                                    id="sks"
                                    type="number"
                                    name="sks"
                                    value={formData.sks}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${errors.sks ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                    placeholder="Contoh: 3"
                                    min="1"
                                    max="6"
                                />
                                {errors.sks && <p className="text-red-600 text-xs mt-1.5">{errors.sks}</p>}
                            </div>

                            <div>
                                <label htmlFor="dosenPengampu" className="block text-sm font-semibold text-gray-900 mb-2">Dosen Pengampu *</label>
                                <select
                                    id="dosenPengampu"
                                    name="dosenPengampu"
                                    value={formData.dosenPengampu}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${errors.dosenPengampu ? 'border-red-500' : 'border-gray-200'
                                        }`}
                                >
                                    <option value="">Pilih Dosen</option>
                                    {dosenList.map((dosen) => (
                                        <option key={dosen.id} value={dosen.nama}>
                                            {dosen.nama}
                                        </option>
                                    ))}
                                </select>
                                {errors.dosenPengampu && <p className="text-red-600 text-xs mt-1.5">{errors.dosenPengampu}</p>}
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

export default MataKuliah;
