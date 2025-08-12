<template>
  <section class="account-page container-fluid py-4 px-lg-5">
    <div class="row gx-lg-5">

      <!--──────────  MENU  -->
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

      <!--──────────  CONTENT  -->
      <main class="col-12 col-lg-9">

        <!-- Dashboard -->
        <div v-if="section === 'dashboard'" class="card p-4">
          <h5>Dashboard</h5>
          <p>Welcome back, {{ auth.user?.name || 'there' }}!</p>
        </div>

        <!-- Orders -->
        <div v-else-if="section === 'orders'" class="card p-4">
          <h5>Your Orders</h5>
          <p>No orders yet.</p>
        </div>

        <!-- Addresses -->
        <template v-else-if="section === 'addresses'">
          <div class="d-flex justify-content-lg-end mb-4">
            <button class="btn btn-brand">Add New Address</button>
          </div>

          <div class="row g-4">
            <div
              v-for="addr in addresses"
              :key="addr.id"
              class="col-12 col-md-6"
            >
              <div
                :class="['card h-100 addr-card', { 'border-primary': addr.preferred }]"
              >
                <div class="card-body">
                  <h6
                    v-if="addr.preferred"
                    class="text-primary fw-bold mb-2"
                  >
                    <i class="fa fa-location-dot me-1"></i>
                    Preferred
                  </h6>
                  <h5 class="fw-semibold">{{ addr.name }}</h5>
                  <p class="mb-3">{{ addr.line1 }}</p>

                  <div class="d-flex gap-2 small">
                    <button class="btn-link" @click="editAddress(addr.id)">Edit</button>

                    <template v-if="!addr.preferred">
                      <span>|</span>
                      <button class="btn-link text-danger" @click="removeAddress(addr.id)">Delete</button>
                      <span>|</span>
                      <button class="btn-link" @click="setDefault(addr.id)">Set Preferred</button>
                    </template>
                  </div>
                </div>
              </div>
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
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

/* Pinia / router */
const auth   = useAuthStore()
const router = useRouter()

/* menu items */
const menu = [
  { key: 'dashboard', icon: 'fa-home',     label: 'Dashboard' },
  { key: 'orders',    icon: 'fa-file',     label: 'Orders' },
  { key: 'addresses', icon: 'fa-map',      label: 'Addresses' },
  { key: 'details',   icon: 'fa-gear',     label: 'Account Details' },
  { key: 'logout',    icon: 'fa-sign-out', label: 'Logout' }
]

/* active section */
const section = ref<'dashboard'|'orders'|'addresses'|'details'>('dashboard')

/* Log-out */
function logout () {
  auth.logout()
  router.push('/login')
}

/* demo addresses – replace with API later */
interface Addr { id:number; name:string; line1:string; preferred?:boolean }
const addresses = ref<Addr[]>([
  { id:1,name:'Akash Chougale',line1:'123 Green St, City',preferred:true },
  { id:2,name:'Akash Chougale',line1:'456 Blossom Rd, City' }
])
function setDefault(id:number){ addresses.value.forEach(a=>a.preferred=a.id===id) }
function editAddress(id:number){ /* show modal */ }
function removeAddress(id:number){ addresses.value=addresses.value.filter(a=>a.id!==id) }
</script>

<style scoped>
.account-page{ background:#fafbfc; }
.btn-brand  { background:#1673b6; color:#fff; }
.btn-brand:hover{ background:#125e95; }

/* menu */
.list-group-item.active{ background:#e6f5ea; color:#2d6a4f; border-color:#e6f5ea; }
.list-group-item{ border:1px solid #e8e8e8; border-radius:8px; cursor:pointer; }

/* addresses */
.addr-card{ border:1px solid #e0e0e0; border-radius:8px; }
.addr-card.border-primary{ border-width:2px; }

/* link-style buttons */
.btn-link{ border:0; padding:0; background:none; cursor:pointer; }
.btn-link:hover{text-decoration:underline;}
</style>
