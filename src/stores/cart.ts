import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItem, Product, Order } from '../types'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const orders = ref<Order[]>([])

  const total = computed(() => {
    return items.value.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity)
    }, 0)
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

  const checkout = (paymentMethod: 'cash' | 'card' | 'mobile') => {
    const order: Order = {
      id: `ORD-${Date.now()}`,
      items: [...items.value],
      total: total.value,
      paymentMethod,
      timestamp: new Date(),
      status: 'completed'
    }
    
    orders.value.unshift(order)
    clearCart()
    
    return order
  }

  return {
    items,
    orders,
    total,
    itemCount,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    checkout
  }
})
