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

// 모바일 전체화면 메뉴: 열려 있는 동안 배경 스크롤 막기
watch(open, (v) => { document.body.style.overflow = v ? 'hidden' : '' })
// 데스크톱 폭으로 커지면 자동으로 닫기
let mq: MediaQueryList | null = null
const onMq = (e: MediaQueryListEvent) => { if (e.matches) open.value = false }
onMounted(() => { mq = window.matchMedia('(min-width: 761px)'); mq.addEventListener('change', onMq) })
onBeforeUnmount(() => { mq?.removeEventListener('change', onMq); document.body.style.overflow = '' })
</script>

<template>
  <header class="gnb" :class="{ 'gnb--open': open }" @keydown.esc="open = false">
    <div class="container gnb__inner">
      <NuxtLink to="/" class="logo">Northwind<span>.</span></NuxtLink>
      <button class="gnb__toggle" :aria-expanded="open" aria-controls="gnb-menu" :aria-label="open ? '메뉴 닫기' : '메뉴 열기'" @click="open = !open">
        <span /><span /><span />
      </button>
      <nav id="gnb-menu" class="gnb__nav" :class="{ 'is-open': open }" aria-label="주요 메뉴">
        <NuxtLink
          v-for="(l, i) in links" :key="l.to" :to="l.to" :style="{ '--i': i }"
          :aria-current="isActive(l.to) ? 'page' : undefined" :class="{ active: isActive(l.to) }"
        >
          {{ l.label }}
        </NuxtLink>      </nav>
    </div>
  </header>
</template>
