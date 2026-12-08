<script setup lang="ts">
useHead({ title: '서비스 | Northwind Studio' })
const tab = ref('web')
const tabs = [{ id: 'web', label: '웹 개발' }, { id: 'design', label: '디자인' }, { id: 'pub', label: '퍼블리싱' }]
const content: Record<string, { title: string; list: string[] }> = {
  web: { title: 'Vue3 / Nuxt 기반 웹 개발', list: ['Composition API + TypeScript', 'Pinia 상태관리 · REST 연동', 'SSR/SSG 구성과 SEO 최적화'] },
  design: { title: '브랜드에 맞는 UI 디자인', list: ['디자인 시스템 · 컴포넌트 설계', '반응형 레이아웃 시안', '프로토타입 · 사용성 테스트'] },
  pub: { title: '표준을 지키는 퍼블리싱', list: ['웹 표준 · 웹 접근성(WAI-ARIA)', '크로스브라우징 · 반응형', '컴포넌트 단위 마크업 → Vue 전환'] },
}
</script>

<template>
  <section class="page-head"><div class="container"><h1>서비스</h1><p>기획부터 운영까지 한 번에.</p></div></section>
  <div class="container section">
    <AppTabs v-model="tab" :tabs="tabs">
      <template v-for="t in tabs" :key="t.id" #[t.id]>
        <h2>{{ content[t.id]?.title }}</h2>
        <ul class="check"><li v-for="l in content[t.id]?.list" :key="l">{{ l }}</li></ul>
      </template>
    </AppTabs>
  </div>
</template>
