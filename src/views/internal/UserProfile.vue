<template>
  <section class="account-page container-fluid py-4 px-lg-5">
    <div class="row gx-lg-5">

      <!-- MENU -->
      <aside class="col-12 col-lg-3 mb-4 mb-lg-0">
        <h4 class="fw-bold mb-3 border-bottom">My Account</h4>

        <ul class="list-group gap-2">
          <li
            v-for="item in menu"
            :key="item.key"
            class="list-group-item list-group-item-action d-flex align-items-center gap-2"
            :class="{ active: section === item.key }"
            @click="item.key === 'logout' ? logout() : section = item.key"
          >
            <i :class="`fa ${item.icon}`" />
            {{ item.label }}
          </li>
        </ul>
      </aside>

      <!-- CONTENT -->
      <main class="col-12 col-lg-9">

        <!-- Dashboard -->
        <div v-if="section === 'dashboard'" class="card p-4">
          <h5>Dashboard</h5>
          <p>Welcome, {{ auth.user?.name || 'there' }}!</p>
        </div>

        <!-- Orders -->
        <div v-else-if="section === 'orders'" class="card p-4">
          <h5>Your Orders</h5>
          <p>No orders yet.</p>
        </div>

        <!-- Addresses (LIVE) -->
        <template v-else-if="section === 'addresses'">
          <div class="d-flex justify-content-lg-end mb-4">
            <button class="btn btn-color-secondary text-white" @click="openCreate">Add New Address</button>
          </div>

          <!-- Create / Edit form -->
          <div v-if="showForm" class="card p-3 mb-4">
            <h6 class="mb-3">{{ form.id ? 'Edit Address' : 'Add Address' }}</h6>

            <form @submit.prevent="submitForm" class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Name</label>
                <input v-model.trim="form.name" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Phone</label>
                <input v-model.trim="form.phone" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Email</label>
                <input type="email" v-model.trim="form.email" class="form-control" required />
              </div>

              <div class="col-12">
                <label class="form-label">Address line 1</label>
                <input v-model.trim="form.address_line1" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Address line 2 (optional)</label>
                <input v-model.trim="form.address_line2" class="form-control" />
              </div>

              <div class="col-md-4">
                <label class="form-label">City</label>
                <input v-model.trim="form.city" class="form-control" required />
              </div>
              <div class="col-md-4">
                <label class="form-label">State</label>
                <input v-model.trim="form.state" class="form-control" required />
              </div>
              <div class="col-md-4">
                <label class="form-label">Postal Code</label>
                <input v-model.trim="form.postal_code" class="form-control" required />
              </div>

              <div class="col-md-6">
                <label class="form-label">Country</label>
                <input v-model.trim="form.country" class="form-control" required />
              </div>

              <div class="col-md-6 d-flex align-items-end">
                <div class="form-check">
                  <input id="isDefault" type="checkbox" class="form-check-input" v-model="form.is_default" />
                  <label class="form-check-label" for="isDefault">Set as preferred</label>
                </div>
              </div>

              <div class="col-12 d-flex gap-2">
                <button class="btn btn-brand" type="submit" :disabled="saving">
                  <span v-if="saving" class="spinner-border spinner-border-sm me-2" />
                  {{ form.id ? 'Update' : 'Save' }}
                </button>
                <button class="btn btn-outline-secondary" type="button" @click="cancelForm">Cancel</button>
              </div>
            </form>
          </div>

          <!-- List -->
          <div v-if="loading" class="text-center py-5">
            <div class="spinner-border text-success" role="status"></div>
          </div>

          <div v-else class="row g-4">
            <div
              v-for="addr in addresses"
              :key="addr.id"
              class="col-12 col-md-6"
            >
              <div :class="['card h-100 addr-card', { ' garden-guruji-border-secondary': addr.is_default }]">
                <div class="card-body">
                  <h6 v-if="addr.is_default" class="text-primary fw-bold mb-2">
                    <i class="fa fa-location-dot me-1"></i>
                    Preferred
                  </h6>
                  <h5 class="fw-semibold">{{ addr.name }}</h5>
                  <p class="mb-1">{{ addr.address_line1 }}</p>
                  <p v-if="addr.address_line2" class="mb-1">{{ addr.address_line2 }}</p>
                  <p class="mb-1">{{ addr.city }}, {{ addr.state }} {{ addr.postal_code }}</p>
                  <p class="text-muted small mb-3">{{ addr.country }} • {{ addr.phone }}</p>

                  <div class="d-flex flex-wrap gap-3 small">
                    <button class="btn-link" @click="openEdit(addr)">Edit</button>

                    <template v-if="!addr.is_default">
                      <span>|</span>
                      <button class="btn-link text-danger" @click="removeAddress(addr.id)">Delete</button>
                      <span>|</span>
                      <button class="btn-link" @click="setDefault(addr.id)">Set Preferred</button>
                    </template>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="!addresses.length && !loading" class="text-center text-muted py-4">
              No addresses yet. Add your first one!
            </div>
          </div>
        </template>

        <!-- Account details -->
        <div v-else-if="section === 'details'" class="card p-4">
          <h5>Account Details</h5>
          <p>Edit your profile information here.</p>
        </div>
      </main>
    </div>




    <!-- Modal -->
    <div class="modal" id="addressModal" tabindex="-1" aria-labelledby="addressModalTitle" aria-hidden="true" data-bs-backdrop="static" data-bs-keyboard="false" >
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="addressModalTitle">{{ form.id ? 'Edit Address' : 'Add Address' }}</h5>
            <i class="fa-solid fa-xmark fa-2x" @click="cancelForm"></i>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitForm" class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Name</label>
                <input v-model.trim="form.name" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Phone</label>
                <input v-model.trim="form.phone" class="form-control" required />
              </div>
              <div class="col-md-12">
                <label class="form-label">Email</label>
                <input type="email" v-model.trim="form.email" class="form-control" required />
              </div>

              <div class="col-12">
                <label class="form-label">Address line 1</label>
                <input v-model.trim="form.address_line1" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Address line 2 (optional)</label>
                <input v-model.trim="form.address_line2" class="form-control" />
              </div>

              <div class="col-md-4">
                <label class="form-label">City</label>
                <input v-model.trim="form.city" class="form-control" required />
              </div>
              <div class="col-md-4">
                <label class="form-label">State</label>
                <input v-model.trim="form.state" class="form-control" required />
              </div>
              <div class="col-md-4">
                <label class="form-label">Postal Code</label>
                <input v-model.trim="form.postal_code" class="form-control" required />
              </div>

              <div class="col-md-6">
                <label class="form-label">Country</label>
                <input v-model.trim="form.country" class="form-control" required />
              </div>

              <div class="col-md-6 d-flex align-items-end">
                <div class="form-check">
                  <input id="isDefault" type="checkbox" class="form-check-input" v-model="form.is_default" />
                  <label class="form-check-label" for="isDefault">Set as preferred</label>
                </div>
              </div>

              <div class="col-12 d-flex gap-2 mt-4">
                <button class="btn btn-color-secondary text-white" type="submit" :disabled="saving">
                  <span v-if="saving" class="spinner-border spinner-border-sm me-2" />
                  {{ form.id ? 'Update' : 'Save' }}
                </button>
                <button class="btn btn-outline-secondary" type="button" @click="cancelForm">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'
