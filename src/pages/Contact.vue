
<template>
  <div class="container-fluid page-header py-5">
    <h1 class="text-center text-white">Contact Us</h1>
  </div>

  <div class="container py-5">
    <div class="row g-5">

      <!-- Contact Information -->
      <div class="col-lg-5">
        <h2 class="mb-4">Get In Touch</h2>

        <p>
          Have questions about our farm products?
          Contact Safe Protein. We are happy to help you.
        </p>

        <div class="d-flex align-items-center mb-4">
          <div class="bg-primary rounded-circle p-3 me-3">
            <i class="fa fa-map-marker-alt text-white"></i>
          </div>
          <div>
            <h5>Address</h5>
            <p class="mb-0">Safe Protein Farm, Bangladesh</p>
          </div>
        </div>

        <div class="d-flex align-items-center mb-4">
          <div class="bg-primary rounded-circle p-3 me-3">
            <i class="fa fa-phone-alt text-white"></i>
          </div>
          <div>
            <h5>Phone</h5>
            <p class="mb-0">+880 1XXXXXXXXX</p>
          </div>
        </div>

        <div class="d-flex align-items-center mb-4">
          <div class="bg-primary rounded-circle p-3 me-3">
            <i class="fa fa-envelope text-white"></i>
          </div>
          <div>
            <h5>Email</h5>
            <p class="mb-0">info@safeprotein.com</p>
          </div>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="col-lg-7">
        <h2 class="mb-4">Send Us a Message</h2>

        <form @submit.prevent="sendMessage">

          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Your Name</label>
              <input
                type="text"
                class="form-control"
                v-model="form.name"
                required
              />
            </div>

            <div class="col-md-6 mb-3">
              <label class="form-label">Your Email</label>
              <input
                type="email"
                class="form-control"
                v-model="form.email"
                required
              />
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Subject</label>
            <input
              type="text"
              class="form-control"
              v-model="form.subject"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Message</label>
            <textarea
              class="form-control"
              rows="6"
              v-model="form.message"
              required
            ></textarea>
          </div>

          <button type="submit" class="btn btn-primary px-5">
            Send Message
          </button>

        </form>

        <div v-if="successMessage" class="alert alert-success mt-3">
          {{ successMessage }}
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const successMessage = ref('')

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

function sendMessage() {

  const inquiries = JSON.parse(
    localStorage.getItem('safeprotein_inquiries') || '[]'
  )

  inquiries.push({
    ...form.value,
    date: new Date().toISOString()
  })

  localStorage.setItem(
    'safeprotein_inquiries',
    JSON.stringify(inquiries)
  )

  successMessage.value = 'Your message has been submitted successfully!'

  form.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
}
</script>
