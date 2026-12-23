<template>
  <section class="max-w-md mx-auto p-6 bg-white rounded-xl shadow">
    <h1 class="text-2xl font-bold mb-5 text-indigo-900">New report card</h1>
    <form @submit.prevent="generateReport">
      <label for="class" class="block mb-1 font-semibold">Class</label>
      <select id="class" v-model="studentClass" class="w-full mb-4 p-2 border border-slate-300 rounded bg-white">
        <option disabled value="">Choose a class</option>
        <option v-for="name in classes" :key="name">{{ name }}</option>
      </select>

      <label for="teacher" class="block mb-1 font-semibold">Teacher name</label>
      <input id="teacher" v-model.trim="teacherName" class="w-full mb-4 p-2 border border-slate-300 rounded" />

      <label for="student" class="block mb-1 font-semibold">Student name</label>
      <input id="student" v-model.trim="studentName" class="w-full mb-5 p-2 border border-slate-300 rounded" />

      <button type="submit" class="w-full bg-indigo-700 text-white font-semibold py-2 rounded hover:bg-indigo-800">Create report</button>

      <p v-if="error" role="alert" class="mt-4 text-red-700 font-semibold text-center">{{ error }}</p>
    </form>
  </section>
</template>

<script>
import { CLASSES, loadReports, newSubjects, storeReports } from '../reports';

export default {
  name: 'StudentForm',
  data() {
    return { classes: CLASSES, studentClass: '', teacherName: '', studentName: '', error: '' };
  },
  methods: {
    generateReport() {
      this.error = '';
      if (!this.studentClass || !this.teacherName || !this.studentName) {
        this.error = 'Please fill in all fields.';
        return;
      }

      const reports = loadReports();
      const duplicate = reports.some(
        (report) => report.name.toLowerCase() === this.studentName.toLowerCase() && report.class === this.studentClass
      );
      if (duplicate) {
        this.error = 'A report for this student in this class already exists.';
        return;
      }

      reports.push({ name: this.studentName, class: this.studentClass, teacher: this.teacherName, subjects: newSubjects() });
      storeReports(reports);
      this.$router.push({
        name: 'ReportCard',
        params: { studentName: this.studentName },
        query: { class: this.studentClass, teacher: this.teacherName },
      });
    },
  },
};
</script>
