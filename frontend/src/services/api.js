import axios from 'axios';

const api = axios.create({
  // On Vercel, VITE_API_URL points to the Render backend.
  // On your computer, it falls back to the local backend.
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // sends cookies (our JWT) with every request
});

export default api;