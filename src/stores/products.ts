import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '../types'

export const useProductStore = defineStore('products', () => {
  const products = ref<Product[]>([
    {
      id: '1',
      name: 'Espresso',
      price: 2.50,
      category: 'Coffee',
      image: '☕',
      stock: 100,
      description: 'Rich and bold espresso shot'
    },
    {
      id: '2',
      name: 'Cappuccino',
      price: 3.50,
      category: 'Coffee',
      image: '☕',
      stock: 100,
      description: 'Creamy cappuccino with foam'
    },
    {
      id: '3',
      name: 'Latte',
      price: 4.00,
      category: 'Coffee',
      image: '☕',
      stock: 100,
      description: 'Smooth and creamy latte'
    },
    {
      id: '4',
      name: 'Croissant',
      price: 3.00,
      category: 'Pastry',
      image: '🥐',
      stock: 50,
      description: 'Buttery and flaky croissant'
    },
    {
      id: '5',
      name: 'Muffin',
      price: 2.50,
      category: 'Pastry',
      image: '🧁',
      stock: 50,
      description: 'Fresh baked muffin'
    },
    {
      id: '6',
      name: 'Bagel',
      price: 2.00,
      category: 'Pastry',
      image: '🥯',
      stock: 40,
      description: 'Toasted bagel with cream cheese'
    },
    {
      id: '7',
      name: 'Green Tea',
      price: 2.50,
      category: 'Tea',
      image: '🍵',
      stock: 80,
      description: 'Refreshing green tea'
    },
    {
      id: '8',
      name: 'Sandwich',
      price: 6.50,
      category: 'Food',
      image: '🥪',
      stock: 30,
      description: 'Fresh deli sandwich'
    },
    {
      id: '9',
      name: 'Salad',
      price: 7.00,
      category: 'Food',
      image: '🥗',
      stock: 25,
      description: 'Healthy garden salad'
    },
    {
      id: '10',
      name: 'Smoothie',
      price: 5.00,
      category: 'Beverage',
      image: '🥤',
      stock: 60,
      description: 'Fresh fruit smoothie'
    },
    {
      id: '11',
      name: 'Cookie',
      price: 1.50,
      category: 'Pastry',
      image: '🍪',
      stock: 100,
      description: 'Chocolate chip cookie'
    },
    {
      id: '12',
      name: 'Cake Slice',
      price: 4.50,
      category: 'Pastry',
      image: '🍰',
      stock: 20,
      description: 'Delicious cake slice'
    }
  ])

  const categories = computed(() => {
    const cats = new Set(products.value.map(p => p.category))
    return ['All', ...Array.from(cats)]
  })

  const getProductById = (id: string) => {
    return products.value.find(p => p.id === id)
  }

  const updateStock = (id: string, quantity: number) => {
    const product = products.value.find(p => p.id === id)
    if (product) {
      product.stock -= quantity
    }
  }

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString()
    }
    products.value.push(newProduct)
    return newProduct
  }

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...updates }
    }
  }

  const deleteProduct = (id: string) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value.splice(index, 1)
    }
  }

  return {
    products,
    categories,
    getProductById,
    updateStock,
    addProduct,
    updateProduct,
    deleteProduct
  }
})
