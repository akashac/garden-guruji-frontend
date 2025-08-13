import { defineStore } from 'pinia';
import { CartService, type CartResponse } from '@/services/cartService';
import { useAuthStore } from '@/stores/useAuthStore';

export interface CartItem {
  product_id: number;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    totals: { count: 0, price: 0 },
  }),

  getters: {
    totalCount: (s) => s.totals.count,
    totalPrice: (s) => s.totals.price,
  },

  actions: {
    resetAfterLogout() {
      this.items = []
      this.totals = { count: 0, price: 0 }
      // ensure no guest bleed-over; if you want to keep guest carts, remove this line
      localStorage.removeItem('cart_guest')
      // if you previously used 'cart' key for guest carts:
      localStorage.removeItem('cart')
    },
    // --- Helpers
    _applyResponse(payload: CartResponse) {
      this.items = payload.items;
      this.totals = payload.totals;
    },
    _saveGuest() {
      localStorage.setItem('cart_guest', JSON.stringify({ items: this.items }));
    },
    _loadGuest() {
      const raw = localStorage.getItem('cart_guest');
      if (!raw) return;
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.items)) this.items = parsed.items;
      } catch { /* ignore */ }
      this._recalcTotals();
    },
    _recalcTotals() {
      const count = this.items.reduce((s, i) => s + i.quantity, 0);
      const price = this.items.reduce((s, i) => s + i.subtotal, 0);
      this.totals = { count, price };
    },

    // --- Public API for components
    async loadCart() {
      const auth = useAuthStore();
      if (auth.isLoggedIn) {
        const data = await CartService.get();
        this._applyResponse(data);
      } else {
        this._loadGuest();
      }
    },

    /** Call this right AFTER successful login */
    async mergeGuestCartAndReload() {
      const auth = useAuthStore();
      if (!auth.isLoggedIn) return;

      // read guest cart
      const raw = localStorage.getItem('cart_guest');
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          const items = (parsed.items || [])
            .filter((i: any) => i?.product_id && i?.quantity)
            .map((i: any) => ({ product_id: i.product_id, quantity: i.quantity }));
          if (items.length) {
            await CartService.merge(items);
          }
        } catch { /* ignore */ }
        localStorage.removeItem('cart_guest');
      }
      const data = await CartService.get();
      this._applyResponse(data);
    },

    async addToCart(product: { id: number; name?: string; image?: string; price?: number }, quantity = 1) {
      const auth = useAuthStore();
      if (auth.isLoggedIn) {
        const data = await CartService.add(product.id, quantity);
        this._applyResponse(data);
      } else {
        // guest mode: maintain local items with minimal fields
        const existing = this.items.find(i => i.product_id === product.id);
        if (existing) {
          existing.quantity += quantity;
          existing.subtotal = existing.price * existing.quantity;
        } else {
          this.items.push({
            product_id: product.id,
            name: product.name || 'Product',
            slug: '', image: product.image || '',
            price: Number(product.price ?? 0),
            quantity,
            subtotal: Number(product.price ?? 0) * quantity
          });
        }
        this._recalcTotals();
        this._saveGuest();
      }
    },

    async updateQuantity(productId: number, qty: number) {
      const auth = useAuthStore();
      if (auth.isLoggedIn) {
        const data = await CartService.setQuantity(productId, qty);
        this._applyResponse(data);
      } else {
        const item = this.items.find(i => i.product_id === productId);
        if (!item) return;
        if (qty <= 0) {
          this.items = this.items.filter(i => i.product_id !== productId);
        } else {
          item.quantity = qty;
          item.subtotal = item.price * item.quantity;
        }
        this._recalcTotals();
        this._saveGuest();
      }
    },

    async removeFromCart(productId: number) {
      const auth = useAuthStore();
      if (auth.isLoggedIn) {
        const data = await CartService.remove(productId);
        this._applyResponse(data);
      } else {
        this.items = this.items.filter(i => i.product_id !== productId);
        this._recalcTotals();
        this._saveGuest();
      }
    },

    async clearCart() {
      const auth = useAuthStore();
      if (auth.isLoggedIn) {
        const data = await CartService.clear();
        this._applyResponse(data);
      } else {
        this.items = [];
        this._recalcTotals();
        localStorage.removeItem('cart_guest');
      }
    },
  }
});
