<template>
  <section class="py-5 bg-white">
    <div class="container">
      <h2 class="text-center fw-bold mb-4 fs-3">Best Sellers</h2>

      <div class="row g-4">
        <div class="col-6 col-md-4 col-lg-3" v-for="item in products" :key="item.id">
          <ProductCard :product="item" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ProductCard from '@/components/ProductCard.vue'

const products = [
  {
    id: 1,
    name: 'Indoor Plants',
    price: 9999,
    image: new URL('@/assets/images/category-indoor-plants.png', import.meta.url).href,
    slug: 'peace-lily-plant'
  },
  {
    id: 2,
    name: 'Outdoor Plants',
    price: 5599,
    image: new URL('@/assets/images/category-outdoor-plants.png', import.meta.url).href,
    slug: 'outdoor-plant'
  },
  {
    id: 3,
    name: 'Pots & Planters',
    price: 1399,
    image: new URL('@/assets/images/category-pots.png', import.meta.url).href,
    slug: 'pots-& Planters'
  },
  {
    id: 4,
    name: 'Gardening Tools',
    price: 4599,
    image: new URL('@/assets/images/category-tools.png', import.meta.url).href,
    slug: 'gardening-tools'
  }
]
</script>
