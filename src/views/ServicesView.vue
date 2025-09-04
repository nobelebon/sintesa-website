<script setup>
import { useHead } from '@unhead/vue'

useHead({
  title: 'Services — IP RAN Rollout',
  meta: [
    {
      name: 'description',
      content:
        'Layanan IP RAN end-to-end: survey, HLD/LLD, IP addressing, routing, MPLS VPN, QoS, PTP/SyncE, security, implementasi, UAT, as-built, managed service.',
    },
  ],
})
</script>

<template>
  <section class="container-pad py-12 space-y-8">
    <h1 class="text-3xl font-semibold">Services</h1>

    <!-- Panel besar: putih di light, abu gelap di dark -->
    <div class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
                dark:bg-slate-800 dark:ring-slate-700/60">
      <h2 class="font-semibold mb-4">Ruang Lingkup</h2>

      <!-- Grid kartu kecil -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Survey &amp; Data Collection</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            Audit jaringan, inventory, kapasitas link, daftar site, perangkat, existing config &amp; feature readiness.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">HLD / LLD</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            High-level &amp; low-level design: topologi (ring/mesh), IP plan (loopback, infra, OAM), VRF, VLAN, sub-interface.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Routing &amp; MPLS</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            OSPF/IS-IS, BGP, ECMP, fast-reroute; MPLS L2/L3 VPN untuk RAN backhaul &amp; OAM.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">QoS End-to-End</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            Class-map, marking, shaping/policing, queueing &amp; scheduling, WRED, verifikasi DSCP.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Synchronization</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            PTP 1588v2 (G.8275.x), SyncE, GM/BC/TC placement, TE budget, packet delay variation test.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Security &amp; Mgmt</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            AAA/RADIUS/TACACS, ACL, Mgmt VRF, SSHv2, SNMPv3, syslog, NTP, hardening, IPsec bila diperlukan.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Staging &amp; Implementation</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            Template config, staging lab, integrasi perangkat, cutover window &amp; rollback plan.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">LAT / UAT &amp; Acceptance</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            Ping/trace, throughput, latency/jitter, sync lock, KPI akses/handover; berita acara &amp; acceptance.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">As-Built &amp; Managed Service</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            Dokumen as-built, per-site config, topology map; operasi 24/7 NOC, incident &amp; performance review.
          </p>
        </article>
      </div>
    </div>

    <div>
      <router-link to="/contact" class="btn-brand ring-focus shadow-soft">
        Minta Proposal
      </router-link>
    </div>
  </section>
</template>
