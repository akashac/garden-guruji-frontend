<template>
  <section class="contact-page">
    <!-- HERO -->
    <div class="contact-hero text-white">
      <div class="container py-5">
        <h1 class="display-6 fw-bold mb-2">We’re here to help 🌿</h1>
        <p class="mb-0 lead opacity-85">
          Order questions, plant care, bulk orders, or anything in between—reach out and we’ll get back within 24 hours.
        </p>
      </div>
    </div>

    <div class="container py-5">
      <!-- TRACK / CARE LINKS -->
      <div class="row g-3 mb-4">
        <div class="col-12 col-lg-8">
          <div class="alert alert-success-subtle d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div class="d-flex align-items-center gap-2">
              <i class="fa fa-truck-fast"></i>
              <span class="fw-semibold">Track orders & see support tickets from your account.</span>
            </div>
            <RouterLink to="/profile" class="btn btn-sm btn-success">Go to My Account</RouterLink>
          </div>
        </div>
        <div class="col-12 col-lg-4">
          <div class="alert alert-info-subtle d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div class="d-flex align-items-center gap-2">
              <i class="fa fa-leaf"></i>
              <span class="fw-semibold">Need plant-care tips?</span>
            </div>
            <RouterLink to="/blog" class="btn btn-sm btn-outline-primary">Visit Blog</RouterLink>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <!-- INFO + QUICK CONTACT -->
        <div class="col-12 col-lg-4">
          <div class="card shadow-sm border-0 rounded-4 mb-4">
            <div class="card-body p-4">
              <h5 class="mb-3">Office & Hours</h5>
              <div class="d-flex align-items-start gap-3 mb-3">
                <span class="quick-icon map"><i class="fa fa-location-dot"></i></span>
                <div class="small">
                  Garden Guruji HQ<br />
                  Navi Peth, Pune – 411030<br />
                  Maharashtra, India
                </div>
              </div>
              <div class="d-flex align-items-start gap-3">
                <span class="quick-icon time"><i class="fa fa-clock"></i></span>
                <div class="small">
                  Mon–Sat: 9:00–18:00 IST<br />
                  Sun: Closed
                </div>
              </div>
            </div>
          </div>

          <div class="card overflow-hidden shadow-sm border-0 rounded-4 mb-3">
            <a :href="`https://wa.me/${whatsAppNumber.replace(/\D/g, '')}`" target="_blank" class="text-black text-decoration-none">
              <div class="card-body d-flex align-items-start gap-3">
                <span class="quick-icon whats"><i class="fa-brands fa-whatsapp"></i></span>
                <div>
                  <h5 class="mb-1">WhatsApp</h5>
                  <div class="text-muted small">Chat with our team</div>
                  <div class="fw-semibold mt-1 text-dark">{{ whatsAppNumber }}</div>
                </div>
              </div>
            </a>
          </div>
          <div class="card overflow-hidden shadow-sm border-0 rounded-4 mb-3">
            <a :href="`tel:${phonePrimary}`" class="text-black text-decoration-none">
              <div class="card-body d-flex align-items-start gap-3">
                <span class="quick-icon call"><i class="fa fa-phone"></i></span>
                <div>
                  <h5 class="mb-1">Call us</h5>
                  <div class="text-muted small">Mon–Sat, 9:00–18:00 IST</div>
                  <div class="fw-semibold mt-1 text-dark">{{ phonePrimary }}</div>
                </div>
              </div>
            </a>
          </div>
          <div class="card overflow-hidden shadow-sm border-0 rounded-4 mb-4">
            <a :href="`mailto:${emailSupport}`" class="text-black text-decoration-none">
              <div class="card-body d-flex align-items-start gap-3">
                <span class="quick-icon mail"><i class="fa fa-envelope"></i></span>
                <div>
                  <h5 class="mb-1">Email</h5>
                  <div class="text-muted small">We reply within 24 hours</div>
                  <div class="fw-semibold mt-1 text-dark">{{ emailSupport }}</div>
                </div>
              </div>
            </a>
          </div>
        </div>

        <!-- FORM -->
        <div class="col-12 col-lg-8">
          <div class="card border-0 shadow-sm rounded-4">
            <div class="card-body p-4 p-lg-5">
              <h4 class="mb-3">Write to us</h4>
              <form @submit.prevent="handleSubmit" novalidate>
                <!-- Honeypot -->
                <input v-model="hp" type="text" class="d-none" aria-hidden="true" tabindex="-1" autocomplete="off" />

                <div class="row g-3">
                  <div class="col-md-6">
                    <label class="form-label">Full Name</label>
                    <div class="input-group">
                      <span class="input-group-text"><i class="fa fa-user"></i></span>
                      <input
                        v-model.trim="form.name"
                        type="text"
                        class="form-control"
                        placeholder="Your name"
                        :class="{ 'is-invalid': !!errors.name }"
                        required
                      />
                      <div class="invalid-feedback">{{ errors.name }}</div>
                    </div>
                  </div>

                  <div class="col-md-6">
                    <label class="form-label">Email</label>
                    <div class="input-group">
                      <span class="input-group-text"><i class="fa fa-envelope"></i></span>
                      <input
                        v-model.trim="form.email"
                        type="email"
                        class="form-control"
                        placeholder="you@example.com"
                        :class="{ 'is-invalid': !!errors.email }"
                        required
                      />
                      <div class="invalid-feedback">{{ errors.email }}</div>
                    </div>
                  </div>

                  <div class="col-md-6">
                    <label class="form-label">Phone (optional)</label>
                    <div class="input-group">
                      <span class="input-group-text"><i class="fa fa-phone"></i></span>
                      <input v-model.trim="form.phone" type="tel" class="form-control" placeholder="+91 98765 43210" />
                    </div>
                  </div>

                  <div class="col-md-6">
                    <label class="form-label">Order ID (optional)</label>
                    <div class="input-group">
                      <span class="input-group-text"><i class="fa fa-hashtag"></i></span>
                      <input v-model.trim="form.order_id" type="text" class="form-control" placeholder="e.g. GG-12345" />
                    </div>
                  </div>

                  <div class="col-12">
                    <label class="form-label">Subject</label>
                    <div class="input-group">
                      <span class="input-group-text"><i class="fa fa-tag"></i></span>
                      <select
                        v-model="form.subject"
                        class="form-select"
                        :class="{ 'is-invalid': !!errors.subject }"
                        required
                      >
                        <option disabled value="">Choose a topic</option>
                        <option v-for="r in reasons" :key="`opt-${r}`">{{ r }}</option>
                        <option>Other</option>
                      </select>
                      <div class="invalid-feedback">{{ errors.subject }}</div>
                    </div>
                  </div>

                  <div class="col-12">
                    <label class="form-label">Message</label>
                    <textarea
                      v-model.trim="form.message"
                      class="form-control"
                      rows="6"
                      placeholder="How can we help you?"
                      :class="{ 'is-invalid': !!errors.message }"
                      required
                    />
                    <div class="invalid-feedback">{{ errors.message }}</div>
                  </div>

                  <div class="col-12" v-if="errors.general">
                    <div class="alert alert-danger py-2 small mb-0">{{ errors.general }}</div>
                  </div>

                  <div class="col-12 d-grid">
                    <button class="btn btn-color-secondary py-2" :disabled="loading" v-blur-on-click>
                      <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                      Send
                    </button>
                  </div>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>

      <!-- FAQ -->
      <div class="mt-5">
        <h4 class="mb-3">Frequently Asked Questions</h4>
        <div class="accordion" id="faqAcc">
          <div class="accordion-item" v-for="(f, i) in faqs" :key="i">
            <h2 class="accordion-header" :id="`head${i}`">
              <button
                class="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                :data-bs-target="`#col${i}`"
                aria-expanded="false"
                :aria-controls="`col${i}`"
                v-blur-on-click
              >
                {{ f.q }}
              </button>
            </h2>
            <div :id="`col${i}`" class="accordion-collapse collapse" :aria-labelledby="`head${i}`" data-bs-parent="#faqAcc">
              <div class="accordion-body">{{ f.a }}</div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import api from '@/utilities/axios'
