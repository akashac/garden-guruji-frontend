<template>
  <section class="container py-4 cart-page">
    <!-- Title -->
    <h2 class="text-center mb-4 fw-bold">Your Shopping Cart</h2>

    <!-- If Cart has Items -->
    <div v-if="cart.items.length">
      <div class="row g-4">
        <div class="col-12 col-lg-8">
          <!-- Cart Items List -->
          <div v-for="item in cart.items" :key="item.id" class="card mb-3 shadow-sm border-0">
            <div class="row g-0 align-items-center p-3">
              <!-- Image -->
              <div class="col-4 col-sm-3 text-center">
                <img
                  :src="fullImageUrl(item.image)"
                  :alt="item.name"
                  class="img-fluid rounded"
                  style="max-height: 100px; object-fit: contain;"
                />
              </div>

              <!-- Product Info -->
              <div class="col-8 col-sm-9">
                <h5 class="mb-1">{{ item.name }}</h5>
                <p class="text-muted small mb-2">₹{{ item.price }} each</p>

                <div class="d-flex align-items-center justify-content-between">
                  <!-- Quantity Control -->
                  <div class="btn-group" role="group">
                    <button class="btn btn-sm btn-outline-secondary" @click="decreaseQty(item)">−</button>
                    <span class="px-4 pt-1 fw-bold">{{ item.quantity }}</span>
                    <button class="btn btn-sm btn-outline-secondary" @click="increaseQty(item)">+</button>
                  </div>

                  <!-- Subtotal -->
                  <div class="fw-semibold text-success">
                    ₹{{ item.price * item.quantity }}
                  </div>

                  <!-- Remove -->
                  <button class="btn btn-sm btn-outline-danger" @click="cart.removeFromCart(item.product_id)">
                    <i class="fa fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Cart Summary -->
        <div class="col-12 col-lg-4">
          <div class="card shadow-sm p-4">
            <h4 class="mb-3 fw-bold">Order Summary</h4>
            <div class="d-flex justify-content-between mb-2">
              <span>Items ({{ cart.totalCount }})</span>
              <span>₹{{ cart.totalPrice }}</span>
            </div>
            <div class="d-flex justify-content-between mb-3">
              <span>Delivery</span>
              <span class="text-success">Free</span>
            </div>
            <hr />
            <div class="d-flex justify-content-between mb-3 fw-bold">
              <span>Total</span>
              <span>₹{{ cart.totalPrice }}</span>
            </div>

            <RouterLink
              to="/checkout"
              class="btn btn-color-secondary text-white w-100"
              v-blur-on-click
            >
              Proceed to Checkout
            </RouterLink>
            <RouterLink to="/" class="btn btn-link text-decoration-none d-block mt-3 text-center text-muted">
              <i class="fa fa-arrow-left me-2"></i>Continue Shopping
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-5">
      <h5 class="mb-3">Your cart is empty</h5>
      <RouterLink to="/" class="btn btn-outline-success">Start Shopping</RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/useCartStore'
import { fullImageUrl } from '@/utilities/otherUtils.ts'
const cart = useCartStore()

// <script setup>
const decreaseQty = (item: any) => {
  if (item.quantity > 1) {
    cart.updateQuantity(item.product_id, item.quantity - 1)
  }
}
const increaseQty = (item: any) => {
  cart.updateQuantity(item.product_id, item.quantity + 1)
}
</script>

<style scoped>
.cart-page h2 {
  font-size: 1.75rem;
}

.card {
  border-radius: 0.75rem;
}

@media (max-width: 576px) {
  .btn-group .btn {
    padding: 0.3rem 0.6rem;
    font-size: 14px;
  }
  .btn-group span {
    font-size: 14px;
  }
  .cart-page h2 {
    font-size: 1.5rem;
  }
}
</style>
