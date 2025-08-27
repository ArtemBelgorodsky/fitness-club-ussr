<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Заголовок -->
    <header class="soviet-header py-6">
      <div class="max-w-6xl mx-auto px-4">
        <h1 class="text-3xl font-bold text-center">Расписание тренеров</h1>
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
            <h2 class="text-xl font-bold text-gray-800">Недельное расписание</h2>
            <p class="text-gray-600">Расписание работы всех тренеров</p>
          </div>
          
          <div class="flex gap-4">
            <select 
              v-model="selectedDay" 
              class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-soviet-red"
            >
              <option value="all">Все дни</option>
              <option value="Понедельник">Понедельник</option>
              <option value="Вторник">Вторник</option>
              <option value="Среда">Среда</option>
              <option value="Четверг">Четверг</option>
              <option value="Пятница">Пятница</option>
              <option value="Суббота">Суббота</option>
              <option value="Воскресенье">Воскресенье</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Расписание по дням -->
      <div v-if="selectedDay === 'all'" class="space-y-8">
        <div v-for="day in daysOfWeek" :key="day" class="bg-white rounded-lg shadow-md p-6">
          <h3 class="text-xl font-bold text-soviet-red mb-4">{{ day }}</h3>
          
          <div class="grid gap-4">
            <div 
              v-for="session in getScheduleForDay(day)" 
              :key="`${session.trainerId}-${session.startTime}`"
              class="bg-gray-50 rounded-lg p-4 border-l-4 border-l-soviet-red"
            >
              <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div class="flex-1">
                  <h4 class="font-bold text-gray-800">{{ session.trainerName }}</h4>
                  <p class="text-sm text-gray-600">{{ session.specialization }}</p>
                  <p class="text-sm font-medium text-soviet-red">{{ session.activity }}</p>
                </div>
                <div class="text-right">
                  <p class="font-bold text-gray-800">{{ session.startTime }} - {{ session.endTime }}</p>
                  <p class="text-sm text-gray-600">{{ session.phone }}</p>
                </div>
              </div>
            </div>
            
            <div v-if="getScheduleForDay(day).length === 0" class="text-center py-8 text-gray-500">
              В этот день тренеры не работают
            </div>
          </div>
        </div>
      </div>

      <!-- Расписание для выбранного дня -->
      <div v-else class="bg-white rounded-lg shadow-md p-6">
        <h3 class="text-xl font-bold text-soviet-red mb-6">{{ selectedDay }}</h3>
        
        <div class="space-y-4">
          <div 
            v-for="session in getScheduleForDay(selectedDay)" 
            :key="`${session.trainerId}-${session.startTime}`"
            class="bg-gray-50 rounded-lg p-6 border-l-4 border-l-soviet-red"
          >
            <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div class="flex-1">
                <h4 class="text-lg font-bold text-gray-800 mb-1">{{ session.trainerName }}</h4>
                <p class="text-gray-600 mb-2">{{ session.specialization }}</p>
                <p class="text-soviet-red font-medium">{{ session.activity }}</p>
              </div>
              <div class="text-right">
                <p class="text-xl font-bold text-gray-800">{{ session.startTime }} - {{ session.endTime }}</p>
                <p class="text-gray-600">{{ session.phone }}</p>
              </div>
            </div>
          </div>
          
          <div v-if="getScheduleForDay(selectedDay).length === 0" class="text-center py-12">
            <div class="text-gray-400 text-6xl mb-4">📅</div>
            <h4 class="text-lg font-medium text-gray-900 mb-2">Нет занятий</h4>
            <p class="text-gray-500">В этот день тренеры не работают</p>
          </div>
        </div>
      </div>

      <!-- Сводная информация -->
      <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white rounded-lg shadow-md p-6">
          <h4 class="text-lg font-bold text-soviet-red mb-2">Всего тренеров</h4>
          <p class="text-3xl font-bold text-gray-800">{{ trainers.length }}</p>
        </div>
        
        <div class="bg-white rounded-lg shadow-md p-6">
          <h4 class="text-lg font-bold text-soviet-red mb-2">Занятий в неделю</h4>
          <p class="text-3xl font-bold text-gray-800">{{ totalWeeklySessions }}</p>
        </div>
        
        <div class="bg-white rounded-lg shadow-md p-6">
          <h4 class="text-lg font-bold text-soviet-red mb-2">Рабочих дней</h4>
          <p class="text-3xl font-bold text-gray-800">{{ activeDays }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTrainersStore } from '../stores/trainers'

const trainersStore = useTrainersStore()
const { trainers } = trainersStore

// Состояние компонента
const selectedDay = ref<string>('all')

// Дни недели
const daysOfWeek = [
  'Понедельник', 'Вторник', 'Среда', 'Четверг', 
  'Пятница', 'Суббота', 'Воскресенье'
]

// Интерфейс для сессии
interface ScheduleSession {
  trainerId: string
  trainerName: string
  specialization: string
  phone: string
  startTime: string
  endTime: string
  activity: string
}

// Вычисляемые свойства
const totalWeeklySessions = computed(() => {
  return trainers.reduce((total, trainer) => total + trainer.schedule.length, 0)
})

const activeDays = computed(() => {
  const days = new Set<string>()
  trainers.forEach(trainer => {
    trainer.schedule.forEach(schedule => {
      days.add(schedule.day)
    })
  })
  return days.size
})

// Методы
function getScheduleForDay(day: string): ScheduleSession[] {
  const sessions: ScheduleSession[] = []
  
  trainers.forEach(trainer => {
    trainer.schedule.forEach(schedule => {
      if (schedule.day === day) {
        sessions.push({
          trainerId: trainer.id,
          trainerName: trainer.name,
          specialization: trainer.specialization,
          phone: trainer.phone,
          startTime: schedule.startTime,
          endTime: schedule.endTime,
          activity: schedule.activity
        })
      }
    })
  })
  
  // Сортируем по времени начала
  return sessions.sort((a, b) => a.startTime.localeCompare(b.startTime))
}
</script>
