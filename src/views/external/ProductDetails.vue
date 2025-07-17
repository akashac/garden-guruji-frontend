<template>
  <section class="container py-4">
    <!-- Breadcrumb -->
    <nav class="mb-3">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><RouterLink to="/" class="text-black">Home</RouterLink></li>
        <li class="breadcrumb-item"><RouterLink to="/products?category=all" class="text-black">Products</RouterLink></li>
        <li class="breadcrumb-item active" aria-current="page">{{ product.name }}</li>
      </ol>
    </nav>

    <!-- Product Info -->
    <div class="row g-4">
      <div class="col-md-6 text-center">
        <img :src="product.image" :alt="product.name" class="img-fluid rounded shadow" />
      </div>
      <div class="col-md-6">
        <h2 class="mb-2">{{ product.name }}</h2>

        <!-- Rating -->
        <div class="mb-2">
          <span class="text-warning">
            <i class="fa fa-star" v-for="n in Math.floor(product.rating)" :key="n"></i>
          </span>
          <small class="text-muted ms-2">({{ product.reviewsCount }} reviews)</small>
        </div>

        <p class="text-success h5">₹{{ product.price }}</p>
        <p class="my-3 text-muted">{{ product.shortDescription }}</p>

        <div class="d-flex gap-3">
          <button class="btn btn-color-secondary text-white px-4 py-2" @click="handleAddToCart" v-blur-on-click>Add to Cart</button>
          <button class="btn btn-outline-secondary px-4 py-2" v-blur-on-click>Add to Wishlist</button>
        </div>
      </div>
    </div>

    <!-- Description -->
    <div class="mt-5">
      <h4 class="mb-2">Description</h4>
      <p>{{ product.description }}</p>
    </div>

    <!-- FAQ -->
    <div class="mt-5">
      <h4 class="mb-3">Frequently Asked Questions</h4>
      <div class="accordion" id="faqAccordion">
        <div class="accordion-item" v-for="(faq, index) in product.faqs" :key="index">
          <h2 class="accordion-header" :id="`heading${index}`">
            <button
              class="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              :data-bs-target="`#collapse${index}`"
              aria-expanded="false"
              :aria-controls="`collapse${index}`"
            >
              {{ faq.question }}
            </button>
          </h2>
          <div
            :id="`collapse${index}`"
            class="accordion-collapse collapse"
            :aria-labelledby="`heading${index}`"
            data-bs-parent="#faqAccordion"
          >
            <div class="accordion-body">{{ faq.answer }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Reviews (Optional Static) -->
    <div class="mt-5">
      <h4 class="mb-3">Customer Reviews</h4>
      <div class="border rounded p-3 mb-3" v-for="(review, i) in product.reviews" :key="i">
        <strong>{{ review.name }}</strong>
        <span class="text-warning ms-2">
          <i class="fa fa-star" v-for="n in review.rating" :key="n"></i>
        </span>
        <p class="mt-2 mb-0">{{ review.message }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ref } from 'vue'
import { useCartUtils } from '@/utilities/cart.ts'
import { Toast } from '@/utilities/SweetAlertUtilities.ts'

const { addToCart } = useCartUtils()
const route = useRoute()
const slug = route.params.slug as string

function handleAddToCart() {
  addToCart({
    id: product.value.id,
    name: product.value.name,
    image: product.value.image,
    price: product.value.price
  })
  Toast.fire({
    icon: 'success',
    title: 'Item Added',
  })

}


const product = ref({
  slug,
  id: 12,
  name: 'Peace Lily Plant',
  price: 799,
  shortDescription: 'A beautiful flowering plant perfect for indoors.',
  description:
    'The Peace Lily is known for its lush green leaves and elegant white blooms. It thrives in indirect sunlight and needs moderate watering. An ideal gift and air-purifier.',
  image: new URL('@/assets/images/category-indoor-plants.png', import.meta.url).href,
  rating: 4.5,
  reviewsCount: 124,
  faqs: [
    {
      question: 'How often should I water the Peace Lily?',
      answer: 'Water once the top inch of the soil feels dry. Do not overwater.'
    },
    {
      question: 'Can I keep this plant in low light?',
      answer: 'Yes, Peace Lilies can tolerate low light but thrive in bright indirect light.'
    },
    {
      question: 'What happens if the plant arrives damaged?',
      answer: 'We offer a 7-day replacement policy for any damaged or unhealthy deliveries.'
    }
  ],
  reviews: [
    {
      name: 'Priya Mehta',
      rating: 5,
      message: 'The plant was lush and healthy, packaging was perfect!'
    },
    {
      name: 'Amit Joshi',
      rating: 4,
      message: 'Good experience overall, would love faster delivery.'
    }
  ]
})
</script>

<style scoped>
.accordion-button:focus {
  box-shadow: none;
}
</style>
