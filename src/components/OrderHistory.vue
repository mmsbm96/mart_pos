<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    @click.self="$emit('close')"
  >
    <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
      <!-- Header -->
      <div class="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6">
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-2xl font-bold">{{ $t('orderHistory.title') }}</h2>
            <p class="text-primary-100 text-sm mt-1">{{ $t('orderHistory.totalOrders', { count: cartStore.orders.length }) }}</p>
          </div>
          <button
            @click="$emit('close')"
            class="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Orders List -->
      <div class="flex-1 overflow-y-auto p-6">
        <div v-if="cartStore.orders.length === 0" class="text-center py-12">
          <div class="text-6xl mb-4">📋</div>
          <p class="text-gray-500 text-lg">{{ $t('orderHistory.noOrders') }}</p>
          <p class="text-gray-400 text-sm mt-2">{{ $t('orderHistory.noOrdersHint') }}</p>
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="order in cartStore.orders"
            :key="order.id"
            class="bg-white border-2 border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow"
          >
            <!-- Order Header -->
            <div class="flex justify-between items-start mb-4">
              <div>
                <p class="font-bold text-gray-800 text-lg">{{ order.id }}</p>
                <p class="text-sm text-gray-500">{{ formatDate(order.timestamp) }}</p>
              </div>
              <div class="text-right">
                <p class="text-2xl font-bold text-primary-600">
                  {{ $t('common.currency') }}{{ (order.total * 1.1).toFixed(2) }}
                </p>
                <div class="flex items-center gap-2 justify-end mt-1">
                  <span class="text-sm text-gray-500">{{ formatPaymentMethod(order.paymentMethod) }}</span>
                  <span
                    :class="[
                      'text-xs px-2 py-1 rounded-full font-medium',
                      order.status === 'completed' ? 'bg-green-100 text-green-700' :
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    ]"
                  >
                    {{ $t(`orderHistory.${order.status}`) }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Order Items -->
            <div class="space-y-2">
              <div
                v-for="item in order.items"
                :key="item.product.id"
                class="flex justify-between items-center bg-gray-50 rounded-lg p-3"
              >
                <div class="flex items-center gap-3">
                  <span class="text-2xl">{{ item.product.image }}</span>
                  <div>
                    <p class="font-medium text-gray-800">{{ item.product.name }}</p>
                    <p class="text-sm text-gray-500">
                      {{ item.quantity }} × {{ $t('common.currency') }}{{ item.product.price.toFixed(2) }}
                    </p>
                  </div>
                </div>
                <p class="font-semibold text-gray-700">
                  {{ $t('common.currency') }}{{ (item.product.price * item.quantity).toFixed(2) }}
                </p>
              </div>
            </div>

            <!-- Order Summary -->
            <div class="mt-4 pt-4 border-t border-gray-200 space-y-1">
              <div class="flex justify-between text-sm text-gray-600">
                <span>{{ $t('common.subtotal') }}</span>
                <span>{{ $t('common.currency') }}{{ order.total.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-sm text-gray-600">
                <span>{{ $t('common.tax') }} (10%)</span>
                <span>{{ $t('common.currency') }}{{ (order.total * 0.1).toFixed(2) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Stats -->
      <div v-if="cartStore.orders.length > 0" class="bg-gray-50 border-t p-6">
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <p class="text-2xl font-bold text-primary-600">{{ cartStore.orders.length }}</p>
            <p class="text-sm text-gray-600">{{ $t('orderHistory.totalOrders_stat') }}</p>
          </div>
          <div>
            <p class="text-2xl font-bold text-primary-600">{{ $t('common.currency') }}{{ totalRevenue.toFixed(2) }}</p>
            <p class="text-sm text-gray-600">{{ $t('orderHistory.totalRevenue') }}</p>
          </div>
          <div>
            <p class="text-2xl font-bold text-primary-600">{{ $t('common.currency') }}{{ averageOrderValue.toFixed(2) }}</p>
            <p class="text-sm text-gray-600">{{ $t('orderHistory.averageOrder') }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '../stores/cart'

defineProps<{
  show: boolean
}>()

defineEmits<{
  close: []
}>()

const { t } = useI18n()
const cartStore = useCartStore()

const totalRevenue = computed(() => {
  return cartStore.orders.reduce((sum, order) => sum + (order.total * 1.1), 0)
})

const averageOrderValue = computed(() => {
  if (cartStore.orders.length === 0) return 0
  return totalRevenue.value / cartStore.orders.length
})

const formatDate = (date: Date) => {
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const formatPaymentMethod = (method: string) => {
  const methods: Record<string, string> = {
    cash: `💵 ${t('payment.cash')}`,
    card: `💳 ${t('payment.card')}`,
    mobile: `📱 ${t('payment.mobile')}`
  }
  return methods[method] || method
}
</script>
