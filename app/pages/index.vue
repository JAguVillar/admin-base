<script setup>
const user = useSupabaseUser()
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Inicio" />
    </template>

    <div class="p-6 space-y-6">
      <UPageHero
        title="Bienvenido al panel"
        description="Este es el boilerplate base. Reemplazá esta página con el contenido de tu aplicación."
        :ui="{ wrapper: 'py-8' }"
      />

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <UCard>
          <template #header>
            <div class="flex items-center gap-2">
              <UIcon name="i-lucide-user" class="size-5 text-primary" />
              <span class="font-semibold">Usuario</span>
            </div>
          </template>
          <p class="text-sm text-muted">{{ user?.email }}</p>
        </UCard>

        <UCard>
          <template #header>
            <div class="flex items-center gap-2">
              <UIcon name="i-lucide-database" class="size-5 text-primary" />
              <span class="font-semibold">Supabase</span>
            </div>
          </template>
          <p class="text-sm text-muted">Conectado y listo.</p>
        </UCard>

        <UCard>
          <template #header>
            <div class="flex items-center gap-2">
              <UIcon name="i-lucide-layout-dashboard" class="size-5 text-primary" />
              <span class="font-semibold">Ejemplo</span>
            </div>
          </template>
          <p class="text-sm text-muted">
            <NuxtLink to="/example" class="text-primary underline">
              Ver página de ejemplo →
            </NuxtLink>
          </p>
        </UCard>
      </div>
    </div>
  </UDashboardPanel>
</template>
