<template>
  <article class="max-w-4xl mx-auto p-4 sm:p-6 bg-white rounded-xl shadow print:shadow-none">
    <h1 class="text-2xl sm:text-3xl font-bold text-center text-indigo-900 break-words">Report Card for {{ studentName }}</h1>
    <p class="mt-1 mb-5 text-center">
      Class: <strong>{{ studentClass }}</strong> | Teacher: <strong>{{ teacherName }}</strong>
    </p>

    <table class="w-full border-collapse mb-5 text-xs sm:text-base">
      <thead>
        <tr class="bg-indigo-100 text-indigo-900">
          <th class="border border-indigo-200 px-1 py-2 sm:p-2 text-left">Subject</th>
          <th class="border border-indigo-200 px-1 py-2 sm:p-2">Test <span class="block sm:inline font-normal">/ {{ maxTest }}</span></th>
          <th class="border border-indigo-200 px-1 py-2 sm:p-2">Exam <span class="block sm:inline font-normal">/ {{ maxExam }}</span></th>
          <th class="border border-indigo-200 px-1 py-2 sm:p-2">Total</th>
          <th class="border border-indigo-200 px-1 py-2 sm:p-2">Rating</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="subject in subjects" :key="subject.name">
          <th scope="row" class="border border-indigo-200 px-1 py-2 sm:p-2 text-left font-medium">{{ subject.name }}</th>
          <td v-for="field in ['test', 'exam']" :key="field" class="border border-indigo-200 p-1 sm:p-2">
            <input
              type="text"
              inputmode="numeric"
              :value="subject[field]"
              :aria-label="`${subject.name} ${field} score`"
              :aria-invalid="isTooHigh(subject, field)"
              class="w-full p-1 border rounded text-center print:border-0"
              :class="isTooHigh(subject, field) ? 'border-red-600 bg-red-50 text-red-700' : 'border-slate-300'"
              @input="setScore($event, subject, field)"
            />
          </td>
          <td class="border border-indigo-200 px-1 py-2 sm:p-2 text-center font-semibold">{{ subjectTotal(subject) }}</td>
          <td class="border border-indigo-200 px-1 py-2 sm:p-2 text-center"><RatingBadge :value="rating(subjectTotal(subject))" /></td>
        </tr>
      </tbody>
    </table>

    <dl class="grid grid-cols-3 gap-2 sm:gap-4 mb-5 text-center">
      <div class="p-3 rounded-lg bg-indigo-50"><dt class="text-sm text-slate-600">Overall total</dt><dd class="text-lg sm:text-xl font-bold">{{ summary.total }} / {{ summary.max }}</dd></div>
      <div class="p-3 rounded-lg bg-indigo-50"><dt class="text-sm text-slate-600">Average</dt><dd class="text-lg sm:text-xl font-bold">{{ summary.average }}%</dd></div>
      <div class="p-3 rounded-lg bg-indigo-50"><dt class="text-sm text-slate-600">Overall rating</dt><dd><RatingBadge :value="summary.rating" /></dd></div>
    </dl>

    <div class="flex flex-wrap items-center justify-between gap-3 print:hidden">
      <p role="status" class="text-sm font-semibold" :class="valid ? 'text-green-700' : 'text-red-700'">{{ message }}</p>
      <button
        type="button"
        :disabled="!valid"
        class="bg-indigo-700 text-white font-semibold px-4 py-2 rounded hover:bg-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed"
        @click="print"
      >
        Print / Save as PDF
      </button>
    </div>
  </article>
</template>

<script>
import RatingBadge from './RatingBadge.vue';
import { MAX_EXAM, MAX_TEST, loadReports, newSubjects, overall, rating, storeReports, subjectTotal } from '../reports';

export default {
  name: 'ReportCard',
  components: { RatingBadge },
  props: { studentName: { type: String, required: true } },
  data() {
    return {
      subjects: newSubjects(),
      studentClass: this.$route.query.class || 'N/A',
      teacherName: this.$route.query.teacher || 'N/A',
      maxTest: MAX_TEST,
      maxExam: MAX_EXAM,
      saved: false,
    };
  },
  computed: {
    summary() {
      return overall(this.subjects);
    },
    valid() {
      return !this.subjects.some((subject) => this.isTooHigh(subject, 'test') || this.isTooHigh(subject, 'exam'));
    },
    message() {
      if (!this.valid) return `Not saved: tests go up to ${MAX_TEST} and exams up to ${MAX_EXAM}.`;
      return this.saved ? 'All changes saved' : 'Changes save automatically';
    },
  },
  created() {
    const existing = loadReports().find(this.isThisReport);
    if (existing) {
      this.teacherName = existing.teacher;
      this.subjects = existing.subjects;
    }
  },
  methods: {
    rating,
    subjectTotal,
    isThisReport(report) {
      return report.name === this.studentName && report.class === this.studentClass;
    },
    isTooHigh(subject, field) {
      return subject[field] > (field === 'test' ? MAX_TEST : MAX_EXAM);
    },
    setScore(event, subject, field) {
      const digits = event.target.value.replace(/\D/g, '').slice(0, 2);
      event.target.value = digits;
      subject[field] = Number(digits);
      if (this.valid) this.save();
    },
    save() {
      const report = { name: this.studentName, class: this.studentClass, teacher: this.teacherName, subjects: this.subjects };
      const reports = loadReports();
      const index = reports.findIndex(this.isThisReport);
      if (index === -1) reports.push(report);
      else reports[index] = report;
      storeReports(reports);
      this.saved = true;
    },
    print() {
      window.print();
    },
  },
};
</script>
