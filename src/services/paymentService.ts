// src/services/paymentService.ts
import api from '@/utilities/axios';

export interface CreateRazorpayOrderReq {
  address_id: number;
  payment_method: 'upi' | 'netbanking' | 'card';
  payment_meta?: Record<string, any>;
}
export interface CreateRazorpayOrderResp {
  order_id: number;
  payment_id: number;
  key_id: string;
  currency: string;
  amount: number;
  amount_paise: number;
  razorpay_order_id: string;
  prefill?: { name?: string; email?: string; contact?: string };
}

export const PaymentService = {
  async createOrder(payload: CreateRazorpayOrderReq) {
    const { data } = await api.post<CreateRazorpayOrderResp>('/payments/razorpay/order', payload);
    return data;
  },
  async verify(payload: {
    order_id: number;
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }) {
    const { data } = await api.post('/payments/razorpay/verify', payload);
    return data;
  }
};
