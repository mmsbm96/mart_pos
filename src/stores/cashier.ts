import { defineStore } from 'pinia'
import { ref } from 'vue'
import { cashiersApi } from '../services/api'

export interface Cashier {
  id: number | string
  name: string
  employee_id?: string
  phone?: string
  status?: string
  user_id?: number
}

export const useCashierStore = defineStore('cashier', () => {
  const cashiers = ref<Cashier[]>([])
  const currentCashier = ref<Cashier | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchCashiers = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await cashiersApi.getAll()
      cashiers.value = data
      
      // Restore previously selected cashier or select the first one
      const savedCashierId = localStorage.getItem('pos-cashier-id')
      if (savedCashierId) {
        const saved = cashiers.value.find(c => c.id.toString() === savedCashierId)
        if (saved) {
          currentCashier.value = saved
        } else if (cashiers.value.length > 0) {
          currentCashier.value = cashiers.value[0]
          localStorage.setItem('pos-cashier-id', currentCashier.value.id.toString())
        }
      } else if (cashiers.value.length > 0) {
        currentCashier.value = cashiers.value[0]
        localStorage.setItem('pos-cashier-id', currentCashier.value.id.toString())
      }
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch cashiers'
      // Provide default cashiers for fallback
      cashiers.value = [
        { id: 1, name: 'Default Cashier', employee_id: 'DEF001', status: 'active' }
      ]
      if (currentCashier.value === null) {
        currentCashier.value = cashiers.value[0]
      }
    } finally {
      loading.value = false
    }
  }

  const selectCashier = (cashier: Cashier) => {
    currentCashier.value = cashier
    localStorage.setItem('pos-cashier-id', cashier.id.toString())
  }

  const addCashier = async (name: string, employee_id: string, phone?: string) => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      const newCashierData = {
        user_id: user.id || 1,
        name,
        employee_id,
        phone: phone || null,
        status: 'active'
      }
      const newCashier = await cashiersApi.create(newCashierData)
      cashiers.value.push(newCashier)
      return newCashier
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to add cashier'
      throw e
    }
  }

  return {
    cashiers,
    currentCashier,
    loading,
    error,
    fetchCashiers,
    selectCashier,
    addCashier
  }
})
