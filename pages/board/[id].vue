<script setup lang="ts">
const route = useRoute()
const store = usePostStore()
const id = computed(() => Number(route.params.id))
const load = () => { store.current = null; store.fetchOne(id.value) }
onMounted(load)
watch(id, load)
useHead(() => ({ title: store.current ? `${store.current.title} | Northwind Studio` : '게시글' }))
</script>

<template>
  <section class="page-head"><div class="container"><h1>게시글</h1></div></section>
  <div class="container section narrow">
    <p v-if="store.loading" class="state" aria-busy="true">불러오는 중…</p>
    <p v-else-if="store.error" class="state state--error" role="alert">{{ store.error }}</p>
    <article v-else-if="store.current" class="post">
      <span class="chip">{{ store.current.category }}</span>
      <h2>{{ store.current.title }}</h2>
      <time>{{ store.current.date }}</time>
      <p v-for="(t, i) in store.current.body" :key="i">{{ t }}</p>
    </article>
    <NuxtLink to="/board" class="btn btn--ghost">← 목록으로</NuxtLink>
  </div>
</template>
