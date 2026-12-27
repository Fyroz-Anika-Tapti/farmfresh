import { createStore } from 'vuex'
import { normalizeProductImages } from '../utils/productImages'

const CART_KEY = 'safeprotein_cart'

function loadCart() {
  try {
    return normalizeProductImages(JSON.parse(localStorage.getItem(CART_KEY) || '[]'))
  } catch (error) {
    return []
  }
}

export default createStore({
  state: {
    cart: loadCart()
  },
  getters: {
    cartCount: state => state.cart.reduce((total, item) => total + Number(item.quantity || 0), 0),
    cartItems: state => state.cart,
    cartTotal: state => state.cart.reduce(
      (total, item) => total + Number(item.price || 0) * Number(item.quantity || 0),
      0
    )
  },
  mutations: {
    replaceCart(state, items) {
      state.cart = normalizeProductImages(items)
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart))
    },
    addItem(state, product) {
      const existing = state.cart.find(item => item.id === product.id)
      if (existing) {
        existing.quantity = Number(existing.quantity || 0) + 1
      } else {
        state.cart.push({ ...product, quantity: 1 })
      }
      state.cart = normalizeProductImages(state.cart)
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart))
    },
    addQuantity(state, { id, quantity }) {
      const existing = state.cart.find(item => item.id === id)
      if (existing) {
        existing.quantity = Number(existing.quantity || 0) + Number(quantity || 1)
        state.cart = normalizeProductImages(state.cart)
        localStorage.setItem(CART_KEY, JSON.stringify(state.cart))
      }
    },
    setQuantity(state, { id, quantity }) {
      const existing = state.cart.find(item => item.id === id)
      if (existing) {
        existing.quantity = Math.max(1, Number(quantity || 1))
        state.cart = normalizeProductImages(state.cart)
        localStorage.setItem(CART_KEY, JSON.stringify(state.cart))
      }
    },
    removeItem(state, id) {
      state.cart = state.cart.filter(item => item.id !== id)
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart))
    },
    clearCart(state) {
      state.cart = []
      localStorage.removeItem(CART_KEY)
    }
  },
  actions: {
    addToCart({ commit }, product) {
      commit('addItem', product)
    },
    increaseQuantity({ commit, state }, id) {
      const item = state.cart.find(cartItem => cartItem.id === id)
      if (item) commit('setQuantity', { id, quantity: Number(item.quantity) + 1 })
    },
    decreaseQuantity({ commit, state }, id) {
      const item = state.cart.find(cartItem => cartItem.id === id)
      if (item && Number(item.quantity) > 1) {
        commit('setQuantity', { id, quantity: Number(item.quantity) - 1 })
      }
    },
    removeFromCart({ commit }, id) {
      commit('removeItem', id)
    },
    clearCart({ commit }) {
      commit('clearCart')
    }
  }
})
