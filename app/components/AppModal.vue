<script setup lang="ts">
defineProps<{ title: string }>()
const open = defineModel<boolean>({ required: true })

const dialog = ref<HTMLElement | null>(null)
let lastFocused: HTMLElement | null = null
const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])'

watch(open, async (v) => {
  if (v) {
    lastFocused = document.activeElement as HTMLElement
    document.body.style.overflow = 'hidden'
    await nextTick()
    dialog.value?.querySelector<HTMLElement>(FOCUSABLE)?.focus()
  } else {
    document.body.style.overflow = ''
    lastFocused?.focus()
  }
})
onBeforeUnmount(() => (document.body.style.overflow = ''))

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') return void (open.value = false)
  if (e.key !== 'Tab' || !dialog.value) return
  const els = [...dialog.value.querySelectorAll<HTMLElement>(FOCUSABLE)]
  const first = els[0], last = els[els.length - 1]
  if (!first || !last) return
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="modal__backdrop" @click.self="open = false" @keydown="onKeydown">
        <div ref="dialog" class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div class="modal__head">
            <h2 id="modal-title">{{ title }}</h2>
            <button class="modal__close" aria-label="닫기" @click="open = false">×</button>
          </div>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
