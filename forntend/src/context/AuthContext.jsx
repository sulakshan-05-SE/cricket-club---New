import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            // Validate token or get user profile
            const fetchUser = async () => {
                try {
                    const role = localStorage.getItem('role');
                    const endpoint = role === 'admin' ? '/admin/stats' : '/player/profile';
                    const response = await api.get(endpoint);

                    if (role === 'player') {
                        setUser(response.data);
                        localStorage.setItem('user', JSON.stringify(response.data));
                    } else {
                        setUser({ ...JSON.parse(localStorage.getItem('user')) });
                    }
                } catch (error) {
                    logout();
                } finally {
                    setLoading(false);
                }
            };
            fetchUser();
        } else {
            setLoading(false);
        }
    }, [token]);

    const login = (data, userRole) => {
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', userRole);
        localStorage.setItem('user', JSON.stringify(data.user));
    };

    const logout = async () => {
        try {
            const role = localStorage.getItem('role');
            await api.post(`/${role}/logout`);
        } catch (e) { }
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
