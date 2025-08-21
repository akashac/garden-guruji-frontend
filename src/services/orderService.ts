import api from '@/utilities/axios'

export interface OrderItemInput {
  product_id: number
  quantity: number
  price: number
}

export interface CreateOrderPayload {
  address_id: number
  payment_method: 'cod' | 'online'
  items: OrderItemInput[]
}

export const OrderService = {
  async create(payload: CreateOrderPayload) {
    const { data } = await api.post('/orders', payload)
    return data // { order_id, message }
  }
}
