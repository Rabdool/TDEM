const STORAGE_KEY = 'allReports';

export const CLASSES = ['Pre-Nursery', 'Nursery 1', 'Nursery 2'];
export const MAX_TEST = 40;
export const MAX_EXAM = 60;

export function newSubjects() {
  return ['Maths', 'English', 'Handwriting', 'Coloring'].map((name) => ({ name, test: 0, exam: 0 }));
}

export function loadReports() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function storeReports(reports) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
}

export function subjectTotal(subject) {
  return subject.test + subject.exam;
}

export function overall(subjects) {
  const total = subjects.reduce((sum, subject) => sum + subjectTotal(subject), 0);
  const average = total / subjects.length;
  return { total, max: subjects.length * 100, average: Number(average.toFixed(2)), rating: rating(average) };
}

export function rating(score) {
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 60) return 'C';
  if (score >= 50) return 'D';
  return 'E';
}
