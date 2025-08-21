// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

import { useLoaderStore } from '@/stores/useLoaderStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { useCartStore } from '@/stores/useCartStore' // ⬅️ NEW

import Home from '../views/external/Home.vue'
import About from '../views/external/About.vue'
import Contact from '../views/external/Contact.vue'
import Blog from '../views/external/Blog.vue'
import CategoryProducts from '../views/external/CategoryProducts.vue'
import ProductDetails from '../views/external/ProductDetails.vue'
import Cart from '../views/external/Cart.vue'
import Login from '@/views/external/Login.vue'
import Profile from '@/views/internal/UserProfile.vue'
import Register from '@/views/external/Register.vue'
import ResetPassword from '@/views/external/ResetPassword.vue'
import Checkout from '@/views/internal/Checkout.vue'

import { getMe } from '@/services/authService'
import api from '@/utilities/axios'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/blog', name: 'Blog', component: Blog },
  { path: '/products', name: 'CategoryProducts', component: CategoryProducts },
  { path: '/product/:slug', name: 'ProductDetails', component: ProductDetails, props: true },
  { path: '/cart', name: 'Cart', component: Cart },
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'register', component: Register },
  { path: '/reset-password', name: 'ResetPassword', component: ResetPassword },
  { path: '/profile', name: 'Profile', component: Profile, meta: { requiresAuth: true } },
  { path: '/checkout', name: 'Checkout', component: Checkout, meta: { requiresAuth: true } },
]

const router = createRouter({ history: createWebHistory(), routes })

/** ─────────────────────────────────────────────────────────────
 *  Ensure current user (/auth/me) only once per session
 * ───────────────────────────────────────────────────────────── */
let mePromise: Promise<void> | null = null
async function ensureCurrentUser() {
  const auth = useAuthStore()

  // hydrate token from storage if needed
  if (!auth.token) {
    const t = localStorage.getItem('token')
    if (t) auth.token = t
  }

  // If no token, nothing to fetch.
  if (!auth.token) return

  // Set axios header (in case of hard refresh)
  if (!api.defaults.headers.common.Authorization) {
    api.defaults.headers.common.Authorization = `Bearer ${auth.token}`
  }

  // If we already have a user, we’re good.
  if (auth.user) return

  // Deduplicate concurrent calls.
  if (!mePromise) {
    mePromise = (async () => {
      try {
        const user = await getMe()
        auth.user = user as never
        localStorage.setItem('user', JSON.stringify(user))
      } catch {
        // Token is invalid/expired → clear auth.
        auth.logout()
      } finally {
        // keep as a resolved promise to avoid repeated calls this session
        mePromise = Promise.resolve()
      }
    })()
  }
  await mePromise
}

/** ─────────────────────────────────────────────────────────────
 *  Ensure cart is loaded once per session (guest or user)
 *  - If authenticated: load from backend
 *  - Else: load from localStorage
 * ───────────────────────────────────────────────────────────── */
let cartInitPromise: Promise<void> | null = null
async function ensureCartLoaded() {
  if (!cartInitPromise) {
    cartInitPromise = (async () => {
      //const auth = useAuthStore()
      const cart = useCartStore()

      // Align cart store with auth state so cart.loadCart() knows what to do
      await cart.loadCart()
    })()
  }
  await cartInitPromise
}

/** ── Auth + Cart gate */
router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore()

  // 1) Make sure we restored user from token if present
  await ensureCurrentUser()

  // 2) Make sure cart is hydrated (guest vs user)
  await ensureCartLoaded()

  // Guard protected routes
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return next({ name: 'Login', query: { redirect: to.fullPath } })
  }

  // If already logged in and going to /login, bounce to intended/home
  if (to.name === 'Login' && auth.isLoggedIn) {
    const intended = (to.query.redirect as string) || from.fullPath || '/'
    return next(intended)
  }

  next()
})

/** ── Loader (unchanged) */
router.beforeEach((to, from, next) => {
  const loader = useLoaderStore()
  loader.start()
  setTimeout(() => next(), 300)
})
router.afterEach(() => {
  const loader = useLoaderStore()
  loader.stop()
})

export default router
