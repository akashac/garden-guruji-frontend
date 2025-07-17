<template>
  <section class="py-5 bg-light">
    <div class="container">
      <h2 class="text-center fw-bold mb-4 fs-3">What Our Customers Say</h2>

      <Swiper
        :modules="[Navigation, Pagination, Autoplay]"
        :slides-per-view="3"
        :slides-per-group="1"
        :space-between="30"
        :loop="true"
        :autoplay="{ delay: 4000 }"
        :pagination="{ clickable: true }"
        navigation
        :breakpoints="breakpoints"
        class="testimonial-swiper"
      >
        <SwiperSlide v-for="(testimonial, index) in testimonials" :key="index">
          <div class="p-4 bg-white rounded shadow-sm text-center h-100 d-flex flex-column justify-content-between">
            <img
              :src="testimonial.image"
              :alt="testimonial.name"
              class="img-fluid rounded-circle mx-auto mb-3"
              style="width: 96px; height: 96px; object-fit: cover;"
              loading="lazy"
            />

            <p class="text-muted flex-grow">"{{ testimonial.message }}"</p>

            <div class="mt-3">
              <div class="fw-bold text-success">{{ testimonial.name }}</div>
              <div class="text-muted small">{{ testimonial.role }}</div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

interface Testimonial {
  name: string
  role: string
  message: string
  image: string
}

const testimonials = ref<Testimonial[]>([
  {
    name: 'Priya Mehta',
    role: 'Verified Buyer',
    message: 'The plants arrived fresh and beautiful. Great packaging and service!',
    image: 'src/assets/icons/woman.png',
  },
  {
    name: 'Ravi Kumar',
    role: 'Gardening Enthusiast',
    message: 'Absolutely love the plant collection. The customer support is also very helpful.',
    image: 'src/assets/icons/man.png',
  },
  {
    name: 'Anita Joshi',
    role: 'Interior Designer',
    message: 'These plants add a perfect touch of green to my designs. Highly recommended!',
    image: 'src/assets/icons/woman.png',
  },
  {
    name: 'Neha Shah',
    role: 'Homeowner',
    message: 'I was surprised by the quality of packaging and plant health. Lovely experience!',
    image: 'src/assets/icons/woman.png',
  },
  {
    name: 'Amit Singh',
    role: 'Landscape Artist',
    message: 'A reliable place to buy plants and gardening tools. Five stars!',
    image: 'src/assets/icons/man.png',
  }
])

const breakpoints = {
  0: { slidesPerView: 1, slidesPerGroup: 1 },
  768: { slidesPerView: 2, slidesPerGroup: 1 },
  1024: { slidesPerView: 3, slidesPerGroup: 1 }
}
</script>

<style scoped>
.testimonial-swiper {
  padding-bottom: 50px;
}

.swiper-button-next,
.swiper-button-prev {
  color: #558948;
}

.swiper-pagination-bullet-active {
  background-color: #558948;
}
</style>
