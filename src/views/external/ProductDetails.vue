<template>
  <section class="container py-4" v-if="product">
    <!-- Breadcrumb -->
    <nav class="mb-3">
      <ol class="breadcrumb">
        <li class="breadcrumb-item">
          <RouterLink to="/" class="text-black">Home</RouterLink>
        </li>
        <li class="breadcrumb-item">
          <RouterLink to="/products" class="text-black">Products</RouterLink>
        </li>
        <li class="breadcrumb-item active" aria-current="page">
          {{ product.name }}
        </li>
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
          <small class="text-muted ms-2">
            ({{ product.reviewsCount }} reviews)
          </small>
        </div>

        <p class="text-success h5">₹{{ product.price }}</p>
        <p class="my-3 text-muted">{{ product.shortDescription }}</p>

        <div class="d-flex gap-3">
          <button
            class="btn btn-color-secondary text-white px-4 py-2"
            @click="handleAddToCart"
            v-blur-on-click
          >
            Add to Cart
          </button>
          <button class="btn btn-outline-secondary px-4 py-2" v-blur-on-click>
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>

    <!-- TABBED CONTENT -->
    <ul class="nav nav-tabs mt-5" role="tablist">
      <li class="nav-item">
        <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#tab-desc" role="tab">
          Description
        </button>
      </li>
      <li v-if="product.additionalInformation" class="nav-item">
        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tab-addinfo" role="tab">
          Additional Information
        </button>
      </li>
      <li v-if="product.faqs?.length" class="nav-item">
        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tab-faq" role="tab">
          FAQ
        </button>
      </li>
      <li v-if="product.reviews?.length" class="nav-item">
        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tab-reviews" role="tab">
          Reviews
        </button>
      </li>
    </ul>

    <div class="tab-content border border-top-0 p-4">
      <!-- Description -->
      <div id="tab-desc" class="tab-pane fade show active" role="tabpanel">
        <p>{{ product.description }}</p>
      </div>

      <!-- Additional Information -->
      <div
        v-if="product.additionalInformation"
        id="tab-addinfo"
        class="tab-pane fade"
        role="tabpanel"
      >
        <table class="table">
          <tbody>
          <tr>
            <th scope="row">Where to use</th>
            <td>{{ product.additionalInformation.whereToUse }}</td>
          </tr>
          <tr>
            <th scope="row">Application frequency</th>
            <td>{{ product.additionalInformation.applicationFrequency }}</td>
          </tr>
          <tr>
            <th scope="row">Dosage</th>
            <td>{{ product.additionalInformation.dosage }}</td>
          </tr>
          <tr>
            <th scope="row">Instructions</th>
            <td>{{ product.additionalInformation.instructions }}</td>
          </tr>
          </tbody>
        </table>
      </div>

      <!-- FAQ -->
      <div v-if="product.faqs?.length" id="tab-faq" class="tab-pane fade" role="tabpanel">
        <div class="accordion" id="faqAccordion">
          <div class="accordion-item" v-for="(faq, index) in product.faqs" :key="index">
            <h2 class="accordion-header" :id="`heading${index}`">
              <button
                class="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                :data-bs-target="`#collapse${index}`"
              >
                {{ faq.question }}
              </button>
            </h2>
            <div
              :id="`collapse${index}`"
              class="accordion-collapse collapse"
              :data-bs-parent="'#faqAccordion'"
            >
              <div class="accordion-body">{{ faq.answer }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Reviews -->
      <div v-if="product.reviews?.length" id="tab-reviews" class="tab-pane fade" role="tabpanel">
        <div
          class="border rounded p-3 mb-3"
          v-for="(review, i) in product.reviews"
          :key="i"
        >
          <strong>{{ review.name }}</strong>
          <span class="text-warning ms-2">
            <i v-for="n in review.rating" :key="n" class="fa fa-star" />
          </span>
          <p class="mt-2 mb-0">{{ review.message }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Optional loader -->
  <div v-else class="text-center py-5">
    <div class="spinner-border text-success" role="status"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ProductService } from '@/services/productService'
import { useCartUtils } from '@/utilities/cart'
import { Toast } from '@/utilities/SweetAlertUtilities'

const route = useRoute()
const { addToCart } = useCartUtils()

// product starts as null, becomes full object after fetch
const product = ref<null | any>(null)

function handleAddToCart() {
  if (!product.value) return
  addToCart({
    id: product.value.id,
    name: product.value.name,
    image: product.value.image,
    price: product.value.price
  })
  Toast.fire({ icon: 'success', title: 'Item Added' })
}

onMounted(async () => {
  const slug = route.params.slug as string
  try {
    product.value = await ProductService.getProductBySlug(slug)
  } catch (err) {
    console.error('Failed to fetch product', err)
  }
})
</script>

<style scoped>
.accordion-button:focus {
  box-shadow: none;
}
</style>
