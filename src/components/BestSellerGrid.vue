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
import { onMounted, ref } from 'vue'

import { ProductService } from '@/services/productService.ts'

const products= ref()
const isLoading = ref(true)

onMounted(async () => {
  try {
    products.value = await ProductService.getBestSellerProducts()
  } catch (error) {
    console.error('Failed to load best seller products', error)
  } finally {
    isLoading.value = false
  }
})
</script>
