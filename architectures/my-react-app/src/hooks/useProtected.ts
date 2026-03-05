import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const useProtected = () => {
    const { isAuthenticated } = useContext(AuthContext);

    const checkAccess = () => {
        return isAuthenticated;
    };

    return { checkAccess };
};

export default useProtected;