<script setup lang="ts">
const contact = ref(false)
const features = [
  { icon: '🎨', title: 'UI/UX 디자인', desc: '사용자 중심의 일관된 디자인 시스템을 설계합니다.' },
  { icon: '⚡', title: '프론트엔드 개발', desc: 'Vue3 · Nuxt · TypeScript 기반의 빠르고 안정적인 개발.' },
  { icon: '♿', title: '웹 접근성', desc: '웹 표준과 접근성을 지키는 마크업을 제공합니다.' },
]
const stats = [
  { value: 120, suffix: '+', label: '완료 프로젝트' },
  { value: 98, suffix: '%', label: '고객 만족도' },
  { value: 8, suffix: '년', label: '운영 경력' },
  { value: 24, suffix: 'h', label: '평균 응답' },
]
const store = usePostStore()

// 통계: 화면에 보이면 숫자 카운트업
const statsEl = ref<HTMLElement | null>(null)
const statsVisible = ref(false)
const counts = ref(stats.map(() => 0))
let observer: IntersectionObserver | null = null
let raf = 0

function countUp(duration = 1600) {
  const start = performance.now()
  const tick = (now: number) => {
    const t = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - t, 3) // easeOutCubic
    counts.value = stats.map((s) => Math.round(s.value * eased))
    if (t < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

onMounted(() => {
  store.fetchList({ q: '', category: '', page: 1, size: 3 })
  if (!statsEl.value) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    statsVisible.value = true
    if (reduce) counts.value = stats.map((s) => s.value)
    else countUp()
    observer?.disconnect()
  }, { threshold: 0.4 })
  observer.observe(statsEl.value)
})
onBeforeUnmount(() => { observer?.disconnect(); cancelAnimationFrame(raf) })
</script>

<template>
  <section class="hero">
    <div class="hero__bg" aria-hidden="true"><span class="blob blob--1" /><span class="blob blob--2" /><span class="blob blob--3" /></div>
    <div class="container hero__inner">
      <div class="hero__copy">
        <p class="eyebrow"><span class="eyebrow__dot" />WEB AGENCY · SINCE 2018</p>
        <h1>보기 좋고, <em>쓰기 편한</em><br />웹을 만듭니다</h1>
        <p class="hero__desc">퍼블리싱부터 Vue 개발까지,<br />디자인이 코드로 정확하게 옮겨지는 경험.</p>
        <div class="hero__cta">
          <button class="btn btn--primary" @click="contact = true">프로젝트 문의 <span aria-hidden="true">→</span></button>
          <NuxtLink to="/services" class="btn btn--ghost-light">서비스 보기</NuxtLink>
        </div>
        <ul class="hero__stack" aria-label="기술 스택">
          <li>Vue 3</li><li>Nuxt</li><li>TypeScript</li><li>Figma</li><li>WAI-ARIA</li>
        </ul>
      </div>

      <div class="hero__visual" aria-hidden="true">
        <div class="mock">
          <div class="mock__bar"><i /><i /><i /><span>northwind.studio</span></div>
          <div class="mock__body">
            <div class="mock__nav"><b /><span /><span /><span /></div>
            <div class="mock__hero"><span /><span /><span class="mock__btn" /></div>
            <div class="mock__cards"><span /><span /><span /></div>
          </div>
        </div>
        <div class="float float--code">
          <pre><code><span class="t">&lt;template&gt;</span>
  <span class="t">&lt;Hero</span> <span class="a">:title</span>=<span class="s">"title"</span> <span class="t">/&gt;</span>
<span class="t">&lt;/template&gt;</span></code></pre>
        </div>
        <div class="float float--score">
          <svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5" /><circle class="ring" cx="18" cy="18" r="15.5" /></svg>
          <div><strong>100</strong><span>Accessibility</span></div>
        </div>
        <div class="float float--palette"><i /><i /><i /><i /></div>
      </div>
    </div>
  </section>

  <section class="container section">
    <h2 class="section__title">What we do</h2>
    <div class="grid3">
      <article v-for="f in features" :key="f.title" class="card">
        <div class="card__icon" aria-hidden="true">{{ f.icon }}</div>
        <h3>{{ f.title }}</h3>
        <p>{{ f.desc }}</p>
      </article>
    </div>
  </section>

  <section ref="statsEl" class="stats" :class="{ 'is-visible': statsVisible }">
    <dl class="container stats__grid">
      <div v-for="(s, i) in stats" :key="s.label" :style="{ transitionDelay: `${i * 100}ms` }">
        <dt>
          <span aria-hidden="true">{{ counts[i] }}{{ s.suffix }}</span>
          <span class="sr-only">{{ s.value }}{{ s.suffix }}</span>
        </dt>
        <dd>{{ s.label }}</dd>
      </div>
    </dl>
  </section>

  <section class="container section">
    <div class="section__row">
      <h2 class="section__title">Latest news</h2>
      <NuxtLink to="/board" class="link">전체 보기 →</NuxtLink>
    </div>
    <ul class="news">
      <li v-for="p in store.items" :key="p.id">
        <NuxtLink :to="`/board/${p.id}`"><span class="chip">{{ p.category }}</span><strong>{{ p.title }}</strong><time>{{ p.date }}</time></NuxtLink>
      </li>
      <li v-if="store.loading" class="muted">불러오는 중…</li>
    </ul>
  </section>

  <ContactModal v-model="contact" />
</template>
