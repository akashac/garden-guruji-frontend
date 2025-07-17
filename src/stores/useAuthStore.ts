// stores/useAuthStore.ts
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as null | { id: number; name: string }
  }),

  actions: {
    login(userData: { id: number; name: string }) {
      this.user = userData
      localStorage.setItem('user', JSON.stringify(userData))
    },
    logout() {
      this.user = null
      localStorage.removeItem('user')
    },
    loadUserFromStorage() {
      const stored = localStorage.getItem('user')
      if (stored) this.user = JSON.parse(stored)
    }
  }
})
