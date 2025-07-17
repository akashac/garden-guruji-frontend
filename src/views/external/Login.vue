<template>
  <div class="container py-5" style="max-width: 480px;">
    <h2 class="mb-4 text-center">Login to Garden Guruji</h2>

    <form @submit.prevent="handleLogin">
      <div class="mb-3">
        <label>Email</label>
        <input type="email" v-model="email" required class="form-control" placeholder="you@example.com" />
      </div>

      <div class="mb-3">
        <label>Password</label>
        <input type="password" v-model="password" required class="form-control" placeholder="Your password" />
      </div>

      <div class="mb-3 d-flex justify-content-between align-items-center">
        <RouterLink to="/reset-password" class="small text-black">Forgot Password?</RouterLink>
      </div>

      <button type="submit" class="btn btn-color-secondary text-white w-100">Login</button>

      <!-- Footer -->
      <p class="mt-3">
        Don't have an account?
        <RouterLink to="/register" class="fw-semibold text-gg-secondary">Create one</RouterLink>
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'


const email = ref('')
const password = ref('')
const router = useRouter()

const handleLogin = () => {
  if (!email.value || !password.value) {
    //toast.error('Please fill in all fields')
    return
  }
  // Simulate login
  if (email.value === 'test@example.com' && password.value === 'password') {
    console.log(password)
    //toast.success('Login successful!')
    router.push('/profile')
  } else {
    //toast.error('Invalid credentials')
  }
}

const loginWithGoogle = () => {
  //toast.success('Google Login triggered (integrate Firebase or OAuth)')
}
</script>
