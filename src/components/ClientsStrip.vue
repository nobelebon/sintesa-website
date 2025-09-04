<script setup>
import { computed } from 'vue'

const props = defineProps({
  items: { type: Array, default: () => [] }, // [{name, logo}]
  speed: { type: Number, default: 30 },      // detik per 1 loop
})

const loopItems = computed(() => [...props.items, ...props.items]) // duplikasi utk loop mulus
</script>

<template>
  <div class="group relative overflow-hidden py-6">
    <div
      class="track flex items-center gap-12 will-change-transform"
      :style="{ animationDuration: `${speed}s` }"
      aria-label="Client logos carousel"
    >
      <img
        v-for="(c, i) in loopItems"
        :key="i + '-' + c.name"
        :src="c.logo"
        :alt="`${c.name} logo`"
        class="client-logo"
        loading="lazy"
        decoding="async"
      />
    </div>
  </div>
</template>

<style scoped>
@keyframes scroll-x {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); } /* karena daftar diduplikasi */
}
.track { animation: scroll-x linear infinite; }
/* pause saat hover */
.group:hover .track { animation-play-state: paused; }
</style>
