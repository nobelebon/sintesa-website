<template>
  <footer class="bg-white dark:bg-slate-900">
    <!-- hairline pengganti border tebal -->
    <div
      class="h-px bg-gradient-to-r from-transparent via-slate-200/90 to-transparent
             dark:via-slate-700/60"
    ></div>

    <div class="container-pad py-12">
      <!-- konten utama footer -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm text-slate-600 dark:text-slate-300">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-2 mb-3">
            <img src="/logo.png" class="h-7" alt="SINTESA" />
            <strong class="text-slate-900 dark:text-slate-100">SINTESA</strong>
          </div>
          <p>
            Partner perencanaan, deployment, dan optimasi 4G/5G RAN.
          </p>
        </div>

        <!-- Services -->
        <div>
          <h4 class="font-semibold mb-3 text-slate-900 dark:text-slate-100">Services</h4>
          <ul class="space-y-2">
            <li>IP RAN Planning &amp; Design</li>
            <li>Rollout &amp; Integration</li>
            <li>Drive Test &amp; KPI Optimization</li>
            <li>Managed Service &amp; NOC</li>
          </ul>
        </div>

        <!-- Company -->
        <div>
          <h4 class="font-semibold mb-3 text-slate-900 dark:text-slate-100">Company</h4>
          <ul class="space-y-2">
            <li><router-link to="/about" class="hover:underline">About</router-link></li>
            <li><router-link to="/case-studies" class="hover:underline">Case Studies</router-link></li>
            <li>Careers (coming soon)</li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="font-semibold mb-3 text-slate-900 dark:text-slate-100">Contact</h4>
          <ul class="space-y-2">
            <li><a href="mailto:sales@sintesa.example" class="hover:underline">sales@sintesa.example</a></li>
            <li>+62-21-1234-5678</li>
            <li>Jakarta, Indonesia</li>
          </ul>
          <router-link to="/contact" class="btn-brand ring-focus inline-flex mt-3 shadow-soft">
            Get Quote
          </router-link>
        </div>
      </div>

      <!-- hairline halus sebelum copyright -->
      <div
        class="mt-8 h-px bg-gradient-to-r from-transparent via-slate-200/70 to-transparent
               dark:via-slate-700/50"
      ></div>

      <div class="text-center text-xs text-slate-500 dark:text-slate-400 py-6">
        © {{ new Date().getFullYear() }} SINTESA. All rights reserved.
      </div>
    </div>
  </footer>
</template>
