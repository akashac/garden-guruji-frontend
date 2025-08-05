// stores/useAuthStore.ts
import { defineStore } from 'pinia'
interface User { id: number; name: string; email: string }

export const useAuthStore = defineStore('auth', {

  state: () => ({
    user:  null as User | null,
    token: localStorage.getItem('token') || null
  }),


  actions: {
    setAuth(user: User, token: string) {
      this.user  = user;
      this.token = token;
      localStorage.setItem('token', token);
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('token');
    },
    /** quick helper */
    isLoggedIn(): boolean { return !!this.token; }
  }
})
