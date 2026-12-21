<template>
  <section class="max-w-4xl mx-auto p-4 sm:p-6 bg-white rounded-xl shadow">
    <h1 class="text-2xl font-bold mb-5 text-indigo-900">All student reports</h1>

    <p v-if="reports.length === 0" class="py-8 text-center text-slate-600">
      No reports yet. <router-link to="/" class="text-indigo-700 font-semibold underline">Create the first one</router-link>
    </p>

    <template v-else>
      <div class="grid sm:grid-cols-[1fr_auto] gap-3 mb-4">
        <input v-model="search" type="search" aria-label="Search by student or teacher" placeholder="Search by student or teacher" class="p-2 border border-slate-300 rounded" />
        <select v-model="classFilter" aria-label="Filter by class" class="p-2 border border-slate-300 rounded bg-white">
          <option value="">All classes</option>
          <option v-for="name in classes" :key="name">{{ name }}</option>
        </select>
      </div>

      <p v-if="filtered.length === 0" class="py-8 text-center text-slate-600">No reports match your search.</p>

      <ul class="space-y-3">
        <li v-for="report in filtered" :key="`${report.class}/${report.name}`" class="p-4 border border-indigo-100 rounded-lg flex flex-wrap items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="font-bold break-words">{{ report.name }}</p>
            <p class="text-sm text-slate-600">{{ report.class }} · {{ report.teacher }}</p>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-sm">{{ overall(report.subjects).average }}%</span>
            <RatingBadge :value="overall(report.subjects).rating" />
            <router-link
              :to="{ name: 'ReportCard', params: { studentName: report.name }, query: { class: report.class, teacher: report.teacher } }"
              class="text-indigo-700 font-semibold hover:underline"
            >Edit</router-link>
            <button type="button" class="text-red-700 font-semibold hover:underline" @click="deleteReport(report)">Delete</button>
          </div>
        </li>
      </ul>
    </template>
  </section>
</template>

<script>
import RatingBadge from './RatingBadge.vue';
import { CLASSES, loadReports, overall, storeReports } from '../reports';

export default {
  name: 'AllReports',
  components: { RatingBadge },
  data() {
    return { reports: loadReports(), classes: CLASSES, search: '', classFilter: '' };
  },
  computed: {
    filtered() {
      const term = this.search.trim().toLowerCase();
      return this.reports.filter(
        (report) =>
          (!this.classFilter || report.class === this.classFilter) &&
          `${report.name}\n${report.teacher}`.toLowerCase().includes(term)
      );
    },
  },
  methods: {
    overall,
    deleteReport(report) {
      if (!confirm(`Delete the report for ${report.name}?`)) return;
      this.reports = this.reports.filter((other) => other !== report);
      storeReports(this.reports);
    },
  },
};
</script>
