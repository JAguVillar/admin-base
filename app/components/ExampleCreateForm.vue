<script setup>
import * as z from "zod"

const emit = defineEmits(["submit"])

const loading = ref(false)

const schema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  description: z.string().optional(),
})

const fields = [
  {
    name: "name",
    label: "Nombre",
    placeholder: "Nombre del item",
    required: true,
  },
  {
    name: "description",
    label: "Descripción",
    placeholder: "Descripción opcional",
  },
]

async function onSubmit({ data }) {
  loading.value = true
  try {
    await emit("submit", data)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UForm :schema="schema" :fields="fields" :loading="loading" @submit="onSubmit">
    <template #footer>
      <div class="flex justify-end gap-2 pt-2">
        <UButton type="submit" :loading="loading">
          Crear
        </UButton>
      </div>
    </template>
  </UForm>
</template>
