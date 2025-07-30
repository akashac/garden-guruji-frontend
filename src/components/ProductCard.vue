<template>
  <div class="card product-card h-100 border-0 shadow-sm">
    <RouterLink :to="`/product/${product.slug}`" class="text-decoration-none text-dark">
      <!-- Product Image -->
      <img
        :src="fullImageUrl(product.image)"
        :alt="product.name"
        class="card-img-top object-fit-contain p-3"
        loading="lazy"
        style="height: 180px;"
      />

      <img
        loading="lazy"
        class="img-fluid mb-3"
        style="max-height: 96px; object-fit: contain;"
      />
    </RouterLink>

    <!-- Card Body -->
    <div class="card-body text-center d-flex flex-column justify-content-between">
      <h5 class="card-title fw-semibold mb-2 text-dark">{{ product.name }}</h5>
      <p class="text-success fw-bold mb-2">₹{{ product.price }}</p>
      <button class="btn btn-color-secondary btn-sm btn-rounded-12 w-100 mt-auto text-white" @click="handleAddToCart" v-blur-on-click>
        Add to Cart
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
import { useCartUtils } from '@/utilities/cart.ts'
import { Toast } from '@/utilities/SweetAlertUtilities.ts'
import { fullImageUrl } from '@/utilities/otherUtils.ts'

const { addToCart } = useCartUtils()

interface Product {
  id: number
  name: string
  price: number
  image: string
  slug: string
}

const props = defineProps<{ product: Product }>()

function handleAddToCart() {
  addToCart({
    id: props.product.id,
    name: props.product.name,
    image: props.product.image,
    price: props.product.price
  })
  Toast.fire({
    icon: 'success',
    title: 'Item Added',
  })

}
</script>

<style scoped>

.object-fit-contain {
  object-fit: contain;
  width: 100%;
}
</style>
