<script setup>
import { useHead } from '@unhead/vue'
import HeroSection from '../components/HeroSection.vue'
import ClientsStrip from '@/components/ClientsStrip.vue'

useHead({
  title: 'SINTESA — IP RAN Rollout & Managed Service',
  meta: [
    { name: 'description', content: 'End-to-end IP RAN rollout: survey, HLD/LLD, IP plan, QoS, sync (PTP/SyncE), integrasi RAN, UAT & acceptance, as-built, dan managed service/NOC.' },
  ],
})
   
const clients = [
  { name: 'Sisindokom',      logo: '/clients/sisindokom.png' },
  { name: 'AdvancedNet',     logo: '/clients/advancednet.png' },
  { name: 'BMKG',            logo: '/clients/bmkg.png' },
  { name: 'XL Axiata',       logo: '/clients/xl-axiata.png' },
  { name: 'Indosat Ooredoo', logo: '/clients/indosat.png' },
]
</script>

<template>
  <HeroSection />

<section class="container-pad py-16 grid lg:grid-cols-2 gap-8 items-start">
  <div class="space-y-3">
    <h2 class="text-2xl font-semibold">Kenapa IP RAN bersama SINTESA</h2>
    <p class="text-slate-600 dark:text-slate-300">
      Kami menangani rollout jaringan IP RAN multi-vendor dari perencanaan sampai operasi...
    </p>
    <ul class="list-disc pl-5 text-slate-600 dark:text-slate-300 space-y-1">
      <li>Pengalaman multi-vendor (Huawei, Ericsson, Nokia, ZTE, Cisco/Juniper)</li>
      <li>Design HLD/LLD, IP plan, routing (OSPF/IS-IS/BGP), MPLS L2/L3 VPN</li>
      <li>QoS end-to-end (traffic class, shaping/policing, queueing, WRED)</li>
      <li>Sinkronisasi: PTP 1588v2 &amp; SyncE; time-error budget &amp; test</li>
      <li>Keamanan: AAA, ACL, Mgmt VRF, IPsec, hardening</li>
    </ul>
    <router-link to="/contact" class="btn-brand ring-focus shadow-soft mt-4">Diskusi Kebutuhan</router-link>
  </div>

  <div class="rounded-2xl bg-white p-6 shadow-soft dark:bg-slate-800 dark:border dark:border-slate-700/60">
    <h3 class="font-semibold mb-3">Ruang Lingkup Cepat</h3>
    <div class="grid sm:grid-cols-2 gap-4 text-sm">
      <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
        <div class="font-semibold">Survey &amp; Data Gathering</div>
        <div class="text-slate-600 dark:text-slate-300 mt-1">Topologi, kapasitas, list site, device matrix.</div>
      </div>
      <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
        <div class="font-semibold">Design</div>
        <div class="text-slate-600 dark:text-slate-300 mt-1">HLD/LLD, IP plan, QoS model, sync, security.</div>
      </div>
      <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
        <div class="font-semibold">Implementasi</div>
        <div class="text-slate-600 dark:text-slate-300 mt-1">Staging, integrasi, cutover &amp; rollback plan.</div>
      </div>
      <div class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
        <div class="font-semibold">Acceptance</div>
        <div class="text-slate-600 dark:text-slate-300 mt-1">LAT/UAT, KPI, as-built &amp; handover NOC.</div>
      </div>
    </div>
  </div>
</section>

    <!-- OUR CLIENTS -->
<section class="container-pad py-16">
  <div class="max-w-3xl mx-auto text-center">
    <h2 class="text-2xl font-semibold">Our Clients</h2>
    <p class="text-slate-600 mt-1">Kepercayaan dari berbagai perusahaan &amp; institusi.</p>
  </div>

  <div class="mt-8">
    <ClientsStrip :items="clients" :speed="28" /> <!-- bisa ubah speed -->
  </div>
</section>

</template>
