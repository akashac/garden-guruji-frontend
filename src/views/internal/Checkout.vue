<template>
  <section class="container py-5">
    <h2 class="mb-4 text-center">Checkout</h2>

    <div class="row g-4">
      <!-- Left Side: Address & Payment -->
      <div class="col-md-7">
        <form @submit.prevent="placeOrder">
          <div class="mb-4">
            <h4 class="mb-3">Shipping Details</h4>
            <div class="row g-3">
              <div class="col-md-6">
                <input v-model="shipping.name" type="text" class="form-control" placeholder="Full Name" required />
              </div>
              <div class="col-md-6">
                <input v-model="shipping.phone" type="tel" class="form-control" placeholder="Phone Number" required />
              </div>
              <div class="col-12">
                <input v-model="shipping.email" type="email" class="form-control" placeholder="Email" required />
              </div>
              <div class="col-12">
                <input v-model="shipping.address" type="text" class="form-control" placeholder="Address" required />
              </div>
              <div class="col-md-6">
                <input v-model="shipping.city" type="text" class="form-control" placeholder="City" required />
              </div>
              <div class="col-md-6">
                <input v-model="shipping.pincode" type="text" class="form-control" placeholder="Pincode" required />
              </div>
            </div>
          </div>

          <div class="mb-4">
            <h4 class="mb-3">Payment Method</h4>
            <div class="form-check mb-2">
              <input class="form-check-input" type="radio" id="cod" value="cod" v-model="payment" checked />
              <label for="cod" class="form-check-label">Cash on Delivery</label>
            </div>
            <div class="form-check">
              <input class="form-check-input" type="radio" id="online" value="online" v-model="payment" />
              <label for="online" class="form-check-label">UPI / Net Banking</label>
            </div>
          </div>
        </form>
      </div>

      <!-- Right Side: Cart Summary -->
      <div class="col-md-5">
        <div class="border p-4 rounded bg-light shadow-sm">
          <h5 class="mb-3">Order Summary</h5>
          <ul class="list-group mb-3">
            <li
              class="list-group-item d-flex justify-content-between align-items-center"
              v-for="item in cart.items"
              :key="item.id"
            >
              <div>
                <strong>{{ item.name }}</strong><br />
                <small>Qty: {{ item.quantity }}</small>
              </div>
              <span>₹{{ item.price * item.quantity }}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between">
              <strong>Total</strong>
              <strong>₹{{ cart.totalPrice }}</strong>
            </li>
          </ul>
          <button class="btn btn-color-secondary text-white w-100" @click="placeOrder">Place Order</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCartStore } from '@/stores/useCartStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { useRouter } from 'vue-router'

const cart = useCartStore()
const auth = useAuthStore()

const router = useRouter()

const shipping = ref({
  name: auth.user?.name || '',
  email: '',
  phone: '',
  address: '',
  city: '',
  pincode: ''
})

const payment = ref('cod')

const placeOrder = () => {
  if (!shipping.value.name || !shipping.value.phone || !shipping.value.address) {
    //toast.error('Please fill all required shipping fields')
    return
  }

  //toast.success('🎉 Order placed successfully!')
  cart.clearCart()
  router.push('/')
}
</script>
