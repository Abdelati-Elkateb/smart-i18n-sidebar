<script setup lang="ts">
import { ref } from 'vue';
import Navbar from './components/Navbar.vue';
import Sidebar from './components/Sidebar.vue';
import MainContent from './components/MainContent.vue';

const activeRoute = ref('/');

const handleLanguageTool = () => {
  const currentDir = document.documentElement.dir;
  if (currentDir === 'rtl') {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'en';
  } else {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';
  }
};

const handleNavigation = (path: string) => {
  activeRoute.value = path;
}; 
</script>

<template>
  <div class="min-h-screen bg-[#f0f2f8] antialiased font-sans text-slate-700">
    <Navbar @toggle-lang="handleLanguageTool" />

    <div class="flex pt-16 min-h-screen">
      <Sidebar :current-path="activeRoute" @navigate="handleNavigation" />
      <MainContent :current-path="activeRoute" />
    </div>
  </div>
</template>
