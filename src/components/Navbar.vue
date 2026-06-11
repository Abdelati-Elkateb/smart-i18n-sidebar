<script setup lang="ts">
defineEmits(['toggle-lang']);
</script>

<template>
  <nav
    class="fixed top-0 start-0 end-0 z-50 h-16 border-b border-white/10 shadow-lg shadow-slate-950/20"
    style="background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 45%, #312e81 100%);"
  >
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-24 start-1/4 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl"></div>
      <div class="absolute -top-12 end-1/4 w-56 h-56 rounded-full bg-violet-500/15 blur-3xl"></div>
    </div>

    <div class="relative h-full px-5 lg:px-6 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3 min-w-0">
        <div
          class="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-lg shadow-indigo-500/40 ring-1 ring-white/20"
          style="background: linear-gradient(135deg, #6366f1, #8b5cf6);"
        >
          P
        </div>
        <div class="min-w-0">
          <p class="text-sm font-bold text-white tracking-tight truncate">Plass Media Console</p>
          <p class="hidden sm:block text-[10px] text-indigo-200/70 font-medium tracking-wide uppercase">
            Enterprise Dashboard
          </p>
        </div>
      </div>

      <div class="hidden md:flex flex-1 max-w-md mx-8">
        <div class="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
          <svg class="w-4 h-4 text-indigo-300/60 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <span class="text-xs text-indigo-200/50 font-medium">Search modules, logs, assets…</span>
          <kbd class="ms-auto hidden lg:inline-flex items-center px-1.5 py-0.5 rounded-md bg-white/10 text-[10px] text-indigo-200/60 font-mono border border-white/10">⌘K</kbd>
        </div>
      </div>

      <div class="flex items-center gap-2 sm:gap-3 shrink-0">
        <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-400/20 backdrop-blur-sm">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          <span class="text-[11px] text-emerald-300 font-semibold tracking-wide">Production</span>
        </div>

        <button
          @click="$emit('toggle-lang')"
          class="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white text-xs font-semibold transition-all duration-200 backdrop-blur-sm active:scale-95 cursor-pointer"
        >
          <svg class="w-4 h-4 text-indigo-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A8.966 8.966 0 013 12c0-1.264.26-2.467.732-3.553" />
          </svg>
          <span class="hidden sm:inline">Switch Language</span>
        </button>

        <div class="hidden sm:block w-px h-7 bg-white/10"></div>

        <button class="flex items-center gap-2.5 ps-1 pe-3 py-1 rounded-xl hover:bg-white/10 transition-colors duration-200 cursor-pointer group">
          <div
            class="w-8 h-8 rounded-xl flex items-center justify-center text-white font-bold text-xs ring-2 ring-white/20 transition-transform group-hover:scale-105"
            style="background: linear-gradient(135deg, #475569, #1e293b);"
          >
            A
          </div>
          <div class="hidden lg:block text-start">
            <p class="text-xs font-semibold text-white leading-tight">A. Elkateb</p>
            <p class="text-[10px] text-indigo-300/70 font-medium leading-none">Developer</p>
          </div>
        </button>
      </div>
    </div>
  </nav>
</template>
