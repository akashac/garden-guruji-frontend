<!-- src/views/internal/Checkout.vue -->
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
              <div class="vstack gap-2">
                <label
                  v-for="addr in addresses"
                  :key="addr.id"
                  class="addr-radio form-check p-3 border rounded"
                  :class="{ 'is-selected': selectedAddressId === addr.id }"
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
                      {{ addr.name }}
                      <span v-if="addr.is_default" class="badge bg-success ms-2">Default</span>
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
                  <button class="btn btn-color-secondary text-white" :disabled="savingAddr">
                    <span v-if="savingAddr" class="spinner-border spinner-border-sm me-2" />
                    Save Address
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <!-- Payment (ONLINE ONLY) -->
        <div class="card mb-4">
          <div class="card-body">
            <h4 class="mb-3">Payment Method</h4>

            <div class="vstack gap-2">
              <label class="pay-radio form-check p-3 border rounded" :class="{ 'is-selected': payment === 'upi' }">
                <input class="form-check-input me-2" type="radio" value="upi" v-model="payment" />
                <span class="fw-semibold">
                  <i class="fa fa-mobile-screen me-2"></i> UPI (GPay/PhonePe/Paytm)
                </span>
                <div class="small text-muted">Pay using UPI apps or UPI ID.</div>
              </label>

              <label class="pay-radio form-check p-3 border rounded" :class="{ 'is-selected': payment === 'netbanking' }">
                <input class="form-check-input me-2" type="radio" value="netbanking" v-model="payment" />
                <span class="fw-semibold">
                  <i class="fa fa-building-columns me-2"></i> NetBanking
                </span>
                <div class="small text-muted">Pay securely via your bank account.</div>
              </label>

              <label class="pay-radio form-check p-3 border rounded" :class="{ 'is-selected': payment === 'card' }">
                <input class="form-check-input me-2" type="radio" value="card" v-model="payment" />
                <span class="fw-semibold">
                  <i class="fa fa-credit-card me-2"></i> Credit / Debit Card
                </span>
                <div class="small text-muted">Visa, Mastercard, RuPay, etc.</div>
              </label>
            </div>

            <!-- Optional: method-specific inputs -->
            <div class="mt-3" v-if="payment === 'upi'">
              <label class="form-label small">Enter UPI ID (optional)</label>
              <input class="form-control" v-model.trim="paymentMeta.upiId" placeholder="name@bank" />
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
              :key="(item as any).product_id ?? (item as any).id"
            >
              <div>
                <strong>{{ item.name }}</strong><br />
                <small>Qty: {{ item.quantity }}</small>
              </div>
              <span>₹{{ (item.price * item.quantity).toFixed(2) }}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between">
              <strong>Total</strong>
              <strong>₹{{ cart.totalPrice.toFixed(2) }}</strong>
            </li>
          </ul>
          <button
            class="btn btn-color-secondary text-white w-100"
            :disabled="placing || !selectedAddressId || !cart.items.length"
            @click="payAndPlaceOrder"
          >
            <span v-if="placing" class="spinner-border spinner-border-sm me-2" />
            Pay & Place Order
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
import { PaymentService } from '@/services/paymentService'
import { loadRazorpay } from '@/utilities/loadRazorpay'
import { useRouter } from 'vue-router'
import { Toast } from '@/utilities/SweetAlertUtilities'

const cart = useCartStore()
const router = useRouter()

/* Addresses */
const addresses = ref<Address[]>([])
const selectedAddressId = ref<number | null>(null)
const showNewAddress = ref(false)
const savingAddr = ref(false)

/* New address form */
const newAddr = ref<AddressCreatePayload>({
  name: '', phone: '', email: '',
  address_line1: '', address_line2: '',
  city: '', state: '', postal_code: '', country: '',
  is_default: false
})

/* Payment (online only) */
const payment = ref<'upi' | 'netbanking' | 'card'>('upi')
const paymentMeta = ref<{ upiId?: string }>({})
const placing = ref(false)

/* Normalize API responses */
function normalizeAddressResponse(res: any) {
  const list: Address[] = Array.isArray(res) ? res : (res?.addresses ?? [])
  const defaultId: number | null = Array.isArray(res)
    ? (list.find(a => a.is_default)?.id ?? null)
    : (res?.default_address_id ?? null)
  return { list, defaultId }
}

onMounted(async () => {
  const res = await AddressService.getAll()
  const { list, defaultId } = normalizeAddressResponse(res)
  addresses.value = [...list].sort((a, b) => Number(b.is_default) - Number(a.is_default))
  if (defaultId) selectedAddressId.value = defaultId
  else if (addresses.value.length) selectedAddressId.value = addresses.value[0].id
  else showNewAddress.value = true
})

