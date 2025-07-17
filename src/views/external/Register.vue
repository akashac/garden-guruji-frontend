<template>
  <div class="container py-5" style="max-width: 480px;">
    <h2 class="mb-4 text-center">Create Account</h2>

    <form @submit.prevent="handleRegister">
      <div class="mb-3">
        <label>Name</label>
        <input type="text" v-model="name" required class="form-control" />
      </div>

      <div class="mb-3">
        <label>Email</label>
        <input type="email" v-model="email" required class="form-control" />
      </div>

      <div class="mb-3">
        <label>Password</label>
        <input type="password" v-model="password" required class="form-control" />
      </div>

      <button type="submit" class="btn btn-color-secondary text-white w-100">Create Account</button>

      <div class="text-center my-3">OR</div>

      <!-- Social Login -->
      <button class="btn btn-outline-danger w-100 mb-2" @click="loginWithGoogle">
        <i class="fa-brands fa-google me-2"></i> Continue with Google
      </button>

      <p class="mt-3">
        Already have an account?
        <RouterLink to="/login" class="fw-semibold text-gg-secondary">Login</RouterLink>
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import { useRouter } from 'vue-router'

const name = ref('')
const email = ref('')
const password = ref('')

const router = useRouter()

const handleRegister = () => {
  if (!name.value || !email.value || !password.value) {
    //toast.error('All fields are required')
    return
  }

  // Simulate success
  // toast.success('Account created! Please login.')
  router.push('/login')
}
</script>