import { AddressService, type Address, type AddressPayload } from '@/services/addressService'
import { Toast } from '@/utilities/SweetAlertUtilities'

declare let $: any
declare let Swal: any

const auth   = useAuthStore()
const router = useRouter()

/* menu */
const menu = [
  { key: 'dashboard', icon: 'fa-home',     label: 'Dashboard' },
  { key: 'orders',    icon: 'fa-file',     label: 'Orders' },
  { key: 'addresses', icon: 'fa-map',      label: 'Addresses' },
  { key: 'details',   icon: 'fa-gear',     label: 'Account Details' },
  { key: 'logout',    icon: 'fa-sign-out', label: 'Logout' }
]

/* section */
const section = ref<'dashboard'|'orders'|'addresses'|'details'>('dashboard')

/* Addresses state */
const addresses = ref<Address[]>([])
const loading   = ref(false)
const saving    = ref(false)
const showForm  = ref(false)

/* Form model */
const form = ref<Partial<AddressPayload> & { id?: number }>({
  name: '', phone: '', email: '',
  address_line1: '', address_line2: '',
  city: '', state: '', postal_code: '', country: '',
  is_default: false
})

/* Actions */
function logout () {
  auth.logout()
  router.push('/login')
}

function blankForm() {
  form.value = {
    name: '', phone: '', email: '',
    address_line1: '', address_line2: '',
    city: '', state: '', postal_code: '', country: '',
    is_default: false
  }
}