import { Toast } from '@/utilities/SweetAlertUtilities'

const phonePrimary   = '+91 98765 43210'
const whatsAppNumber = '+91 98765 43210'
const emailSupport   = 'support@gardenguruji.com'

const reasons = [
  'Order status',
  'Damaged / missing item',
  'Returns & refunds',
  'Product enquiry',
  'Bulk / corporate order',
  'Website / payment issue',
  'Plant care help'
]

const faqs = [
  { q: 'When will my order arrive?', a: 'Most orders ship within 24–48 hours and arrive in 3–7 business days depending on your location.' },
  { q: 'Do you offer replacements for damaged plants?', a: 'Yes. If your plant arrives damaged, contact us within 7 days with photos and your order ID.' },
  { q: 'Do you deliver pan-India?', a: 'We deliver to most pincodes across India. Shipping fees and timelines vary by location.' }
]

const form = reactive({
  name: '', email: '', phone: '', order_id: '',
  subject: '', message: ''
})
const errors  = reactive<{ name?:string; email?:string; subject?:string; message?:string; general?:string }>({})
const hp      = ref('')
const loading = ref(false)

function validate() {
  errors.name = errors.email = errors.subject = errors.message = errors.general = undefined
  if (!form.name) errors.name = 'Please enter your name'
  if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email'
  if (!form.subject) errors.subject = 'Please choose a subject'
  if (!form.message || form.message.length < 10) errors.message = 'Write at least 10 characters'
  return !(errors.name || errors.email || errors.subject || errors.message)
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.phone = ''
  form.order_id = ''
  form.subject = ''
  form.message = ''
}

