<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Заголовок -->
    <header class="soviet-header py-6">
      <div class="max-w-6xl mx-auto px-4">
        <h1 class="text-3xl font-bold text-center">Управление абонементами</h1>
        <p class="text-center mt-2 opacity-90">Фитнес клуб СССР - г. Новочеркасск</p>
      </div>
    </header>

    <div class="max-w-6xl mx-auto px-4 py-8">
      <!-- Навигация назад -->
      <div class="mb-6">
        <router-link to="/" class="inline-flex items-center text-soviet-red hover:text-soviet-dark-red">
          <span class="mr-2">←</span>
          Вернуться на главную
        </router-link>
      </div>

      <!-- Панель управления -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 class="text-xl font-bold text-gray-800">Абонементы клуба</h2>
            <p class="text-gray-600">Всего: {{ memberships.length }} | Активных: {{ activeMemberships.length }}</p>
          </div>
          
          <!-- Фильтры -->
          <div class="flex flex-col sm:flex-row gap-4">
            <select 
              v-model="statusFilter" 
              class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
            >
              <option value="all">Все статусы</option>
              <option value="active">Активные</option>
              <option value="expired">Истекшие</option>
              <option value="suspended">Приостановленные</option>
            </select>
            
            <button 
              @click="showAddForm = true"
              class="soviet-button px-4 py-2 rounded-md"
            >
              + Добавить абонемент
            </button>
          </div>
        </div>
      </div>

      <!-- Форма добавления абонемента -->
      <div v-if="showAddForm" class="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 class="text-lg font-bold text-gray-800 mb-4">Новый абонемент</h3>
        <form @submit.prevent="addNewMembership" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">ФИО клиента</label>
            <input 
              v-model="newMembership.clientName"
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
              placeholder="Иванов Иван Иванович"
            >
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
            <input 
              v-model="newMembership.clientPhone"
              type="tel" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
              placeholder="+7 (928) 123-45-67"
            >
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Тип абонемента</label>
            <select 
              v-model="newMembership.type"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
            >
              <option value="monthly">Месячный (2500 руб.)</option>
              <option value="quarterly">Квартальный (6500 руб.)</option>
              <option value="annual">Годовой (20000 руб.)</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Дата начала</label>
            <input 
              v-model="newMembership.startDate"
              type="date" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
            >
          </div>
          
          <div class="md:col-span-2 flex gap-4">
            <button type="submit" class="soviet-button px-6 py-2 rounded-md">
              Создать абонемент
            </button>
            <button 
              type="button" 
              @click="cancelAddForm"
              class="px-6 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>

      <!-- Список абонементов -->
      <div class="grid gap-4">
        <div 
          v-for="membership in filteredMemberships" 
          :key="membership.id"
          class="bg-white rounded-lg shadow-md p-6"
        >
          <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-2">
                <h3 class="text-lg font-bold text-gray-800">{{ membership.clientName }}</h3>
                <span 
                  :class="getStatusBadgeClass(membership.status)"
                  class="px-2 py-1 rounded-full text-xs font-medium"
                >
                  {{ getStatusText(membership.status) }}
                </span>
              </div>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                <div>
                  <span class="font-medium">Телефон:</span>
                  <br>{{ membership.clientPhone }}
                </div>
                <div>
                  <span class="font-medium">Тип:</span>
                  <br>{{ getMembershipTypeText(membership.type) }}
                </div>
                <div>
                  <span class="font-medium">Период:</span>
                  <br>{{ formatDate(membership.startDate) }} - {{ formatDate(membership.endDate) }}
                </div>
                <div>
                  <span class="font-medium">Стоимость:</span>
                  <br>{{ membership.price }} руб.
                </div>
              </div>
            </div>
            
            <!-- Действия -->
            <div class="flex flex-wrap gap-2">
              <button 
                v-if="membership.status === 'active'"
                @click="updateStatus(membership.id, 'suspended')"
                class="px-3 py-1 bg-yellow-500 text-white rounded text-sm hover:bg-yellow-600"
              >
                Приостановить
              </button>
              
              <button 
                v-if="membership.status === 'suspended'"
                @click="updateStatus(membership.id, 'active')"
                class="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
              >
                Активировать
              </button>
              
              <button 
                v-if="membership.status !== 'expired'"
                @click="updateStatus(membership.id, 'expired')"
                class="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
              >
                Закрыть
              </button>
              
              <button 
                v-if="membership.status === 'expired'"
                @click="deleteMembership(membership.id)"
                class="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
              >
                Удалить
              </button>
            </div>
          </div>
        </div>
        
        <!-- Пустое состояние -->
        <div v-if="filteredMemberships.length === 0" class="text-center py-12">
          <div class="text-gray-400 text-6xl mb-4">📋</div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">Абонементы не найдены</h3>
          <p class="text-gray-500">
            {{ statusFilter === 'all' ? 'Добавьте первый абонемент' : 'Нет абонементов с выбранным статусом' }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useMembershipsStore, type Membership } from '../stores/memberships'

