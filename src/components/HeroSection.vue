<template>
  <section class="text-white bg-gradient-to-b from-brand-800 to-brand-600 dark:from-slate-950 dark:to-brand-900">
    <div class="container-pad py-20 lg:py-28 grid lg:grid-cols-2 gap-10 items-center">
      <div>
        <h1 class="text-4xl md:text-5xl font-semibold">
          Expert Radio Access Network Services for 4G/5G
        </h1>
        <p class="mt-4 text-white/90 max-w-prose">
          Perencanaan, deployment, dan optimasi jaringan RAN dengan SLA ketat dan KPI terukur.
        </p>
        <div class="mt-8 flex gap-4">
          <router-link to="/contact" class="btn-brand ring-focus shadow-soft">Konsultasi Gratis</router-link>
          <router-link to="/case-studies" class="btn-ghost ring-focus">Lihat Hasil</router-link>
        </div>
      </div>

      <div class="rounded-2xl p-6 bg-white/10 ring-1 ring-white/15 dark:bg-white/5 dark:ring-white/10">
        <ul class="grid sm:grid-cols-2 gap-4 text-sm">
          <li class="bg-white/10 rounded-2xl p-4 dark:bg-white/5">
            <div class="text-3xl font-bold">1,200+</div><div>Sites Deployed</div>
          </li>
          <li class="bg-white/10 rounded-2xl p-4 dark:bg-white/5">
            <div class="text-3xl font-bold">&gt;20%</div><div>Avg. KPI Uplift</div>
          </li>
          <li class="bg-white/10 rounded-2xl p-4 dark:bg-white/5">
            <div class="text-3xl font-bold">99.95%</div><div>Uptime (SLA)</div>
          </li>
          <li class="bg-white/10 rounded-2xl p-4 dark:bg-white/5">
            <div class="text-3xl font-bold">24/7</div><div>NOC Support</div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
