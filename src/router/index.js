import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('../pages/Home.vue')
  },
  {
    path: '/shop',
    component: () => import('../pages/Shop.vue')
  },
  {
    path: '/product/:id',
    component: () => import('../pages/ProductDetails.vue')
  },
  {
    path: '/cart',
    component: () => import('../pages/Cart.vue')
  },
  {
    path: '/checkout',
    component: () => import('../pages/Checkout.vue')
  },
  {
    path: '/contact',
    component: () => import('../pages/Contact.vue')
  },
  {
    path: '/account',
    component: () => import('../pages/Account.vue')
  },
  {
    path: '/orders',
    name: 'my-orders',
    component: () => import('../pages/MyOrders.vue')
  },
  {
    path: '/track-order/:id',
    name: 'track-order',
    component: () => import('../pages/TrackOrder.vue')
  },
  {
    path: '/order-confirmation/:id',
    name: 'order-confirmation',
    component: () => import('../pages/OrderConfirmation.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router