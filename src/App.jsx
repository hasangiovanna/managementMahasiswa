import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { initializeStorage } from './utils/storage';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Mahasiswa from './pages/Mahasiswa';
import Dosen from './pages/Dosen';
import MataKuliah from './pages/MataKuliah';

function App() {
    useEffect(() => {
        // Initialize storage with sample data on first load
        initializeStorage();
    }, []);

    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />

                    {/* Protected Routes */}
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <DashboardLayout>
                                    <Dashboard />
                                </DashboardLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/dashboard/mahasiswa"
                        element={
                            <ProtectedRoute>
                                <DashboardLayout>
                                    <Mahasiswa />
                                </DashboardLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/dashboard/dosen"
                        element={
                            <ProtectedRoute>
                                <DashboardLayout>
                                    <Dosen />
                                </DashboardLayout>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/dashboard/matakuliah"
                        element={
                            <ProtectedRoute>
                                <DashboardLayout>
                                    <MataKuliah />
                                </DashboardLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* Default redirect */}
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
