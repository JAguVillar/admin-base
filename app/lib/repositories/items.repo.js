/**
 * Repositorio de ejemplo — reemplazalo con tu tabla real de Supabase.
 *
 * Convención:
 *   - Cada repo recibe el cliente de Supabase como parámetro.
 *   - Lanza el error de Supabase directamente para que el composable lo maneje.
 *   - Nunca retorna null: usá ?? [] o ?? {} como fallback.
 */
export function createItemsRepo(supabase) {
  return {
    async list() {
      const { data, error } = await supabase
        .from("items")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) throw error
      return data ?? []
    },

    async create(payload) {
      const { data, error } = await supabase
        .from("items")
        .insert(payload)
        .select("*")
        .single()

      if (error) throw error
      return data
    },

    async update(id, payload) {
      const { data, error } = await supabase
        .from("items")
        .update(payload)
        .eq("id", id)
        .select("*")
        .single()

      if (error) throw error
      return data
    },

    async remove(id) {
      const { data, error } = await supabase
        .from("items")
        .delete()
        .eq("id", id)
        .select("id")
        .single()

      if (error) throw error
      return data
    },
  }
}
