export function useAuth() {
  const user = useSupabaseUser()
  const supabase = useSupabaseClient()

  const loading = ref(false)
  const error = ref(null)

  async function signIn({ email, password }) {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase.auth.signInWithPassword({ email, password })
      if (err) throw err
      return data
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function signUp({ email, password }) {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/confirm` },
      })
      if (err) throw err
      return data
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function signOut() {
    await supabase.auth.signOut()
    await navigateTo('/login')
  }

  return { user, loading, error, signIn, signUp, signOut }
}
