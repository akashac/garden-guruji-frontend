import api from '@/utilities/axios.ts';

export interface CartItemDTO {
  product_id: number;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
  subtotal: number;
}
export interface CartResponse {
  items: CartItemDTO[];
  totals: { count: number; price: number };
}

export const CartService = {
  get(): Promise<CartResponse> {
    return api.get('/cart').then(r => r.data);
  },
  add(productId: number, quantity = 1): Promise<CartResponse> {
    return api.post('/cart/items', { product_id: productId, quantity }).then(r => r.data);
  },
  setQuantity(productId: number, quantity: number): Promise<CartResponse> {
    return api.patch(`/cart/items/${productId}`, { quantity }).then(r => r.data);
  },
  remove(productId: number): Promise<CartResponse> {
    return api.delete(`/cart/items/${productId}`).then(r => r.data);
  },
  clear(): Promise<CartResponse> {
    return api.delete('/cart').then(r => r.data);
  },
  merge(items: { product_id: number; quantity: number }[]): Promise<CartResponse> {
    return api.post('/cart/merge', { items }).then(r => r.data);
  }
};
