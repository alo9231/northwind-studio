<script setup lang="ts">
import { CATEGORIES, type Category } from '~/types/post'

useHead({ title: '게시판 | Northwind Studio' })
const SIZE = 5
const route = useRoute()
const router = useRouter()
const store = usePostStore()

const query = computed(() => ({
  q: String(route.query.q ?? ''),
  category: (CATEGORIES.includes(route.query.category as Category) ? route.query.category : '') as Category | '',
  page: Math.max(1, Number(route.query.page) || 1),
  size: SIZE,
}))
const keyword = ref(query.value.q)

const go = (patch: Record<string, string | number>) => {
  const next = { ...route.query, ...patch }
  for (const k of Object.keys(next)) if (next[k] === '' || next[k] === 1 || next[k] === '1') delete next[k]
  router.push({ query: next })
}
const search = () => go({ q: keyword.value.trim(), page: 1 })

watch(query, (q) => { keyword.value = q.q; store.fetchList(q) })
onMounted(() => store.fetchList(query.value))
</script>

<template>
  <section class="page-head"><div class="container"><h1>게시판</h1><p>공지, 뉴스, 이벤트 소식을 확인하세요.</p></div></section>
  <div class="container section">
    <div class="board-bar">
      <div class="chips" role="group" aria-label="카테고리">
        <button :class="{ active: !query.category }" @click="go({ category: '', page: 1 })">전체</button>
        <button v-for="c in CATEGORIES" :key="c" :class="{ active: query.category === c }" @click="go({ category: c, page: 1 })">{{ c }}</button>
      </div>
      <form class="search" role="search" @submit.prevent="search">
        <label class="sr-only" for="q">검색어</label>
        <input id="q" v-model="keyword" placeholder="제목 검색" />
        <button class="btn btn--primary">검색</button>
      </form>
    </div>

    <p v-if="store.error" class="state state--error" role="alert">{{ store.error }}</p>
    <ul v-else-if="store.loading" class="skeleton" aria-busy="true" aria-label="불러오는 중"><li v-for="n in SIZE" :key="n" /></ul>
    <p v-else-if="!store.items.length" class="state">검색 결과가 없습니다.</p>
    <ul v-else class="list">
      <li v-for="p in store.items" :key="p.id">
        <NuxtLink :to="`/board/${p.id}`"><span class="chip">{{ p.category }}</span><strong>{{ p.title }}</strong><time>{{ p.date }}</time></NuxtLink>
      </li>
    </ul>

    <AppPagination v-if="store.total > SIZE" :page="query.page" :total="store.total" :size="SIZE" @change="go({ page: $event })" />
  </div>
</template>
