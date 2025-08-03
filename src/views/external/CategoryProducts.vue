<template>
  <section class="container py-4">
    <!-- Breadcrumbs -->
    <nav class="mb-3">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><RouterLink to="/" class="text-black">Home</RouterLink></li>
        <li class="breadcrumb-item active text-capitalize" aria-current="page">
          {{ categoryName }}
        </li>
      </ol>
    </nav>

    <!-- Title -->
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="h4 text-capitalize">{{ categoryNameComputed }}</h2>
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
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'
import { ProductService } from '@/services/productService.ts'

const isLoading = ref(true)
const route = useRoute()
const categoryName = computed(() => route.query.category || 'All Products')
const sortBy = ref('default')
const products = ref()

const categoryNameComputed = computed(() => {
  return categoryName.value?.replace('-', ' ')
})

onMounted(async () => {
  const slug = route.query.category as string

  if (slug) {
    try {
      products.value = await ProductService.getProductsByCategorySlug(slug)
    } catch (err) {
      console.error('Failed to fetch products', err)
    } finally {
      isLoading.value = false
    }
  } else {
    try {
      products.value = await ProductService.getAll()
    } catch (err) {
      console.error('Failed to fetch products', err)
    } finally {
      isLoading.value = false
    }
  }
})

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