async function saveNewAddress() {
  if (!newAddr.value.name || !newAddr.value.phone || !newAddr.value.address_line1 || !newAddr.value.city || !newAddr.value.postal_code) {
    Toast.fire({ icon: 'error', title: 'Please fill all required address fields.' })
    return
  }
  try {
    savingAddr.value = true
    const created = await AddressService.create(newAddr.value)
    const res = await AddressService.getAll()
    const { list } = normalizeAddressResponse(res)
    addresses.value = [...list].sort((a, b) => Number(b.is_default) - Number(a.is_default))
    selectedAddressId.value = created?.id ?? list.find(a => a.is_default)?.id ?? (list[0]?.id ?? null)
    showNewAddress.value = false
    Toast.fire({ icon: 'success', title: 'Address saved' })
  } finally {
    savingAddr.value = false
  }
}

function methodsForRazorpay(selected: 'upi'|'netbanking'|'card') {
  return {
    upi:        selected === 'upi',
    netbanking: selected === 'netbanking',
    card:       selected === 'card'
  }
}

async function payAndPlaceOrder() {
  if (!cart.items.length) return Toast.fire({ icon: 'error', title: 'Your cart is empty.' })
  if (!selectedAddressId.value) return Toast.fire({ icon: 'error', title: 'Please select an address.' })

  placing.value = true
  try {
    // 1) Ask backend to create local+gateway order using server-side cart
    const created = await PaymentService.createOrder({
      address_id: selectedAddressId.value,
      payment_method: payment.value,
      payment_meta: paymentMeta.value
    })

    // 2) Load Razorpay widget
    const loaded = await loadRazorpay()
    if (!loaded) {
      Toast.fire({ icon: 'error', title: 'Unable to load payment gateway.' })
      placing.value = false
      return
    }

    // 3) Open checkout
    const options: any = {
      key: created.key_id,
      amount: created.amount_paise,
      currency: created.currency,
      name: 'Garden Guruji',
      description: `Order #${created.order_id}`,
      order_id: created.razorpay_order_id,
      prefill: created.prefill || {},
      theme: { color: '#2d6a4f' },
      method: methodsForRazorpay(payment.value), // show only the chosen family
      handler: async (resp: any) => {
        try {
          await PaymentService.verify({
            order_id: created.order_id,
            razorpay_order_id: resp.razorpay_order_id,
            razorpay_payment_id: resp.razorpay_payment_id,
            razorpay_signature: resp.razorpay_signature
          })
          Toast.fire({ icon: 'success', title: 'Payment successful!' })
          await cart.clearCart()
          router.push({ name: 'Profile' })
        } catch (e: any) {
          Toast.fire({ icon: 'error', title: e?.response?.data?.message || 'Verification failed' })
        }
      },
      modal: {
        ondismiss: () => {
          // user closed without paying; optionally notify server
        }
      }
    }

    const rzp = new (window as any).Razorpay(options)
    rzp.open()
  } catch (e: any) {
    Toast.fire({ icon: 'error', title: e?.response?.data?.message || 'Checkout init failed' })
  } finally {
    placing.value = false
  }
}
</script>

<style scoped>
/* Address radios */
.addr-radio {
  border: 1.5px solid var(--bs-border-color, #dee2e6);
  cursor: pointer;
  transition: border-color .15s ease, box-shadow .15s ease, background-color .15s ease;
}
.addr-radio .form-check-input {
  position: static;
  float: none;
  margin-top: .2rem;
  margin-right: .5rem;
}
.addr-radio.is-selected {
  border-color: var(--bs-success);
  background: rgba(25,135,84,.06);
  box-shadow: 0 0 0 3px rgba(25,135,84,.25);
}
.addr-radio .form-check-input:checked {
  background-color: var(--bs-success);
  border-color: var(--bs-success);
}
.addr-radio:has(.form-check-input:checked) {
  border-color: var(--bs-success);
  background: rgba(25,135,84,.06);
  box-shadow: 0 0 0 3px rgba(25,135,84,.25);
}

/* Payment radios */
.pay-radio {
  border: 1.5px solid var(--bs-border-color, #dee2e6);
  cursor: pointer;
  transition: border-color .15s ease, box-shadow .15s ease, background-color .15s ease;
}
.pay-radio .form-check-input {
  position: static;
  float: none;
  margin-top: .2rem;
  margin-right: .5rem;
}
.pay-radio.is-selected {
  border-color: var(--bs-success);
  background: rgba(25,135,84,.06);
  box-shadow: 0 0 0 3px rgba(25,135,84,.25);
}
.pay-radio .form-check-input:checked {
  background-color: var(--bs-success);
  border-color: var(--bs-success);
}
.pay-radio:has(.form-check-input:checked) {
  border-color: var(--bs-success);
  background: rgba(25,135,84,.06);
  box-shadow: 0 0 0 3px rgba(25,135,84,.25);
}
</style>
