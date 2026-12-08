<script setup lang="ts">
const open = defineModel<boolean>({ required: true })
const form = reactive({ name: '', email: '', message: '' })
const touched = reactive({ name: false, email: false, message: false })
const sent = ref(false)
const MIN = 5

const errors = computed(() => ({
  name: !form.name.trim() ? '이름을 입력해 주세요.' : '',
  email: !form.email.trim() ? '이메일을 입력해 주세요.' : !/^\S+@\S+\.\S+$/.test(form.email) ? '이메일 형식이 올바르지 않아요. (예: name@mail.com)' : '',
  message: form.message.trim().length < MIN ? `문의 내용을 ${MIN}자 이상 입력해 주세요.` : '',
}))
const valid = computed(() => !errors.value.name && !errors.value.email && !errors.value.message)
const show = (k: keyof typeof touched) => touched[k] && !!errors.value[k]

function reset() {
  Object.assign(form, { name: '', email: '', message: '' })
  Object.assign(touched, { name: false, email: false, message: false })
}
function submit() {
  if (!valid.value) { Object.assign(touched, { name: true, email: true, message: true }); return }
  sent.value = true
  setTimeout(() => { open.value = false; sent.value = false; reset() }, 1400)
}
</script>

<template>
  <AppModal v-model="open" title="프로젝트 문의">
    <p v-if="sent" class="ok">문의가 접수되었습니다. 감사합니다 🎉</p>
    <form v-else class="stack" novalidate @submit.prevent="submit">
      <p class="req-note"><span class="req" aria-hidden="true">*</span> 표시는 필수 입력 항목이에요.</p>

      <div class="field" :class="{ 'is-error': show('name') }">
        <label for="cf-name">이름 <span class="req" aria-hidden="true">*</span></label>
        <input id="cf-name" v-model="form.name" required autocomplete="name" placeholder="홍길동"
          :aria-invalid="show('name')" aria-describedby="cf-name-err" @blur="touched.name = true" />
        <p v-if="show('name')" id="cf-name-err" class="field__err">{{ errors.name }}</p>
      </div>

      <div class="field" :class="{ 'is-error': show('email') }">
        <label for="cf-email">이메일 <span class="req" aria-hidden="true">*</span></label>
        <input id="cf-email" v-model="form.email" type="email" required autocomplete="email" placeholder="name@mail.com"
          :aria-invalid="show('email')" aria-describedby="cf-email-err" @blur="touched.email = true" />
        <p v-if="show('email')" id="cf-email-err" class="field__err">{{ errors.email }}</p>
      </div>

      <div class="field" :class="{ 'is-error': show('message') }">
        <label for="cf-msg">
          문의 내용 <span class="req" aria-hidden="true">*</span>
          <span class="field__count" :class="{ 'is-ok': form.message.trim().length >= MIN }">{{ form.message.trim().length }}자 / 최소 {{ MIN }}자</span>
        </label>
        <textarea id="cf-msg" v-model="form.message" rows="4" required placeholder="프로젝트 내용, 일정, 예산 등을 알려주세요."
          :aria-invalid="show('message')" aria-describedby="cf-msg-err" @blur="touched.message = true" />
        <p v-if="show('message')" id="cf-msg-err" class="field__err">{{ errors.message }}</p>
      </div>

      <button class="btn btn--primary btn--submit" :class="{ 'is-ready': valid }" :aria-disabled="!valid">
        {{ valid ? '보내기' : '필수 항목을 모두 입력해 주세요' }}
      </button>
    </form>
  </AppModal>
</template>
