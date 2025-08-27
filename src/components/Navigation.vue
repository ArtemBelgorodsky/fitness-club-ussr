<template>
  <nav class="bg-white shadow-md sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex justify-between items-center py-4">
        <!-- Логотип -->
        <router-link to="/" class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-soviet-red rounded-full flex items-center justify-center">
            <span class="text-white font-bold text-lg">СССР</span>
          </div>
          <div>
            <h1 class="text-xl font-bold text-gray-800">Фитнес клуб СССР</h1>
            <p class="text-xs text-gray-600">г. Новочеркасск</p>
          </div>
        </router-link>

        <!-- Мобильное меню кнопка -->
        <button 
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden p-2 rounded-md hover:bg-gray-100"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>

        <!-- Десктопное меню -->
        <div class="hidden md:flex space-x-8">
          <router-link 
            to="/" 
            class="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            :class="{ 'bg-red-50 text-soviet-red': $route.path === '/' }"
          >
            <span class="text-xl">🏠</span>
            <span class="font-medium">Главная</span>
          </router-link>
          
          <router-link 
            to="/memberships" 
            class="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            :class="{ 'bg-red-50 text-soviet-red': $route.path === '/memberships' }"
          >
            <span class="text-xl">📋</span>
            <span class="font-medium">Абонементы</span>
          </router-link>
          
          <router-link 
            to="/equipment" 
            class="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            :class="{ 'bg-red-50 text-soviet-red': $route.path === '/equipment' }"
          >
            <span class="text-xl">🏋️</span>
            <span class="font-medium">Тренажеры</span>
          </router-link>
          
          <router-link 
            to="/trainers" 
            class="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            :class="{ 'bg-red-50 text-soviet-red': $route.path === '/trainers' }"
          >
            <span class="text-xl">👨‍🏫</span>
            <span class="font-medium">Тренеры</span>
          </router-link>
          
          <router-link 
            to="/schedule" 
            class="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            :class="{ 'bg-red-50 text-soviet-red': $route.path === '/schedule' }"
          >
            <span class="text-xl">📅</span>
            <span class="font-medium">Расписание</span>
          </router-link>
        </div>
      </div>

      <!-- Мобильное меню -->
      <div v-if="mobileMenuOpen" class="md:hidden border-t border-gray-200 py-4">
        <div class="space-y-2">
          <router-link 
            to="/" 
            @click="mobileMenuOpen = false"
            class="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            :class="{ 'bg-red-50 text-soviet-red': $route.path === '/' }"
          >
            <span class="text-xl">🏠</span>
            <span class="font-medium">Главная</span>
          </router-link>
          
          <router-link 
            to="/memberships" 
            @click="mobileMenuOpen = false"
            class="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            :class="{ 'bg-red-50 text-soviet-red': $route.path === '/memberships' }"
          >
            <span class="text-xl">📋</span>
            <span class="font-medium">Абонементы</span>
          </router-link>
          
          <router-link 
            to="/equipment" 
            @click="mobileMenuOpen = false"
            class="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            :class="{ 'bg-red-50 text-soviet-red': $route.path === '/equipment' }"
          >
            <span class="text-xl">🏋️</span>
            <span class="font-medium">Тренажеры</span>
          </router-link>
          
          <router-link 
            to="/trainers" 
            @click="mobileMenuOpen = false"
            class="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            :class="{ 'bg-red-50 text-soviet-red': $route.path === '/trainers' }"
          >
            <span class="text-xl">👨‍🏫</span>
            <span class="font-medium">Тренеры</span>
          </router-link>
          
          <router-link 
            to="/schedule" 
            @click="mobileMenuOpen = false"
            class="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            :class="{ 'bg-red-50 text-soviet-red': $route.path === '/schedule' }"
          >
            <span class="text-xl">📅</span>
            <span class="font-medium">Расписание</span>
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const mobileMenuOpen = ref(false)
</script>
