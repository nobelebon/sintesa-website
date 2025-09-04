<script setup>
import { useHead } from '@unhead/vue'

useHead({
  title: 'About — SINTESA',
  meta: [
    {
      name: 'description',
      content:
        'Tentang SINTESA: partner IP RAN 4G/5G untuk perencanaan, rollout, QoS, sinkronisasi, security, dan managed service.',
    },
  ],
})
</script>

<template>
  <section class="container-pad py-12 space-y-8">
    <h1 class="text-3xl font-semibold">About</h1>

    <!-- Profil singkat -->
    <div
      class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
             dark:bg-slate-800 dark:ring-slate-700/60"
    >
      <p class="text-slate-600 dark:text-slate-300">
        SINTESA adalah penyedia layanan IP Radio Access Network (RAN) yang membantu operator
        dan enterprise melakukan perencanaan, implementasi, dan pengelolaan jaringan transport
        4G/5G secara end-to-end. Kami berfokus pada arsitektur yang robust, performa yang terukur,
        dan otomasi operasional.
      </p>
    </div>

    <!-- Nilai & keunggulan -->
    <div class="grid md:grid-cols-3 gap-6">
      <div
        class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
               dark:bg-slate-800 dark:ring-slate-700/60"
      >
        <h3 class="font-semibold">Misi</h3>
        <p class="text-slate-600 dark:text-slate-300 mt-2">
          Mempercepat ekspansi & modernisasi RAN dengan desain efisien, aman, dan mudah dioperasikan.
        </p>
      </div>
      <div
        class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
               dark:bg-slate-800 dark:ring-slate-700/60"
      >
        <h3 class="font-semibold">Keahlian</h3>
        <p class="text-slate-600 dark:text-slate-300 mt-2">
          Routing OSPF/IS-IS/BGP, MPLS L2/L3 VPN, QoS end-to-end, PTP/SyncE, security & observability.
        </p>
      </div>
      <div
        class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
               dark:bg-slate-800 dark:ring-slate-700/60"
      >
        <h3 class="font-semibold">Multi-Vendor</h3>
        <p class="text-slate-600 dark:text-slate-300 mt-2">
          Terbiasa dengan perangkat Huawei, Ericsson, Nokia, ZTE, Cisco/Juniper, dan ekosistem tooling.
        </p>
      </div>
    </div>

    <!-- Cara kerja -->
    <div
      class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
             dark:bg-slate-800 dark:ring-slate-700/60"
    >
      <h2 class="font-semibold">Pendekatan Kami</h2>
      <ul class="list-disc pl-5 text-slate-600 dark:text-slate-300 mt-2 space-y-1">
        <li>Design data-driven (HLD/LLD, IP plan, QoS & sync budget yang terukur).</li>
        <li>Template multi-vendor & pre/post-check otomatis untuk rollout cepat.</li>
        <li>Observability: telemetry/KPI, alarm, dan dashboard SLA bagi NOC.</li>
        <li>Dokumentasi rapi: as-built, topology map, dan SOP operasional.</li>
      </ul>
    </div>

    <div>
      <router-link to="/contact" class="btn-brand ring-focus shadow-soft">Hubungi Kami</router-link>
    </div>
  </section>
</template>
