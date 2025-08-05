<template>
  <div class="container py-5" style="max-width: 480px">
    <h2 class="mb-4 text-center">Login to Garden Guruji</h2>

    <form @submit.prevent="handleLogin" novalidate>
      <!-- Email -->
      <div class="mb-3">
        <label>Email</label>
        <input
          type="email"
          v-model.trim="email"
          required
          class="form-control"
          :class="{ 'is-invalid': errors.email }"
          placeholder="you@example.com"
        />
        <div class="invalid-feedback">{{ errors.email }}</div>
      </div>

      <!-- Password -->
      <div class="mb-3">
        <label>Password</label>
        <input
          type="password"
          v-model="password"
          required
          class="form-control"
          :class="{ 'is-invalid': errors.password }"
          placeholder="&bull;&bull;&bull;&bull;&bull;&bull;"
        />
        <div class="invalid-feedback">{{ errors.password }}</div>
      </div>

      <!-- Forgot link -->
      <div class="mb-3 text-end">
        <RouterLink to="/reset-password" class="small">Forgot password?</RouterLink>
      </div>

      <!-- Submit -->
      <button type="submit" class="btn btn-color-secondary text-white w-100" :disabled="loading">
        <span v-if="loading" class="spinner-border spinner-border-sm me-2" />
        Login
      </button>

      <!-- Divider -->
      <div class="text-center my-3 text-muted fw-semibold">OR</div>

      <!-- Google sign-in (placeholder) -->
      <button type="button" @click="loginWithGoogle" class="btn btn-outline-dark w-100 mb-2">
        <i class="fa fa-google me-2" /> Continue with Google
      </button>

      <!-- Footer -->
      <p class="mt-3 text-center">
        Don’t have an account?
        <RouterLink to="/register" class="fw-semibold text-gg-secondary">Create one</RouterLink>
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router'
import { login } from '@/services/authService';
import { Toast } from '@/utilities/SweetAlertUtilities';

const router = useRouter();
const route = useRoute()

const email    = ref('');
const password = ref('');
const loading  = ref(false);
const errors   = reactive<{ email?: string; password?: string }>({});

async function handleLogin() {
  errors.email = errors.password = undefined;

  // basic front-end validation
  if (!email.value)  errors.email    = 'Email is required';
  if (!password.value) errors.password = 'Password is required';
  if (errors.email || errors.password) return;

  loading.value = true;
  try {
    await login({ email: email.value, password: password.value });
    Toast.fire({ icon: 'success', title: 'Logged in!' });
    const redirect = (route.query.redirect as string) || '/profile';
    await router.push(redirect);

  } catch (err: any) {
    // Laravel returns 422 with { errors: { email: [...], password: [...] } }
    if (err.response?.status === 422) {
      Object.assign(errors, err.response.data.errors);
    } else {
      Toast.fire({ icon: 'error', title: err.response?.data?.message || 'Login failed' });
    }
  } finally {
    loading.value = false;
  }
}

function loginWithGoogle() {
  Toast.fire({ icon: 'info', title: 'Google login coming soon!' });
}
</script>

<style scoped>
/* Slight spacing tweak when spinner present */
button[disabled] { opacity: 0.8; }
</style>
