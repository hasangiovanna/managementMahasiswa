import React, { useState, useEffect } from 'react';
import { Users, GraduationCap, BookOpen, TrendingUp, TrendingDown, Calendar, Plus } from 'lucide-react';
import { STORAGE_KEYS, getFromStorage } from '../utils/storage';

const Dashboard = () => {
    const [stats, setStats] = useState({
        mahasiswa: 0,
        dosen: 0,
        matakuliah: 0
    });

    useEffect(() => {
        const mahasiswaData = getFromStorage(STORAGE_KEYS.MAHASISWA) || [];
        const dosenData = getFromStorage(STORAGE_KEYS.DOSEN) || [];
        const matakuliahData = getFromStorage(STORAGE_KEYS.MATAKULIAH) || [];

        setStats({
            mahasiswa: mahasiswaData.length,
            dosen: dosenData.length,
            matakuliah: matakuliahData.length
        });
    }, []);

    const getCurrentMonth = () => {
        return new Date().toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });
    };

    const statCards = [
        {
            title: 'Total Mahasiswa',
            value: stats.mahasiswa,
            change: '+5.2%',
            isPositive: true,
            icon: Users,
            iconBg: 'bg-accent',
            iconColor: 'text-gray-900'
        },
        {
            title: 'Total Dosen',
            value: stats.dosen,
            change: '+2.1%',
            isPositive: true,
            icon: GraduationCap,
            iconBg: 'bg-accent',
            iconColor: 'text-gray-900'
        },
        {
            title: 'Total Mata Kuliah',
            value: stats.matakuliah,
            change: '0%',
            isPositive: null,
            icon: BookOpen,
            iconBg: 'bg-accent',
            iconColor: 'text-gray-900'
        }
    ];

    return (
        <div className="space-y-6 animate-fade-in max-w-7xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-1">Welcome back, Admin</h1>
                    <p className="text-gray-600">Here is what's happening on campus today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all">
                        <Calendar className="w-4 h-4" />
                        {getCurrentMonth()}
                    </button>
                    <button className="btn btn-primary">
                        <Plus className="w-4 h-4" />
                        New Report
                    </button>
                </div>
            </div>

            {/* Hero Banner */}
            <div className="relative bg-gradient-to-br from-gray-700 via-gray-800 to-primary-900 rounded-3xl p-8 sm:p-12 overflow-hidden shadow-xl">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600 opacity-20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                    <div className="inline-block mb-4">
                        <span className="px-3 py-1.5 bg-accent text-gray-900 text-xs font-bold rounded-full">
                            Live Update
                        </span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                        Academic Overview
                    </h2>
                    <p className="text-gray-300 max-w-lg">
                        Real-time insights into your institution's academic performance and metrics
                    </p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {statCards.map((card, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className={`${card.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm`}>
                                <card.icon className={`w-7 h-7 ${card.iconColor}`} />
                            </div>
                            {card.isPositive !== null && (
                                <div className={`flex items-center gap-1 text-xs font-semibold ${card.isPositive ? 'text-green-600' : 'text-gray-500'
                                    }`}>
                                    {card.isPositive ? (
                                        <TrendingUp className="w-3.5 h-3.5" />
                                    ) : (
                                        <span className="text-gray-400">—</span>
                                    )}
                                    {card.change}
                                </div>
                            )}
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 font-medium mb-1">{card.title}</p>
                            <p className="text-4xl font-bold text-gray-900">{card.value.toLocaleString()}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
                    <button className="text-sm font-semibold text-primary-700 hover:text-primary-800">
                        View All
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    User / Action
                                </th>
                                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    Role
                                </th>
                                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    Status
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                            <Users className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900">Budi Santoso</p>
                                            <p className="text-xs text-gray-500">Added new student record</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                                        Mahasiswa
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    Oct 24, 2023 at 10:00 AM
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-600">
                                        <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                                        Completed
                                    </span>
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                            <GraduationCap className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900">Dr. Siti Aminah</p>
                                            <p className="text-xs text-gray-500">Updated course syllabus</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-full">
                                        Dosen
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    Oct 23, 2023 at 02:30 PM
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-600">
                                        <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                                        Completed
                                    </span>
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                                            <BookOpen className="w-5 h-5 text-primary-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900">Algoritma & Pemrograman</p>
                                            <p className="text-xs text-gray-500">New course created</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">
                                        Mata Kuliah
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    Oct 22, 2023 at 09:15 AM
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-600">
                                        <span className="w-2 h-2 bg-yellow-600 rounded-full"></span>
                                        Pending
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
