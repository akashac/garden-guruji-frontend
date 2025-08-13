<template>

  <!-- Top Strip -->
  <div class="bg-dark text-white small px-3 py-1 d-none d-md-flex justify-content-between align-items-center">
    <div>Welcome to Garden Guruji!</div>
    <!--
    <div>
      <a href="#" class="text-white text-decoration-none mx-2">Language</a>
      <a href="#" class="text-white text-decoration-none mx-2">Help</a>
      <a href="#" class="text-white text-decoration-none mx-2">Sign In</a>
    </div>
    -->
  </div>

  <nav class="navbar navbar-expand-lg navbar-dark bg-secondary-color px-3 py-2 sticky-top shadow-sm">
    <div class="container-fluid">
      <!-- Hamburger (mobile) -->
      <button class="btn text-white d-lg-none me-2" @click="mobileOpen = true">
        <i class="fa fa-bars fa-lg"></i>
      </button>

      <!-- Logo -->
      <RouterLink to="/" class="navbar-brand d-flex align-items-center me-3">
        <img src="@/assets/images/logo.png" alt="Garden Guruji" width="48" />
      </RouterLink>



      <!-- Main Nav (Desktop Only) -->
      <div class="collapse navbar-collapse mt-3 mt-lg-0 justify-content-lg-center d-none d-lg-block">
        <ul class="navbar-nav gap-3">
          <!-- Dropdowns -->
          <!--
          <li class="nav-item dropdown hover-dropdown" v-for="(item, idx) in dropdownMenus" :key="idx">
            <a
              class="nav-link dropdown-toggle text-white"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              {{ item.label }}
            </a>
            <ul class="dropdown-menu p-3" style="min-width: 300px;">
              <li
                v-for="sub in item.submenu"
                :key="sub.label"
              >
                <RouterLink class="dropdown-item" :to="sub.path">{{ sub.label }}</RouterLink>
              </li>
            </ul>
          </li>

          -->
          <!-- Static menu items -->

          <li class="nav-item" v-for="item in staticLinks" :key="item.label">
            <RouterLink
              :to="item.path"
              class="nav-link text-white"
              :class="{ active: route.path === item.path }"
            >
              {{ item.label }}
            </RouterLink>
          </li>

        </ul>
      </div>



      <!-- Search -->
      <form class="d-none d-lg-flex flex-grow-1 mx-3">
        <div class="input-group w-100">
          <input
            type="text"
            class="form-control"
            v-model="searchQuery"
            placeholder="Search plants, tools, etc..."
          />
          <button class="btn btn-success"><i class="fa fa-search"></i></button>
        </div>
      </form>

      <!-- Right Icons -->
      <div class="d-flex align-items-center">
        <button @click="handleUserClick" class="btn text-white" v-blur-on-click>
          <i class="fa fa-user fa-lg"></i>
        </button>
        <RouterLink to="/cart" class="text-white position-relative">
          <i class="fa fa-cart-shopping fa-lg"></i>
          <span
            v-if="cart.totalCount > 0"
            class="position-absolute top-0 start-100 translate-middle badge bg-danger"
          >
            {{ cart.totalCount }}
          </span>
        </RouterLink>
      </div>
    </div>
  </nav>

  <!-- Mobile Menu -->
  <MobileMenu :isOpen="mobileOpen" @close="mobileOpen = false" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import MobileMenu from '@/components/MobileMenu.vue'
import { dropdownMenus, staticLinks } from '@/utilities/navmenu'
import { useCartStore } from '@/stores/useCartStore'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'


const route = useRoute()
const mobileOpen = ref(false)
const searchQuery = ref('')
const cart = useCartStore()
const router = useRouter()
const auth = useAuthStore()

const handleUserClick = () => {
  // make sure token is loaded after a hard refresh
  if (!auth.token && typeof auth.hydrateFromStorage === 'function') {
    auth.hydrateFromStorage()
  }

  if (auth.isLoggedIn) {
    router.push({ name: 'Profile' })
  } else {
    router.push({ name: 'Login', query: { redirect: '/profile' } })
  }
}

</script>

<style scoped>
.bg-secondary-color {
  background-color: #558948;
}

.nav-link.active {
  font-weight: bold;
  border-bottom: 2px solid white;
}

.dropdown-menu {
  background-color: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.dropdown-item {
  color: #333;
}
.dropdown-item:hover {
  background-color: #e6f5ea;
  color: #2d6a4f;
}
/* Hide default caret from Bootstrap dropdown */
.navbar .dropdown-toggle::after {
  display: none;
}

/* Hover dropdown behavior for desktop only */
@media (min-width: 992px) {
  .hover-dropdown:hover .dropdown-menu {
    display: block;
    margin-top: 0;
  }

  .dropdown-menu {
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
  }

  .hover-dropdown:hover .dropdown-menu {
    opacity: 1;
    visibility: visible;
  }
}
</style>
