<template>
  <div>
    <div class="container-fluid page-header py-5">
      <h1 class="text-center text-white">Order Confirmed</h1>
    </div>

    <div class="container py-5" v-if="order">
      <div class="text-center mb-4">
        <i class="fas fa-check-circle text-success display-4"></i>
        <h2 class="mt-3">Thank you for your order!</h2>
        <p class="text-muted">
          Order Number: <strong>{{ order.order_number }}</strong>
        </p>
      </div>

      <div class="row g-4 justify-content-center">
        <div class="col-lg-8">
          <div class="border rounded p-4">
            <div v-for="item in order.items" :key="item.name" class="d-flex align-items-center border-bottom py-3">
              <img :src="item.image" :alt="item.name" class="me-3" style="width:70px;height:70px;object-fit:contain;">
              <div class="flex-grow-1">
                <h6 class="mb-1">{{ item.name }}</h6>
                <small class="text-muted">
                  {{ item.quantity }} {{ item.unit }} × ৳{{ Number(item.unit_price).toFixed(2) }}
                </small>
              </div>
              <strong>৳{{ Number(item.subtotal).toFixed(2) }}</strong>
            </div>

            <div class="pt-3">
              <div class="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <strong>৳{{ Number(order.subtotal).toFixed(2) }}</strong>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <strong>৳{{ Number(order.shipping_amount).toFixed(2) }}</strong>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span>Discount</span>
                <strong>৳{{ Number(order.discount_amount).toFixed(2) }}</strong>
              </div>
              <hr>
              <div class="d-flex justify-content-between">
                <h5>Total</h5>
                <h5 class="text-primary">৳{{ Number(order.total_amount).toFixed(2) }}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-4">
        <RouterLink to="/shop" class="btn btn-primary rounded-pill px-4">
          Continue Shopping
        </RouterLink>
        <RouterLink
          :to="`/track-order/${order.id}`"
          class="btn btn-outline-primary rounded-pill px-4 ms-2"
        >
          Track This Order
        </RouterLink>
        <RouterLink to="/orders" class="btn btn-link rounded-pill px-4 ms-2">
          My Orders
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const order = ref(null)

onMounted(() => {
  try {
    order.value = JSON.parse(sessionStorage.getItem('safeprotein_last_order') || 'null')
  } catch (error) {
    order.value = null
  }
})
</script>
