<template>
  <div class="container py-5" style="max-width: 480px;">
    <h2 class="mb-4 text-center">Create Account</h2>

    <form @submit.prevent="handleRegister" novalidate>
      <!-- Name (optional) -->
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

      <!-- Mobile (required) -->
      <div class="mb-3">
        <label class="form-label">Mobile Number</label>
        <input
          type="tel"
          v-model.trim="phone"
          class="form-control"
          :class="{ 'is-invalid': !!errors.phone }"
          placeholder="+91 98765 43210"
          autocomplete="tel"
          required
        />
        <div class="form-text">Include country code if outside India (e.g., +44, +1).</div>
        <div class="invalid-feedback">{{ errors.phone }}</div>
      </div>

      <!-- Email (required) -->
      <div class="mb-3">
        <label class="form-label">Email</label>
        <input
          type="email"
          v-model.trim="email"
          class="form-control"
          :class="{ 'is-invalid': !!errors.email }"
          placeholder="you@example.com"
          autocomplete="email"
          required
        />
        <div class="invalid-feedback">{{ errors.email }}</div>
      </div>

      <!-- Password (required) with eye toggle -->
      <div class="mb-3">
        <label class="form-label">Password</label>
        <div class="input-group">
          <input
            :type="showPw ? 'text' : 'password'"
            v-model="password"
            class="form-control"
            :class="{ 'is-invalid': !!errors.password }"
            placeholder="••••••••"
            autocomplete="new-password"
            required
          />
          <button
            type="button"
            class="btn btn-outline-secondary"
            @click="showPw = !showPw"
            :aria-label="showPw ? 'Hide password' : 'Show password'"
          >
            <i :class="showPw ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
          </button>
          <div class="invalid-feedback d-block">{{ errors.password }}</div>
        </div>
        <div class="form-text">Minimum 6 characters.</div>
      </div>

      <!-- Confirm Password with eye toggle -->
      <div class="mb-3">
        <label class="form-label">Confirm Password</label>
        <div class="input-group">
          <input
            :type="showPw2 ? 'text' : 'password'"
            v-model="passwordConfirmation"
            class="form-control"
            :class="{ 'is-invalid': !!errors.password_confirmation }"
            placeholder="Repeat your password"
            autocomplete="new-password"
            required
          />
          <button
            type="button"
            class="btn btn-outline-secondary"
            @click="showPw2 = !showPw2"
            :aria-label="showPw2 ? 'Hide password' : 'Show password'"
          >
            <i :class="showPw2 ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
          </button>
          <div class="invalid-feedback d-block">{{ errors.password_confirmation }}</div>
        </div>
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

const name = ref('')
const phone = ref('')
const email = ref('')
const password = ref('')
const passwordConfirmation = ref('')

const showPw  = ref(false)
const showPw2 = ref(false)
const loading = ref(false)

const errors = reactive<Record<string, string | undefined>>({})

function basicValidate() {
  errors.name = errors.phone = errors.email = errors.password = errors.password_confirmation = errors.general = undefined

  // phone (allow + and 7-15 digits)
  if (!phone.value) {
    errors.phone = 'Mobile number is required'
  } else if (!/^\+?[0-9\s-]{7,15}$/.test(phone.value)) {
    errors.phone = 'Please enter a valid mobile number'
  }

  if (!email.value) errors.email = 'Email is required'
  if (!password.value) errors.password = 'Password is required'
  if (password.value && password.value.length < 6) errors.password = 'Minimum 6 characters'
  if (!passwordConfirmation.value) errors.password_confirmation = 'Please repeat your password'
  if (password.value && passwordConfirmation.value && password.value !== passwordConfirmation.value) {
    errors.password_confirmation = 'Passwords do not match'
  }
  return !(errors.phone || errors.email || errors.password || errors.password_confirmation)
}

async function handleRegister() {
  if (!basicValidate()) return

  loading.value = true
  try {
    await register({
      // send name only if your DB has a column for it
      name: name.value || undefined,
      phone: phone.value,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirmation.value
    })

    Toast.fire({ icon: 'success', title: 'Registered! Please check your email to verify.' })
    router.replace({ name: 'Login', query: { registered: '1' } })
  } catch (err: any) {
    if (err.response?.status === 422) {
      const e = err.response.data?.errors || {}
      errors.name = e.name?.[0]
      errors.phone = e.phone?.[0]
      errors.email = e.email?.[0]
      errors.password = e.password?.[0]
      errors.password_confirmation = e.password_confirmation?.[0] || e.password?.[0]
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
