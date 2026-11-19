import axios from 'axios';
import { store } from '@/store';
import { logout } from '@/store/slices/authSlice';

export const api = axios.create({
    // Dev: '/api' goes through the Vite proxy (vite.config.ts). Set VITE_API_URL for other environments.
    baseURL: import.meta.env.VITE_API_URL ?? '/api',
    headers: {
        'Content-Type': 'application/json',
    },
})

api.interceptors.request.use((config) => {
    const token = store.getState().auth.token;

    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => {
  return Promise.reject(error);
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if(error.response?.status === 401){
            store.dispatch(logout());
        }
        return Promise.reject(error);
    }
)