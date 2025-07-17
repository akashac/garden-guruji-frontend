<template>
  <Navbar />

  <!-- Loader shown on route change -->
  <Loader v-if="loader.isLoading" />

  <!-- Animated Route Transitions -->
  <Transition name="fade" mode="out-in">
    <router-view />
  </Transition>

  <!--<CookieConsent />-->
  <Footer />
</template>

<script setup lang="ts">
import Footer from '@/components/Footer.vue'
import Navbar from './components/Navbar.vue'
import Loader from '@/components/Loader.vue'
import { useLoaderStore } from '@/stores/useLoaderStore'

const loader = useLoaderStore()
</script>

<style>
/* Fade transition for route change */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
