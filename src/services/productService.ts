import api from '@/utilities/axios.ts'

export interface Product {
  id: number
  name: string
  slug: string
  price: number
  image: string
  // Add more fields as needed
}

export const ProductService = {
  // Get all products
  async getAll(): Promise<Product[]> {
    const response = await api.get('/products')
    return response.data.products
  },

  // Get products by category slug
  async getByCategorySlug(slug: string): Promise<Product[]> {
    const response = await api.get(`/categories/${slug}/products`)
    return response.data.products
  }
}
