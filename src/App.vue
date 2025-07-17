<template>
  <Navbar />
  <router-view />
  <!--<CookieConsent />-->
  <Footer />
</template>

<script setup lang="ts">
import Footer from '@/components/Footer.vue'
import Navbar from './components/Navbar.vue'
//import CookieConsent from '@/components/CookieConsent.vue'
//import { useAuthStore } from '@/stores/useAuthStore'

//const authStore = useAuthStore()

// Start tracking inactivity when the app loads
//authStore.startTracking()
</script>

<style scoped>

</style>
