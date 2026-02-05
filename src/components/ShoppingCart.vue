<template>
  <div class="shopping-cart h-full flex flex-col bg-white">
    <!-- Header -->
    <div class="bg-primary-600 text-white p-4 shadow-lg">
      <h2 class="text-2xl font-bold">{{ $t('cart.title') }}</h2>
      <p class="text-primary-100 text-sm">{{ $t('cart.items', { count: cartStore.itemCount }) }}</p>
    </div>

    <!-- Cart Items -->
    <div class="flex-1 overflow-y-auto p-4">
      <div v-if="cartStore.items.length === 0" class="text-center py-12">
        <div class="text-6xl mb-4">🛒</div>
        <p class="text-gray-500 text-lg">{{ $t('cart.empty') }}</p>
        <p class="text-gray-400 text-sm mt-2">{{ $t('cart.emptyHint') }}</p>
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="item in cartStore.items"
          :key="item.product.id"
          class="bg-gray-50 rounded-lg p-4 flex items-center gap-4"
        >
          <div class="text-3xl">{{ item.product.image }}</div>
          
          <div class="flex-1 min-w-0">
            <h3 class="font-semibold text-gray-800 truncate">{{ item.product.name }}</h3>
            <p class="text-sm text-gray-500">{{ $t('common.currency') }}{{ item.product.price.toFixed(2) }} {{ $t('cart.each') }}</p>
          </div>

          <div class="flex items-center gap-2">
            <button
              @click="decrementQuantity(item)"
              class="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
            >
              <span class="text-lg font-bold">-</span>
            </button>
            <span class="w-12 text-center font-semibold">{{ item.quantity }}</span>
            <button
              @click="incrementQuantity(item)"
              :disabled="item.quantity >= item.product.stock"
              :class="[
                'w-8 h-8 rounded-full flex items-center justify-center transition-colors',
                item.quantity >= item.product.stock
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 hover:bg-gray-300'
              ]"
            >
              <span class="text-lg font-bold">+</span>
            </button>
          </div>

          <div class="text-right">
            <p class="font-bold text-gray-800">
              {{ $t('common.currency') }}{{ (item.product.price * item.quantity).toFixed(2) }}
            </p>
            <button
              @click="cartStore.removeItem(item.product.id)"
              class="text-red-500 hover:text-red-700 text-sm mt-1 transition-colors"
            >
              {{ $t('common.remove') }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Total and Checkout -->
    <div class="border-t bg-white p-4 space-y-4">
      <div class="space-y-2">
        <div class="flex justify-between text-gray-600">
          <span>{{ $t('common.subtotal') }}</span>
          <span>{{ $t('common.currency') }}{{ cartStore.total.toFixed(2) }}</span>
        </div>
        <div class="flex justify-between text-gray-600">
          <span>{{ $t('common.tax') }} (10%)</span>
          <span>{{ $t('common.currency') }}{{ (cartStore.total * 0.1).toFixed(2) }}</span>
        </div>
        <div class="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t">
          <span>{{ $t('common.total') }}</span>
          <span>{{ $t('common.currency') }}{{ (cartStore.total * 1.1).toFixed(2) }}</span>
        </div>
      </div>

      <div class="space-y-2">
        <button
          @click="$emit('checkout')"
          :disabled="cartStore.items.length === 0"
          :class="[
            'w-full py-3 rounded-lg font-semibold transition-colors',
            cartStore.items.length === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-primary-600 text-white hover:bg-primary-700'
          ]"
        >
          {{ $t('cart.checkout') }}
        </button>
        
        <button
          @click="cartStore.clearCart"
          :disabled="cartStore.items.length === 0"
          class="w-full py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ $t('cart.clearCart') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '../stores/cart'
import type { CartItem } from '../types'

const cartStore = useCartStore()

defineEmits<{
  checkout: []
}>()

const incrementQuantity = (item: CartItem) => {
  if (item.quantity < item.product.stock) {
    cartStore.updateQuantity(item.product.id, item.quantity + 1)
  }
}

const decrementQuantity = (item: CartItem) => {
  cartStore.updateQuantity(item.product.id, item.quantity - 1)
}
</script>
