import { createItemsRepo } from "@/lib/repositories/items.repo"

/**
 * Composable de ejemplo — reemplazalo con tu entidad real.
 * Seguí el mismo patrón para cada entidad de tu app.
 */
export function useItems() {
  const supabase = useSupabaseClient()
  const repo = createItemsRepo(supabase)

  const loading = ref(false)
  const error = ref(null)

  async function loadItems() {
    loading.value = true
    error.value = null
    try {
      return await repo.list()
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function createItem(payload) {
    loading.value = true
    error.value = null
    try {
      return await repo.create(payload)
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function deleteItem(id) {
    loading.value = true
    error.value = null
    try {
      return await repo.remove(id)
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  return { loadItems, createItem, deleteItem, loading, error }
}
