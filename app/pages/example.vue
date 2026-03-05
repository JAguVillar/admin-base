<script setup>
const { loadItems, createItem, deleteItem, loading } = useItems()

const items = ref([])
const showCreateModal = ref(false)
const confirmDelete = ref({ open: false, item: null })

const columns = [
  { key: 'name', label: 'Nombre' },
  { key: 'description', label: 'Descripción' },
  { key: 'actions', label: '' },
]

onMounted(async () => {
  items.value = await loadItems()
})

async function onCreate(payload) {
  const newItem = await createItem(payload)
  items.value.push(newItem)
  showCreateModal.value = false
}

async function onDelete() {
  await deleteItem(confirmDelete.value.item.id)
  items.value = items.value.filter((i) => i.id !== confirmDelete.value.item.id)
  confirmDelete.value = { open: false, item: null }
}
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Ejemplo">
        <template #right>
          <UButton
            icon="i-lucide-plus"
            label="Nuevo item"
            @click="showCreateModal = true"
          />
        </template>
      </UDashboardNavbar>
    </template>

    <div class="p-6">
      <BaseTable
        :rows="items"
        :columns="columns"
        :loading="loading"
        empty-text="No hay items. Creá el primero."
      >
        <template #actions-data="{ row }">
          <UButton
            icon="i-lucide-trash-2"
            variant="ghost"
            color="error"
            size="sm"
            @click="confirmDelete = { open: true, item: row }"
          />
        </template>
      </BaseTable>
    </div>

    <UModal v-model:open="showCreateModal" title="Nuevo item">
      <template #content>
        <UCard>
          <template #header>
            <div class="flex items-center justify-between">
              <h3 class="font-semibold">Nuevo item</h3>
              <UButton
                icon="i-lucide-x"
                variant="ghost"
                color="neutral"
                @click="showCreateModal = false"
              />
            </div>
          </template>

          <ExampleCreateForm @submit="onCreate" />
        </UCard>
      </template>
    </UModal>

    <ConfirmModal
      v-model:open="confirmDelete.open"
      :item-name="confirmDelete.item?.name"
      :loading="loading"
      @confirm="onDelete"
    />
  </UDashboardPanel>
</template>
