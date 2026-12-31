<template>
  <div>
    <div class="container-fluid page-header py-5">
      <h1 class="text-center text-white">My Wishlist</h1>
    </div>
    <div class="container py-5">
      <div v-if="loading" class="text-center py-5">Loading wishlist...</div>
      <div v-else-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
      <div v-else-if="items.length === 0" class="text-center py-5">
        <h4>Your wishlist is empty.</h4>
        <RouterLink to="/shop" class="btn btn-primary mt-3">Browse Products</RouterLink>
      </div>
      <div v-else class="row g-4">
        <div v-for="item in items" :key="item.product_id" class="col-md-6 col-lg-4">
          <div class="product-item border rounded h-100">
            <RouterLink :to="`/product/${item.product_id}`">
              <img :src="item.image" :alt="item.name" class="img-fluid w-100">
            </RouterLink>
            <div class="text-center p-4">
              <small class="text-muted">{{ item.category }}</small>
              <h5 class="mt-2">{{ item.name }}</h5>
              <h5 class="text-primary">৳{{ item.price }}</h5>
              <p :class="item.available ? 'text-success' : 'text-danger'">
                {{ item.available ? `${item.stock} ${item.unit || ''} Available` : 'Out of Stock / Unavailable' }}
              </p>
              <button class="btn btn-primary rounded-pill px-4" :disabled="!item.available"
                      @click="addToCart(item)">
                <i class="fa fa-shopping-cart me-2"></i>Add To Cart
              </button>
              <button class="btn btn-outline-danger rounded-pill px-4 ms-2" @click="removeItem(item.product_id)">
                <i class="fa fa-trash me-2"></i>Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useStore } from 'vuex'
import api from '../services/api'
import { normalizeProductImages } from '../utils/productImages'

const store = useStore()
const loading = ref(true)
const errorMessage = ref('')
const items = ref([])

onMounted(async () => {
  try {
    const response = await api.get('/wishlist')
    items.value = normalizeProductImages(response.data.items || [])
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Could not load wishlist.'
  } finally {
    loading.value = false
  }
})

async function removeItem(productId) {
  try {
    await api.delete('/wishlist/' + encodeURIComponent(productId))
    items.value = items.value.filter(item => item.product_id !== productId)
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Could not remove item.'
  }
}

function addToCart(item) {
  store.dispatch('addToCart', {
    ...item,
    id: item.product_id
  })
  alert(item.name + ' added to cart!')
}
</script>
