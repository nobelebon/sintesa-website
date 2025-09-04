<script setup>
import { useHead } from '@unhead/vue'

useHead({
  title: 'Case Studies — Implementasi IP RAN',
  meta: [
    {
      name: 'description',
      content:
        'Contoh keberhasilan implementasi IP RAN: modernisasi, ekspansi site, optimasi QoS & sinkronisasi, serta peningkatan KPI jaringan.',
    },
  ],
})
</script>

<template>
  <section class="container-pad py-12 space-y-8">
    <h1 class="text-3xl font-semibold">Case Studies</h1>

    <!-- Studi 1 -->
    <article class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
                    dark:bg-slate-800 dark:ring-slate-700/60">
      <header class="flex items-start justify-between gap-4">
        <div>
          <h2 class="text-xl font-semibold">Modernisasi IP RAN 4G/5G — Operator A</h2>
          <p class="text-slate-600 dark:text-slate-300">
            Migrasi core routing ke desain multi-area dengan QoS &amp; PTP yang terukur.
          </p>
        </div>
        <span class="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700">6 bulan</span>
      </header>

      <div class="grid lg:grid-cols-3 gap-6 mt-6">
        <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Lingkup</h3>
          <ul class="list-disc pl-5 text-slate-600 dark:text-slate-300">
            <li>HLD/LLD, IP plan, template multi-vendor</li>
            <li>OSPF/IS-IS, BGP edge, MPLS L3VPN</li>
            <li>QoS voice/data/video, PTP G.8275.x</li>
          </ul>
        </div>
        <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Aktivitas</h3>
          <ul class="list-disc pl-5 text-slate-600 dark:text-slate-300">
            <li>Staging &amp; integrasi per-cluster</li>
            <li>Cutover bertahap + rollback plan</li>
            <li>LAT/UAT &amp; acceptance KPI</li>
          </ul>
        </div>
        <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Hasil</h3>
          <ul class="list-disc pl-5 text-slate-600 dark:text-slate-300">
            <li>↓ packet loss &lt; 0.1%, ↑ throughput 18%</li>
            <li>PTP lock &gt; 99.95% site</li>
            <li>Mean cutover time ↓ 35%</li>
          </ul>
        </div>
      </div>
    </article>

    <!-- Studi 2 -->
    <article class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
                    dark:bg-slate-800 dark:ring-slate-700/60">
      <header class="flex items-start justify-between gap-4">
        <div>
          <h2 class="text-xl font-semibold">Ekspansi Backhaul RAN — Operator B</h2>
          <p class="text-slate-600 dark:text-slate-300">
            Penambahan 1.200+ site dengan model templat &amp; automasi konfigurasi.
          </p>
        </div>
        <span class="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700">9 bulan</span>
      </header>

      <div class="grid lg:grid-cols-3 gap-6 mt-6">
        <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Lingkup</h3>
          <ul class="list-disc pl-5 text-slate-600 dark:text-slate-300">
            <li>Addressing, VRF OAM &amp; enterprise</li>
            <li>MPLS L2/L3 VPN, policy BGP</li>
            <li>QoS multi-class, WRED/ECN</li>
          </ul>
        </div>
        <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Aktivitas</h3>
          <ul class="list-disc pl-5 text-slate-600 dark:text-slate-300">
            <li>Generate config dari IP plan</li>
            <li>Pre-check/post-check otomatis</li>
            <li>Integrasi monitoring &amp; telemetry</li>
          </ul>
        </div>
        <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Hasil</h3>
          <ul class="list-disc pl-5 text-slate-600 dark:text-slate-300">
            <li>Lead time aktivasi site ↓ 40%</li>
            <li>Human error konfigurasi ↓ signifikan</li>
            <li>Uptime (SLA) ≥ 99.95%</li>
          </ul>
        </div>
      </div>
    </article>

    <div>
      <router-link to="/contact" class="btn-brand ring-focus shadow-soft">
        Minta Studi/Konsep Teknis
      </router-link>
    </div>
  </section>
</template>
