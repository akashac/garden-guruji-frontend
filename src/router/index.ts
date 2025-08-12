import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { useLoaderStore } from '@/stores/useLoaderStore';
import { useAuthStore } from '@/stores/useAuthStore';

import Home from '../views/external/Home.vue';
import About from '../views/external/About.vue';
import Contact from '../views/external/Contact.vue';
import Blog from '../views/external/Blog.vue';
import CategoryProducts from '../views/external/CategoryProducts.vue';
import ProductDetails from '../views/external/ProductDetails.vue';
import Cart from '../views/external/Cart.vue';
import Login from '@/views/external/Login.vue';
import Profile from '@/views/internal/UserProfile.vue';
import Register from '@/views/external/Register.vue';
import ResetPassword from '@/views/external/ResetPassword.vue';
import Checkout from '@/views/internal/Checkout.vue';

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
];

const router = createRouter({ history: createWebHistory(), routes });

// ── Auth gate
router.beforeEach((to, from, next) => {
  const auth = useAuthStore();

  // ensure token is present after hard refresh
  if (!auth.token) auth.hydrateFromStorage();

  // If route requires auth and we don't have a token → go to login
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return next({ name: 'Login', query: { redirect: to.fullPath } });
  }

  // If already logged in and trying to hit /login, bounce back to intended or home
  if (to.name === 'Login' && auth.isLoggedIn) {
    const intended = (to.query.redirect as string) || from.fullPath || '/';
    return next(intended);
  }

  next();
});

// ── Loader (keep separate)
router.beforeEach((to, from, next) => {
  const loader = useLoaderStore();
  loader.start();
  setTimeout(() => next(), 300); // small delay for animation
});
router.afterEach(() => {
  const loader = useLoaderStore();
  loader.stop();
});

export default router;
