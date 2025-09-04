<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const isDark = ref(false)

function applyTheme(dark) {
  isDark.value = dark
  const root = document.documentElement // <html>
  dark ? root.classList.add('dark') : root.classList.remove('dark')
  localStorage.setItem('theme', dark ? 'dark' : 'light')
}

onMounted(() => {
  const saved = localStorage.getItem('theme')
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved === 'dark')
  } else {
    applyTheme(window.matchMedia('(prefers-color-scheme: dark)').matches)
  }
})

function toggleTheme() {
  applyTheme(!isDark.value)
}
</script>

<template>
  <header  class="sticky top-0 z-50 backdrop-blur bg-white/70 supports-[backdrop-filter]:bg-white/60
         dark:bg-slate-900/60
         shadow-[0_1px_0_0_rgba(15,23,42,.06)] dark:shadow-[0_1px_0_0_rgba(255,255,255,.08)]">
    <nav class="container-pad h-14 flex items-center justify-between gap-6">
      <!-- kiri: brand -->
      <RouterLink to="/" class="flex items-center gap-2">
        <img src="/logo.png" alt="SINTESA" class="h-5 w-auto" />
        <span class="text-slate-900 dark:text-slate-100">SINTESA</span>
      </RouterLink>

      <!-- tengah: menu -->
      <ul class="hidden md:flex items-center gap-6 text-sm">
        <li><RouterLink to="/services"  class="text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white">Services</RouterLink></li>
        <li><RouterLink to="/solutions" class="text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white">Solutions</RouterLink></li>
        <li><RouterLink to="/case-studies" class="text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white">Case Studies</RouterLink></li>
        <li><RouterLink to="/about"     class="text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white">About</RouterLink></li>
        <li><RouterLink to="/contact"   class="text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white">Contact</RouterLink></li>
      </ul>


      <!-- kanan: toggle + CTA -->
      <div class="flex items-center gap-2">
        <button
          @click="toggleTheme"
          class="rounded-xl px-3 py-2 border text-sm dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'">
          <span v-if="!isDark" class="inline-flex items-center gap-1">
            <!-- moon -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4"><path fill="currentColor" d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79"/></svg>
            Dark
          </span>
          <span v-else class="inline-flex items-center gap-1">
            <!-- sun -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4"><path fill="currentColor" d="M6.76 4.84L5.34 3.42 3.92 4.84 5.34 6.26 6.76 4.84m10.48 0l1.41-1.41 1.42 1.41-1.42 1.42-1.41-1.42M12 4V1h-0v3h0m0 19v-3h0v3h0M4 12H1v0h3v0m22 0h-3v0h3 v0M6.76 19.16l-1.42 1.42 1.42 1.41 1.41-1.41-1.41-1.42m10.48 0l1.41 1.42 1.42-1.42-1.42-1.41-1.41 1.41M12 8a4 4 0 1 1 0 8a4 4 0 0 1 0-8z"/></svg>
            Light
          </span>
        </button>

        <RouterLink to="/contact" class="btn-brand ring-focus">Get Quote</RouterLink>
      </div>
    </nav>
  </header>
</template>
