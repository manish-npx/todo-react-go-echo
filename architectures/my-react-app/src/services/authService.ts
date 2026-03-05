import axios from 'axios';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const API_URL = '/api/auth/';

const authService = {
  login: async (email: string, password: string) => {
    const response = await axios.post(`${API_URL}login`, { email, password });
    return response.data;
  },

  logout: async () => {
    await axios.post(`${API_URL}logout`);
  },

  register: async (userData: { name: string; email: string; password: string }) => {
    const response = await axios.post(`${API_URL}register`, userData);
    return response.data;
  },

  getCurrentUser: () => {
    const { user } = useContext(AuthContext);
    return user;
  },
};

export default authService;