import React, { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Check if token is expired
                if (decoded.exp * 1000 < Date.now()) {
                    logout();
                } else {
                    setUser({
                        id: decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier']
                            || decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/nameidentifier']
                            || decoded.nameid
                            || decoded.sub,
                        email: decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress']
                            || decoded.email
                            || decoded.unique_name,
                        role: decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
                            || decoded.role,
                    });
                }
            } catch (error) {
                console.error('Error decoding token:', error);
                logout();
            }
        }
        setLoading(false);
    }, []);

    const login = (token) => {
        localStorage.setItem('token', token);
        const decoded = jwtDecode(token);
        setUser({
            id: decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier']
                || decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/nameidentifier']
                || decoded.nameid
                || decoded.sub,
            email: decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress']
                || decoded.email
                || decoded.unique_name,
            role: decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
                || decoded.role,
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    const isAdmin = Array.isArray(user?.role)
        ? user.role.includes('Admin')
        : user?.role === 'Admin';

    return (
        <AuthContext.Provider value={{ user, login, logout, isAdmin, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
