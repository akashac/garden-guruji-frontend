import './assets/css/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import '@/assets/css/styles.css'

import blurOnClick from './directives/v-blur-on-click'


const app = createApp(App)
const pinia = createPinia();

app.use(pinia);
app.use(router)

app.directive('blur-on-click', blurOnClick)
app.mount('#app')






// Load cart from localStorage
import { useCartStore } from '@/stores/useCartStore'
const cart = useCartStore()
cart.loadFromLocalStorage()
