<script setup lang="ts">
const props = defineProps<{ tabs: { id: string; label: string }[] }>()
const active = defineModel<string>({ required: true })
const uid = useId()

function onKey(e: KeyboardEvent, i: number) {
  const n = props.tabs.length
  const next = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1
  if (next < 0) return
  const tab = props.tabs[next]
  if (!tab) return
  e.preventDefault()
  active.value = tab.id
  nextTick(() => document.getElementById(`${uid}-tab-${tab.id}`)?.focus())
}
</script>

<template>
  <div class="tabs">
    <div class="tabs__list" role="tablist">
      <button
        v-for="(t, i) in tabs" :id="`${uid}-tab-${t.id}`" :key="t.id" role="tab"
        :aria-selected="active === t.id" :aria-controls="`${uid}-panel-${t.id}`" :tabindex="active === t.id ? 0 : -1"
        :class="{ active: active === t.id }" @click="active = t.id" @keydown="onKey($event, i)"
      >{{ t.label }}</button>
    </div>
    <div
      v-for="t in tabs" v-show="active === t.id" :id="`${uid}-panel-${t.id}`" :key="t.id"
      role="tabpanel" :aria-labelledby="`${uid}-tab-${t.id}`" tabindex="0" class="tabs__panel"
    >
      <slot :name="t.id" />
    </div>
  </div>
</template>
