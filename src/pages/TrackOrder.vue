<template>
  <div>
    <div class="container-fluid page-header py-5">
      <h1 class="text-center text-white">Track Order</h1>
    </div>

    <div class="container py-5">
      <div v-if="loading" class="text-center py-5">Loading order...</div>
      <div v-else-if="errorMessage" class="alert alert-danger text-center">
        {{ errorMessage }}
      </div>

      <div v-else-if="order" class="row g-4">
        <div class="col-lg-8">
          <div class="border rounded p-4">
            <h4>{{ order.order_number }}</h4>
            <p class="text-muted mb-4">{{ formatDate(order.order_date) }}</p>

            <div v-for="step in order.timeline" :key="step.status" class="d-flex mb-3">
              <div class="me-3 text-center" style="width:40px;">
                <i
                  class="fas fa-circle"
                  :class="step.completed ? 'text-success' : (step.current ? 'text-primary' : 'text-secondary')"
                ></i>
              </div>
              <div>
                <h6 class="mb-1" :class="step.current ? 'text-primary' : ''">
                  {{ step.status }}
                </h6>
                <small v-if="step.date" class="text-muted">{{ formatDate(step.date) }}</small>
                <small v-else-if="!step.completed && !step.current" class="text-muted">Pending</small>
              </div>
            </div>

            <div v-if="order.status === 'Cancelled'" class="alert alert-danger mt-3">
              This order was cancelled.
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="border rounded p-4">
            <h5>Order Summary</h5>
            <hr>
            <div v-for="item in order.items" :key="item.name" class="d-flex mb-3">
              <img :src="item.image" :alt="item.name" class="me-3" style="width:55px;height:55px;object-fit:contain;">
              <div>
                <strong>{{ item.name }}</strong>
                <div class="small text-muted">{{ item.quantity }} {{ item.unit }} × ৳{{ item.unit_price }}</div>
              </div>
            </div>
            <div class="d-flex justify-content-between"><span>Subtotal</span><strong>৳{{ order.subtotal }}</strong></div>
            <div class="d-flex justify-content-between"><span>Shipping</span><strong>৳{{ order.shipping_amount }}</strong></div>
            <div class="d-flex justify-content-between"><span>Discount</span><strong>৳{{ order.discount_amount }}</strong></div>
            <hr>
            <div class="d-flex justify-content-between"><strong>Total</strong><strong class="text-primary">৳{{ order.total_amount }}</strong></div>
          </div>

          <div class="border rounded p-4 mt-4">
            <h5>Billing & Payment</h5>
            <hr>
            <div class="mb-2">
              <span class="text-muted">Payment Method</span>
              <div><strong>{{ order.payment_method || '-' }}</strong></div>
            </div>
            <div class="mb-2">
              <span class="text-muted">Phone</span>
              <div><strong>{{ order.customer_phone || '-' }}</strong></div>
            </div>
            <div class="mb-3">
              <span class="text-muted">Delivery Address</span>
              <div><strong>{{ order.shipping_address || '-' }}</strong></div>
            </div>
            <hr>
            <div class="d-flex justify-content-between mb-2">
              <span>Paid Amount</span>
              <strong class="text-success">৳{{ Number(order.paid_amount || 0).toFixed(2) }}</strong>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span>Due Amount</span>
              <strong class="text-danger">৳{{ Number(order.due_amount || 0).toFixed(2) }}</strong>
            </div>
            <div class="d-flex justify-content-between">
              <span>Payment Status</span>
              <strong>{{ order.payment_status || '-' }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../services/api'

const route = useRoute()
const order = ref(null)
const loading = ref(true)
const errorMessage = ref('')

function formatDate(value) {
  return value ? new Date(value).toLocaleString() : '-'
}

onMounted(async () => {
  try {
    const response = await api.get('/orders/' + route.params.id)
    order.value = response.data.order
  } catch (error) {
    errorMessage.value =
      error.response?.status === 401
        ? 'Please login to track this order.'
        : 'Order not found.'
  } finally {
    loading.value = false
  }
})
</script>
