import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

// attach token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// AUTH
export const loginUser = (data) => API.post('/api/auth/login/', data);
export const registerUser = (data) => API.post('/api/auth/register/', data);

// USERS
export const getUsers = () => API.get('/api/auth/me/');

// PRODUCTS
export const getProducts = () => API.get('/api/products/products/');
export const createProduct = (data) => API.post('/api/products/products/', data);

export default API;