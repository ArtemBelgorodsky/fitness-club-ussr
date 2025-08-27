<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Заголовок -->
    <header class="soviet-header py-6">
      <div class="max-w-6xl mx-auto px-4">
        <h1 class="text-3xl font-bold text-center">Управление тренажерами</h1>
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
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h2 class="text-xl font-bold text-gray-800">Оборудование зала</h2>
            <p class="text-gray-600">
              Всего: {{ equipment.length }} | 
              В работе: {{ workingEquipment.length }} | 
              На обслуживании: {{ maintenanceEquipment.length }}
            </p>
          </div>
          
          <!-- Фильтры -->
          <div class="flex flex-col sm:flex-row gap-4">
            <select 
              v-model="typeFilter" 
              class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
            >
              <option value="all">Все типы</option>
              <option value="cardio">Кардио</option>
              <option value="strength">Силовые</option>
              <option value="functional">Функциональные</option>
            </select>
            
            <select 
              v-model="statusFilter" 
              class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
            >
              <option value="all">Все статусы</option>
              <option value="working">В работе</option>
              <option value="maintenance">На обслуживании</option>
              <option value="broken">Сломан</option>
            </select>
            
            <button 
              @click="showAddForm = true"
              class="soviet-button px-4 py-2 rounded-md"
            >
              + Добавить тренажер
            </button>
          </div>
        </div>
      </div>

      <!-- Форма добавления тренажера -->
      <div v-if="showAddForm" class="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 class="text-lg font-bold text-gray-800 mb-4">Новый тренажер</h3>
        <form @submit.prevent="addNewEquipment" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Название</label>
            <input 
              v-model="newEquipment.name"
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
              placeholder="Беговая дорожка БД-1"
            >
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Тип</label>
            <select 
              v-model="newEquipment.type"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
            >
              <option value="cardio">Кардио</option>
              <option value="strength">Силовые</option>
              <option value="functional">Функциональные</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Производитель</label>
            <input 
              v-model="newEquipment.manufacturer"
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
              placeholder="СССР Спорт"
            >
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Дата покупки</label>
            <input 
              v-model="newEquipment.purchaseDate"
              type="date" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
            >
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Расположение</label>
            <select 
              v-model="newEquipment.location"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
            >
              <option value="Кардио зал">Кардио зал</option>
              <option value="Силовой зал">Силовой зал</option>
              <option value="Функциональный зал">Функциональный зал</option>
              <option value="Групповых занятий">Зал групповых занятий</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Статус</label>
            <select 
              v-model="newEquipment.status"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
            >
              <option value="working">В работе</option>
              <option value="maintenance">На обслуживании</option>
              <option value="broken">Сломан</option>
            </select>
          </div>
          
          <div class="md:col-span-2 flex gap-4">
            <button type="submit" class="soviet-button px-6 py-2 rounded-md">
              Добавить тренажер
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

      <!-- Статистика по типам -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-bold text-soviet-red">Кардио</h3>
              <p class="text-2xl font-bold text-gray-800">{{ getEquipmentByType('cardio').length }}</p>
            </div>
            <div class="text-3xl">🏃</div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-bold text-soviet-red">Силовые</h3>
              <p class="text-2xl font-bold text-gray-800">{{ getEquipmentByType('strength').length }}</p>
            </div>
            <div class="text-3xl">🏋️</div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-bold text-soviet-red">Функциональные</h3>
              <p class="text-2xl font-bold text-gray-800">{{ getEquipmentByType('functional').length }}</p>
            </div>
            <div class="text-3xl">🤸</div>
          </div>
        </div>
      </div>

      <!-- Список тренажеров -->
      <div class="grid gap-4">
        <div 
          v-for="item in filteredEquipment" 
          :key="item.id"
          class="bg-white rounded-lg shadow-md p-6 border-l-4"
          :class="getEquipmentBorderClass(item.status)"
        >
          <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-2">
                <h3 class="text-lg font-bold text-gray-800">{{ item.name }}</h3>
                <span 
                  :class="getStatusBadgeClass(item.status)"
                  class="px-2 py-1 rounded-full text-xs font-medium"
                >
                  {{ getStatusText(item.status) }}
                </span>
                <span 
                  :class="getTypeBadgeClass(item.type)"
                  class="px-2 py-1 rounded-full text-xs font-medium"
                >
                  {{ getTypeText(item.type) }}
                </span>
              </div>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                <div>
                  <span class="font-medium">Производитель:</span>
                  <br>{{ item.manufacturer }}
                </div>
                <div>
                  <span class="font-medium">Дата покупки:</span>
                  <br>{{ formatDate(item.purchaseDate) }}
                </div>
                <div>
                  <span class="font-medium">Расположение:</span>
                  <br>{{ item.location }}
                </div>
                <div>
                  <span class="font-medium">Возраст:</span>
                  <br>{{ calculateAge(item.purchaseDate) }} лет
                </div>
              </div>
            </div>
            
            <!-- Действия -->
            <div class="flex flex-wrap gap-2">
              <button 
                v-if="item.status === 'working'"
                @click="updateStatus(item.id, 'maintenance')"
                class="px-3 py-1 bg-yellow-500 text-white rounded text-sm hover:bg-yellow-600"
              >
                На обслуживание
              </button>
              
              <button 
                v-if="item.status === 'maintenance'"
                @click="updateStatus(item.id, 'working')"
                class="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
              >
                В работу
              </button>
              
              <button 
                v-if="item.status !== 'broken'"
                @click="updateStatus(item.id, 'broken')"
                class="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
              >
                Сломан
              </button>
              
              <button 
                v-if="item.status === 'broken'"
                @click="updateStatus(item.id, 'maintenance')"
                class="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
              >
                На ремонт
              </button>
              
              <button 
                @click="deleteEquipment(item.id)"
                class="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
                :disabled="item.status === 'working'"
              >
                Удалить
              </button>
            </div>
          </div>
        </div>
        
        <!-- Пустое состояние -->
        <div v-if="filteredEquipment.length === 0" class="text-center py-12">
          <div class="text-gray-400 text-6xl mb-4">🏋️</div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">Тренажеры не найдены</h3>
          <p class="text-gray-500">
            {{ (typeFilter === 'all' && statusFilter === 'all') ? 'Добавьте первый тренажер' : 'Нет тренажеров с выбранными фильтрами' }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useEquipmentStore, type Equipment } from '../stores/equipment'

