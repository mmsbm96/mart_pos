<template>
  <div id="app" class="w-full h-full">
    <RouterView />
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import { onMounted } from 'vue'
import { useProductStore } from './stores/products'

const productStore = useProductStore()

onMounted(async () => {
  // Fetch products from API when app loads
  await productStore.fetchProducts()
})
</script>
