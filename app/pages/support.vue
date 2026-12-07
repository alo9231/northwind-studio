<script setup lang="ts">
useHead({ title: '고객지원 | Northwind Studio' })
const contact = ref(false)
const faq = [
  { q: '프로젝트 기간은 얼마나 걸리나요?', a: '규모에 따라 다르지만 일반 기업 사이트는 4~8주 정도 소요됩니다.' },
  { q: '견적은 어떻게 받나요?', a: '문의하기로 요구사항을 보내주시면 영업일 기준 1일 내 개략 견적을 드립니다.' },
  { q: '오픈 후 유지보수도 가능한가요?', a: '월 단위 유지보수 계약으로 오류 대응과 콘텐츠 수정을 지원합니다.' },
  { q: '웹 접근성 인증도 대응하나요?', a: 'WAI-ARIA 기반 마크업과 접근성 검수를 포함해 진행합니다.' },
]
</script>

<template>
  <section class="page-head"><div class="container"><h1>고객지원</h1><p>자주 묻는 질문과 문의 채널.</p></div></section>
  <div class="container section">
    <h2 class="section__title">FAQ</h2>
    <AppAccordion :items="faq" />
    <div class="cta-box">
      <p>원하는 답을 찾지 못하셨나요?</p>
      <button class="btn btn--primary" @click="contact = true">1:1 문의하기</button>
    </div>
  </div>
  <ContactModal v-model="contact" />
</template>
