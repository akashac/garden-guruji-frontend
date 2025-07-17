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
    items: [] as CartItem[],
    isAuthenticated: false, // placeholder for auth integration
    userId: null as number | null // optional user ID for backend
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

      this.persistCart()
    },

    removeFromCart(id: number) {
      this.items = this.items.filter((item) => item.id !== id)
      this.persistCart()
    },

    updateQuantity(id: number, qty: number) {
      const item = this.items.find((i) => i.id === id)
      if (item) {
        item.quantity = qty
        this.persistCart()
      }
    },

    persistCart() {
      if (this.isAuthenticated && this.userId) {
        this.saveCartToBackend()
      } else {
        this.saveToLocalStorage()
      }
    },

    clearCart() {
      this.items = []
      localStorage.removeItem('cart')
    },

    saveToLocalStorage() {
      localStorage.setItem('cart', JSON.stringify(this.items))
    },

    loadFromLocalStorage() {
      const data = localStorage.getItem('cart')
      if (data) {
        this.items = JSON.parse(data)
      }
    },

    async saveCartToBackend() {
      try {
        // replace with actual Laravel API call
        await fetch(`https://yourapi.com/api/cart/${this.userId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items: this.items })
        })
      } catch (err) {
        console.error('Failed to sync cart with backend:', err)
      }
    },

    async loadCartFromBackend() {
      try {
        const res = await fetch(`https://yourapi.com/api/cart/${this.userId}`)
        const data = await res.json()
        if (data.items) {
          this.items = data.items
        }
      } catch (err) {
        console.error('Failed to load cart from backend:', err)
        // fallback to localStorage
        this.loadFromLocalStorage()
      }
    },

    async loadCart() {
      if (this.isAuthenticated && this.userId) {
        await this.loadCartFromBackend()
      } else {
        this.loadFromLocalStorage()
      }
    }
  }
})
