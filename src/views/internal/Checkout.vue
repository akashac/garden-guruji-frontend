<template>
  <section class="container py-5">
    <h2 class="mb-4 text-center">Checkout</h2>

    <div class="row g-4">
      <!-- LEFT: Address & Payment -->
      <div class="col-md-7">
        <!-- Saved addresses -->
        <div class="card mb-4">
          <div class="card-body">
            <h4 class="mb-3">Delivery Address</h4>

            <div v-if="addresses.length">
              <!-- Default appears first; others afterwards -->
              <div class="vstack gap-2">
                <label
                  v-for="addr in addresses"
                  :key="addr.id"
                  class="addr-radio form-check p-3 border rounded"
                  :class="{ 'border-success': selectedAddressId === addr.id }"
                >
                  <input
                    class="form-check-input me-2"
                    type="radio"
                    name="address"
                    :value="addr.id"
                    v-model="selectedAddressId"
                  />
                  <div class="d-inline-block">
                    <div class="fw-semibold">
                      {{ addr.name }} <span v-if="addr.is_default" class="badge bg-success ms-2">Default</span>
                    </div>
                    <div class="small text-muted">
                      {{ addr.address_line1 }}<span v-if="addr.address_line2">, {{ addr.address_line2 }}</span>,
                      {{ addr.city }}<span v-if="addr.state">, {{ addr.state }}</span>
                      - {{ addr.postal_code }}
                      <span v-if="addr.country">, {{ addr.country }}</span>
                    </div>
                    <div class="small text-muted mt-1">
                      <i class="fa fa-phone me-1"></i>{{ addr.phone }}
                      <span v-if="addr.email"> · <i class="fa fa-envelope ms-1 me-1"></i>{{ addr.email }}</span>
                    </div>
                  </div>
                </label>
              </div>

              <div class="mt-3">
                <button class="btn btn-outline-secondary btn-sm" @click="showNewAddress = !showNewAddress">
                  <i class="fa fa-plus me-1"></i>
                  {{ showNewAddress ? 'Close new address form' : 'Use a new address' }}
                </button>
              </div>
            </div>

            <!-- No addresses yet -->
            <div v-else class="text-muted">
              You don’t have any saved address. Please add one below.
            </div>
          </div>
        </div>

        <!-- New address form -->
        <div class="card mb-4" v-if="showNewAddress || !addresses.length">
          <div class="card-body">
            <h5 class="mb-3">Add New Address</h5>
            <form @submit.prevent="saveNewAddress">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Full Name</label>
                  <input v-model.trim="newAddr.name" type="text" class="form-control" required />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Phone</label>
                  <input v-model.trim="newAddr.phone" type="tel" class="form-control" required />
                </div>
                <div class="col-md-12">
                  <label class="form-label">Email (optional)</label>
                  <input v-model.trim="newAddr.email" type="email" class="form-control" />
                </div>
                <div class="col-md-12">
                  <label class="form-label">Address Line 1</label>
                  <input v-model.trim="newAddr.address_line1" type="text" class="form-control" required />
                </div>
                <div class="col-md-12">
                  <label class="form-label">Address Line 2 (optional)</label>
                  <input v-model.trim="newAddr.address_line2" type="text" class="form-control" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">City</label>
                  <input v-model.trim="newAddr.city" type="text" class="form-control" required />
                </div>
                <div class="col-md-6">
                  <label class="form-label">State (optional)</label>
                  <input v-model.trim="newAddr.state" type="text" class="form-control" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Pincode</label>
                  <input v-model.trim="newAddr.postal_code" type="text" class="form-control" required />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Country (optional)</label>
                  <input v-model.trim="newAddr.country" type="text" class="form-control" />
                </div>

                <div class="col-12">
                  <div class="form-check">
                    <input id="asDefault" class="form-check-input" type="checkbox" v-model="newAddr.is_default" />
                    <label for="asDefault" class="form-check-label">Set as default address</label>
                  </div>
                </div>

                <div class="col-12">
                  <button class="btn btn-color-secondary text-white">
                    Save Address
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <!-- Payment -->
        <div class="card mb-4">
          <div class="card-body">
            <h4 class="mb-3">Payment Method</h4>
            <div class="form-check mb-2">
              <input class="form-check-input" type="radio" id="cod" value="cod" v-model="payment" />
              <label for="cod" class="form-check-label">Cash on Delivery</label>
            </div>
            <div class="form-check">
              <input class="form-check-input" type="radio" id="online" value="online" v-model="payment" />
              <label for="online" class="form-check-label">UPI / Net Banking</label>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT: Summary -->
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
          <button class="btn btn-color-secondary text-white w-100" :disabled="placing" @click="placeOrder">
            <span v-if="placing" class="spinner-border spinner-border-sm me-2" />
            Place Order
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCartStore } from '@/stores/useCartStore'
import { AddressService, type Address, type AddressCreatePayload } from '@/services/addressService'
import { OrderService } from '@/services/orderService'
import { useRouter } from 'vue-router'
import { Toast } from '@/utilities/SweetAlertUtilities'

