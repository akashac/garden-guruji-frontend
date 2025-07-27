<template>
  <section class="py-5 bg-white">
    <div class="container">
      <h2 class="text-center fw-bold mb-4 fs-3">Shop by Category</h2>

      <div class="row g-4">
        <div
          class="col-6 col-md-4 col-lg-3"
          v-for="cat in categories"
          :key="cat.id"
        >
          <div
            class="text-center border rounded p-4 h-100 bg-light category-box"
            @click="goToCategory(cat.name)"
          >
            <img
              :src="cat.image"
              :alt="cat.name"
              class="img-fluid mb-3"
              style="max-height: 96px; object-fit: contain;"
            />
            <p class="fw-semibold mb-0 text-dark">{{ cat.name }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { onMounted, ref } from 'vue'
import { CategoryService, Category } from '@/services/categoryService'

const cat = ref<Category[]>([])
const isLoading = ref(true)


const router = useRouter()

const categories = [
  {
    id: 1,
    name: 'Indoor Plants',
    image: new URL('@/assets/images/category-indoor-plants.png', import.meta.url).href,
    slug: 'indoor-plants',
  },
  {
    id: 2,
    name: 'Outdoor Plants',
    image: new URL('@/assets/images/category-outdoor-plants.png', import.meta.url).href,
    slug: 'outdoor-plants'
  },
  {
    id: 3,
    name: 'Pots & Planters',
    image: new URL('@/assets/images/category-pots.png', import.meta.url).href,
    slug: 'pots-& Planters'
  },
  {
    id: 4,
    name: 'Gardening Tools',
    image: new URL('@/assets/images/category-tools.png', import.meta.url).href,
    slug: 'gardening-tools'
  }
]



onMounted(async () => {
  try {
    cat.value = await CategoryService.getAll()
    console.log(cat.value)

  } catch (error) {
    console.error('Failed to load categories', error)
  } finally {
    isLoading.value = false
  }
})

const goToCategory = (category: string) => {
  router.push({ path: '/products', query: { category } })
}
</script>

<style scoped>
.category-box {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}
.category-box:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
}
</style>
