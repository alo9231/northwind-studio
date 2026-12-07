<script setup lang="ts">
const props = defineProps<{ page: number; total: number; size: number }>()
const emit = defineEmits<{ change: [page: number] }>()
const last = computed(() => Math.max(1, Math.ceil(props.total / props.size)))
const pages = computed(() => Array.from({ length: last.value }, (_, i) => i + 1))
</script>

<template>
  <nav class="pager" aria-label="페이지 이동">
    <button :disabled="page <= 1" aria-label="이전 페이지" @click="emit('change', page - 1)">‹</button>
    <button v-for="p in pages" :key="p" :class="{ active: p === page }" :aria-current="p === page ? 'page' : undefined" @click="emit('change', p)">{{ p }}</button>
    <button :disabled="page >= last" aria-label="다음 페이지" @click="emit('change', page + 1)">›</button>
  </nav>
</template>
