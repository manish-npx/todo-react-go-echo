import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // Ensure to set this in your .env file
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptors for request and response
apiClient.interceptors.request.use(
  (config) => {
    // Add any request interceptors here (e.g., adding auth tokens)
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    return response.data; // Simplify response data
  },
  (error) => {
    // Handle errors globally
    return Promise.reject(error);
  }
);

// Example API call
export const fetchData = async (endpoint: string) => {
  try {
    const data = await apiClient.get(endpoint);
    return data;
  } catch (error) {
    throw new Error('Error fetching data: ' + error.message);
  }
};

// Export other API functions as needed
export const postData = async (endpoint: string, payload: any) => {
  try {
    const data = await apiClient.post(endpoint, payload);
    return data;
  } catch (error) {
    throw new Error('Error posting data: ' + error.message);
  }
};