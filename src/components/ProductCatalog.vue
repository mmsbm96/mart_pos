<template>
  <div class="product-catalog h-full flex flex-col bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm p-4 border-b">
      <h2 class="text-2xl font-bold text-gray-800">{{ $t('products.title') }}</h2>
    </div>

    <!-- Category Filter -->
    <div class="bg-white border-b px-4 py-3">
      <div class="flex gap-2 overflow-x-auto pb-2">
        <button
          v-for="category in productStore.categories"
          :key="category"
          @click="selectedCategory = category"
          :class="[
            'px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors',
            selectedCategory === category
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          ]"
        >
          {{ category === 'All' ? $t('common.all') : $t(`categories.${category}`) }}
        </button>
      </div>
    </div>

    <!-- Search Bar -->
    <div class="bg-white px-4 py-3 border-b">
      <input
        v-model="searchQuery"
        type="text"
        :placeholder="$t('products.searchPlaceholder')"
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
      />
    </div>

    <!-- Products Grid -->
    <div class="flex-1 overflow-y-auto p-4">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <div
          v-for="product in filteredProducts"
          :key="product.id"
          @click="handleProductClick(product)"
          :class="[
            'bg-white rounded-xl shadow-sm p-4 cursor-pointer transition-all hover:shadow-md',
            product.stock === 0 ? 'opacity-50' : 'hover:scale-105'
          ]"
        >
          <div class="text-5xl mb-3 text-center">{{ product.image }}</div>
          <h3 class="font-semibold text-gray-800 mb-1 truncate">{{ product.name }}</h3>
          <p class="text-sm text-gray-500 mb-2">{{ product.category }}</p>
          <div class="flex justify-between items-center">
            <span class="text-lg font-bold text-primary-600">${{ product.price.toFixed(2) }}</span>
            <span
              :class="[
                'text-xs px-2 py-1 rounded-full',
                product.stock > 10 ? 'bg-green-100 text-green-700' : 
                product.stock > 0 ? 'bg-yellow-100 text-yellow-700' : 
                'bg-red-100 text-red-700'
              ]"
            >
              {{ product.stock > 0 ? $t('products.inStock', { count: product.stock }) : $t('products.outOfStock') }}
            </span>
          </div>
        </div>
      </div>

      <div v-if="filteredProducts.length === 0" class="text-center py-12">
        <div class="text-6xl mb-4">🔍</div>
        <p class="text-gray-500 text-lg">{{ $t('products.noProductsFound') }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import type { Product } from '../types'

const productStore = useProductStore()
const cartStore = useCartStore()

const selectedCategory = ref('All')
const searchQuery = ref('')

const filteredProducts = computed(() => {
  let filtered = productStore.products

  if (selectedCategory.value !== 'All') {
    filtered = filtered.filter(p => p.category === selectedCategory.value)
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    )
  }

  return filtered
})

const handleProductClick = (product: Product) => {
  if (product.stock > 0) {
    cartStore.addItem(product)
  }
}
</script>
