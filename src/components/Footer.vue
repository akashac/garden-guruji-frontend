<template>
  <footer class="footer bg-secondary-color text-white mt-auto pt-5 pb-3">
    <div class="container">
      <!-- Top Grid Section -->
      <div class="row gy-4 text-center text-md-start">
        <!-- Customer Service -->
        <div class="col-6 col-md-3">
          <h6 class="fw-bold mb-3">Customer Service</h6>
          <ul class="list-unstyled mb-0">
            <li><a href="#" class="footer-link">Shopping Policy</a></li>
            <li><a href="#" class="footer-link">Return Policy</a></li>
            <li><a href="#" class="footer-link">Shipping Info</a></li>
          </ul>
        </div>

        <!-- Quick Links -->
        <div class="col-6 col-md-3">
          <h6 class="fw-bold mb-3">Quick Links</h6>
          <ul class="list-unstyled mb-0">
            <li><RouterLink to="/" class="footer-link">Home</RouterLink></li>
            <li><RouterLink to="/about" class="footer-link">About Us</RouterLink></li>
            <li><RouterLink to="/blog" class="footer-link">Blog</RouterLink></li>
            <li><RouterLink to="/contact" class="footer-link">Contact</RouterLink></li>
          </ul>
        </div>

        <!-- Follow Us -->
        <div class="col-6 col-md-3">
          <h6 class="fw-bold mb-3">Follow Us</h6>
          <div class="d-flex justify-content-center justify-content-md-start gap-3">
            <a href="#"><img src="@/assets/icons/facebook.svg" alt="Facebook" width="28" /></a>
            <a href="#"><img src="@/assets/icons/instagram.svg" alt="Instagram" width="28" /></a>
            <a href="#"><img src="@/assets/icons/youtube.svg" alt="YouTube" width="28" /></a>
          </div>
        </div>

        <!-- Newsletter -->
        <div class="col-6 col-md-3">
          <h6 class="fw-bold mb-3">Stay Updated</h6>
          <form @submit.prevent="subscribe" class="d-flex flex-column flex-sm-row gap-2">
            <input
              v-model="email"
              type="email"
              class="form-control form-control-sm"
              placeholder="Enter your email"
              required
            />
            <button class="btn btn-light btn-sm text-secondary-color" type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <hr class="border-light opacity-25 my-4" />

      <!-- Bottom Row -->

      <div class="row align-items-center text-center text-md-start">
        <div class="col-md-6 mb-3 mb-md-0 small">
          &copy; {{ currentYear }} Garden Guruji. All Rights Reserved.
        </div>
        <!--
        <div class="col-md-6 text-md-end">
          <img src="@/assets/icons/visa.png" alt="Visa" class="me-2" height="28" />
          <img src="@/assets/icons/mastercard.png" alt="Mastercard" class="me-2" height="28" />
          <img src="@/assets/icons/upi.png" alt="UPI" class="me-2" height="28" />
        </div>
        -->
      </div>


    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const currentYear = ref(new Date().getFullYear())

const subscribe = () => {
  alert(`Subscribed with ${email.value}`)
  email.value = ''
}
</script>

<style scoped>
.bg-secondary-color {
  background-color: #558948;
}

.text-secondary-color {
  color: #558948;
}

.footer-link {
  color: #f8f9fa;
  text-decoration: none;
  display: inline-block;
  font-size: 14.5px;
  padding: 3px 0;
}

.footer-link:hover {
  color: #d4eacd;
  text-decoration: underline;
}

@media (max-width: 767px) {
  .footer form {
    flex-direction: column;
    align-items: center;
  }

  .footer .row > div {
    text-align: center;
  }

  .footer img {
    margin: 4px;
  }
}
</style>
