import { useState, useEffect } from 'react';

export const useAuth = () => {
    const [user, setUser] = useState<any>(null);
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

    useEffect(() => {
        if (token) {
            // Simple mock decode for now since we just need the fact that it exists
            // In a real app, you'd decode JWT or call a /me endpoint
            setUser({ email: 'student@example.com' });
        } else {
            setUser(null);
        }
    }, [token]);

    const login = (newToken: string) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        window.location.href = '/';
    };

    return { user, token, login, logout, isAuthenticated: !!token };
};
