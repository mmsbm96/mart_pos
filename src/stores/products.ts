import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '../types'
import { productsApi } from '../services/api'

export const useProductStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const categories = computed(() => {
    const cats = new Set(products.value.map(p => p.category))
    return ['All', ...Array.from(cats)]
  })

  const fetchProducts = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await productsApi.getAll()
      // Convert numeric IDs to strings
      products.value = data.map(p => ({
        ...p,
        id: p.id.toString()
      }))
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch products'
      // Fallback to empty array instead of hardcoded data
      products.value = []
    } finally {
      loading.value = false
    }
  }

  const getProductById = (id: string) => {
    return products.value.find(p => p.id === id)
  }

  const updateStock = async (id: string, quantity: number) => {
    try {
      const product = products.value.find(p => p.id === id)
      if (product) {
        const newStock = product.stock - quantity
        const updated = await productsApi.update(id, { stock: newStock })
        // Update local state
        const index = products.value.findIndex(p => p.id === id)
        if (index !== -1) {
          products.value[index] = { ...updated, id: updated.id.toString() }
        }
      }
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update stock'
    }
  }

  const addProduct = async (product: Omit<Product, 'id'>) => {
    try {
      const newProduct = await productsApi.create(product)
      products.value.push({ ...newProduct, id: newProduct.id.toString() })
      return newProduct
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to add product'
      throw e
    }
  }

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    try {
      const updated = await productsApi.update(id, updates)
      const index = products.value.findIndex(p => p.id === id)
      if (index !== -1) {
        products.value[index] = { ...updated, id: updated.id.toString() }
      }
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update product'
      throw e
    }
  }

  const deleteProduct = async (id: string) => {
    try {
      await productsApi.delete(id)
      const index = products.value.findIndex(p => p.id === id)
      if (index !== -1) {
        products.value.splice(index, 1)
      }
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete product'
      throw e
    }
  }

  return {
    products,
    categories,
    loading,
    error,
    fetchProducts,
    getProductById,
    updateStock,
    addProduct,
    updateProduct,
    deleteProduct
  }
})
