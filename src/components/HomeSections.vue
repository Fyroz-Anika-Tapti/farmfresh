
<template>
  <div>

    <!-- Services Start -->
    <div class="container-fluid px-0">
      <div class="row g-0">
        <div v-for="service in services" :key="service.title"
             class="col-6 col-md-4 col-lg-2 border p-4">
          <div class="d-flex align-items-center">
            <i :class="service.icon + ' fa-2x text-primary'"></i>
            <div class="ms-3">
              <h6 class="text-uppercase mb-2">{{ service.title }}</h6>
              <p class="mb-0">{{ service.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Services End -->


    <!-- Products Offer Start -->
    <div class="container-fluid bg-light py-5">
      <div class="container">
        <div class="row g-4">
          <div v-for="offer in offers" :key="offer.title"
               class="col-lg-6">
            <div class="d-flex align-items-center justify-content-between
                        border bg-white rounded p-4 h-100">
              <div>
                <p class="text-muted mb-3">{{ offer.subtitle }}</p>
                <h3 class="text-primary">{{ offer.title }}</h3>
                <h1 class="display-3 text-secondary mb-0">
                  {{ offer.discount }}
                  <span class="text-primary fw-normal">Off</span>
                </h1>
                <RouterLink to="/shop"
                  class="btn btn-primary rounded-pill mt-3 px-4">
                  Shop Now
                </RouterLink>
              </div>
              <img :src="offer.image" class="img-fluid"
                   style="max-width: 150px" :alt="offer.title">
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Products Offer End -->


    <!-- Our Products Start -->
    <div class="container-fluid product py-5">
      <div class="container py-5">

        <div class="row align-items-center mb-5">
          <div class="col-lg-4">
            <h1>Our Products</h1>
            <p class="text-muted">Fresh products directly from our farm.</p>
          </div>

          <div class="col-lg-8">
            <ul class="nav nav-pills justify-content-lg-end flex-wrap">
              <li v-for="tab in tabs" :key="tab"
                  class="nav-item mb-2">
                <button
                  class="nav-link rounded-pill mx-2"
                  :class="{ active: activeTab === tab }"
                  @click="activeTab = tab">
                  {{ tab }}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div class="row g-4">
          <div v-for="product in filteredProducts"
               :key="product.id"
               class="col-md-6 col-lg-4 col-xl-3">

            <div class="product-item rounded">
              <div class="product-item-inner border rounded">

                <div class="product-item-inner-item">
                  <img :src="product.image"
                       class="img-fluid w-100 rounded-top"
                       :alt="product.name">

                  <div class="product-new" v-if="product.badge">
                    {{ product.badge }}
                  </div>

                  <div class="product-details">
                    <RouterLink :to="`/product/${product.id}`">
                      <i class="fa fa-eye"></i>
                    </RouterLink>
                  </div>
                </div>

                <div class="text-center rounded-bottom p-4">
                  <a href="#" class="d-block mb-2">
                    {{ product.category }}
                  </a>

                  <RouterLink
                    :to="`/product/${product.id}`"
                    class="d-block h4">
                    {{ product.name }}
                  </RouterLink>

                  <span class="text-primary fs-5">
                    ৳{{ product.price }}
                  </span>
                </div>

              </div>

              <div class="product-item-add border border-top-0
                          rounded-bottom text-center p-4 pt-0">

                <button class="btn btn-primary border-secondary
                               rounded-pill py-2 px-4 mb-4"
                        @click="addToCart(product)">
                  <i class="fas fa-shopping-cart me-2"></i>
                  Add To Cart
                </button>

                <p class="text-muted mb-0">
                  <i class="fas fa-check-circle text-success"></i>
                  {{ product.stock }} available
                </p>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
    <!-- Our Products End -->


    <!-- Product Banner Start -->
    <div class="container-fluid py-5">
      <div class="container">
        <div class="row g-4">

          <div class="col-lg-6">
            <div class="position-relative rounded overflow-hidden">
              <img src="/images/fresh milk.jpeg"
                   class="img-fluid w-100"
                   alt="Fresh Dairy">

              <div class="position-absolute top-0 start-0 w-100 h-100
                          d-flex flex-column justify-content-center p-4"
                   style="background: rgba(0,0,0,.35)">
                <h2 class="text-white display-4">Fresh Dairy</h2>
                <h4 class="text-white mb-4">Healthy Products Everyday</h4>
                <RouterLink to="/shop"
                  class="btn btn-primary rounded-pill align-self-start px-4">
                  Shop Now
                </RouterLink>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="position-relative rounded overflow-hidden">
              <img src="/images/cattle.jpeg"
                   class="img-fluid w-100"
                   alt="Farm Products">

              <div class="position-absolute top-0 start-0 w-100 h-100
                          d-flex flex-column justify-content-center p-4"
                   style="background: rgba(242,139,0,.55)">
                <h2 class="display-2 text-white">FRESH</h2>
                <h4 class="text-white mb-4">Quality Farm Products</h4>
                <RouterLink to="/shop"
                  class="btn btn-secondary rounded-pill align-self-start px-4">
                  Shop Now
                </RouterLink>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
    <!-- Product Banner End -->


    <!-- Product List Start -->
    <div class="container-fluid products productList overflow-hidden">
      <div class="container products-mini py-5">

        <div class="text-center mb-5">
          <h4 class="text-primary">Products</h4>
          <h1 class="display-4">Popular Farm Products</h1>
        </div>

        <div class="row g-4">
          <div v-for="product in products.slice(0, 6)"
               :key="product.id"
               class="col-md-6 col-lg-4">

            <div class="products-mini-item border">
              <div class="row g-0">

                <div class="col-5">
                  <div class="products-mini-img border-end h-100">
                    <img :src="product.image"
                         class="img-fluid w-100 h-100"
                         :alt="product.name">
                  </div>
                </div>

                <div class="col-7">
                  <div class="products-mini-content p-3">
                    <span class="d-block mb-2">{{ product.category }}</span>
                    <RouterLink :to="`/product/${product.id}`"
                                class="d-block h4">
                      {{ product.name }}
                    </RouterLink>
                    <span class="text-primary fs-5">
                      ৳{{ product.price }}
                    </span>
                  </div>
                </div>

              </div>

              <div class="products-mini-add border p-3">
                <button class="btn btn-primary rounded-pill px-4"
                        @click="addToCart(product)">
                  <i class="fas fa-shopping-cart me-2"></i>
                  Add To Cart
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
    <!-- Product List End -->


    <!-- Bestseller Products Start -->
    <div class="container-fluid products pb-5">
      <div class="container products-mini py-5">

        <div class="text-center mb-5">
          <h4 class="text-primary">Our Bestsellers</h4>
          <h1 class="display-4">Best Selling Products</h1>
        </div>

        <div class="row g-4">
          <div v-for="product in products.slice(0, 4)"
               :key="product.id"
               class="col-md-6 col-lg-3">

            <div class="product-item border rounded">
              <img :src="product.image"
                   class="img-fluid w-100 rounded-top"
                   :alt="product.name">

              <div class="text-center p-4">
                <p>{{ product.category }}</p>
                <h5>{{ product.name }}</h5>
                <h5 class="text-primary">৳{{ product.price }}</h5>

                <button class="btn btn-primary rounded-pill px-4 mt-3"
                        @click="addToCart(product)">
                  Add To Cart
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
    <!-- Bestseller Products End -->


    <!-- Footer Start -->
    <div class="container-fluid footer py-5">
      <div class="container py-5">

        <div class="row g-4 mb-5">

          <div class="col-md-6 col-lg-4">
            <h4 class="text-primary mb-3">Safe Protein</h4>
            <p>
              Your trusted online store for fresh cattle,
              poultry, eggs and dairy products.
            </p>
          </div>

          <div class="col-md-6 col-lg-4">
            <h4 class="text-primary mb-3">Customer Service</h4>
            <RouterLink to="/contact" class="d-block mb-2">
              Contact Us
            </RouterLink>
            <RouterLink to="/shop" class="d-block mb-2">
              Shop
            </RouterLink>
            <RouterLink to="/cart" class="d-block mb-2">
              Shopping Cart
            </RouterLink>
            <RouterLink to="/checkout" class="d-block mb-2">
              Checkout
            </RouterLink>
          </div>

          <div class="col-md-6 col-lg-4">
            <h4 class="text-primary mb-3">Our Products</h4>
            <p>Cattle</p>
            <p>Poultry</p>
            <p>Eggs</p>
            <p>Dairy Products</p>
            <p>Processed Meat</p>
          </div>

        </div>

        <hr>

        <div class="text-center pt-3">
          <p class="mb-0">
            © {{ new Date().getFullYear() }} Safe Protein.
            All Rights Reserved.
          </p>
        </div>

      </div>
    </div>
    <!-- Footer End -->

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../services/api'
import { useStore } from 'vuex'
import { normalizeProductImages } from '../utils/productImages'

const activeTab = ref('All Products')
const store = useStore()

const tabs = [
  'All Products',
  'Cattle',
  'Poultry',
  'Eggs',
  'Dairy Products'
]

const services = [
  {
    icon: 'fas fa-truck',
    title: 'Farm Delivery',
    description: 'Delivery to your doorstep'
  },
  {
    icon: 'fas fa-leaf',
    title: 'Fresh Products',
    description: 'Fresh from our farm'
  },
  {
    icon: 'fas fa-headset',
    title: 'Customer Support',
    description: 'Customer assistance'
  },
  {
    icon: 'fas fa-shield-alt',
    title: 'Quality',
    description: 'Quality farm products'
  },
  {
    icon: 'fas fa-credit-card',
    title: 'Secure Payment',
    description: 'Safe payment options'
  },
  {
    icon: 'fas fa-heart',
    title: 'Trusted Farm',
    description: 'Quality you can trust'
  }
]

const offers = ref([
  {
    subtitle: 'Fresh from our farm',
    title: 'Dairy Products',
    discount: 'Fresh',
    image: '/images/fresh milk.jpeg'
  },
  {
    subtitle: 'Healthy and nutritious',
    title: 'Poultry & Eggs',
    discount: 'Best',
    image: '/images/poultry & egg.png'
  }
])

const products = ref([])

onMounted(async () => {
  try {
    const response = await api.get('/home')
    products.value = normalizeProductImages(response.data.products || [])
    if (response.data.offers?.length) offers.value = response.data.offers
  } catch (error) {
    console.error('Could not load homepage products:', error)
  }
})

const filteredProducts = computed(() => {
  if (activeTab.value === 'All Products') {
    return products.value
  }

  return products.value.filter(product => {
    if (activeTab.value === 'Dairy Products') {
      return ['Dairy Products', 'Milk', 'Dairy'].includes(product.category)
    }

    if (activeTab.value === 'Eggs') {
      return ['Eggs', 'Egg', 'Poultry Eggs'].includes(product.category)
    }

    return product.category === activeTab.value
  })
})

function addToCart(product) {
  store.dispatch('addToCart', product)
  alert(product.name + ' added to cart')
}
</script>
