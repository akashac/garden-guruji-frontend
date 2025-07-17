<template>
  <section class="hero-wrapper text-center text-lg-start">
    <div class="container py-5">
      <div class="row justify-content-center justify-content-lg-start">
        <div class="col-md-10 col-lg-6">
          <h1 class="display-4 fw-bold mb-3">Green Your Space</h1>
          <p class="lead mb-4">Plants for Home and Office</p>
          <RouterLink to="/products?category=all" class="btn btn-color text-white px-4 py-3 btn-rounded-12">
            Shop Now
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// No logic needed yet
</script>

<style scoped>


/* Custom Button */
.btn-color {
  background-color: #558948;
  border: none;
  transition: all 0.3s ease;
}
.btn-color:hover {
  background-color: #456e3b;
}

/* Rounded button */
.btn-rounded-12 {
  border-radius: 12px;
}
</style>