function openCreate() {
  blankForm()
  //showForm.value = true
  $('#addressModal').modal('show')
}

function openEdit(addr: Address) {
  form.value = { ...addr }  // includes id + fields
  //showForm.value = true
  $('#addressModal').modal('show')
  // don’t force editing is_default here—checkbox remains editable
}

function cancelForm() {
  $('#addressModal').modal('hide')
  showForm.value = false
  blankForm()
}

async function fetchAddresses() {
  try {
    loading.value = true
    addresses.value = await AddressService.getAll()
  } catch (e: any) {
    Toast.fire({ icon: 'error', title: e?.response?.data?.message || 'Failed to load addresses' })
  } finally {
    loading.value = false
  }
}

async function submitForm() {
  try {
    saving.value = true
    if (form.value.id) {
      addresses.value = await AddressService.update(form.value.id, { ...form.value })
      Toast.fire({ icon: 'success', title: 'Address updated' })
    } else {
      addresses.value = await AddressService.create({ ...(form.value as AddressPayload) })
      Toast.fire({ icon: 'success', title: 'Address added' })
    }
    showForm.value = false
    blankForm()
    $('#addressModal').modal('hide')
  } catch (e: any) {
    Toast.fire({ icon: 'error', title: e?.response?.data?.message || 'Save failed' })
  } finally {
    saving.value = false
  }
}

async function removeAddress(id: number) {





  Swal.fire({
    icon: 'question',
    title: 'Are you sure you want to delete this address?',
    showCancelButton: true,
    cancelButtonText: 'No',
    confirmButtonText: 'Yes',
    customClass: {
      cancelButton: 'btn btn-outline-secondary',
      confirmButton: 'btn btn-color-secondary'
    }
  }).then(async (result: any) => {
    if (result.isConfirmed) {
      try {
        addresses.value = await AddressService.remove(id)
        Toast.fire({ icon: 'success', title: 'Address deleted' })
      } catch (e: any) {
        Toast.fire({ icon: 'error', title: e?.response?.data?.message || 'Delete failed' })
      }


    } else {
      //Swal.fire('Änderungen werden nicht gespeichert', '', 'info')
    }
  })







}

async function setDefault(id: number) {
  try {
    addresses.value = await AddressService.setDefault(id)
    Toast.fire({ icon: 'success', title: 'Preferred address updated' })
  } catch (e: any) {
    Toast.fire({ icon: 'error', title: e?.response?.data?.message || 'Operation failed' })
  }
}

/* Load addresses only when the Addresses tab is active */
watch(section, (val) => {
  if (val === 'addresses') fetchAddresses()
})

onMounted(() => {
  if (section.value === 'addresses') fetchAddresses()
})
</script>

<style scoped>
.account-page{ background:#fafbfc; }
.btn-brand  { background:#1673b6; color:#fff; }
.btn-brand:hover{ background:#125e95; }

.list-group-item.active{ background:#e6f5ea; color:#2d6a4f; border-color:#e6f5ea; }
.list-group-item{ border:1px solid #e8e8e8; border-radius:8px; cursor:pointer; }

.addr-card{ border:1px solid #e0e0e0; border-radius:8px; }
.addr-card.border-primary{ border-width:2px; }

.btn-link{ border:0; padding:0; background:none; cursor:pointer; }
.btn-link:hover{text-decoration:underline;}
</style>
