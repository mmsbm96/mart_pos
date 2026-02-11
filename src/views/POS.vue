<template>
  <div class="pos-view h-screen flex flex-col bg-gray-100">
    <!-- Top Navigation Bar -->
    <nav class="bg-white shadow-sm border-b">
      <div class="px-6 py-4 flex justify-between items-center">
        <div class="flex items-center gap-3">
          <div class="text-3xl">🏪</div>
          <div>
            <h1 class="text-2xl font-bold text-gray-800">{{ $t('nav.posSystem') }}</h1>
            <p class="text-sm text-gray-500">{{ $t('nav.pointOfSale') }}</p>
          </div>
        </div>
        
        <div class="flex items-center gap-4">
          <LanguageSwitcher />

          <button
            @click="showProductManagement = true"
            class="flex items-center gap-2 px-4 py-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors"
          >
            <span class="text-xl">📦</span>
            <span class="font-medium text-sm">{{ $t('management.products') }}</span>
          </button>

          <button
            @click="showOrderHistory = true"
            class="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <span class="text-xl">📋</span>
            <span class="font-medium text-gray-700">{{ $t('nav.history') }}</span>
            <span
              v-if="cartStore.orders.length > 0"
              class="bg-primary-600 text-white text-xs px-2 py-1 rounded-full font-semibold"
            >
              {{ cartStore.orders.length }}
            </span>
          </button>

          <button
            @click="showCashierSelector = true"
            class="flex items-center gap-3 px-4 py-2 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
          >
            <span class="text-xl">👤</span>
            <div class="text-sm text-left">
              <p class="font-semibold text-gray-800">{{ cashierStore.currentCashier?.name }}</p>
              <p class="text-gray-500 text-xs">{{ currentTime }}</p>
            </div>
            <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </nav>

    <!-- Main Content Area -->
    <div class="flex-1 flex overflow-hidden">
      <!-- Left Panel - Product Catalog -->
      <div class="flex-1 overflow-hidden">
        <ProductCatalog />
      </div>

      <!-- Right Panel - Shopping Cart -->
      <div class="w-96 border-l shadow-lg overflow-hidden">
        <ShoppingCart @checkout="handleCheckout" />
      </div>
    </div>

    <!-- Payment Modal -->
    <PaymentModal
      :show="showPaymentModal"
      @close="showPaymentModal = false"
      @success="handlePaymentSuccess"
    />

    <!-- Receipt Modal -->
    <Receipt
      :show="showReceipt"
      :order="currentOrder"
      @close="handleCloseReceipt"
    />

    <!-- Order History Modal -->
    <OrderHistory
      :show="showOrderHistory"
      @close="showOrderHistory = false"
    />

    <!-- Product Management Modal -->
    <ProductManagement
      :show="showProductManagement"
      @close="showProductManagement = false"
    />

    <!-- Cashier Selector Modal -->
    <CashierSelector
      :show="showCashierSelector"
      @close="showCashierSelector = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useCartStore } from '../stores/cart'
import { useCashierStore } from '../stores/cashier'
import ProductCatalog from '../components/ProductCatalog.vue'
import ShoppingCart from '../components/ShoppingCart.vue'
import PaymentModal from '../components/PaymentModal.vue'
import Receipt from '../components/Receipt.vue'
import OrderHistory from '../components/OrderHistory.vue'
import ProductManagement from '../components/ProductManagement.vue'
import CashierSelector from '../components/CashierSelector.vue'
import LanguageSwitcher from '../components/LanguageSwitcher.vue'
import type { Order } from '../types'

const cartStore = useCartStore()
const cashierStore = useCashierStore()

const showPaymentModal = ref(false)
const showReceipt = ref(false)
const showOrderHistory = ref(false)
const showProductManagement = ref(false)
const showCashierSelector = ref(false)
const currentOrder = ref<Order | null>(null)
const currentTime = ref('')

const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

let timeInterval: number

onMounted(async () => {
  updateTime()
  timeInterval = window.setInterval(updateTime, 1000)
  
  // Fetch cashiers from API
  await cashierStore.fetchCashiers()
  // Fetch orders from API
  await cartStore.fetchOrders()
})

onUnmounted(() => {
  if (timeInterval) {
    clearInterval(timeInterval)
  }
})

const handleCheckout = () => {
  showPaymentModal.value = true
}

const handlePaymentSuccess = (order: Order) => {
  currentOrder.value = order
  showReceipt.value = true
}

const handleCloseReceipt = () => {
  showReceipt.value = false
  currentOrder.value = null
}
</script>
