import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

// Assuming running in an emulator. Update this URL based on the environment.
// For Android emulator it usually needs to be 10.0.2.2 instead of localhost
export const API_BASE_URL = 'http://localhost:5000/api'; 

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to inject the token
axiosInstance.interceptors.request.use(
  (config) => {
    // We shouldn't use useAuthStore hook inside normal TS files, we need the getState()
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
