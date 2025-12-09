import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isProvider, setIsProvider] = useState(false);
    const [loading, setLoading] = useState(true);

    const checkAuth = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/check-auth', { withCredentials: true });
            if (response.data.authenticated) {
                setUser(response.data.user);
                setIsAdmin(response.data.is_admin);
                setIsProvider(response.data.is_provider);
            } else {
                setUser(null);
                setIsAdmin(false);
                setIsProvider(false);
            }
        } catch (error) {
            setUser(null);
            setIsAdmin(false);
            setIsProvider(false);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    const logout = async () => {
        try {
            await axios.post('http://localhost:5000/api/logout', {}, { withCredentials: true });
            setUser(null);
            setIsAdmin(false);
            setIsProvider(false);
            toast.success('Logged out successfully');
            return true;
        } catch (error) {
            toast.error('Logout failed');
            return false;
        }
    };

    const value = {
        user,
        isAdmin,
        isProvider,
        loading,
        checkAuth,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
