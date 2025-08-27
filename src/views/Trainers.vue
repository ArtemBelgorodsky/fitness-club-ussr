<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Заголовок -->
    <header class="soviet-header py-6">
      <div class="max-w-6xl mx-auto px-4">
        <h1 class="text-3xl font-bold text-center">Управление тренерами</h1>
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
            <h2 class="text-xl font-bold text-gray-800">Тренерский состав</h2>
            <p class="text-gray-600">Всего тренеров: {{ trainers.length }}</p>
          </div>
          
          <div class="flex flex-col sm:flex-row gap-4">
            <button 
              @click="showAddForm = true"
              class="soviet-button px-4 py-2 rounded-md"
            >
              + Добавить тренера
            </button>
          </div>
        </div>
      </div>

      <!-- Форма добавления тренера -->
      <div v-if="showAddForm" class="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 class="text-lg font-bold text-gray-800 mb-4">Новый тренер</h3>
        <form @submit.prevent="addNewTrainer" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">ФИО</label>
            <input 
              v-model="newTrainer.name"
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
              placeholder="Иванов Иван Иванович"
            >
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Специализация</label>
            <input 
              v-model="newTrainer.specialization"
              type="text" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
              placeholder="Силовые тренировки"
            >
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Опыт работы (лет)</label>
            <input 
              v-model.number="newTrainer.experience"
              type="number" 
              required
              min="0"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
              placeholder="5"
            >
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
            <input 
              v-model="newTrainer.phone"
              type="tel" 
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
              placeholder="+7 (928) 123-45-67"
            >
          </div>
          
          <div class="md:col-span-2">
            <h4 class="text-md font-medium text-gray-700 mb-3">Расписание работы</h4>
            <div class="space-y-3">
              <div v-for="(scheduleItem, index) in newTrainer.schedule" :key="index" class="flex gap-4 items-center">
                <select 
                  v-model="scheduleItem.day"
                  class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
                >
                  <option value="Понедельник">Понедельник</option>
                  <option value="Вторник">Вторник</option>
                  <option value="Среда">Среда</option>
                  <option value="Четверг">Четверг</option>
                  <option value="Пятница">Пятница</option>
                  <option value="Суббота">Суббота</option>
                  <option value="Воскресенье">Воскресенье</option>
                </select>
                
                <input 
                  v-model="scheduleItem.startTime"
                  type="time" 
                  class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
                >
                
                <input 
                  v-model="scheduleItem.endTime"
                  type="time" 
                  class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
                >
                
                <input 
                  v-model="scheduleItem.activity"
                  type="text" 
                  placeholder="Вид деятельности"
                  class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
                >
                
                <button 
                  type="button"
                  @click="removeScheduleItem(index)"
                  class="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  ×
                </button>
              </div>
              
              <button 
                type="button"
                @click="addScheduleItem"
                class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                + Добавить время
              </button>
            </div>
          </div>
          
          <div class="md:col-span-2 flex gap-4">
            <button type="submit" class="soviet-button px-6 py-2 rounded-md">
              Добавить тренера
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

      <!-- Список тренеров -->
      <div class="grid gap-6">
        <div 
          v-for="trainer in trainers" 
          :key="trainer.id"
          class="bg-white rounded-lg shadow-md p-6"
        >
          <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
            <div class="flex-1">
              <h3 class="text-xl font-bold text-gray-800 mb-2">{{ trainer.name }}</h3>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-600">
                <div>
                  <span class="font-medium">Специализация:</span>
                  <br>{{ trainer.specialization }}
                </div>
                <div>
                  <span class="font-medium">Опыт:</span>
                  <br>{{ trainer.experience }} лет
                </div>
                <div>
                  <span class="font-medium">Телефон:</span>
                  <br>{{ trainer.phone }}
                </div>
              </div>
            </div>
            
            <!-- Действия -->
            <div class="flex gap-2">
              <button 
                @click="editTrainer(trainer)"
                class="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
              >
                Редактировать
              </button>
              <button 
                @click="deleteTrainer(trainer.id)"
                class="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
              >
                Удалить
              </button>
            </div>
          </div>
          
          <!-- Расписание тренера -->
          <div>
            <h4 class="text-lg font-medium text-gray-800 mb-3">Расписание работы</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div 
                v-for="schedule in trainer.schedule" 
                :key="`${trainer.id}-${schedule.day}`"
                class="bg-gray-50 rounded-lg p-4"
              >
                <h5 class="font-medium text-soviet-red mb-2">{{ schedule.day }}</h5>
                <p class="text-sm text-gray-600 mb-1">
                  <span class="font-medium">Время:</span> {{ schedule.startTime }} - {{ schedule.endTime }}
                </p>
                <p class="text-sm text-gray-600">
                  <span class="font-medium">Деятельность:</span> {{ schedule.activity }}
                </p>
              </div>
            </div>
            
            <div v-if="trainer.schedule.length === 0" class="text-center py-4 text-gray-500">
              Расписание не установлено
            </div>
          </div>
        </div>
        
        <!-- Пустое состояние -->
        <div v-if="trainers.length === 0" class="text-center py-12">
          <div class="text-gray-400 text-6xl mb-4">👨‍🏫</div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">Тренеры не найдены</h3>
          <p class="text-gray-500">Добавьте первого тренера</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useTrainersStore, type Trainer, type TrainerSchedule } from '../stores/trainers'

const trainersStore = useTrainersStore()
const { trainers, addTrainer, updateTrainer, deleteTrainer } = trainersStore

// Состояние компонента
const showAddForm = ref(false)
const editingTrainer = ref<Trainer | null>(null)

// Форма нового тренера
const newTrainer = reactive({
  name: '',
  specialization: '',
  experience: 0,
  phone: '',
  schedule: [] as TrainerSchedule[]
})

// Методы
function addNewTrainer() {
  if (editingTrainer.value) {
    updateTrainer(editingTrainer.value.id, { ...newTrainer })
    editingTrainer.value = null
  } else {
    addTrainer({ ...newTrainer })
  }
  cancelAddForm()
}

function cancelAddForm() {
  showAddForm.value = false
  editingTrainer.value = null
  Object.assign(newTrainer, {
    name: '',
    specialization: '',
    experience: 0,
    phone: '',
    schedule: []
  })
}

function editTrainer(trainer: Trainer) {
  editingTrainer.value = trainer
  Object.assign(newTrainer, {
    name: trainer.name,
    specialization: trainer.specialization,
    experience: trainer.experience,
    phone: trainer.phone,
    schedule: [...trainer.schedule]
  })
  showAddForm.value = true
}

function addScheduleItem() {
  newTrainer.schedule.push({
    day: 'Понедельник',
    startTime: '09:00',
    endTime: '17:00',
    activity: ''
  })
}

function removeScheduleItem(index: number) {
  newTrainer.schedule.splice(index, 1)
}
</script>
