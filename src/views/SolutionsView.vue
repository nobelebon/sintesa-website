<script setup>
import { useHead } from '@unhead/vue'

useHead({
  title: 'Solutions — IP RAN Architecture & Design',
  meta: [
    {
      name: 'description',
      content:
        'Solusi arsitektur IP RAN: routing OSPF/IS-IS/BGP, MPLS L2/L3 VPN, QoS end-to-end, PTP/SyncE, security & management, serta automasi & observability.',
    },
  ],
})
</script>

<template>
  <section class="container-pad py-12 space-y-8">
    <h1 class="text-3xl font-semibold">Solutions</h1>

    <!-- panel utama -->
    <div class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
                dark:bg-slate-800 dark:ring-slate-700/60">
      <h2 class="font-semibold mb-4">Arsitektur & Desain IP RAN</h2>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Topologi Transport</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            Ring/mesh hibrid, node agg/distribution/access, perencanaan kapasitas
            &amp; resiliency (FRR/ECMP).
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">IP Addressing Strategy</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            Skema loopback/infra/OAM, summarization, RFC1918 vs publik, plan IPv6,
            dan alokasi subnet per domain.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Routing Design</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            OSPF/IS-IS multi-area, BGP edge/rr/peering policy; desain convergence,
            path control, dan SOO/LP/COMM.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">MPLS L2/L3 VPN</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            L2VPN (VPWS/VPLS) untuk backhaul; L3VPN untuk OAM/enterprise; rencana
            migrasi SR/TE bila dibutuhkan.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">QoS End-to-End</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            Class-map, marking/remarking, shaping/policing, queueing &amp; scheduling,
            WRED/ECN; model trafik RAN 4G/5G.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Synchronization</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            PTP 1588v2 (G.8275.x), SyncE; desain GM/BC/TC, time-error budget,
            pengujian PDV &amp; monitoring lock status.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Security &amp; Management</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            AAA/RADIUS/TACACS, ACL, Mgmt VRF, SSHv2, SNMPv3/syslog/NTP; opsi IPsec
            untuk media publik; hardening baseline.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Automation &amp; Template</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            Golden template multi-vendor, pre-check/post-check otomatis, generate
            config dari IP plan; integrasi CI/CD.
          </p>
        </article>

        <article class="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 class="font-semibold">Observability</h3>
          <p class="text-slate-600 dark:text-slate-300 mt-2">
            Telemetry/NetFlow, KPI RAN backhaul, alerting fault performance, dan
            dashboard SLA untuk NOC/ops.
          </p>
        </article>
      </div>
    </div>

    <div>
      <router-link to="/contact" class="btn-brand ring-focus shadow-soft">
        Diskusi Solusi
      </router-link>
    </div>
  </section>
</template>
