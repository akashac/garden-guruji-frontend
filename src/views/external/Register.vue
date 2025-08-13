<template>
  <div class="container py-5" style="max-width: 480px;">
    <h2 class="mb-4 text-center">Create Account</h2>

    <form @submit.prevent="handleRegister" novalidate>
      <!-- Name (optional if your DB has no 'name' column, see notes) -->
      <div class="mb-3">
        <label class="form-label">Name</label>
        <input
          type="text"
          v-model.trim="name"
          class="form-control"
          :class="{ 'is-invalid': !!errors.name }"
          placeholder="Your full name"
        />
        <div class="invalid-feedback">{{ errors.name }}</div>
      </div>

      <!-- Email -->
      <div class="mb-3">
        <label class="form-label">Email</label>
        <input
          type="email"
          v-model.trim="email"
          class="form-control"
          :class="{ 'is-invalid': !!errors.email }"
          placeholder="you@example.com"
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
          required
        />
        <div class="invalid-feedback">{{ errors.password }}</div>
        <div class="form-check mt-2">
          <input id="showPw" class="form-check-input" type="checkbox" v-model="showPassword" />
          <label class="form-check-label" for="showPw">Show password</label>
        </div>
      </div>

      <!-- Confirm Password -->
      <div class="mb-3">
        <label class="form-label">Confirm Password</label>
        <input
          :type="showPassword ? 'text' : 'password'"
          v-model="passwordConfirmation"
          class="form-control"
          :class="{ 'is-invalid': !!errors.password_confirmation }"
          placeholder="Repeat your password"
          required
        />
        <div class="invalid-feedback">{{ errors.password_confirmation }}</div>
      </div>

      <!-- General error -->
      <div v-if="errors.general" class="alert alert-danger py-2 small">
        {{ errors.general }}
      </div>

      <button type="submit" class="btn btn-color-secondary text-white w-100" :disabled="loading">
        <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
        Create Account
      </button>

      <div class="text-center my-3 text-muted fw-semibold">OR</div>

      <!-- Social Login (placeholder) -->
      <button type="button" class="btn btn-outline-danger w-100 mb-2" @click="loginWithGoogle">
        <i class="fa-brands fa-google me-2"></i> Continue with Google
      </button>

      <p class="mt-3 text-center">
        Already have an account?
        <RouterLink to="/login" class="fw-semibold text-gg-secondary">Login</RouterLink>
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '@/services/authService'
import { Toast } from '@/utilities/SweetAlertUtilities'

const router = useRouter()

const name = ref('')                      // optional (see backend note)
const email = ref('')
const password = ref('')
const passwordConfirmation = ref('')
const showPassword = ref(false)
const loading = ref(false)

const errors = reactive<Record<string, string | undefined>>({})

function basicValidate() {
  errors.name = errors.email = errors.password = errors.password_confirmation = errors.general = undefined

  if (!email.value) errors.email = 'Email is required'
  if (!password.value) errors.password = 'Password is required'
  if (password.value && password.value.length < 6) errors.password = 'Minimum 6 characters'
  if (!passwordConfirmation.value) errors.password_confirmation = 'Please repeat your password'
  if (password.value && passwordConfirmation.value && password.value !== passwordConfirmation.value) {
    errors.password_confirmation = 'Passwords do not match'
  }
  // Name only if you actually store it (see notes)
  // if (!name.value) errors.name = 'Name is required'
  return !(errors.email || errors.password || errors.password_confirmation || errors.name)
}

async function handleRegister() {
  if (!basicValidate()) return

  loading.value = true
  try {
    await register({
      name: name.value || undefined,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirmation.value
    })

    Toast.fire({ icon: 'success', title: 'Registered! Please check your email to verify.' })
    router.replace({ name: 'Login', query: { registered: '1' } })
  } catch (err: any) {
    if (err.response?.status === 422) {
      const e = err.response.data?.errors || {}
      // Map Laravel errors
      errors.email = e.email?.[0]
      errors.password = e.password?.[0]
      errors.password_confirmation = e.password_confirmation?.[0] || e.password?.[0]
      errors.name = e.name?.[0]
    } else {
      const msg = err.response?.data?.message || 'Registration failed'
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
