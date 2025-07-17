<!-- views/LoginView.vue -->
<template>
  <section class="container py-5" style="max-width: 400px;">
    <h2 class="text-center mb-4">Login to Garden Guruji</h2>

    <form @submit.prevent="handleLogin">
      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input v-model="email" type="email" id="email" class="form-control" required />
      </div>

      <div class="mb-3">
        <label for="password" class="form-label">Password</label>
        <input v-model="password" type="password" id="password" class="form-control" required />
      </div>

      <button type="submit" class="btn btn-success w-100">Login</button>
    </form>

    <div class="text-center mt-3">
      <RouterLink to="/">← Back to Home</RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

const email = ref('')
const password = ref('')
const auth = useAuthStore()
const router = useRouter()

const handleLogin = () => {
  // Simulated login
  auth.login({ id: 1, name: 'Akash Chougale' }) // Replace with API call later
  router.push('/profile')
}
</script>
