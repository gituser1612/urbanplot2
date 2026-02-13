import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for persisted auth
        const savedUser = localStorage.getItem('urbanplot_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = (userData) => {
        // Mock login
        const fakeUser = {
            id: '1',
            name: userData.name || userData.email.split('@')[0],
            email: userData.email,
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop',
            role: userData.email === 'admin@urbanplot.com' ? 'admin' : 'user'
        };
        setUser(fakeUser);
        localStorage.setItem('urbanplot_user', JSON.stringify(fakeUser));
        return fakeUser;
    };

    const signup = (userData) => {
        // Mock signup - same as login for now, but separates intent
        return login(userData);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('urbanplot_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
