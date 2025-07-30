const baseURL = import.meta.env.VITE_BASE_URL

export const fullImageUrl = (imagePath: string) => {
  if (imagePath.startsWith('http')) return imagePath
  return `${baseURL}${imagePath}`
}
