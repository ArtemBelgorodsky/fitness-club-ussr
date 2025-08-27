<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Навигация -->
    <Navigation />

    <!-- Главный заголовок -->
    <header class="soviet-header py-12">
      <div class="max-w-6xl mx-auto px-4 text-center">
        <h1 class="text-5xl font-bold mb-4">ФИТНЕС КЛУБ СССР</h1>
        <p class="text-2xl mb-2">г. Новочеркасск</p>
        <p class="text-lg opacity-90">Информационная система управления</p>
        <div class="mt-6 flex justify-center items-center space-x-4 text-sm">
          <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-black font-bold">Основан в 1982 году</span>
          <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-black font-bold">Более 40 лет опыта</span>
        </div>
      </div>
    </header>

    <!-- Основной контент -->
    <main class="max-w-6xl mx-auto px-4 py-12">
      <!-- Статистические карточки -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div class="soviet-card p-6 rounded-lg text-center">
          <div class="text-4xl mb-3">📋</div>
          <h3 class="text-lg font-bold text-soviet-red mb-2">Активные абонементы</h3>
          <p class="text-3xl font-bold text-gray-800">{{ activeMembershipsCount }}</p>
          <p class="text-sm text-gray-600 mt-1">из {{ totalMembershipsCount }} всего</p>
        </div>

        <div class="soviet-card p-6 rounded-lg text-center">
          <div class="text-4xl mb-3">🏋️</div>
          <h3 class="text-lg font-bold text-soviet-red mb-2">Тренажеры в работе</h3>
          <p class="text-3xl font-bold text-gray-800">{{ workingEquipmentCount }}</p>
          <p class="text-sm text-gray-600 mt-1">из {{ totalEquipmentCount }} всего</p>
        </div>

        <div class="soviet-card p-6 rounded-lg text-center">
          <div class="text-4xl mb-3">👨‍🏫</div>
          <h3 class="text-lg font-bold text-soviet-red mb-2">Тренеры</h3>
          <p class="text-3xl font-bold text-gray-800">{{ trainersCount }}</p>
          <p class="text-sm text-gray-600 mt-1">профессионалов</p>
        </div>

        <div class="soviet-card p-6 rounded-lg text-center">
          <div class="text-4xl mb-3">📅</div>
          <h3 class="text-lg font-bold text-soviet-red mb-2">Занятий в неделю</h3>
          <p class="text-3xl font-bold text-gray-800">{{ weeklySessionsCount }}</p>
          <p class="text-sm text-gray-600 mt-1">тренировок</p>
        </div>
      </div>

      <!-- Быстрые действия -->
      <div class="bg-white rounded-lg shadow-md p-8 mb-12">
        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Быстрые действия</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <router-link 
            to="/memberships" 
            class="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:bg-red-50 hover:text-soviet-red transition-colors group"
          >
            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform">📋</div>
            <h3 class="font-bold mb-2 text-center">Управление абонементами</h3>
            <p class="text-sm text-gray-600 text-center">Выдача, продление и закрытие абонементов</p>
          </router-link>

          <router-link 
            to="/equipment" 
            class="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:bg-red-50 hover:text-soviet-red transition-colors group"
          >
            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform">🏋️</div>
            <h3 class="font-bold mb-2">Учет тренажеров</h3>
            <p class="text-sm text-gray-600 text-center">Контроль состояния и обслуживания оборудования</p>
          </router-link>

          <router-link 
            to="/trainers" 
            class="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:bg-red-50 hover:text-soviet-red transition-colors group"
          >
            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform">👨‍🏫</div>
            <h3 class="font-bold mb-2">База тренеров</h3>
            <p class="text-sm text-gray-600 text-center">Управление персоналом и специализациями</p>
          </router-link>

          <router-link 
            to="/schedule" 
            class="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:bg-red-50 hover:text-soviet-red transition-colors group"
          >
            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform">📅</div>
            <h3 class="font-bold mb-2">Расписание</h3>
            <p class="text-sm text-gray-600 text-center">Планирование работы тренеров</p>
          </router-link>
        </div>
      </div>

      <!-- Информация о системе -->
      <div class="grid grid-cols-1 lg:grid-cols-1 gap-8">
        <!-- О системе -->
        <div class="bg-white rounded-lg shadow-md p-8">
          <h2 class="text-2xl font-bold text-soviet-red mb-4 text-center">О системе</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            Информационная система фитнес клуба СССР предназначена для автоматизации процессов управления 
            спортивным комплексом. Система позволяет вести учет абонементов посетителей, управлять 
            оборудованием зала, контролировать расписание тренеров и проводить анализ деятельности клуба.
          </p>
          <div class="space-y-2 text-center">
            <h4 class="font-bold text-soviet-red">Функциональные возможности:</h4>
            <ul class="list-disc list-inside text-gray-700 space-y-1 text-sm">
              <li>Выдача и управление абонементами клиентов</li>
              <li>Учет и контроль спортивного оборудования</li>
              <li>Управление расписанием работы тренеров</li>
              <li>Контроль статуса абонементов и оборудования</li>
              <li>Статистика и аналитика деятельности клуба</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- История клуба -->
      <div class="mt-12 rounded-lg shadow-md p-8 text-white bg-gradient-to-t from-red-500 to-red-800">
        <div class="text-center">
          <h2 class="text-3xl font-bold mb-4">История фитнес клуба СССР</h2>
          <p class="text-lg mb-6 opacity-90">Более 40 лет служения здоровью и спорту</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div class="text-4xl font-bold mb-2">1982</div>
              <p class="text-sm opacity-90">Год основания клуба</p>
            </div>
            <div>
              <div class="text-4xl font-bold mb-2">40+</div>
              <p class="text-sm opacity-90">Лет опыта работы</p>
            </div>
            <div>
              <div class="text-4xl font-bold mb-2">1000+</div>
              <p class="text-sm opacity-90">Довольных клиентов</p>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Футер -->
    <footer class="bg-gray-800 text-white py-8 mt-12">
      <div class="max-w-6xl mx-auto px-4 text-center">
        <h3 class="text-xl font-bold mb-2">Фитнес клуб СССР</h3>
        <p class="text-gray-400 mb-4">г. Новочеркасск • Информационная система управления</p>
        
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Navigation from '../components/Navigation.vue'
import { useMembershipsStore } from '../stores/memberships'
import { useEquipmentStore } from '../stores/equipment'
import { useTrainersStore } from '../stores/trainers'

const membershipsStore = useMembershipsStore()
const equipmentStore = useEquipmentStore()
const trainersStore = useTrainersStore()

const activeMembershipsCount = computed(() => membershipsStore.activeMemberships.length)
const totalMembershipsCount = computed(() => membershipsStore.memberships.length)

const workingEquipmentCount = computed(() => 
  equipmentStore.equipment.filter(e => e.status === 'working').length
)
const totalEquipmentCount = computed(() => equipmentStore.equipment.length)

const trainersCount = computed(() => trainersStore.trainers.length)

const weeklySessionsCount = computed(() => 
  trainersStore.trainers.reduce((total, trainer) => total + trainer.schedule.length, 0)
)
</script>
