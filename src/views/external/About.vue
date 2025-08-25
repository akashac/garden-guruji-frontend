<!-- src/views/external/About.vue -->
<template>
  <section class="about-page">

    <!-- HERO -->
    <header class="about-hero text-white">
      <div class="container py-5">
        <p class="badge bg-success-subtle text-white-50 mb-2">About Garden Guruji</p>
        <h1 class="display-6 fw-bold mb-2">Greening every home, one happy plant at a time 🌿</h1>
        <p class="lead mb-0 opacity-85">
          We make plant care simple, beautiful, and sustainable — from hand-picked plants to tools,
          nutrition and expert guidance.
        </p>
      </div>
    </header>

    <!-- MISSION & QUICK STATS -->
    <section class="container py-5">
      <div class="row g-4 align-items-center">
        <div class="col-12 col-lg-6">
          <div class="pe-lg-4">
            <h2 class="fw-bold mb-3">Our Mission</h2>
            <p class="text-muted mb-3">
              Garden Guruji started with a simple idea: plants should be easy to choose, easy to
              care for, and easy to love. We partner with ethical growers, ship responsibly, and
              back every plant with practical, friendly advice.
            </p>
            <ul class="list-unstyled small text-muted mb-0">
              <li class="d-flex align-items-start gap-2 mb-2">
                <i class="fa fa-check text-success mt-1"></i>
                Premium, nursery-fresh plants sourced responsibly
              </li>
              <li class="d-flex align-items-start gap-2 mb-2">
                <i class="fa fa-check text-success mt-1"></i>
                Science-backed care guides and support
              </li>
              <li class="d-flex align-items-start gap-2">
                <i class="fa fa-check text-success mt-1"></i>
                Eco-friendly packaging and mindful logistics
              </li>
            </ul>
          </div>
        </div>

        <div class="col-12 col-lg-6">
          <div class="row g-3">
            <div v-for="s in stats" :key="s.label" class="col-6">
              <div class="card stat-card text-center shadow-sm">
                <div class="card-body">
                  <div class="display-6 fw-bold">{{ s.value }}</div>
                  <div class="text-muted small">{{ s.label }}</div>
                </div>
              </div>
            </div>
          </div>
          <p class="small text-muted mt-2">
            *Numbers shown are updated periodically and reflect cumulative impact.
          </p>
        </div>
      </div>
    </section>

    <!-- STORY / TIMELINE -->
    <section class="bg-light-subtle py-5">
      <div class="container">
        <h2 class="fw-bold text-center mb-4">How we grew</h2>
        <div class="timeline">
          <div v-for="m in milestones" :key="m.year" class="timeline-item">
            <div class="dot"></div>
            <div class="content card shadow-sm">
              <div class="card-body">
                <div class="small text-muted">{{ m.year }}</div>
                <h5 class="mb-2">{{ m.title }}</h5>
                <p class="mb-0 text-muted">{{ m.text }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TEAM -->
    <!--
    <section class="container py-5">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <div>
          <h2 class="fw-bold mb-1">Meet the team</h2>
          <p class="text-muted mb-0">Plant nerds, design lovers, and logistics magicians.</p>
        </div>
      </div>

      <div class="row g-4">
        <div v-for="m in team" :key="m.name" class="col-6 col-md-4 col-lg-3">
          <div class="card h-100 shadow-sm team-card">
            <img
              :src="m.photo"
              :alt="`Photo of ${m.name}`"
              class="card-img-top"
              loading="lazy"
            />
            <div class="card-body">
              <h6 class="mb-1">{{ m.name }}</h6>
              <div class="small text-muted">{{ m.role }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    -->
    <!-- VALUES -->
    <section class="container pb-5">
      <h2 class="fw-bold text-center mb-4">What we believe</h2>
      <div class="row g-3">
        <div v-for="v in values" :key="v.title" class="col-12 col-md-6 col-lg-3">
          <div class="card h-100 shadow-sm border-0 rounded-4 value-card">
            <div class="card-body">
              <div class="icon-wrap mb-2">
                <i :class="`fa ${v.icon}`"></i>
              </div>
              <h6 class="fw-semibold mb-1">{{ v.title }}</h6>
              <p class="small text-muted mb-0">{{ v.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-wrap">
      <div class="container">
        <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
          <div class="row g-0 align-items-center">
            <div class="col-12 col-lg-7 p-4 p-lg-5">
              <h3 class="fw-bold mb-2">Ready to grow your space?</h3>
              <p class="text-muted mb-3">
                Explore plants curated for your light and lifestyle. We’ll guide you every step.
              </p>
              <RouterLink to="/products" class="btn btn-color-secondary text-white me-2">Shop Plants</RouterLink>
              <RouterLink to="/contact" class="btn btn-outline-success">Talk to us</RouterLink>
            </div>
            <div class="col-12 col-lg-5">
              <div class="cta-image"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

  </section>
</template>

<script setup lang="ts">
const stats = [
  { label: 'Happy customers', value: '50k+' },
  { label: 'Plants delivered', value: '200k+' },
  { label: 'Cities served', value: '120+' },
  { label: 'Avg. rating', value: '4.8★' },
]

const milestones = [
  { year: '2019', title: 'Seeded the idea', text: 'We began with weekend pop-ups and local deliveries.' },
  { year: '2020', title: 'Built the store', text: 'Launched our online shop with curated collections.' },
  { year: '2022', title: 'Pan-India shipping', text: 'Expanded our cold-chain and eco packaging.' },
  { year: '2024', title: 'Care community', text: 'Introduced plant care guides and expert chat.' },
]

const team = [
  { name: 'Akash Chougale', role: 'Founder & CEO', photo: new URL('@/assets/images/team-1.jpg', import.meta.url).href },
  { name: 'Priya Sharma', role: 'Head of CX', photo: new URL('@/assets/images/team-2.jpg', import.meta.url).href },
  { name: 'Rohit Kumar', role: 'Supply & Ops', photo: new URL('@/assets/images/team-3.jpg', import.meta.url).href },
  { name: 'Neha Verma', role: 'Brand & Content', photo: new URL('@/assets/images/team-4.jpg', import.meta.url).href },
]

const values = [
  { icon: 'fa-seedling', title: 'Sustainability', text: 'Better sourcing, minimal waste, and recycled packaging.' },
  { icon: 'fa-hand-holding-heart', title: 'Care first', text: 'We support your plant long after delivery.' },
  { icon: 'fa-wand-magic-sparkles', title: 'Delight', text: 'Unboxing joy, healthy plants, thoughtful design.' },
  { icon: 'fa-people-carry-box', title: 'Community', text: 'Workshops, tips, and shared green wins.' },
]
</script>

<style scoped>
:root { --gg-green:#2d6a4f; }

/* HERO */
.about-hero{
  background:
    linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,.35)),
    url('@/assets/images/about-hero.jpeg') center/cover no-repeat;
  border-bottom: 1px solid #eaeaea;
  min-height: 380px;
  display: grid;
  align-items: end;
}
@media (min-width: 992px){ .about-hero{ min-height: 460px; } }

/* CARDS */
.card{ border-radius: 16px; }
.stat-card .display-6{ line-height: 1; }

/* TIMELINE */
.timeline{
  position: relative;
  padding-left: 1.75rem;
}
.timeline::before{
  content:'';
  position:absolute; left:8px; top:0; bottom:0;
  width:2px; background: #e5e7eb;
}
.timeline-item{ position: relative; margin-bottom: 1rem; }
.timeline-item .dot{
  position: absolute; left:0; top:.7rem;
  width:16px; height:16px; border-radius:50%;
  background:#558948; box-shadow:0 0 0 4px rgba(85,137,72,.15);
}

/* VALUES */
.value-card .icon-wrap{
  width:42px; height:42px; border-radius:12px;
  display:grid; place-items:center;
  background:#e6f5ea; color:#2d6a4f; font-size:1.1rem;
}

/* CTA */
.cta-wrap{ padding: 3rem 0 4rem; background: #fafbfc; }
.btn-gg{ background: var(--gg-green); color:#fff; }
.btn-gg:hover{ background:#245a41; color:#fff; }
.cta-image{
  min-height: 220px;
  background: url('@/assets/images/about-cta.jpg') center/cover no-repeat;
}
@media (min-width: 992px){ .cta-image{ min-height: 100%; } }

/* Light helpers */
.bg-light-subtle{ background:#f8faf9; }
.bg-success-subtle{ background:#3a7e5e; }
.opacity-85{ opacity:.85; }
</style>
