<template>
  <div class="container py-5" style="max-width: 480px;">
    <h2 class="mb-4 text-center">Reset Your Password</h2>

    <form @submit.prevent="handleReset">
      <div class="mb-3">
        <label>Email</label>
        <input type="email" v-model="email" required class="form-control" />
      </div>

      <button type="submit" class="btn btn-color-secondary text-white w-100">Send Reset Link</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'


const email = ref('')


const handleReset = () => {
  if (!email.value) {
    //toast.error('Email is required')
    return
  }
  //toast.success('Reset link sent to your email')
}
</script>
