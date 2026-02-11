import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItem, Product, Order } from '../types'
import { ordersApi } from '../services/api'
import { useCashierStore } from './cashier'
import { useProductStore } from './products'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const orders = ref<Order[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const total = computed(() => {
    return items.value.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity)
    }, 0)
  })

  const tax = computed(() => {
    return total.value * 0.10 // 10% tax
  })

  const totalWithTax = computed(() => {
    return total.value + tax.value
  })

  const itemCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const addItem = (product: Product) => {
    const existingItem = items.value.find(item => item.product.id === product.id)
    
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        existingItem.quantity++
      }
    } else {
      if (product.stock > 0) {
        items.value.push({
          product,
          quantity: 1
        })
      }
    }
  }

  const removeItem = (productId: string) => {
    const index = items.value.findIndex(item => item.product.id === productId)
    if (index !== -1) {
      items.value.splice(index, 1)
    }
  }

  const updateQuantity = (productId: string, quantity: number) => {
    const item = items.value.find(item => item.product.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeItem(productId)
      } else if (quantity <= item.product.stock) {
        item.quantity = quantity
      }
    }
  }

  const clearCart = () => {
    items.value = []
  }

  const checkout = async (paymentMethod: 'Cash' | 'Card' | 'Mobile') => {
    const cashierStore = useCashierStore()
    const productStore = useProductStore()
    
    if (!cashierStore.currentCashier) {
      error.value = 'No cashier selected'
      throw new Error('No cashier selected')
    }

    if (items.value.length === 0) {
      error.value = 'Cart is empty'
      throw new Error('Cart is empty')
    }

    loading.value = true
    error.value = null

    try {
      // Get current user (stored from login)
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      
      const orderData = {
        user_id: user.id || 1, // Fallback to 1 for testing
        cashier_id: cashierStore.currentCashier.id,
        payment_method: paymentMethod,
        items: items.value.map(item => ({
          product_id: parseInt(item.product.id),
          quantity: item.quantity,
          unit_price: item.product.price
        }))
      }

      const createdOrder = await ordersApi.create(orderData)
      
      // Update products stock in local store
      for (const item of items.value) {
        await productStore.updateStock(item.product.id, item.quantity)
      }

      orders.value.unshift(createdOrder)
      clearCart()
      
      return createdOrder
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create order'
      throw e
    } finally {
      loading.value = false
    }
  }

  const fetchOrders = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await ordersApi.getAll()
      orders.value = data
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch orders'
    } finally {
      loading.value = false
    }
  }

  return {
    items,
    orders,
    total,
    tax,
    totalWithTax,
    itemCount,
    loading,
    error,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    checkout,
    fetchOrders
  }
})
