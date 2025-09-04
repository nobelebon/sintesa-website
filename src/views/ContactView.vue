<script setup>
import { ref } from 'vue'
import { useHead } from '@unhead/vue'

useHead({
  title: 'Contact — SINTESA',
  meta: [
    {
      name: 'description',
      content:
        'Kontak SINTESA untuk konsultasi IP RAN: email, telepon, alamat, dan form pertanyaan.',
    },
  ],
})

const form = ref({
  name: '',
  email: '',
  company: '',
  message: '',
})

function submit() {
  // Kirim via mailto (simple, tanpa backend)
  const subject = encodeURIComponent(`Inquiry from ${form.value.name} — SINTESA`)
  const body = encodeURIComponent(
    `Name   : ${form.value.name}\nEmail  : ${form.value.email}\nCompany: ${form.value.company}\n\nMessage:\n${form.value.message}`
  )
  window.location.href = `mailto:sales@sintesa.example?subject=${subject}&body=${body}`
}
</script>

<template>
  <section class="container-pad py-12 space-y-8">
    <h1 class="text-3xl font-semibold">Contact</h1>

    <div class="grid lg:grid-cols-2 gap-8">
      <!-- Info kontak -->
      <div
        class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
               dark:bg-slate-800 dark:ring-slate-700/60"
      >
        <h2 class="font-semibold">Hubungi Kami</h2>
        <ul class="mt-3 space-y-2 text-slate-600 dark:text-slate-300">
          <li><strong>Email:</strong> sales@sintesa.example</li>
          <li><strong>Telepon:</strong> +62-21-1234-5678</li>
          <li><strong>Alamat:</strong> Jakarta, Indonesia</li>
          <li><strong>Jam kerja:</strong> Senin–Jumat, 09.00–18.00 WIB</li>
        </ul>

        <div
          class="mt-6 rounded-xl bg-slate-50 p-4 text-slate-600 dark:bg-slate-800/60 dark:text-slate-300"
        >
          <p class="text-sm">
            Untuk proposal/quotation, sertakan ringkasan kebutuhan (jumlah site, target timeline,
            teknologi yang dipakai, dan kendala utama).
          </p>
        </div>
      </div>

      <!-- Form -->
      <div
        class="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200/60
               dark:bg-slate-800 dark:ring-slate-700/60"
      >
        <h2 class="font-semibold">Kirim Pesan</h2>

        <form class="mt-4 space-y-4" @submit.prevent="submit">
          <div>
            <label class="block text-sm font-medium mb-1">Nama</label>
            <input
              v-model="form.name"
              type="text"
              required
              class="w-full rounded-lg border border-slate-300 px-3 py-2
                     focus:outline-none focus:ring-2 focus:ring-brand-400
                     dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Email</label>
            <input
              v-model="form.email"
              type="email"
              required
              class="w-full rounded-lg border border-slate-300 px-3 py-2
                     focus:outline-none focus:ring-2 focus:ring-brand-400
                     dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Perusahaan</label>
            <input
              v-model="form.company"
              type="text"
              class="w-full rounded-lg border border-slate-300 px-3 py-2
                     focus:outline-none focus:ring-2 focus:ring-brand-400
                     dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Pesan</label>
            <textarea
              v-model="form.message"
              rows="5"
              required
              class="w-full rounded-lg border border-slate-300 px-3 py-2
                     focus:outline-none focus:ring-2 focus:ring-brand-400
                     dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100"
            ></textarea>
          </div>

          <button type="submit" class="btn-brand ring-focus shadow-soft">Kirim via Email</button>
        </form>
      </div>
    </div>
  </section>
</template>