const cart = useCartStore()
const router = useRouter()

const addresses = ref<Address[]>([])
const selectedAddressId = ref<number | null>(null)
const showNewAddress = ref(false)
const placing = ref(false)

const newAddr = ref<AddressCreatePayload>({
  name: '',
  phone: '',
  email: '',
  address_line1: '',
  address_line2: '',
  city: '',
  state: '',
  postal_code: '',
  country: '',
  is_default: false
})

const payment = ref<'cod' | 'online'>('cod')

onMounted(async () => {
  const { addresses: list, default_address_id } = await AddressService.list()
  // default first, others after (API already sorts, but ensure anyway)
  addresses.value = [...list].sort((a, b) => Number(b.is_default) - Number(a.is_default))
  if (default_address_id) {
    selectedAddressId.value = default_address_id
  } else if (addresses.value.length) {
    selectedAddressId.value = addresses.value[0].id
  } else {
    showNewAddress.value = true
  }
})

async function saveNewAddress() {
  // minimal client validation
  if (!newAddr.value.name || !newAddr.value.phone || !newAddr.value.address_line1 || !newAddr.value.city || !newAddr.value.postal_code) {
    Toast.fire({ icon: 'error', title: 'Please fill all required address fields.' })
    return
  }
  const saved = await AddressService.create(newAddr.value)
  // refresh list quickly
  const { addresses: list, default_address_id } = await AddressService.list()
  addresses.value = [...list].sort((a, b) => Number(b.is_default) - Number(a.is_default))
  // select the newly created (or default if user set it)
  selectedAddressId.value = saved.id
  showNewAddress.value = false
  Toast.fire({ icon: 'success', title: 'Address saved' })
}

async function placeOrder() {
  if (!cart.items.length) {
    Toast.fire({ icon: 'error', title: 'Your cart is empty.' })
    return
  }
  if (!selectedAddressId.value) {
    Toast.fire({ icon: 'error', title: 'Please select or add a delivery address.' })
    return
  }
  placing.value = true
  try {
    const items = cart.items.map(i => ({
      product_id: i.id,
      quantity: i.quantity,
      price: i.price
    }))
    const res = await OrderService.create({
      address_id: selectedAddressId.value,
      payment_method: payment.value,
      items
    })
    Toast.fire({ icon: 'success', title: 'Order placed!' })
    cart.clearCart()
    router.push({ name: 'Profile' }) // or to an Order Confirmation page
  } catch (e: any) {
    Toast.fire({ icon: 'error', title: e?.response?.data?.message || 'Failed to place order' })
  } finally {
    placing.value = false
  }
}
</script>

<style scoped>
.addr-radio { cursor: pointer; }
.addr-radio .form-check-input { margin-top: 0.35rem; }
.addr-radio.border-success { box-shadow: 0 0 0 2px rgba(25,135,84,.25); }
</style>
