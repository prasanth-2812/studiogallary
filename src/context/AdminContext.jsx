import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const status = localStorage.getItem('lux_admin_status');
        if (status === 'true') {
            setIsAdmin(true);
        }
    }, []);

    const login = (password) => {
        // Simple mock password check
        if (password === 'admin123') {
            setIsAdmin(true);
            localStorage.setItem('lux_admin_status', 'true');
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsAdmin(false);
        localStorage.removeItem('lux_admin_status');
    };

    return (
        <AdminContext.Provider value={{ isAdmin, login, logout }}>
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = () => useContext(AdminContext);
