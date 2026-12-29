<template>
  <div>
    <div class="container-fluid page-header py-5">
      <h1 class="text-center text-white">My Orders</h1>
    </div>

    <div class="container py-5">
      <div v-if="loading" class="text-center py-5">Loading orders...</div>
      <div v-else-if="errorMessage" class="alert alert-danger text-center">
        {{ errorMessage }}
        <div class="mt-3">
          <RouterLink to="/account" class="btn btn-primary rounded-pill">Login</RouterLink>
        </div>
      </div>
      <div v-else-if="orders.length === 0" class="text-center py-5">
        <h4>No orders found.</h4>
      </div>
      <div v-else class="table-responsive">
        <table class="table table-bordered align-middle">
          <thead class="table-light">
            <tr>
              <th>Order Number</th>
              <th>Order Date</th>
              <th>Products</th>
              <th>Total</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id">
              <td><strong>{{ order.order_number }}</strong></td>
              <td>{{ formatDate(order.order_date) }}</td>
              <td>
                <div v-for="item in order.items" :key="item.name" class="small">
                  {{ item.name }} × {{ item.quantity }} {{ item.unit }}
                </div>
              </td>
              <td>৳{{ Number(order.total_amount).toFixed(2) }}</td>
              <td><span class="badge bg-primary">{{ order.status }}</span></td>
              <td>
                <RouterLink
                  :to="`/track-order/${order.id}`"
                  class="btn btn-outline-primary btn-sm rounded-pill"
                >
                  Track Order
                </RouterLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const orders = ref([])
const loading = ref(true)
const errorMessage = ref('')

function formatDate(value) {
  return value ? new Date(value).toLocaleString() : '-'
}

onMounted(async () => {
  try {
    const response = await api.get('/orders')
    orders.value = response.data.orders || []
  } catch (error) {
    errorMessage.value =
      error.response?.status === 401
        ? 'Please login to view and track your orders.'
        : 'Could not load your orders.'
  } finally {
    loading.value = false
  }
})
</script>
