<template>
  <section class="py-5 bg-white">
    <div class="container">
      <h2 class="text-center fw-bold mb-4 fs-3">Shop by Category</h2>

      <div v-if="!isLoading">
        <Swiper
          :modules="[Navigation, Pagination, Autoplay]"
          :space-between="20"
          :navigation="true"
          :pagination="{ clickable: true }"
          :autoplay="{ delay: 3000, disableOnInteraction: false }"
          :loop="true"
          :breakpoints="{
            0: { slidesPerView: 2 },
            576: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            992: { slidesPerView: 4 }
          }"
          class="swiper-category"
        >
          <SwiperSlide
            v-for="cat in categories"
            :key="cat.id"
          >
            <div
              class="text-center border rounded p-4 h-100 bg-light category-box"
              @click="goToCategory(cat.name)"
            >
              <img
                loading="lazy"
                :src="fullImageUrl(cat.image)"
                :alt="cat.name"
                class="img-fluid mb-3"
                style="max-height: 96px; object-fit: contain;"
              />
              <p class="fw-semibold mb-0 text-dark">{{ cat.name }}</p>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import { useRouter } from 'vue-router'
import { onMounted, ref } from 'vue'
import { CategoryService, Category } from '@/services/categoryService'

const categories = ref<Category[]>([])
const isLoading = ref(true)

const router = useRouter()

const baseURL = import.meta.env.VITE_BASE_URL

const fullImageUrl = (imagePath: string) => {
  if (imagePath.startsWith('http')) return imagePath
  return `${baseURL}${imagePath}`
}

const goToCategory = (category: string) => {
  router.push({ path: '/products', query: { category } })
}

onMounted(async () => {
  try {
    categories.value = await CategoryService.getAll()
  } catch (error) {
    console.error('Failed to load categories', error)
  } finally {
    isLoading.value = false
  }
})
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

.swiper-category {
  padding-bottom: 48px;
}

/* Navigation arrows */
.swiper-button-prev,
.swiper-button-next {
  color: #2d6a4f !important;
  background: white;
  border: 1px solid #ccc;
  border-radius: 50%;
  padding: 0.5rem;
  width: 36px;
  height: 36px;
  top: 35%;
  transform: translateY(-50%);
}

.swiper-button-prev::after,
.swiper-button-next::after {
  font-size: 1rem;
  color: #2d6a4f !important;
}

/* Pagination dots */
.swiper-pagination-bullet {
  background-color: #ccc;
  opacity: 1;
}

.swiper-pagination-bullet-active {
  background-color: #2d6a4f;
}
</style>
