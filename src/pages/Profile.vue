<template>
  <div>
    <div class="container-fluid page-header py-5">
      <h1 class="text-center text-white">My Profile</h1>
    </div>
    <div class="container py-5">
      <div v-if="loading" class="text-center py-5">Loading profile...</div>
      <div v-else class="row g-4">
        <div class="col-lg-4">
          <div class="border rounded p-4">
            <h4>{{ customer.customer_name || user.name }}</h4>
            <p class="text-muted mb-1">{{ user.email }}</p>
            <p class="mb-1"><strong>Customer Code:</strong> {{ customer.customer_code }}</p>
            <p class="mb-1"><strong>Type:</strong> {{ customer.customer_type }}</p>
            <p class="mb-0"><strong>Status:</strong> {{ customer.status }}</p>
            <RouterLink to="/wishlist" class="btn btn-outline-primary w-100 mt-4">My Wishlist</RouterLink>
            <RouterLink to="/orders" class="btn btn-outline-secondary w-100 mt-2">My Orders</RouterLink>
          </div>
        </div>
        <div class="col-lg-8">
          <div class="border rounded p-4">
            <h4 class="mb-4">Personal Information</h4>
            <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
            <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>
            <form @submit.prevent="saveProfile">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Full Name</label>
                  <input v-model="form.name" class="form-control" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Email</label>
                  <input v-model="form.email" type="email" class="form-control" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Phone</label>
                  <input v-model="form.phone" type="tel" class="form-control">
                </div>
                <div class="col-12">
                  <label class="form-label">Address</label>
                  <textarea v-model="form.address" rows="3" class="form-control"></textarea>
                </div>
              </div>
              <button class="btn btn-primary mt-4" :disabled="saving">
                {{ saving ? 'Saving...' : 'Save Changes' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const loading = ref(true)
const saving = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const user = ref({})
const customer = ref({})
const form = ref({ name: '', email: '', phone: '', address: '' })

function applyResponse(data) {
  user.value = data.user
  customer.value = data.customer
  form.value = {
    name: data.customer.customer_name || data.user.name,
    email: data.user.email,
    phone: data.customer.phone || '',
    address: data.customer.address || ''
  }
  localStorage.setItem('safeprotein_customer', JSON.stringify(data.customer))
}

onMounted(async () => {
  try {
    const response = await api.get('/profile')
    applyResponse(response.data)
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Could not load profile.'
  } finally {
    loading.value = false
  }
})

async function saveProfile() {
  errorMessage.value = ''
  successMessage.value = ''
  saving.value = true
  try {
    const response = await api.patch('/profile', form.value)
    applyResponse(response.data)
    window.dispatchEvent(new Event('safeprotein-auth-changed'))
    successMessage.value = 'Profile updated successfully.'
  } catch (error) {
    const errors = error.response?.data?.errors
    errorMessage.value = error.response?.data?.message ||
      (errors ? Object.values(errors)[0][0] : 'Could not update profile.')
  } finally {
    saving.value = false
  }
}
</script>
