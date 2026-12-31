
<template>
    <div>
        <!-- Topbar Start -->
        <div class="container-fluid px-5 d-none border-bottom d-lg-block">
            <div class="row gx-0 align-items-center">

                <div class="col-lg-4 text-center text-lg-start mb-lg-0">
                    <div class="d-inline-flex align-items-center" style="height: 45px;">
                        <RouterLink to="/contact" class="text-muted me-2">Help</RouterLink>
                        <small>/</small>
                        <RouterLink to="/contact" class="text-muted mx-2">Support</RouterLink>
                        <small>/</small>
                        <RouterLink to="/contact" class="text-muted ms-2">Contact</RouterLink>
                    </div>
                </div>

                <div class="col-lg-4 text-center d-flex align-items-center justify-content-center">
                    <small class="text-dark">Call Us:</small>
                    <a href="tel:+8801234567890" class="text-muted">+880 1234 567890</a>
                </div>

                <div class="col-lg-4 text-center text-lg-end">
                    <div class="d-inline-flex align-items-center" style="height: 45px;">

                        <div class="dropdown">
                            <a href="#" class="dropdown-toggle text-muted me-2"
                                data-bs-toggle="dropdown">
                                <small>BDT</small>
                            </a>
                            <div class="dropdown-menu rounded">
                                <a href="#" class="dropdown-item">BDT</a>
                            </div>
                        </div>

                        <div class="dropdown">
                            <a href="#" class="dropdown-toggle text-muted mx-2"
                                data-bs-toggle="dropdown">
                                <small>English</small>
                            </a>
                            <div class="dropdown-menu rounded">
                                <a href="#" class="dropdown-item">English</a>
                                <a href="#" class="dropdown-item">Bangla</a>
                            </div>
                        </div>

                        <div class="dropdown">
                            <a href="#" class="dropdown-toggle text-muted ms-2"
                                data-bs-toggle="dropdown">
                                <small>
                                    <i class="fa fa-home me-2"></i>
                                    My Account
                                </small>
                            </a>

                            <div class="dropdown-menu rounded">
                                <RouterLink v-if="isAuthenticated" to="/profile" class="dropdown-item">My Profile</RouterLink>
                                <RouterLink v-if="isAuthenticated" to="/wishlist" class="dropdown-item">My Wishlist</RouterLink>
                                <RouterLink v-if="isAuthenticated" to="/orders" class="dropdown-item">My Orders</RouterLink>
                                <RouterLink v-if="!isAuthenticated" to="/account" class="dropdown-item">Login / Register</RouterLink>
                                <button v-if="isAuthenticated" class="dropdown-item" @click="logout">Logout</button>
                                <RouterLink to="/cart" class="dropdown-item">My Cart</RouterLink>
                                <RouterLink to="/shop" class="dropdown-item">Shop</RouterLink>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
        <!-- Topbar End -->


        <!-- Logo Search Cart Start -->
        <div class="container-fluid px-5 py-4 d-none d-lg-block">
            <div class="row gx-0 align-items-center text-center">

                <!-- Logo -->
                <div class="col-md-4 col-lg-3 text-center text-lg-start">
                    <div class="d-inline-flex align-items-center">
                        <RouterLink to="/" class="navbar-brand p-0">
                            <h1 class="display-7 text-primary m-2">
                                <i class="fas fa-shopping-bag text-secondary me-2"></i>
                                Safe Protein
                            </h1>
                        </RouterLink>
                    </div>
                </div>

                <!-- Search -->
                <div class="col-md-4 col-lg-6 text-center">
                    <div class="position-relative ps-4">
                        <div class="d-flex border rounded-pill">

                            <input
                                class="form-control border-0 rounded-pill w-100 py-3"
                                type="text"
                                v-model="searchText"
                                placeholder="Search products..."
                                @keyup.enter="searchProducts"
                            >

                            <select
                                class="form-select text-dark border-0 border-start rounded-0 p-3"
                                style="width: 200px;"
                                v-model="selectedCategory"
                            >
                                <option value="">All Category</option>
                                <option value="Cattle">Cattle</option>
                                <option value="Poultry">Poultry</option>
                                <option value="Eggs">Eggs</option>
                                <option value="Dairy Products">Dairy Products</option>
                                <option value="Meat">Processed Meat</option>
                            </select>

                            <button
                                type="button"
                                class="btn btn-primary rounded-pill py-3 px-5"
                                style="border: 0;"
                                @click="searchProducts"
                            >
                                <i class="fas fa-search"></i>
                            </button>

                        </div>
                    </div>
                </div>

                <!-- Wishlist and Cart -->
                <div class="col-md-4 col-lg-3 text-center text-lg-end">
                    <div class="d-inline-flex align-items-center">

                        <RouterLink
                            to="/shop"
                            class="text-muted d-flex align-items-center justify-content-center me-3"
                        >
                            <span class="rounded-circle btn-md-square border">
                                <i class="fas fa-random"></i>
                            </span>
                        </RouterLink>

                        <RouterLink
                            to="/wishlist"
                            class="text-muted d-flex align-items-center justify-content-center me-3"
                        >
                            <span class="rounded-circle btn-md-square border">
                                <i class="fas fa-heart"></i>
                            </span>
                        </RouterLink>

                        <RouterLink
                            to="/cart"
                            class="text-muted d-flex align-items-center justify-content-center"
                        >
                            <span class="rounded-circle btn-md-square border position-relative">
                                <i class="fas fa-shopping-cart"></i>
                                <span
                                    v-if="cartCount > 0"
                                    class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                    style="font-size: 0.65rem;"
                                >
                                    {{ cartCount }}
                                </span>
                            </span>
                            <span class="text-dark ms-2">৳{{ cartTotal.toFixed(2) }}</span>
                        </RouterLink>

                    </div>
                </div>

            </div>
        </div>
        <!-- Logo Search Cart End -->


        <!-- Navbar Start -->
        <div class="container-fluid nav-bar p-0">
            <div class="row gx-0 bg-primary px-5 align-items-center">

                <!-- Desktop Categories -->
                <div class="col-lg-3 d-none d-lg-block">
                    <nav class="navbar navbar-light position-relative"
                        style="width: 250px;">

                        <button
                            class="navbar-toggler border-0 fs-4 w-100 px-0 text-start"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#allCat"
                        >
                            <h4 class="m-0">
                                <i class="fa fa-bars me-2"></i>
                                All Categories
                            </h4>
                        </button>

                        <div class="collapse navbar-collapse rounded-bottom" id="allCat">
                            <div class="navbar-nav ms-auto py-0">
                                <ul class="list-unstyled categories-bars">

                                    <li>
                                        <div class="categories-bars-item">
                                            <RouterLink :to="{ path: '/shop', query: { category: 'Cattle' } }">Cattle</RouterLink>
                                        </div>
                                    </li>

                                    <li>
                                        <div class="categories-bars-item">
                                            <RouterLink :to="{ path: '/shop', query: { category: 'Poultry' } }">Poultry</RouterLink>
                                        </div>
                                    </li>

                                    <li>
                                        <div class="categories-bars-item">
                                            <RouterLink :to="{ path: '/shop', query: { category: 'Eggs' } }">Eggs</RouterLink>
                                        </div>
                                    </li>

                                    <li>
                                        <div class="categories-bars-item">
                                            <RouterLink :to="{ path: '/shop', query: { category: 'Dairy Products' } }">Dairy Products</RouterLink>
                                        </div>
                                    </li>

                                    <li>
                                        <div class="categories-bars-item">
                                            <RouterLink to="/shop">Processed Meat</RouterLink>
                                        </div>
                                    </li>

                                </ul>
                            </div>
                        </div>

                    </nav>
                </div>


                <!-- Main Navbar -->
                <div class="col-12 col-lg-9">
                    <nav class="navbar navbar-expand-lg navbar-light bg-primary">

                        <!-- Mobile Logo -->
                        <RouterLink to="/" class="navbar-brand d-block d-lg-none">
                            <h1 class="display-5 text-secondary m-0">
                                <i class="fas fa-shopping-bag text-white me-5"></i>
                                Safe Protein
                            </h1>
                        </RouterLink>

                        <!-- Mobile Toggle -->
                        <button
                            class="navbar-toggler ms-auto"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarCollapse"
                        >
                            <span class="fa fa-bars fa-1x"></span>
                        </button>

                        <div class="collapse navbar-collapse" id="navbarCollapse">

                            <div class="navbar-nav ms-auto py-0">

                                <RouterLink to="/" class="nav-item nav-link">
                                    Home
                                </RouterLink>

                                <RouterLink to="/shop" class="nav-item nav-link">
                                    Shop
                                </RouterLink>

                                <RouterLink to="/cart" class="nav-item nav-link">
                                    Cart
                                </RouterLink>

                                <RouterLink to="/checkout" class="nav-item nav-link">
                                    Checkout
                                </RouterLink>

                                <RouterLink to="/contact" class="nav-item nav-link me-2">
                                    Contact
                                </RouterLink>

                                <!-- Mobile Categories -->
                                <div class="nav-item dropdown d-block d-lg-none mb-3">

                                    <a href="#"
                                        class="nav-link dropdown-toggle"
                                        data-bs-toggle="dropdown">
                                        All Categories
                                    </a>

                                    <div class="dropdown-menu m-0">

                                        <RouterLink :to="{ path: '/shop', query: { category: 'Cattle' } }" class="dropdown-item">
                                            Cattle
                                        </RouterLink>

                                        <RouterLink :to="{ path: '/shop', query: { category: 'Poultry' } }" class="dropdown-item">
                                            Poultry
                                        </RouterLink>

                                        <RouterLink :to="{ path: '/shop', query: { category: 'Eggs' } }" class="dropdown-item">
                                            Eggs
                                        </RouterLink>

                                        <RouterLink :to="{ path: '/shop', query: { category: 'Dairy Products' } }" class="dropdown-item">
                                            Dairy Products
                                        </RouterLink>

                                        <RouterLink to="/shop" class="dropdown-item">
                                            Processed Meat
                                        </RouterLink>

                                    </div>
                                </div>

                            </div>

                            <!-- Contact Number -->
                            <a
                                href="tel:+8801234567890"
                                class="btn btn-secondary rounded-pill py-2 px-4 px-lg-3 mb-3 mb-md-3 mb-lg-0"
                            >
                                <i class="fa fa-mobile-alt me-2"></i>
                                +880 1234 567890
                            </a>

                        </div>
                    </nav>
                </div>

            </div>
        </div>
        <!-- Navbar End -->

    </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import api from '../services/api'

