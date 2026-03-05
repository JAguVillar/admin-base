/**
 * Generic CRUD composable.
 *
 * @param {Function} createRepo - Factory que recibe el cliente de Supabase
 *   y devuelve un objeto con métodos { list, create, update, remove }.
 *
 * @example
 * const { items, loading, error, load, create, update, remove } = useCrud(createMyRepo)
 */
export function useCrud(createRepo) {
  const supabase = useSupabaseClient()
  const repo = createRepo(supabase)

  const items = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function run(fn) {
    loading.value = true
    error.value = null
    try {
      return await fn()
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function load(params) {
    const rows = await run(() => repo.list(params))
    items.value = rows ?? []
    return items.value
  }

  async function create(payload) {
    const row = await run(() => repo.create(payload))
    items.value.push(row)
    return row
  }

  async function update(id, payload) {
    const row = await run(() => repo.update(id, payload))
    const idx = items.value.findIndex((i) => i.id === id)
    if (idx !== -1) items.value[idx] = row
    return row
  }

  async function remove(id) {
    await run(() => repo.remove(id))
    items.value = items.value.filter((i) => i.id !== id)
  }

  return { items, loading, error, load, create, update, remove }
}
