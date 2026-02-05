import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Cashier {
  id: string
  name: string
  role: string
}

export const useCashierStore = defineStore('cashier', () => {
  const cashiers = ref<Cashier[]>([
    { id: '1', name: 'John Doe', role: 'Manager' },
    { id: '2', name: 'Jane Smith', role: 'Cashier' },
    { id: '3', name: 'Bob Wilson', role: 'Cashier' },
    { id: '4', name: 'Alice Brown', role: 'Supervisor' }
  ])

  // Get saved cashier from localStorage or default to first cashier
  const savedCashierId = localStorage.getItem('pos-cashier-id')
  const defaultCashier = savedCashierId 
    ? cashiers.value.find(c => c.id === savedCashierId) || cashiers.value[0]
    : cashiers.value[0]

  const currentCashier = ref<Cashier>(defaultCashier)

  const selectCashier = (cashier: Cashier) => {
    currentCashier.value = cashier
    localStorage.setItem('pos-cashier-id', cashier.id)
  }

  const addCashier = (name: string, role: string) => {
    const newCashier: Cashier = {
      id: Date.now().toString(),
      name,
      role
    }
    cashiers.value.push(newCashier)
    return newCashier
  }

  return {
    cashiers,
    currentCashier,
    selectCashier,
    addCashier
  }
})