const router = useRouter()
const store = useStore()
const cartCount = computed(() => store.getters.cartCount)
const cartTotal = computed(() => store.getters.cartTotal)
const isAuthenticated = ref(Boolean(localStorage.getItem('safeprotein_token')))

function syncAuth() {
    isAuthenticated.value = Boolean(localStorage.getItem('safeprotein_token'))
}

async function logout() {
    try {
        await api.post('/logout')
    } catch (error) {
        console.error('Server logout failed:', error)
        alert('Server logout failed. Your local session has been cleared.')
    } finally {
        localStorage.removeItem('safeprotein_token')
        localStorage.removeItem('safeprotein_customer')
        syncAuth()
        window.dispatchEvent(new Event('safeprotein-auth-changed'))
        router.push('/account')
    }
}

onMounted(() => {
    window.addEventListener('safeprotein-auth-changed', syncAuth)
    window.addEventListener('storage', syncAuth)
})

onBeforeUnmount(() => {
    window.removeEventListener('safeprotein-auth-changed', syncAuth)
    window.removeEventListener('storage', syncAuth)
})

const searchText = ref('')
const selectedCategory = ref('')

const searchProducts = () => {
    router.push({
        path: '/shop',
        query: {
            search: searchText.value,
            category: selectedCategory.value
        }
    })
}
</script>
