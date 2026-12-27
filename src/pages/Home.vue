
<template>
    <div>

        <!-- Carousel Start -->
        <div class="container-fluid carousel bg-light px-0">

            <div class="row g-0 justify-content-end">

                <!-- Main Slider -->
                <div class="col-12 col-lg-7 col-xl-9">

                    <div class="header-carousel owl-carousel bg-light py-5">
                        <div v-for="slide in slides" :key="slide.title"
                             class="row g-0 header-carousel-item align-items-center">
                            <div class="col-xl-6 carousel-img">
                                <img :src="slide.image" class="img-fluid w-100" :alt="slide.title">
                            </div>
                            <div class="col-xl-6 carousel-content p-4">
                                <h4 class="text-uppercase fw-bold mb-4" style="letter-spacing: 3px;">
                                    {{ slide.subtitle }}
                                </h4>
                                <h1 class="display-3 text-capitalize mb-4">{{ slide.title }}</h1>
                                <p class="text-dark">{{ slide.description }}</p>
                                <RouterLink to="/shop" class="btn btn-primary rounded-pill py-3 px-5">
                                    {{ slide.button_text }}
                                </RouterLink>
                            </div>
                        </div>
                    </div>
                </div>


                <!-- Right Side Banner -->
                <div class="col-12 col-lg-5 col-xl-3">

                    <div class="carousel-header-banner h-100">

                        <img
                            src="/images/poultry & egg.png"
                            class="img-fluid w-100 h-100"
                            style="object-fit: cover;"
                            alt="Safe Protein Farm"
                        >

                        <div class="carousel-banner-offer">

                            <p class="bg-primary text-white rounded fs-5 py-2 px-4 mb-0 me-3">
                                Fresh Food
                            </p>

                            <p class="text-primary fs-5 fw-bold mb-0">
                                Special Offer
                            </p>

                        </div>


                        <div class="carousel-banner">

                            <div class="carousel-banner-content text-center p-4">

                                <RouterLink
                                    to="/shop"
                                    class="d-block mb-2"
                                >
                                    Farm Products
                                </RouterLink>

                                <RouterLink
                                    to="/shop"
                                    class="d-block text-white fs-3"
                                >
                                    Fresh Eggs & Dairy Products
                                </RouterLink>

                                <p class="text-white mt-2">
                                    Quality You Can Trust
                                </p>

                            </div>

                            <RouterLink
                                to="/shop"
                                class="btn btn-primary rounded-pill py-2 px-4"
                            >
                                <i class="fas fa-shopping-cart me-2"></i>
                                Shop Now
                            </RouterLink>

                        </div>

                    </div>
                </div>

            </div>
        </div>
        <!-- Carousel End -->

        <HomeSections />


        <!-- Welcome Section -->
        <div class="container py-5">

            <div class="text-center">

                <h2 class="display-5">
                    Welcome to Safe Protein
                </h2>

                <p class="text-muted">
                    Your Trusted Online Farm Store
                </p>

            </div>

        </div>

    </div>
</template>

<script setup>
import { ref, onMounted, nextTick, onBeforeUnmount } from 'vue'
import HomeSections from '../components/HomeSections.vue'
import api from '../services/api'
import { normalizeProductImages } from '../utils/productImages'
let carouselInstance = null
const slides = ref([
    {
        title: 'Fresh And Healthy Farm Products',
        subtitle: 'Fresh From Our Farm',
        description: 'Quality cattle, poultry and dairy products directly from our farm.',
        image: '/images/poultry & egg.png',
        button_text: 'Shop Now'
    },
    {
        title: 'Fresh Milk, Eggs And Dairy Products',
        subtitle: 'Healthy Food Everyday',
        description: 'Get fresh and nutritious products delivered to your doorstep.',
        image: '/images/cattle.jpeg',
        button_text: 'Explore Products'
    }
])

onMounted(async () => {
    try {
        const response = await api.get('/home')
        if (response.data.slides?.length) {
            const apiProducts = normalizeProductImages(response.data.products || [])
            if (apiProducts.length) {
                slides.value = apiProducts.slice(0, 2).map(product => ({
                title: product.name,
                subtitle: 'Fresh From Our Farm',
                description: `Quality ${product.category.toLowerCase()} products directly from our farm.`,
                image: product.image,
                button_text: 'Shop Now'
                }))
            }
        }
    } catch (error) {
        console.error('Could not load homepage slides:', error)
    }

    await nextTick()

    if (window.jQuery && window.jQuery.fn.owlCarousel) {

        const $ = window.jQuery

        $('.header-carousel').owlCarousel({
            autoplay: true,
            smartSpeed: 1500,
            items: 1,
            loop: true,
            dots: true,
            nav: false,
            animateOut: 'fadeOut',
            animateIn: 'fadeIn'
        })

        carouselInstance = $('.header-carousel')

    }

})

onBeforeUnmount(() => {

    if (
        carouselInstance &&
        carouselInstance.hasClass('owl-loaded')
    ) {
        carouselInstance.trigger('destroy.owl.carousel')
        carouselInstance = null
    }

})
</script>
