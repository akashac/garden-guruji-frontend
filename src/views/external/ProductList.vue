<template>
  <section class="py-5 bg-white">
    <div class="container">
      <!-- Heading -->
      <h2 class="fw-bold mb-4 text-center fs-3">Our Products</h2>

      <div class="row">
        <!-- Optional Sidebar Placeholder -->
        <div class="col-12 col-lg-3 mb-4 mb-lg-0">
          <div class="border rounded p-3 bg-light h-100">
            <h5 class="fw-bold mb-3">Filters</h5>
            <!-- Placeholder for future category, price, etc. -->
            <p class="small text-muted">Category<br />Price Range<br />Size</p>
          </div>
        </div>

        <!-- Product Grid -->
        <div class="col-12 col-lg-9">
          <div class="row g-4">
            <div
              class="col-6 col-md-4 col-lg-3"
              v-for="product in products"
              :key="product.id"
            >
              <ProductCard :product="product" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ProductCard from '@/components/ProductCard.vue'

interface Product {
  id: number
  name: string
  price: number
  image: string
  slug: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'Areca Palm',
    price: 599,
    image: new URL('@/assets/images/product1.png', import.meta.url).href,
    slug: 'peace-lily-plant'
  },
  {
    id: 2,
    name: 'Snake Plant',
    price: 299,
    image: new URL('@/assets/images/product2.png', import.meta.url).href,
    slug: 'peace-lily-plant'
  },
  {
    id: 3,
    name: 'Succulent Pack',
    price: 399,
    image: new URL('@/assets/images/product3.png', import.meta.url).href,
    slug: 'peace-lily-plant'
  },
  {
    id: 4,
    name: 'Money Plant',
    price: 249,
    image: new URL('@/assets/images/product4.png', import.meta.url).href,
    slug: 'peace-lily-plant'
  },
  {
    id: 5,
    name: 'Peace Lily',
    price: 479,
    image: new URL('@/assets/images/product5.png', import.meta.url).href,
    slug: 'peace-lily-plant'
  },
  {
    id: 6,
    name: 'Spider Plant',
    price: 199,
    image: new URL('@/assets/images/product6.png', import.meta.url).href,
    slug: 'peace-lily-plant'
  }
]
</script>