async function handleSubmit() {
  if (hp.value) return
  if (!validate()) return

  loading.value = true
  try {
    await api.post('/enquiries', {
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      order_id: form.order_id || null,
      subject: form.subject,
      message: form.message
    })
    Toast.fire({ icon: 'success', title: 'Thanks! We’ll get back within 24 hours.' })
    resetForm()
  } catch (e: any) {
    const msg = e?.response?.data?.message || 'Failed to send message. Please try again.'
    errors.general = msg
    Toast.fire({ icon: 'error', title: msg })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
:root{ --gg-green:#2d6a4f; }

.contact-hero{
  background:
    linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,.35)),
    url('@/assets/images/contact-hero.jpeg') center/cover no-repeat;
  border-bottom: 1px solid #eaeaea;
}


/* soft alerts */
.alert-success-subtle{ background:#e9f7ef; border:1px solid #d5f0e0; }
.alert-info-subtle{ background:#eef4ff; border:1px solid #e0e8ff; }

/* quick icons */
.quick-icon{
  width:42px;height:42px;border-radius:12px;display:grid;place-items:center;
  font-size:1.1rem;color:#fff;flex:0 0 42px;
}
.quick-icon.whats,.quick-icon.call,.quick-icon.mail,.quick-icon.map,.quick-icon.time{
  background:#558948;
}

/* chips */
.chip{
  border:1px solid #e5e7eb;background:#fff;border-radius:999px;
  padding:.45rem .9rem;font-size:.9rem;cursor:pointer;
}
.chip:hover{ border-color:#cbd5e1;background:#fafafa; }
.chip.active{ background:#e6f5ea;border-color:#b7e4c7;color:#1b4332; }

/* button */
.btn-gg{ background:var(--gg-green); color:#fff; }
.btn-gg:hover{ background:#245a41; color:#fff; }

/* cards */
.card{ border-radius:16px; }
.opacity-85{ opacity:.85; }
</style>
