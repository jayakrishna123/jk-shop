import axios from 'axios';

// Using a mock base URL or environment variable
const API_URL = import.meta.env.VITE_API_URL || 'https://api.jkshop.com/v1';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for generic error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
