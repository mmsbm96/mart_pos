<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
    @click.self="$emit('close')"
  >
    <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8">
      <!-- Header -->
      <div class="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6">
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-2xl font-bold">{{ $t('products.management') }}</h2>
            <p class="text-primary-100 text-sm mt-1">{{ $t('products.managementHint') }}</p>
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

      <!-- Content -->
      <div class="p-6 max-h-[70vh] overflow-y-auto">
        <!-- Add New Product Form -->
        <div class="mb-6 p-4 bg-primary-50 rounded-lg border-2 border-primary-200">
          <h3 class="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            {{ $t('products.addNewProduct') }}
          </h3>
          
          <div class="grid grid-cols-2 gap-3">
            <input
              v-model="newProduct.name"
              type="text"
              :placeholder="$t('products.namePlaceholder')"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              v-model.number="newProduct.price"
              type="number"
              step="0.01"
              min="0"
              :placeholder="$t('products.pricePlaceholder')"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <select
              v-model="newProduct.category"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">{{ $t('products.selectCategory') }}</option>
              <option v-for="cat in categories" :key="cat" :value="cat">
                {{ cat === 'All' ? cat : $t(`categories.${cat}`) }}
              </option>
            </select>
            <input
              v-model="newProduct.image"
              type="text"
              :placeholder="$t('products.emojiPlaceholder')"
              maxlength="2"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              v-model.number="newProduct.stock"
              type="number"
              min="0"
              :placeholder="$t('products.stockPlaceholder')"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              v-model="newProduct.description"
              type="text"
              :placeholder="$t('products.descriptionPlaceholder')"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          
          <button
            @click="addProduct"
            :disabled="!isFormValid"
            class="w-full mt-4 py-3 px-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ $t('products.addProduct') }}
          </button>
        </div>

        <!-- Product List -->
        <div class="space-y-3">
          <h3 class="font-semibold text-gray-800 mb-3">{{ $t('products.currentProducts') }}</h3>
          
          <div
            v-for="product in productStore.products"
            :key="product.id"
            class="bg-white border-2 border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
          >
            <div class="flex items-center gap-4">
              <div class="text-3xl">{{ product.image }}</div>
              
              <div class="flex-1">
                <h4 class="font-semibold text-gray-800">{{ product.name }}</h4>
                <div class="flex gap-4 text-sm text-gray-500 mt-1">
                  <span>{{ $t(`categories.${product.category}`) }}</span>
                  <span>{{ $t('common.currency') }}{{ product.price.toFixed(2) }}</span>
                  <span>{{ $t('products.stock') }}: {{ product.stock }}</span>
                </div>
              </div>

              <button
                @click="deleteProduct(product.id)"
                class="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
                :title="$t('common.remove')"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProductStore } from '../stores/products'

defineProps<{
  show: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const productStore = useProductStore()

const newProduct = ref({
  name: '',
  price: 0,
  category: '',
  image: '📦',
  stock: 0,
  description: ''
})

const categories = computed(() => {
  return productStore.categories.filter(c => c !== 'All')
})

const isFormValid = computed(() => {
  return (
    newProduct.value.name.trim() !== '' &&
    newProduct.value.price > 0 &&
    newProduct.value.category !== '' &&
    newProduct.value.stock >= 0
  )
})

const addProduct = () => {
  if (isFormValid.value) {
    productStore.addProduct({
      name: newProduct.value.name,
      price: newProduct.value.price,
      category: newProduct.value.category,
      image: newProduct.value.image,
      stock: newProduct.value.stock,
      description: newProduct.value.description
    })

    // Reset form
    newProduct.value = {
      name: '',
      price: 0,
      category: '',
      image: '📦',
      stock: 0,
      description: ''
    }
  }
}

const deleteProduct = (id: string) => {
  if (confirm('Are you sure you want to delete this product?')) {
    productStore.deleteProduct(id)
  }
}
</script>
