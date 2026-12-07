import { defineStore } from 'pinia'
import type { ListQuery, Post } from '~/types/post'

export const usePostStore = defineStore('posts', () => {
  const items = ref<Post[]>([])
  const total = ref(0)
  const current = ref<Post | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function run(fn: () => Promise<void>) {
    loading.value = true
    error.value = null
    try { await fn() }
    catch (e) { error.value = e instanceof Error ? e.message : '알 수 없는 오류가 발생했습니다.' }
    finally { loading.value = false }
  }
  const fetchList = (q: ListQuery) => run(async () => {
    const r = await mockApi.list(q)
    items.value = r.items
    total.value = r.total
  })
  const fetchOne = (id: number) => run(async () => { current.value = await mockApi.get(id) })

  return { items, total, current, loading, error, fetchList, fetchOne }
})
