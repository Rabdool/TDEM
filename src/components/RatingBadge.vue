<template>
  <span class="inline-block min-w-[2rem] px-2 py-1 rounded text-center text-sm font-bold" :class="colour">{{ value }}</span>
</template>

<script>
const COLOURS = {
  A: 'bg-green-100 text-green-800',
  B: 'bg-sky-100 text-sky-800',
  C: 'bg-amber-100 text-amber-800',
  D: 'bg-orange-100 text-orange-800',
  E: 'bg-red-100 text-red-800',
};

export default {
  name: 'RatingBadge',
  props: { value: { type: String, required: true } },
  computed: {
    colour() {
      return COLOURS[this.value];
    },
  },
};
</script>
