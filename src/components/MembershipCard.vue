<template>
  <div class="bg-white rounded-lg shadow-md p-6 border-l-4" :class="borderClass">
    <div class="flex justify-between items-start mb-4">
      <div>
        <h3 class="text-lg font-bold text-gray-800">{{ membership.clientName }}</h3>
        <p class="text-sm text-gray-600">{{ membership.clientPhone }}</p>
      </div>
      <span 
        :class="statusBadgeClass"
        class="px-3 py-1 rounded-full text-xs font-medium"
      >
        {{ statusText }}
      </span>
    </div>
    
    <div class="grid grid-cols-2 gap-4 text-sm mb-4">
      <div>
        <span class="text-gray-500">Тип:</span>
        <p class="font-medium">{{ typeText }}</p>
      </div>
      <div>
        <span class="text-gray-500">Стоимость:</span>
        <p class="font-medium">{{ membership.price }} руб.</p>
      </div>
      <div>
        <span class="text-gray-500">Начало:</span>
        <p class="font-medium">{{ formatDate(membership.startDate) }}</p>
      </div>
      <div>
        <span class="text-gray-500">Окончание:</span>
        <p class="font-medium">{{ formatDate(membership.endDate) }}</p>
      </div>
    </div>
    
    <div class="flex gap-2">
      <slot name="actions"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Membership } from '../stores/memberships'

interface Props {
  membership: Membership
}

const props = defineProps<Props>()

const statusText = computed(() => {
  switch (props.membership.status) {
    case 'active': return 'Активный'
    case 'expired': return 'Истекший'
    case 'suspended': return 'Приостановлен'
    default: return 'Неизвестно'
  }
})

const typeText = computed(() => {
  switch (props.membership.type) {
    case 'monthly': return 'Месячный'
    case 'quarterly': return 'Квартальный'
    case 'annual': return 'Годовой'
    default: return 'Неизвестно'
  }
})

const statusBadgeClass = computed(() => {
  switch (props.membership.status) {
    case 'active': return 'bg-green-100 text-green-800'
    case 'expired': return 'bg-gray-100 text-gray-800'
    case 'suspended': return 'bg-yellow-100 text-yellow-800'
    default: return 'bg-gray-100 text-gray-800'
  }
})

const borderClass = computed(() => {
  switch (props.membership.status) {
    case 'active': return 'border-l-green-500'
    case 'expired': return 'border-l-gray-400'
    case 'suspended': return 'border-l-yellow-500'
    default: return 'border-l-gray-400'
  }
})

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU')
}
</script>
