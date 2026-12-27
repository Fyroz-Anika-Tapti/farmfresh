
<template>
  <div class="container-fluid page-header py-5">
    <h1 class="text-center text-white">Shopping Cart</h1>
  </div>

  <div class="container py-5">
    <h2 class="mb-4">Your Shopping Cart</h2>

    <div v-if="cart.length === 0" class="text-center py-5">
      <h4>Your cart is empty!</h4>
      <RouterLink to="/shop" class="btn btn-primary mt-3">
        Continue Shopping
      </RouterLink>
    </div>

    <div v-else>
      <div class="table-responsive">
        <table class="table table-bordered align-middle">
          <thead class="table-light">
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th style="width: 150px;">Quantity</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in cart" :key="item.id">
              <td>
                <div class="d-flex align-items-center">
                  <img
                    :src="item.image"
                    :alt="item.name"
                    style="width: 65px; height: 65px; object-fit: contain;"
                    class="me-3"
                  />
                  <strong>{{ item.name }}</strong>
                </div>
              </td>

              <td>৳{{ item.price }}</td>

              <td>
                <div class="d-flex align-items-center">
                  <button
                    class="btn btn-sm btn-outline-secondary"
                    @click="decreaseQty(item)"
                  >
                    -
                  </button>

                  <span class="mx-3">{{ item.quantity }}</span>

                  <button
                    class="btn btn-sm btn-outline-secondary"
                    @click="increaseQty(item)"
                  >
                    +
                  </button>
                </div>
              </td>

              <td>৳{{ item.price * item.quantity }}</td>

              <td>
                <button
                  class="btn btn-danger btn-sm"
                  @click="removeItem(item.id)"
                >
                  Remove
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="row justify-content-end mt-4">
        <div class="col-md-5">
          <div class="border p-4">
            <h4>Cart Summary</h4>

            <hr />

            <div class="d-flex justify-content-between mb-3">
              <strong>Total:</strong>
              <strong>৳{{ grandTotal }}</strong>
            </div>

            <RouterLink
              to="/checkout"
              class="btn btn-primary w-100"
            >
              Proceed to Checkout
            </RouterLink>

            <RouterLink
              to="/shop"
              class="btn btn-outline-secondary w-100 mt-2"
            >
              Continue Shopping
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const cart = computed(() => store.getters.cartItems)

function increaseQty(item) {
  store.dispatch('increaseQuantity', item.id)
}

function decreaseQty(item) {
  store.dispatch('decreaseQuantity', item.id)
}

function removeItem(id) {
  store.dispatch('removeFromCart', id)
}

const grandTotal = computed(() => {
  return cart.value.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )
})
</script>
