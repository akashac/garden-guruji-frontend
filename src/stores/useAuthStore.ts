// stores/useAuthStore.ts
import { defineStore } from 'pinia';
import { useCartStore } from '@/stores/useCartStore.ts'
import api from '@/utilities/axios.ts'
interface User { id: number; name: string; email: string }

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user:  null as User | null,
    token: localStorage.getItem('token') || null,
  }),

  getters: {
    // Access as a property: auth.isLoggedIn
    isLoggedIn: (s) => !!s.token,
  },

  actions: {
    setAuth(user: User, token: string) {
      this.user  = user;
      this.token = token;
      localStorage.setItem('token', token);
    },
    hydrateFromStorage() {
      const t = localStorage.getItem('token');
      if (t) this.token = t;
    },
    logout() {
      // 1) clear auth
      this.user = null
      this.token = null
      localStorage.removeItem('token')
      delete api.defaults.headers.common.Authorization

      // 2) clear cart UI state so previous user’s items disappear
      const cart = useCartStore()
      cart.resetAfterLogout()
    },
  },
});
