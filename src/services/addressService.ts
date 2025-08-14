// src/services/addressService.ts
import api from '@/utilities/axios'

export interface Address {
  id: number
  name: string
  phone: string
  email: string
  address_line1: string
  address_line2?: string | null
  city: string
  state: string
  postal_code: string
  country: string
  is_default: boolean
}

export type AddressPayload = Omit<Address, 'id'>

export const AddressService = {
  async getAll(): Promise<Address[]> {
    const { data } = await api.get('/addresses')
    return data.addresses
  },
  async create(payload: AddressPayload): Promise<Address[]> {
    const { data } = await api.post('/addresses', payload)
    return data.addresses
  },
  async update(id: number, payload: Partial<AddressPayload>): Promise<Address[]> {
    const { data } = await api.put(`/addresses/${id}`, payload)
    return data.addresses
  },
  async remove(id: number): Promise<Address[]> {
    const { data } = await api.delete(`/addresses/${id}`)
    return data.addresses
  },
  async setDefault(id: number): Promise<Address[]> {
    const { data } = await api.post(`/addresses/${id}/default`)
    return data.addresses
  }
}
