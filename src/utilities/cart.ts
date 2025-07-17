// useCartUtils.ts
import { useCartStore } from '@/stores/useCartStore'

export interface CartProduct {
  id: number
  name: string
  image: string
  price: number
}

export function useCartUtils() {
  const cart = useCartStore()

  function addToCart(product: CartProduct) {
    cart.addToCart(product)
  }

  return { addToCart }
}
