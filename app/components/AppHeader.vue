<script setup lang="ts">
const route = useRoute()
const open = ref(false)
const links = [
  { to: '/', label: '홈' },
  { to: '/services', label: '서비스' },
  { to: '/board', label: '게시판' },
  { to: '/support', label: '고객지원' },
]
watch(() => route.fullPath, () => (open.value = false))
const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))
</script>

<template>
  <header class="gnb" @keydown.esc="open = false">
    <div class="container gnb__inner">
      <NuxtLink to="/" class="logo">Northwind<span>.</span></NuxtLink>
      <button class="gnb__toggle" :aria-expanded="open" aria-controls="gnb-menu" aria-label="메뉴 열기" @click="open = !open">
        <span /><span /><span />
      </button>
      <nav id="gnb-menu" class="gnb__nav" :class="{ 'is-open': open }" aria-label="주요 메뉴">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" :aria-current="isActive(l.to) ? 'page' : undefined" :class="{ active: isActive(l.to) }">
          {{ l.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
