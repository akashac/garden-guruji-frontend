import api from '@/utils/axios'

export interface Category {
  id: number
  name: string
  slug: string
  image: string
}

export const CategoryService = {
  getAll(): Promise<Category[]> {
    console.log("hello")
    return api.get('/categories').then(res => res.data)
  },

  getBySlug(slug: string): Promise<Category> {
    return api.get(`/categories/${slug}`).then(res => res.data)
  },

  // Optional future functions
  create(data: Partial<Category>) {
    return api.post('/categories', data)
  },

  update(id: number, data: Partial<Category>) {
    return api.put(`/categories/${id}`, data)
  },

  delete(id: number) {
    return api.delete(`/categories/${id}`)
  }
}
