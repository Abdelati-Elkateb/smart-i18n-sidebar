<script setup lang="ts">
defineProps<{
  currentPath: string;
}>();

const stats = [
  {
    label: 'Total Bandwidth',
    value: '2.4 TB',
    change: '+12.5% from last week',
    icon: 'M3.75 13.5l10.5-7.5 10.5 7.5M3.75 19.5h16.5a1.5 1.5 0 001.5-1.5v-6.75a1.5 1.5 0 00-1.5-1.5H3.75a1.5 1.5 0 00-1.5 1.5v6.75a1.5 1.5 0 001.5 1.5z',
    accent: 'from-indigo-500 to-violet-600',
    positive: true,
  },
  {
    label: 'Active Stream Sessions',
    value: '1,842',
    change: '+4.2% concurrent users',
    icon: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z',
    accent: 'from-sky-500 to-blue-600',
    positive: true,
  },
  {
    label: 'System Health Index',
    value: '99.98%',
    change: 'Global CDN Uptime Metric',
    icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
    accent: 'from-emerald-500 to-teal-600',
    positive: false,
  },
];
</script>

<template>
  <main class="flex-1 min-w-0 min-h-[calc(100vh-4rem)] relative overflow-auto">
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 end-0 w-[480px] h-[480px] rounded-full bg-indigo-100/40 blur-3xl"></div>
      <div class="absolute bottom-0 start-1/4 w-96 h-96 rounded-full bg-violet-100/30 blur-3xl"></div>
    </div>

    <div class="relative p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div class="text-start">
          <p class="text-[11px] font-semibold text-indigo-600 uppercase tracking-widest mb-1">Workspace</p>
          <h1 class="text-2xl font-bold text-slate-900 tracking-tight">System Core Dashboard</h1>
          <p class="text-sm text-slate-500 mt-1 max-w-lg">
            Manage, orchestrate, and deploy digital systems effortlessly.
          </p>
        </div>
        <div class="flex items-center gap-2 text-xs font-mono bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl px-4 py-2 shadow-sm">
          <span class="text-slate-400">Scope</span>
          <span class="w-px h-4 bg-slate-200"></span>
          <span class="text-indigo-600 font-bold">{{ currentPath }}</span>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="group relative bg-white/80 backdrop-blur-sm border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-200/60 transition-all duration-300 text-start overflow-hidden"
        >
          <div class="absolute top-0 end-0 w-24 h-24 rounded-full opacity-[0.07] blur-2xl bg-gradient-to-br" :class="stat.accent"></div>

          <div class="flex items-start justify-between gap-4">
            <div class="space-y-2 min-w-0">
              <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{{ stat.label }}</p>
              <h3 class="text-2xl font-extrabold text-slate-900 tracking-tight">{{ stat.value }}</h3>
              <p
                :class="[
                  'text-[11px] font-medium',
                  stat.positive ? 'text-emerald-600' : 'text-slate-400'
                ]"
              >
                {{ stat.positive ? '▲' : '' }} {{ stat.change }}
              </p>
            </div>
            <div
              class="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110 bg-gradient-to-br"
              :class="stat.accent"
            >
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
                <path stroke-linecap="round" stroke-linejoin="round" :d="stat.icon" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        <div class="p-5 lg:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div class="text-start">
            <h2 class="text-sm font-bold text-slate-900">Recent Network Operations</h2>
            <p class="text-xs text-slate-400 mt-0.5">Log traces and execution metrics for active integrations.</p>
          </div>
          <button class="shrink-0 text-xs text-indigo-600 font-semibold bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-xl hover:bg-indigo-100 transition-colors cursor-pointer">
            View System Logs
          </button>
        </div>

        <div class="p-5 lg:p-6 text-start space-y-3">
          <div
            v-for="i in 3"
            :key="i"
            class="flex items-center gap-4 p-4 rounded-xl bg-slate-50/80 border border-slate-100 hover:border-indigo-100 transition-colors"
          >
            <div
              class="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold text-white bg-gradient-to-br from-indigo-500 to-violet-600"
            >
              {{ i }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-xs font-semibold text-slate-800">Integration sync #{{ 1040 + i }}</p>
              <p class="text-[11px] text-slate-400 font-mono mt-0.5 truncate">
                POST /api/v2/media/batch — 200 OK · {{ 120 + i * 34 }}ms
              </p>
            </div>
            <span class="shrink-0 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100">
              Success
            </span>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
