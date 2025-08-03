<template>
  <div v-show="isOpen" class="mobile-menu-overlay" @click.self="closeMenu">
    <div class="mobile-menu-panel">
      <!-- Header -->
      <div class="d-flex justify-content-between align-items-center p-3 border-bottom bg-light">
        <h5 class="mb-0 fw-bold">Menu</h5>
        <button class="btn" @click="closeMenu"><i class="fa fa-times"></i></button>
      </div>

      <!-- Main Navigation -->
      <div class="px-3 py-3">
        <ul class="list-unstyled">
          <!-- Dropdown-style expandable menus -->
          <li v-for="menu in dropdownMenus" :key="menu.label" class="mb-2">
            <div
              class="d-flex justify-content-between align-items-center fw-medium text-dark py-1"
              @click="toggleMenu(menu.label)"
              style="cursor: pointer;"
            >
              {{ menu.label }}
              <i class="fa" :class="openMenus[menu.label] ? 'fa-chevron-up' : 'fa-chevron-down'"></i>
            </div>
            <ul v-show="openMenus[menu.label]" class="list-unstyled ms-3 mt-2">
              <li
                v-for="sub in menu.submenu"
                :key="sub.label"
                class="mb-1"
              >
                <RouterLink :to="sub.path" class="text-dark text-decoration-none" @click="closeMenu">
                  {{ sub.label }}
                </RouterLink>
              </li>
            </ul>
          </li>

          <!-- Static nav links -->
          <li v-for="link in staticLinks" :key="link.label" class="mb-2 mt-3">
            <RouterLink :to="link.path" class="text-dark text-decoration-none fw-medium" @click="closeMenu">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>

        <hr />

        <!-- Account/Orders -->
        <!--
        <RouterLink to="/orders" class="text-dark text-decoration-none d-block my-2 fw-medium" @click="closeMenu">
          Returns & Orders
        </RouterLink>
        <RouterLink to="/account" class="text-dark text-decoration-none d-block my-2 fw-medium" @click="closeMenu">
          Account & Lists
        </RouterLink>
        -->
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { dropdownMenus, staticLinks } from '@/utilities/navmenu'

const emit = defineEmits(['close'])
defineProps<{ isOpen: boolean }>()

const closeMenu = () => emit('close')

// Dropdown-style menu like Ugaoo



// Track which dropdowns are open
const openMenus = reactive<Record<string, boolean>>({})
const toggleMenu = (label: string) => {
  openMenus[label] = !openMenus[label]
}
</script>

<style scoped>
.mobile-menu-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 1050;
}
.mobile-menu-panel {
  width: 270px;
  max-width: 80%;
  background-color: #fff;
  height: 100vh;
  overflow-y: auto;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.2);
}
</style>
