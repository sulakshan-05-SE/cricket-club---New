import axios from 'axios';

const instance = axios.create({
    baseURL: 'http://localhost:8000/api', // Adjust if Laravel runs on different port
    headers: {
        'Accept': 'application/json',
    },
});

instance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default instance;
