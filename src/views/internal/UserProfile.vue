<!-- views/UserProfile.vue -->
<template>
  <section class="container py-5" style="max-width: 600px;">
    <h2 class="mb-4">Welcome, {{ auth.user?.name }}</h2>

    <div class="card">
      <div class="card-body">
        <p><strong>User ID:</strong> {{ auth.user?.id }}</p>
        <p><strong>Email:</strong> user@example.com</p> <!-- optional: bind real data -->
        <button class="btn btn-outline-danger mt-3" @click="logout">Logout</button>
      </div>
    </div>

    <div class="mt-4">
      <RouterLink to="/" class="btn btn-secondary">← Back to Home</RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

const auth = useAuthStore()
const router = useRouter()

const logout = () => {
  auth.logout()
  router.push('/login')
}
</script>
