
<template>
  <div class="container-fluid page-header py-5">
    <h1 class="text-center text-white">Checkout</h1>
  </div>

  <div class="container py-5">
    <div v-if="cart.length === 0" class="text-center">
      <h4>Your cart is empty!</h4>
      <RouterLink to="/shop" class="btn btn-primary mt-3">
        Go to Shop
      </RouterLink>
    </div>

    <div v-else class="row g-5">

      <!-- Customer Information -->
      <div class="col-lg-7">
        <h3 class="mb-4">Billing Details</h3>

        <form @submit.prevent="placeOrder">

          <div class="mb-3">
            <label class="form-label">Full Name</label>
            <input
              type="text"
              class="form-control"
              v-model="customer.name"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Mobile Number</label>
            <input
              type="tel"
              class="form-control"
              v-model="customer.phone"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Email Address</label>
            <input
              type="email"
              class="form-control"
              v-model="customer.email"
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Delivery Address</label>
            <textarea
              class="form-control"
              rows="4"
              v-model="customer.address"
              required
            ></textarea>
          </div>

          <div class="mb-3">
            <label class="form-label">Order Notes</label>
            <textarea
              class="form-control"
              rows="2"
              v-model="customer.notes"
              placeholder="Optional"
            ></textarea>
          </div>

          <div v-if="errorMessage" class="alert alert-danger">
            {{ errorMessage }}
          </div>

          <button type="submit" class="btn btn-primary w-100" :disabled="placing">
            {{ placing ? 'Placing Order...' : 'Place Order' }}
          </button>

        </form>
      </div>

      <!-- Order Summary -->
      <div class="col-lg-5">
        <h3 class="mb-4">Your Order</h3>

        <div class="border p-4">
          <div
            v-for="item in cart"
            :key="item.id"
            class="d-flex justify-content-between mb-3"
          >
            <span>
              {{ item.name }} × {{ item.quantity }}
            </span>

            <strong>
              ৳{{ item.price * item.quantity }}
            </strong>
          </div>

          <hr />

          <div class="d-flex justify-content-between">
            <strong>Grand Total</strong>
            <strong>৳{{ grandTotal }}</strong>
          </div>

          <hr />

          <h6>Payment Method</h6>

          <div class="form-check mb-2">
            <input
              class="form-check-input"
              type="radio"
              value="Cash on Delivery"
              v-model="customer.payment"
              id="cod"
            />
            <label class="form-check-label" for="cod">
              Cash on Delivery
            </label>
          </div>

          <div class="form-check">
            <input
              class="form-check-input"
              type="radio"
              value="Online Payment"
              v-model="customer.payment"
              id="online"
            />
            <label class="form-check-label" for="online">
              Online Payment
            </label>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import api from '../services/api'

const router = useRouter()
const store = useStore()
const cart = computed(() => store.getters.cartItems)
const placing = ref(false)
const errorMessage = ref('')

const customer = ref({
  name: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
  payment: 'Cash on Delivery'
})

const grandTotal = computed(() => {
  return cart.value.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )
})

async function placeOrder() {
  errorMessage.value = ''
  placing.value = true

  try {
    const response = await api.post('/checkout', {
      name: customer.value.name,
      phone: customer.value.phone,
      email: customer.value.email,
      address: customer.value.address,
      notes: customer.value.notes,
      payment_method: customer.value.payment,
      shipping_amount: 0,
      discount_amount: 0,
      items: cart.value.map(item => ({
        id: item.id,
        quantity: item.quantity
      }))
    })

    store.dispatch('clearCart')
    sessionStorage.setItem(
      'safeprotein_last_order',
      JSON.stringify(response.data.order)
    )
    router.push({
      name: 'order-confirmation',
      params: { id: response.data.order.id }
    })
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      error.response?.data?.errors?.[Object.keys(error.response.data.errors)[0]]?.[0] ||
      'Could not place your order. Please try again.'
  } finally {
    placing.value = false
  }
}
</script>
