import axios from 'axios'
import { useAuthStore } from '@/stores/useAuthStore.ts'

//axios.defaults.withCredentials = true;
//axios.defaults.headers.common['X-CSRF-TOKEN'] = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // Dynamically set base URL
  withCredentials: true, // Required for Sanctum
})


api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});


/*

// Automatically attach token if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auto logout on token expiration (401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const authStore = useAuthStore()
      authStore.logout() // Auto logout when token expires
    }
    return Promise.reject(error)
  },
)

*/

export default api
