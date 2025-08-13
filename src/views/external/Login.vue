<template>
  <div class="container py-5" style="max-width: 480px">
    <h2 class="mb-4 text-center">Login to Garden Guruji</h2>

    <form @submit.prevent="handleLogin" novalidate>
      <!-- Email -->
      <div class="mb-3">
        <label class="form-label">Email</label>
        <input
          type="email"
          v-model.trim="email"
          class="form-control"
          :class="{ 'is-invalid': !!errors.email }"
          placeholder="you@example.com"
          autocomplete="email"
          autofocus
          required
        />
        <div class="invalid-feedback">{{ errors.email }}</div>
      </div>

      <!-- Password -->
      <div class="mb-3">
        <label class="form-label">Password</label>
        <input
          :type="showPassword ? 'text' : 'password'"
          v-model="password"
          class="form-control"
          :class="{ 'is-invalid': !!errors.password }"
          placeholder="••••••••"
          autocomplete="current-password"
          required
        />
        <div class="invalid-feedback">{{ errors.password }}</div>

        <div class="form-check mt-2">
          <input id="showPw" class="form-check-input" type="checkbox" v-model="showPassword" />
          <label class="form-check-label" for="showPw">Show password</label>
        </div>
      </div>

      <!-- Forgot link -->
      <div class="mb-3 text-end">
        <RouterLink to="/reset-password" class="small">Forgot password?</RouterLink>
      </div>

      <!-- General error -->
      <div v-if="errors.general" class="alert alert-danger py-2 small">
        {{ errors.general }}
      </div>

      <!-- Submit -->
      <button
        type="submit"
        class="btn btn-color-secondary text-white w-100"
        :disabled="loading"
      >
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
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '@/services/authService'           // returns { token, user }
import { useAuthStore } from '@/stores/useAuthStore'     // exposes setAuth() and isLoggedIn getter
import { Toast } from '@/utilities/SweetAlertUtilities'
import { useCartStore } from '@/stores/useCartStore.ts'  // 👈 make sure you instantiate it

const router = useRouter()
const route  = useRoute()
const auth   = useAuthStore()
const cartStore = useCartStore()                         // ✅ instantiate store (you missed the ())

const email        = ref('')
const password     = ref('')
const showPassword = ref(false)
const loading      = ref(false)
const errors       = reactive<{ email?: string; password?: string; general?: string }>({})

onMounted(() => {
  // If already logged in (e.g., token in store/localStorage), skip this screen
  if ((auth as any).isLoggedIn || auth.token) {
    const redirect = (route.query.redirect as string) || '/profile'
    router.replace(redirect)
  }
})

function setFieldErrorsFrom422(payload: any) {
  const e = payload?.errors
  if (!e) return
  if (e.email)    errors.email    = Array.isArray(e.email) ? e.email[0] : String(e.email)
  if (e.password) errors.password = Array.isArray(e.password) ? e.password[0] : String(e.password)
  if (e.general)  errors.general  = Array.isArray(e.general) ? e.general[0] : String(e.general)
}

async function handleLogin() {
  // reset errors
  errors.email = errors.password = errors.general = undefined

  // minimal client validation
  if (!email.value)    errors.email = 'Email is required'
  if (!password.value) errors.password = 'Password is required'
  if (errors.email || errors.password) return

  loading.value = true
  try {
    const { user, token } = await login({ email: email.value, password: password.value })

    // ✅ Pinia update so the auth guard passes
    auth.setAuth(user, token)

    // ✅ Merge guest cart into user cart, then reload user cart
    try {
      await cartStore.mergeGuestCartAndReload()
    } catch (e) {
      console.warn('Cart merge failed (continuing login):', e)
    }

    Toast.fire({ icon: 'success', title: 'Logged in!' })

    // go back to intended page (e.g., /checkout)
    const redirect = (route.query.redirect as string) || '/profile'
    await router.replace(redirect)
  } catch (err: any) {
    if (err.response?.status === 422) {
      setFieldErrorsFrom422(err.response.data)
    } else {
      const msg = err.response?.data?.message || 'Login failed'
      errors.general = msg
      Toast.fire({ icon: 'error', title: msg })
    }
  } finally {
    loading.value = false
  }
}

function loginWithGoogle() {
  Toast.fire({ icon: 'info', title: 'Google login coming soon!' })
}
</script>

<style scoped>
button[disabled] { opacity: .85; }
</style>
