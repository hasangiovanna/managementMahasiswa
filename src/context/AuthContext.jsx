import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORAGE_KEYS, getFromStorage, saveToStorage, removeFromStorage } from '../utils/storage';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is logged in
        const storedUser = getFromStorage(STORAGE_KEYS.AUTH);
        if (storedUser) {
            setUser(storedUser);
        }
        setLoading(false);
    }, []);

    const login = (username, password) => {
        // Simple authentication check
        if (username === 'admin' && password === 'admin123') {
            const userData = {
                username: 'admin',
                role: 'admin',
                loginTime: new Date().toISOString()
            };
            setUser(userData);
            saveToStorage(STORAGE_KEYS.AUTH, userData);
            return { success: true, message: 'Login berhasil!' };
        }
        return { success: false, message: 'Username atau password salah!' };
    };

    const logout = () => {
        setUser(null);
        removeFromStorage(STORAGE_KEYS.AUTH);
    };

    const value = {
        user,
        login,
        logout,
        loading,
        isAuthenticated: !!user
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
