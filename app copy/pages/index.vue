<script setup lang="ts">
const contact = ref(false)
const features = [
  { icon: '🎨', title: 'UI/UX 디자인', desc: '사용자 중심의 일관된 디자인 시스템을 설계합니다.' },
  { icon: '⚡', title: '프론트엔드 개발', desc: 'Vue3 · Nuxt · TypeScript 기반의 빠르고 안정적인 개발.' },
  { icon: '♿', title: '웹 접근성', desc: '웹 표준과 접근성을 지키는 마크업을 제공합니다.' },
]
const stats = [['120+', '완료 프로젝트'], ['98%', '고객 만족도'], ['8년', '운영 경력'], ['24h', '평균 응답']]
const store = usePostStore()
onMounted(() => store.fetchList({ q: '', category: '', page: 1, size: 3 }))
</script>

<template>
  <section class="hero">
    <div class="container hero__inner">
      <p class="eyebrow">WEB AGENCY</p>
      <h1>보기 좋고, 쓰기 편한<br />웹을 만듭니다</h1>
      <p class="hero__desc">퍼블리싱부터 Vue 개발까지, 디자인이 코드로 정확하게 옮겨지는 경험.</p>
      <div class="hero__cta">
        <button class="btn btn--primary" @click="contact = true">프로젝트 문의</button>
        <NuxtLink to="/services" class="btn btn--ghost-light">서비스 보기</NuxtLink>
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

  <section class="stats">
    <dl class="container stats__grid">
      <div v-for="[n, l] in stats" :key="l"><dt>{{ n }}</dt><dd>{{ l }}</dd></div>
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