const equipmentStore = useEquipmentStore()
const { equipment, addEquipment, updateEquipmentStatus, deleteEquipment } = equipmentStore

// Состояние компонента
const showAddForm = ref(false)
const typeFilter = ref<'all' | Equipment['type']>('all')
const statusFilter = ref<'all' | Equipment['status']>('all')

// Форма нового тренажера
const newEquipment = reactive({
  name: '',
  type: 'cardio' as Equipment['type'],
  manufacturer: '',
  purchaseDate: new Date().toISOString().split('T')[0],
  status: 'working' as Equipment['status'],
  location: 'Кардио зал'
})

// Вычисляемые свойства
const filteredEquipment = computed(() => {
  let filtered = equipment
  
  if (typeFilter.value !== 'all') {
    filtered = filtered.filter(e => e.type === typeFilter.value)
  }
  
  if (statusFilter.value !== 'all') {
    filtered = filtered.filter(e => e.status === statusFilter.value)
  }
  
  return filtered
})

const workingEquipment = computed(() => 
  equipment.filter(e => e.status === 'working')
)

const maintenanceEquipment = computed(() => 
  equipment.filter(e => e.status === 'maintenance')
)

// Методы
function addNewEquipment() {
  addEquipment({ ...newEquipment })
  cancelAddForm()
}

function cancelAddForm() {
  showAddForm.value = false
  Object.assign(newEquipment, {
    name: '',
    type: 'cardio' as Equipment['type'],
    manufacturer: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    status: 'working' as Equipment['status'],
    location: 'Кардио зал'
  })
}

function updateStatus(id: string, status: Equipment['status']) {
  updateEquipmentStatus(id, status)
}

function getEquipmentByType(type: Equipment['type']) {
  return equipment.filter(e => e.type === type)
}

function getTypeText(type: Equipment['type']): string {
  switch (type) {
    case 'cardio':
      return 'Кардио'
    case 'strength':
      return 'Силовые'
    case 'functional':
      return 'Функциональные'
    default:
      return 'Неизвестно'
  }
}

function getStatusText(status: Equipment['status']): string {
  switch (status) {
    case 'working':
      return 'В работе'
    case 'maintenance':
      return 'На обслуживании'
    case 'broken':
      return 'Сломан'
    default:
      return 'Неизвестно'
  }
}

function getStatusBadgeClass(status: Equipment['status']): string {
  switch (status) {
    case 'working':
      return 'bg-green-100 text-green-800'
    case 'maintenance':
      return 'bg-yellow-100 text-yellow-800'
    case 'broken':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function getTypeBadgeClass(type: Equipment['type']): string {
  switch (type) {
    case 'cardio':
      return 'bg-blue-100 text-blue-800'
    case 'strength':
      return 'bg-purple-100 text-purple-800'
    case 'functional':
      return 'bg-orange-100 text-orange-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function getEquipmentBorderClass(status: Equipment['status']): string {
  switch (status) {
    case 'working':
      return 'border-l-green-500'
    case 'maintenance':
      return 'border-l-yellow-500'
    case 'broken':
      return 'border-l-red-500'
    default:
      return 'border-l-gray-400'
  }
}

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
