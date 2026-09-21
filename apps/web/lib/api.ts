import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

/**
 * Pre-configured Axios instance.
 * Interceptor automatically attaches the JWT Bearer token from localStorage.
 */
const api = axios.create({
  baseURL: `${API_URL}/api`,
  withCredentials: true, // for HTTP-only refresh cookie
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const raw = localStorage.getItem('cpp-auth');
    if (raw) {
      try {
        const state = JSON.parse(raw);
        const token = state?.state?.accessToken;
        if (token) config.headers.Authorization = `Bearer ${token}`;
      } catch {
        // ignore malformed storage data
      }
    }
  }
  return config;
});

export default api;
