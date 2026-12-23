<template>
  <div class="min-h-screen bg-indigo-50 text-slate-800 print:bg-white">
    <header class="bg-indigo-700 text-white print:hidden">
      <div class="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <router-link to="/" class="leading-tight">
          <span class="block text-xl font-bold tracking-wide">TDEM</span>
          <span class="block text-xs text-indigo-200">Student report cards</span>
        </router-link>
        <nav class="flex gap-2 text-sm font-semibold">
          <router-link to="/" class="px-3 py-2 rounded hover:bg-indigo-600" exact-active-class="bg-indigo-900">New report</router-link>
          <router-link to="/reports" class="px-3 py-2 rounded hover:bg-indigo-600" exact-active-class="bg-indigo-900">All reports</router-link>
        </nav>
      </div>
    </header>
    <main class="px-4 py-8 print:p-0">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
};
</script>
