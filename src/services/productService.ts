import api from '@/utilities/axios.ts'

export interface Product {
  id: number
  name: string
  slug: string
  price: number
  image: string
  description?: string
  // Add more fields as needed
}

export interface PaginatedProductResponse {
  products: Product[]
  total: number
  current_page: number
  last_page: number
}


export const ProductService = {
  // Get all products
  async getAll(): Promise<Product[]> {
    const response = await api.get('/products')
    return response.data.products
  },

  // Get products by category slug
  async getProductsByCategorySlug(slug: string): Promise<Product[]> {
    const response = await api.get(`/categories/${slug}/products`)
    return response.data.products
  },

  async getProductBySlug(slug: string): Promise<Product[]> {
    const response = await api.get(`/products/${slug}`)
    return response.data
  },

  async getBestSellerProducts(): Promise<Product[]> {
    const response = await api.get(`/products/best-seller`)
    return response.data.products
  }
}
