
<template>
  <div>
    <!-- Page Header -->
    <div class="container-fluid page-header py-5">
      <h1 class="text-center text-white display-5">Our Shop</h1>
      <p class="text-center text-white">Fresh Products From Safe Protein</p>
    </div>

    <div class="container-fluid py-5">
      <div class="container">
        <div class="row g-4">

          <!-- Sidebar -->
          <div class="col-lg-3">

            <h4 class="mb-4">Categories</h4>

            <div class="list-group mb-4">
              <button
                v-for="category in categories"
                :key="category"
                @click="selectedCategory = category"
                class="list-group-item list-group-item-action"
                :class="{ active: selectedCategory === category }"
              >
                {{ category }}
              </button>
            </div>

            <h4 class="mb-3">Search Product</h4>

            <input
              v-model="search"
              type="text"
              class="form-control mb-4"
              placeholder="Search products..."
            />

          </div>

          <!-- Products -->
          <div class="col-lg-9">

            <div class="d-flex justify-content-between mb-4">
              <h3>Farm Products</h3>
              <span>{{ filteredProducts.length }} Products</span>
            </div>

            <div class="row g-4">

              <div
                v-for="product in filteredProducts"
                :key="product.id"
                class="col-md-6 col-lg-4"
              >
                <div class="product-item border rounded h-100">

                  <RouterLink :to="`/product/${product.id}`">
                    <img
                      :src="product.image"
                      class="img-fluid w-100"
                      :alt="product.name"
                    />
                  </RouterLink>

                  <div class="text-center p-4">

                    <small class="text-muted">
                      {{ product.category }}
                    </small>

                    <h5 class="mt-2">{{ product.name }}</h5>

                    <h5 class="text-primary">
                      ৳{{ product.price }}
                    </h5>

                    <p class="text-success">
                      {{ product.stock }} Available
                    </p>

                    <button
                      class="btn btn-outline-danger rounded-pill px-3 me-2"
                      :class="{ active: wishlistIds.has(product.id) }"
                      @click="toggleWishlist(product)"
                    >
                      <i class="fa fa-heart"></i>
                    </button>
                    <button
                      class="btn btn-primary rounded-pill px-4"
                      @click="addToCart(product)"
                    >
                      <i class="fa fa-shopping-cart me-2"></i>
                      Add To Cart
                    </button>

                  </div>
                </div>
              </div>

              <div v-if="filteredProducts.length === 0"
                   class="col-12 text-center py-5">
                <h4>No Products Found!</h4>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import api from '../services/api'
import { normalizeProductImages } from '../utils/productImages'

const route = useRoute()
const router = useRouter()
const store = useStore()
const search = ref('')
const selectedCategory = ref('All')
const fixedCategories = ['All', 'Cattle', 'Poultry', 'Eggs', 'Dairy Products']
const categories = ref(fixedCategories)
const products = ref([])
const wishlistIds = ref(new Set())
let searchTimer = null

async function loadCategories() {
  const response = await api.get('/categories')
  const available = response.data.categories || []
  categories.value = [
    'All',
    ...fixedCategories.slice(1),
    ...available.filter(category =>
      category !== 'All' && !fixedCategories.includes(category)
    )
  ]
}

async function loadProducts() {
  const response = await api.get('/products', {
    params: {
      search: search.value,
      category: selectedCategory.value
    }
  })
  products.value = normalizeProductImages(response.data.products || [])
}

onMounted(async () => {
  search.value = typeof route.query.search === 'string' ? route.query.search : ''
  selectedCategory.value =
    typeof route.query.category === 'string' && route.query.category
      ? route.query.category
      : 'All'

  await loadCategories()
  await loadProducts()
  await loadWishlist()
})

async function loadWishlist() {
  if (!localStorage.getItem('safeprotein_token')) return
  try {
    const response = await api.get('/wishlist')
    wishlistIds.value = new Set((response.data.items || []).map(item => item.product_id))
  } catch (error) {
    console.error('Could not load wishlist:', error)
  }
}

async function toggleWishlist(product) {
  if (!localStorage.getItem('safeprotein_token')) {
    router.push('/account')
    return
  }
  try {
    if (wishlistIds.value.has(product.id)) {
      await api.delete('/wishlist/' + encodeURIComponent(product.id))
      wishlistIds.value.delete(product.id)
    } else {
      await api.post('/wishlist', { product_id: product.id })
      wishlistIds.value.add(product.id)
    }
    wishlistIds.value = new Set(wishlistIds.value)
  } catch (error) {
    alert(error.response?.data?.message || 'Could not update wishlist.')
  }
}

watch(search, () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(loadProducts, 300)
})

watch(selectedCategory, loadProducts)

watch(
  () => route.query,
  query => {
    search.value = typeof query.search === 'string' ? query.search : ''
    selectedCategory.value =
      typeof query.category === 'string' && query.category
        ? query.category
        : 'All'
  },
  { deep: true }
)

const filteredProducts = computed(() => {
  return products.value.filter(product => {

    const categoryMatch =
      selectedCategory.value === 'All' ||
      product.category === selectedCategory.value

    const searchMatch =
      product.name.toLowerCase().includes(search.value.toLowerCase())

    return categoryMatch && searchMatch
  })
})

function addToCart(product) {
  store.dispatch('addToCart', product)
  alert(product.name + ' added to cart!')
}
</script>
