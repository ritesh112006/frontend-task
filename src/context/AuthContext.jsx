// src/context/AuthContext.jsx
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        // Persist session across page refreshes
        const stored = localStorage.getItem('cfm_user');
        return stored ? JSON.parse(stored) : null;
    });

    const isAuthenticated = !!user;

    function login(userData) {
        localStorage.setItem('cfm_user', JSON.stringify(userData));
        setUser(userData);
    }

    function logout() {
        localStorage.removeItem('cfm_user');
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
