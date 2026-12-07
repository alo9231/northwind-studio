<script setup lang="ts">
const open = defineModel<boolean>({ required: true })
const form = reactive({ name: '', email: '', message: '' })
const sent = ref(false)
const valid = computed(() => form.name.trim() && /^\S+@\S+\.\S+$/.test(form.email) && form.message.trim().length >= 5)

function submit() {
  if (!valid.value) return
  sent.value = true
  setTimeout(() => { open.value = false; sent.value = false; Object.assign(form, { name: '', email: '', message: '' }) }, 1400)
}
</script>

<template>
  <AppModal v-model="open" title="프로젝트 문의">
    <p v-if="sent" class="ok">문의가 접수되었습니다. 감사합니다 🎉</p>
    <form v-else class="stack" @submit.prevent="submit">
      <label>이름<input v-model="form.name" required /></label>
      <label>이메일<input v-model="form.email" type="email" required /></label>
      <label>문의 내용 (5자 이상)<textarea v-model="form.message" rows="4" required /></label>
      <button class="btn btn--primary" :disabled="!valid">보내기</button>
    </form>
  </AppModal>
</template>
