import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8000';

const AxiosConfig = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

AxiosConfig.interceptors.request.use((config) => {
    const user_auth_token = localStorage.getItem('user_auth_token');

    if (user_auth_token) {
        config.headers.Authorization = `Bearer ${user_auth_token}`;
    }
    
    return config;
},
(error) => {
    return Promise.reject(error);
});

export default AxiosConfig;
