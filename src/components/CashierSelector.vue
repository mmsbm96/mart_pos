<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    @click.self="$emit('close')"
  >
    <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
      <!-- Header -->
      <div class="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6">
        <h2 class="text-2xl font-bold">{{ $t('cashier.selectCashier') }}</h2>
        <p class="text-primary-100 text-sm mt-1">{{ $t('cashier.selectCashierHint') }}</p>
      </div>

      <!-- Content -->
      <div class="p-6">
        <!-- Cashier List -->
        <div class="space-y-3 mb-6">
          <button
            v-for="cashier in cashierStore.cashiers"
            :key="cashier.id"
            @click="selectCashier(cashier)"
            :class="[
              'w-full p-4 rounded-lg border-2 transition-all flex items-center gap-4',
              cashierStore.currentCashier.id === cashier.id
                ? 'border-primary-600 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            ]"
          >
            <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-xl font-bold">
              {{ cashier.name.charAt(0) }}
            </div>
            <div class="flex-1 text-left">
              <p class="font-semibold text-gray-800">{{ cashier.name }}</p>
              <p class="text-sm text-gray-500">{{ cashier.role }}</p>
            </div>
            <div
              v-if="cashierStore.currentCashier.id === cashier.id"
              class="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center"
            >
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </button>
        </div>

        <!-- Add New Cashier -->
        <div v-if="showAddForm" class="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 class="font-semibold text-gray-800 mb-3">{{ $t('cashier.addNewCashier') }}</h3>
          <div class="space-y-3">
            <input
              v-model="newCashierName"
              type="text"
              :placeholder="$t('cashier.namePlaceholder')"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              v-model="newCashierRole"
              type="text"
              :placeholder="$t('cashier.rolePlaceholder')"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <div class="flex gap-2">
              <button
                @click="addNewCashier"
                :disabled="!newCashierName || !newCashierRole"
                class="flex-1 py-2 px-4 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ $t('common.add') }}
              </button>
              <button
                @click="cancelAddCashier"
                class="flex-1 py-2 px-4 border-2 border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {{ $t('common.cancel') }}
              </button>
            </div>
          </div>
        </div>

        <button
          v-else
          @click="showAddForm = true"
          class="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg font-medium text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors flex items-center justify-center gap-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          {{ $t('cashier.addNewCashier') }}
        </button>

        <!-- Action Buttons -->
        <div class="flex gap-3 mt-6">
          <button
            @click="$emit('close')"
            class="flex-1 py-3 px-4 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            {{ $t('common.close') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCashierStore } from '../stores/cashier'
import type { Cashier } from '../stores/cashier'

defineProps<{
  show: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const cashierStore = useCashierStore()
const showAddForm = ref(false)
const newCashierName = ref('')
const newCashierRole = ref('')

const selectCashier = (cashier: Cashier) => {
  cashierStore.selectCashier(cashier)
}

const addNewCashier = () => {
  if (newCashierName.value && newCashierRole.value) {
    const newCashier = cashierStore.addCashier(newCashierName.value, newCashierRole.value)
    cashierStore.selectCashier(newCashier)
    cancelAddCashier()
  }
}

const cancelAddCashier = () => {
  showAddForm.value = false
  newCashierName.value = ''
  newCashierRole.value = ''
}
</script>
