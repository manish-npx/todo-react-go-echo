import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const useAuth = () => {
    const { user, login, logout, isAuthenticated } = useContext(AuthContext);

    const handleLogin = async (credentials) => {
        try {
            await login(credentials);
        } catch (error) {
            console.error('Login failed:', error);
        }
    };

    const handleLogout = () => {
        logout();
    };

    return {
        user,
        isAuthenticated,
        handleLogin,
        handleLogout,
    };
};

export default useAuth;