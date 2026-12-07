<script setup lang="ts">
defineProps<{ items: { q: string; a: string }[] }>()
const openIndex = ref<number | null>(0)
const uid = useId()
</script>

<template>
  <div class="acc">
    <div v-for="(it, i) in items" :key="i" class="acc__item" :class="{ open: openIndex === i }">
      <h3>
        <button :id="`${uid}-h-${i}`" :aria-expanded="openIndex === i" :aria-controls="`${uid}-p-${i}`" @click="openIndex = openIndex === i ? null : i">
          {{ it.q }}<span class="acc__icon" aria-hidden="true" />
        </button>
      </h3>
      <div :id="`${uid}-p-${i}`" class="acc__panel" role="region" :aria-labelledby="`${uid}-h-${i}`">
        <p>{{ it.a }}</p>
      </div>
    </div>
  </div>
</template>
