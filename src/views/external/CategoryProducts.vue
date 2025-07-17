<template>
  <section class="container py-4">
    <!-- Breadcrumbs -->
    <nav class="mb-3">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><RouterLink to="/" class="text-black">Home</RouterLink></li>
        <li class="breadcrumb-item active text-capitalize" aria-current="page">{{ categoryName }}</li>
      </ol>
    </nav>

    <!-- Title -->
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="h4 text-capitalize">{{ categoryName }}</h2>
      <select v-model="sortBy" class="form-select w-auto">
        <option value="default">Sort By</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name">Alphabetical</option>
      </select>
    </div>

    <!-- Filters (optional) -->
    <!--<ProductFilters @filter="applyFilter" />-->

    <!-- Product Grid -->
    <div class="row g-4">
      <div class="col-6 col-sm-4 col-lg-3" v-for="product in sortedProducts" :key="product.id">
        <ProductCard :product="product" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'

// Simulated products – this will later come from backend/api
const products = ref([
  {
    id: 1,
    name: 'Outdoor Palm',
    image: new URL('@/assets/images/category-outdoor-plants.png', import.meta.url).href,
    price: 799,
    slug: 'outdoor-palm'
  },
  {
    id: 2,
    name: 'Aloe Vera',
    image: new URL('@/assets/images/category-outdoor-plants.png', import.meta.url).href,
    price: 499,
    slug: 'aloe-vera'
  },
  {
    id: 3,
    name: 'Money Plant (Outdoor)',
    image: new URL('@/assets/images/category-outdoor-plants.png', import.meta.url).href,
    price: 399,
    slug: 'money-plant'
  }
])

const route = useRoute()
const categoryName = computed(() => route.query.category || 'Category')
const sortBy = ref('default')

// Sorting logic
const sortedProducts = computed(() => {
  if (sortBy.value === 'price-asc') {
    return [...products.value].sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price-desc') {
    return [...products.value].sort((a, b) => b.price - a.price)
  } else if (sortBy.value === 'name') {
    return [...products.value].sort((a, b) => a.name.localeCompare(b.name))
  }
  return products.value
})
</script>
