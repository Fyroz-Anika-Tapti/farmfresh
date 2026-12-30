<template>
  <div>
    <div class="container-fluid page-header py-5">
      <h1 class="text-center text-white">Customer Account</h1>
    </div>

    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-6">
          <div class="border rounded p-4">
            <ul class="nav nav-pills mb-4">
              <li class="nav-item">
                <button class="nav-link" :class="{ active: mode === 'login' }" @click="mode = 'login'">Login</button>
              </li>
              <li class="nav-item">
                <button class="nav-link" :class="{ active: mode === 'register' }" @click="mode = 'register'">Register</button>
              </li>
            </ul>

            <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>

            <form @submit.prevent="submit">
              <div v-if="mode === 'register'" class="mb-3">
                <label class="form-label">Full Name</label>
                <input v-model="form.name" type="text" class="form-control" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input v-model="form.email" type="email" class="form-control" required>
              </div>
              <div v-if="mode === 'register'" class="mb-3">
                <label class="form-label">Phone</label>
                <input v-model="form.phone" type="tel" class="form-control">
              </div>
              <div class="mb-3">
                <label class="form-label">Password</label>
                <input v-model="form.password" type="password" class="form-control" required>
              </div>
              <div v-if="mode === 'register'" class="mb-3">
                <label class="form-label">Confirm Password</label>
                <input v-model="form.password_confirmation" type="password" class="form-control" required>
              </div>
              <button class="btn btn-primary w-100" :disabled="submitting">
                {{ submitting ? 'Please wait...' : (mode === 'login' ? 'Login' : 'Register') }}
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
import { useRouter, useRoute } from 'vue-router'
import api from '../services/api'

const router = useRouter()
const route = useRoute()
const mode = ref('login')
const submitting = ref(false)
const errorMessage = ref('')
const form = ref({
  name: '',
  email: '',
  phone: '',
  password: '',
  password_confirmation: ''
})

onMounted(() => {
  if (localStorage.getItem('safeprotein_token')) {
    router.replace('/profile')
  }
})

async function submit() {
  errorMessage.value = ''
  submitting.value = true

  try {
    const response = await api.post(
      mode.value === 'login' ? '/login' : '/register',
      form.value
    )
    localStorage.setItem('safeprotein_token', response.data.token)
    localStorage.setItem('safeprotein_customer', JSON.stringify(response.data.customer))
    window.dispatchEvent(new Event('safeprotein-auth-changed'))
    router.push(route.query.redirect || '/profile')
  } catch (error) {
    const errors = error.response?.data?.errors
    errorMessage.value =
      error.response?.data?.message ||
      (errors ? Object.values(errors)[0][0] : 'Could not complete the request.')
  } finally {
    submitting.value = false
  }
}
</script>
