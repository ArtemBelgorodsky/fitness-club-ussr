<template>
  <div class="bg-white rounded-lg shadow-md p-6 border-l-4" :class="borderClass">
    <div class="flex justify-between items-start mb-4">
      <div>
        <h3 class="text-lg font-bold text-gray-800">{{ equipment.name }}</h3>
        <p class="text-sm text-gray-600">{{ equipment.manufacturer }}</p>
      </div>
      <div class="flex gap-2">
        <span :class="statusBadgeClass" class="px-2 py-1 rounded-full text-xs font-medium">
          {{ statusText }}
        </span>
        <span :class="typeBadgeClass" class="px-2 py-1 rounded-full text-xs font-medium">
          {{ typeText }}
        </span>
      </div>
    </div>
    
    <div class="grid grid-cols-2 gap-4 text-sm mb-4">
      <div>
        <span class="text-gray-500">Расположение:</span>
        <p class="font-medium">{{ equipment.location }}</p>
      </div>
      <div>
        <span class="text-gray-500">Дата покупки:</span>
        <p class="font-medium">{{ formatDate(equipment.purchaseDate) }}</p>
      </div>
      <div>
        <span class="text-gray-500">Возраст:</span>
        <p class="font-medium">{{ calculateAge(equipment.purchaseDate) }} лет</p>
      </div>
      <div>
        <span class="text-gray-500">Тип:</span>
        <p class="font-medium">{{ typeText }}</p>
      </div>
    </div>
    
    <div class="flex gap-2">
      <slot name="actions"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Equipment } from '../stores/equipment'

interface Props {
  equipment: Equipment
}

const props = defineProps<Props>()

const statusText = computed(() => {
  switch (props.equipment.status) {
    case 'working': return 'В работе'
    case 'maintenance': return 'На обслуживании'
    case 'broken': return 'Сломан'
    default: return 'Неизвестно'
  }
})

const typeText = computed(() => {
  switch (props.equipment.type) {
    case 'cardio': return 'Кардио'
    case 'strength': return 'Силовые'
    case 'functional': return 'Функциональные'
    default: return 'Неизвестно'
  }
})

const statusBadgeClass = computed(() => {
  switch (props.equipment.status) {
    case 'working': return 'bg-green-100 text-green-800'
    case 'maintenance': return 'bg-yellow-100 text-yellow-800'
    case 'broken': return 'bg-red-100 text-red-800'
    default: return 'bg-gray-100 text-gray-800'
  }
})

const typeBadgeClass = computed(() => {
  switch (props.equipment.type) {
    case 'cardio': return 'bg-blue-100 text-blue-800'
    case 'strength': return 'bg-purple-100 text-purple-800'
    case 'functional': return 'bg-orange-100 text-orange-800'
    default: return 'bg-gray-100 text-gray-800'
  }
})

const borderClass = computed(() => {
  switch (props.equipment.status) {
    case 'working': return 'border-l-green-500'
    case 'maintenance': return 'border-l-yellow-500'
    case 'broken': return 'border-l-red-500'
    default: return 'border-l-gray-400'
  }
})

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU')
}

function calculateAge(purchaseDate: string): number {
  const purchase = new Date(purchaseDate)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - purchase.getTime())
  const diffYears = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 365))
  return diffYears
}
</script>