const membershipsStore = useMembershipsStore()
const { memberships, activeMemberships } = storeToRefs(membershipsStore)
const { addMembership, updateMembershipStatus, deleteMembership } = membershipsStore

// Состояние компонента
const showAddForm = ref(false)
const statusFilter = ref<'all' | 'active' | 'expired' | 'suspended'>('all')

// Форма нового абонемента
const newMembership = reactive({
  clientName: '',
  clientPhone: '',
  type: 'monthly' as Membership['type'],
  startDate: new Date().toISOString().split('T')[0],
  status: 'active' as Membership['status'],
  price: 2500
})

// Вычисляемые свойства
const filteredMemberships = computed(() => {
  if (statusFilter.value === 'all') {
    return memberships.value
  }
  return memberships.value.filter(m => m.status === statusFilter.value)
})

// Методы
function addNewMembership() {
  const endDate = calculateEndDate(newMembership.startDate, newMembership.type)
  const price = getPriceByType(newMembership.type)
  
  addMembership({
    ...newMembership,
    endDate,
    price
  })
  
  cancelAddForm()
}

function cancelAddForm() {
  showAddForm.value = false
  Object.assign(newMembership, {
    clientName: '',
    clientPhone: '',
    type: 'monthly' as Membership['type'],
    startDate: new Date().toISOString().split('T')[0],
    status: 'active' as Membership['status'],
    price: 2500
  })
}

function updateStatus(id: string, status: Membership['status']) {
  updateMembershipStatus(id, status)
}

function calculateEndDate(startDate: string, type: Membership['type']): string {
  const start = new Date(startDate)
  let months = 0
  
  switch (type) {
    case 'monthly':
      months = 1
      break
    case 'quarterly':
      months = 3
      break
    case 'annual':
      months = 12
      break
  }
  
  const end = new Date(start)
  end.setMonth(end.getMonth() + months)
  return end.toISOString().split('T')[0]
}

function getPriceByType(type: Membership['type']): number {
  switch (type) {
    case 'monthly':
      return 2500
    case 'quarterly':
      return 6500
    case 'annual':
      return 20000
    default:
      return 2500
  }
}

function getMembershipTypeText(type: Membership['type']): string {
  switch (type) {
    case 'monthly':
      return 'Месячный'
    case 'quarterly':
      return 'Квартальный'
    case 'annual':
      return 'Годовой'
    default:
      return 'Неизвестно'
  }
}

function getStatusText(status: Membership['status']): string {
  switch (status) {
    case 'active':
      return 'Активный'
    case 'expired':
      return 'Истекший'
    case 'suspended':
      return 'Приостановлен'
    default:
      return 'Неизвестно'
  }
}

function getStatusBadgeClass(status: Membership['status']): string {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800'
    case 'expired':
      return 'bg-gray-100 text-gray-800'
    case 'suspended':
      return 'bg-yellow-100 text-yellow-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU')
}

// Обновление цены при изменении типа абонемента
function updatePrice() {
  newMembership.price = getPriceByType(newMembership.type)
}

// Следим за изменением типа абонемента
watch(() => newMembership.type, updatePrice)
</script>
