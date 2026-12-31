
<template>
  <div>
    <!-- Page Header -->
    <div class="container-fluid page-header py-5">
      <h1 class="text-center text-white display-5">Product Details</h1>
    </div>

    <div class="container py-5">

      <div class="row g-5">

        <!-- Product Image -->
        <div class="col-lg-5">
          <div class="border rounded p-3">
            <img
              :src="product.image"
              :alt="product.name"
              class="img-fluid w-100"
            >
          </div>
        </div>

        <!-- Product Information -->
        <div class="col-lg-7">

          <h2>{{ product.name }}</h2>

          <p class="text-muted">
            Category: {{ product.category }}
          </p>

          <h2 class="text-primary mb-3">
            ৳{{ product.price }}
          </h2>

          <p>{{ product.description }}</p>

          <p>
            Availability:
            <span class="text-success">
              {{ product.stock > 0 ? 'In Stock' : 'Out of Stock' }}
            </span>
          </p>

          <div class="d-flex align-items-center gap-3 mb-4">

            <label>Quantity:</label>

            <input
              type="number"
              min="1"
              :max="product.stock"
              v-model.number="quantity"
              class="form-control"
              style="width:100px"
            >

          </div>

          <button
            class="btn btn-outline-danger rounded-pill px-4 py-3"
            @click="toggleWishlist"
          >
            <i class="fa fa-heart me-2"></i>
            {{ isWishlisted ? 'Remove Wishlist' : 'Add Wishlist' }}
          </button>

          <button
            class="btn btn-primary rounded-pill px-5 py-3"
            :disabled="product.stock < 1 || quantity < 1 || quantity > product.stock"
            @click="addToCart"
          >
            <i class="fa fa-shopping-cart me-2"></i>
            Add To Cart
          </button>

          <RouterLink
            to="/shop"
            class="btn btn-secondary rounded-pill px-4 py-3 ms-2"
          >
            Back To Shop
          </RouterLink>

          <hr class="my-4">

          <h5>Product Information</h5>

          <p>Quality: Farm Fresh</p>
          <p>Brand: Safe Protein</p>
          <p>Delivery: Home Delivery Available</p>

        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import api from '../services/api'
import { getProductImage } from '../utils/productImages'

const route = useRoute()
const router = useRouter()
const store = useStore()
const quantity = ref(1)
const isWishlisted = ref(false)
const product = ref({
    name: 'Product Not Found',
    category: '',
    price: 0,
    stock: 0,
    image: '/images/poultry & egg.png',
    description: 'This product is not available.'
})

async function loadProduct() {
  try {
    const response = await api.get('/products/' + route.params.id)
    product.value = {
      ...response.data.product,
      image: getProductImage(response.data.product)
    }
    await loadWishlistStatus()
  } catch (error) {
    console.error('Could not load product:', error)
  }

}

async function loadWishlistStatus() {
  if (!localStorage.getItem('safeprotein_token')) return
  try {
    const response = await api.get('/wishlist')
    isWishlisted.value = (response.data.items || [])
      .some(item => item.product_id === product.value.id)
  } catch (error) {
    console.error('Could not load wishlist:', error)
  }
}

async function toggleWishlist() {
  if (!localStorage.getItem('safeprotein_token')) {
    router.push('/account')
    return
  }
  try {
    if (isWishlisted.value) {
      await api.delete('/wishlist/' + encodeURIComponent(product.value.id))
      isWishlisted.value = false
    } else {
      await api.post('/wishlist', { product_id: product.value.id })
      isWishlisted.value = true
    }
  } catch (error) {
    alert(error.response?.data?.message || 'Could not update wishlist.')
  }
}

onMounted(loadProduct)
watch(() => route.params.id, loadProduct)

function addToCart() {
  const existing = store.getters.cartItems.some(item => item.id === product.value.id)

  if (!existing) {
    store.dispatch('addToCart', product.value)
    store.commit('setQuantity', {
      id: product.value.id,
      quantity: quantity.value
    })
  } else {
    store.commit('addQuantity', {
      id: product.value.id,
      quantity: quantity.value
    })
  }
  alert('Product added to cart!')
}
</script>
