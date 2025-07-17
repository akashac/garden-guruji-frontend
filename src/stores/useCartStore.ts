// stores/useCartStore.ts

import { defineStore } from 'pinia'

interface CartItem {
  id: number
  name: string
  image: string
  price: number
  quantity: number
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[]
  }),

  getters: {
    totalCount: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: (state) => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  },

  actions: {
    addToCart(product: Omit<CartItem, 'quantity'>) {
      const existing = this.items.find((item) => item.id === product.id)
      if (existing) {
        existing.quantity++
      } else {
        this.items.push({ ...product, quantity: 1 })
      }
      this.saveToLocalStorage()
    },

    removeFromCart(id: number) {
      this.items = this.items.filter((item) => item.id !== id)
      this.saveToLocalStorage()
    },

    updateQuantity(id: number, qty: number) {
      const item = this.items.find((i) => i.id === id)
      if (item) {
        item.quantity = qty
        this.saveToLocalStorage()
      }
    },

    saveToLocalStorage() {
      localStorage.setItem('cart', JSON.stringify(this.items))
    },

    loadFromLocalStorage() {
      const data = localStorage.getItem('cart')
      if (data) {
        this.items = JSON.parse(data)
      }
    }
  }
})
