<template>
  <section class="py-5 bg-white">
    <div class="container">
      <h2 class="text-center fw-bold mb-4 fs-3">About Garden Guruji</h2>

      <div class="row align-items-center g-4">
        <!-- Text Content -->
        <div class="col-12 col-lg-6">
          <p class="mb-3">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt
            ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo
            dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit
            amet.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt
            ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo
            dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit
            amet.
          </p>

          <div class="mt-3">
            <button class="btn btn-color text-white px-4 py-3 btn-rounded-12">
              Read More
            </button>
          </div>
        </div>

        <!-- Image -->
        <div class="col-12 col-lg-6 text-center text-lg-end">
          <img
            src="@/assets/images/about-us.jpeg"
            alt="About Garden Guruji"
            class="img-fluid rounded shadow"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// No logic needed for now
</script>

<style scoped>
.btn-color {
  background-color: #558948;
  border: none;
  transition: all 0.3s ease;
}
.btn-color:hover {
  background-color: #456e3b;
}
.btn-rounded-12 {
  border-radius: 12px;
}
</style>
