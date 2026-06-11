<script setup lang="ts">
import { ref } from 'vue';
import type { NavigationItem } from './types';

defineProps<{
  currentPath: string;
}>();

const emit = defineEmits(['navigate']);

const menuItems = ref<NavigationItem[]>([
  { id: '1', titleKey: 'Overview Dashboard', icon: 'dashboard', path: '/' },
  { id: '2', titleKey: 'Media Library', icon: 'media', path: '/media', badgeCount: 12 },
  { id: '3', titleKey: 'Performance Analytics', icon: 'analytics', path: '/analytics' },
  { id: '4', titleKey: 'System Settings', icon: 'settings', path: '/settings' },
]);

const icons: Record<string, string> = {
  dashboard: 'M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 8.25V6zM13.5 6A2.25 2.25 0 0115.75 3.75H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25A2.25 2.25 0 0113.5 8.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 13.5a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-4.5z',
  media: 'M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125h-1.5a1.125 1.125 0 01-1.125-1.125m1.5-12.75V5.625m0 0c0-.621-.504-1.125-1.125-1.125h-1.5a1.125 1.125 0 00-1.125 1.125v1.5m3.75 0h-1.5A1.125 1.125 0 0118 7.125v-1.5m0 0V5.625m0 0c0-.621.504-1.125 1.125-1.125h1.5c.621 0 1.125.504 1.125 1.125v1.5m-3.75 0h-1.5A1.125 1.125 0 0112 7.125v-1.5m0 0V5.625m0 0c0-.621.504-1.125 1.125-1.125h1.5c.621 0 1.125.504 1.125 1.125v1.5m-9 3.75h6.375m-6.375 0A1.125 1.125 0 016 10.875v-1.5m0 0V8.25m0 0c0-.621.504-1.125 1.125-1.125h1.5c.621 0 1.125.504 1.125 1.125v1.5m-3.75 0h6.375m0 0A1.125 1.125 0 0112 10.875v-1.5m0 0V8.25m0 0c0-.621.504-1.125 1.125-1.125h1.5c.621 0 1.125.504 1.125 1.125v1.5',
  analytics: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z',
  settings: 'M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
};
</script>

<template>
  <aside
    class="w-64 shrink-0 min-h-[calc(100vh-4rem)] flex flex-col border-e border-white/5 shadow-xl select-none relative overflow-hidden"
    style="background: linear-gradient(180deg, #0f172a 0%, #131629 50%, #0f172a 100%);"
  >
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 start-0 w-full h-32 bg-indigo-600/5"></div>
      <div class="absolute bottom-0 end-0 w-40 h-40 rounded-full bg-violet-600/5 blur-2xl"></div>
    </div>

    <div class="relative flex flex-col flex-1 py-6 px-3 justify-between">
      <div class="space-y-6">
        <div class="px-3">
          <p class="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em]">Main Navigation</p>
        </div>

        <nav class="space-y-1">
          <a
            v-for="item in menuItems"
            :key="item.id"
            href="#"
            @click.prevent="emit('navigate', item.path)"
            :class="[
              currentPath === item.path
                ? 'bg-indigo-600/90 text-white shadow-lg shadow-indigo-600/25 ring-1 ring-indigo-400/30'
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200',
              'relative flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group'
            ]"
          >
            <span
              v-if="currentPath === item.path"
              class="absolute start-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-e-full bg-white/80"
            ></span>

            <div class="flex items-center gap-3">
              <span
                :class="[
                  'flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200',
                  currentPath === item.path
                    ? 'bg-white/15'
                    : 'bg-white/5 group-hover:bg-white/10'
                ]"
              >
                <svg
                  class="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="1.75"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" :d="icons[item.icon]" />
                </svg>
              </span>
              <span class="text-xs font-medium tracking-wide">{{ item.titleKey }}</span>
            </div>

            <span
              v-if="item.badgeCount"
              :class="[
                currentPath === item.path
                  ? 'bg-white/20 text-white'
                  : 'bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/20',
                'text-[9px] font-bold px-1.5 py-0.5 rounded-md min-w-[1.25rem] text-center'
              ]"
            >
              {{ item.badgeCount }}
            </span>
          </a>
        </nav>
      </div>

      <div class="pt-4 border-t border-white/5">
        <div class="mx-1 p-3.5 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm">
          <div class="flex items-start gap-3">
            <div class="mt-0.5 relative flex h-2.5 w-2.5 shrink-0">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
            </div>
            <div class="text-start min-w-0">
              <p class="text-[11px] font-semibold text-slate-200">System Core V1.0</p>
              <p class="text-[10px] text-slate-500 mt-0.5">All modules running fine</p>
              <div class="mt-2.5 h-1 rounded-full bg-slate-800 overflow-hidden">
                <div class="h-full w-[87%] rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>
