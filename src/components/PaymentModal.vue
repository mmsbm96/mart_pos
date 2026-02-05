<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    @click.self="$emit('close')"
  >
    <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
      <!-- Header -->
      <div class="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6">
        <h2 class="text-2xl font-bold">{{ $t('payment.title') }}</h2>
        <p class="text-primary-100 text-sm mt-1">{{ $t('payment.selectMethod') }}</p>
      </div>

      <!-- Content -->
      <div class="p-6">
        <!-- Order Summary -->
        <div class="bg-gray-50 rounded-lg p-4 mb-6">
          <div class="flex justify-between text-gray-600 mb-2">
            <span>{{ $t('common.subtotal') }}</span>
            <span>{{ $t('common.currency') }}{{ cartStore.total.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-gray-600 mb-2">
            <span>{{ $t('common.tax') }} (10%)</span>
            <span>{{ $t('common.currency') }}{{ (cartStore.total * 0.1).toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t border-gray-300">
            <span>{{ $t('common.total') }}</span>
            <span>{{ $t('common.currency') }}{{ (cartStore.total * 1.1).toFixed(2) }}</span>
          </div>
        </div>

        <!-- Payment Methods -->
        <div class="space-y-3 mb-6">
          <button
            v-for="method in paymentMethods"
            :key="method.id"
            @click="selectedPaymentMethod = method.id"
            :class="[
              'w-full p-4 rounded-lg border-2 transition-all flex items-center gap-4',
              selectedPaymentMethod === method.id
                ? 'border-primary-600 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            ]"
          >
            <div class="text-3xl">{{ method.icon }}</div>
            <div class="flex-1 text-left">
              <p class="font-semibold text-gray-800">{{ method.name }}</p>
              <p class="text-sm text-gray-500">{{ method.description }}</p>
            </div>
            <div
              v-if="selectedPaymentMethod === method.id"
              class="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center"
            >
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </button>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-3">
          <button
            @click="$emit('close')"
            class="flex-1 py-3 px-4 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            {{ $t('common.cancel') }}
          </button>
          <button
            @click="processPayment"
            :disabled="!selectedPaymentMethod || processing"
            :class="[
              'flex-1 py-3 px-4 rounded-lg font-semibold transition-colors',
              !selectedPaymentMethod || processing
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            ]"
          >
            {{ processing ? $t('payment.processing') : $t('payment.confirmPayment') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '../stores/cart'
import type { PaymentMethod } from '../types'

defineProps<{
  show: boolean
}>()

const emit = defineEmits<{
  close: []
  success: [order: any]
}>()

const { t } = useI18n()
const cartStore = useCartStore()

const selectedPaymentMethod = ref<PaymentMethod | null>(null)
const processing = ref(false)

const paymentMethods = computed(() => [
  {
    id: 'cash' as PaymentMethod,
    name: t('payment.cash'),
    description: t('payment.cashDescription'),
    icon: '💵'
  },
  {
    id: 'card' as PaymentMethod,
    name: t('payment.card'),
    description: t('payment.cardDescription'),
    icon: '💳'
  },
  {
    id: 'mobile' as PaymentMethod,
    name: t('payment.mobile'),
    description: t('payment.mobileDescription'),
    icon: '📱'
  }
])
const processPayment = async () => {
  if (!selectedPaymentMethod.value) return

  processing.value = true

  // Simulate payment processing
  await new Promise(resolve => setTimeout(resolve, 1500))

  const order = cartStore.checkout(selectedPaymentMethod.value)
  
  processing.value = false
  emit('success', order)
  emit('close')
  selectedPaymentMethod.value = null
}
</script>
