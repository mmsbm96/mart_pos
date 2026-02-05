<template>
  <div
    v-if="show && order"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    @click.self="$emit('close')"
  >
    <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden max-h-[90vh] overflow-y-auto">
      <!-- Header -->
      <div class="bg-green-600 text-white p-6 text-center">
        <div class="text-5xl mb-3">✅</div>
        <h2 class="text-2xl font-bold">{{ $t('payment.success') }}</h2>
        <p class="text-green-100 text-sm mt-1">{{ $t('payment.orderId', { id: order.id }) }}</p>
      </div>

      <!-- Receipt Content -->
      <div class="p-6" ref="receiptRef">
        <!-- Order Info -->
        <div class="text-center mb-6 pb-6 border-b border-gray-200">
          <p class="text-gray-600 text-sm">{{ formatDate(order.timestamp) }}</p>
          <p class="text-gray-600 text-sm">Payment: {{ formatPaymentMethod(order.paymentMethod) }}</p>
        </div>

        <!-- Items -->
        <div class="space-y-3 mb-6">
          <div
            v-for="item in order.items"
            :key="item.product.id"
            class="flex justify-between items-start"
          >
            <div class="flex-1">
              <p class="font-medium text-gray-800">{{ item.product.name }}</p>
              <p class="text-sm text-gray-500">
                {{ item.quantity }} × {{ $t('common.currency') }}{{ item.product.price.toFixed(2) }}
              </p>
            </div>
            <p class="font-semibold text-gray-800">
              {{ $t('common.currency') }}{{ (item.product.price * item.quantity).toFixed(2) }}
            </p>
          </div>
        </div>

        <!-- Totals -->
        <div class="space-y-2 pt-4 border-t border-gray-200">
          <div class="flex justify-between text-gray-600">
            <span>{{ $t('common.subtotal') }}</span>
            <span>{{ $t('common.currency') }}{{ order.total.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-gray-600">
            <span>{{ $t('common.tax') }} (10%)</span>
            <span>{{ $t('common.currency') }}{{ (order.total * 0.1).toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t border-gray-300">
            <span>{{ $t('receipt.totalPaid') }}</span>
            <span>{{ $t('common.currency') }}{{ (order.total * 1.1).toFixed(2) }}</span>
          </div>
        </div>

        <!-- Footer -->
        <div class="text-center mt-6 pt-6 border-t border-gray-200">
          <p class="text-gray-600 text-sm">{{ $t('receipt.thankYou') }}</p>
          <p class="text-gray-500 text-xs mt-1">{{ $t('receipt.comeAgain') }}</p>
        </div>
      </div>

      <!-- Actions -->
      <div class="p-6 pt-0 space-y-3">
        <button
          @click="printReceipt"
          class="w-full py-3 px-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
        >
          {{ $t('receipt.printReceipt') }}
        </button>
        <button
          @click="$emit('close')"
          class="w-full py-2 px-4 border-2 border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          {{ $t('common.close') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Order } from '../types'

defineProps<{
  show: boolean
  order: Order | null
}>()

defineEmits<{
  close: []
}>()

const { t } = useI18n()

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
    cash: t('payment.cash'),
    card: t('payment.card'),
    mobile: t('payment.mobile')
  }
  return methods[method] || method
}

const printReceipt = () => {
  window.print()
}
</script>

<style scoped>
@media print {
  .fixed {
    position: relative !important;
  }
  button {
    display: none !important;
  }
}
</style>
