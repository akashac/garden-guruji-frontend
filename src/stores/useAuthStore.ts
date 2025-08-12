// stores/useAuthStore.ts
import { defineStore } from 'pinia';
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
      this.user = null;
      this.token = null;
      localStorage.removeItem('token');
    },
  },
});
