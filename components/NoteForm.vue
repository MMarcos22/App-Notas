<template>
  <form class="note-form" @submit.prevent="onSubmit" novalidate>
    <header class="note-form__header">
      <div class="note-form__icon" aria-hidden="true">📝</div>
      <div>
        <h2 id="note-form-heading">Agrega una nueva nota</h2>
        <p class="note-form__subtitle">
          Guarda tus ideas, recordatorios o apuntes y mantenlas disponibles aun sin conexión.
        </p>
      </div>
    </header>

    <div class="note-form__fields" role="group" aria-labelledby="note-form-heading">
      <div class="form-field">
        <div class="form-field__meta">
          <label for="note-title">Título</label>
          <span class="muted" aria-hidden="true">Obligatorio</span>
        </div>
        <input
          id="note-title"
          ref="firstField"
          class="input"
          v-model="title"
          type="text"
          name="title"
          placeholder="Reunión, lista de pendientes, idea..."
          required
          data-note-form-first
          @blur="validateField('title')"
          :aria-invalid="Boolean(errors.title)"
          aria-describedby="title-help"
        />
        <p v-if="errors.title" class="form-error" role="alert">{{ errors.title }}</p>
        <p v-else id="title-help" class="form-hint">Añade un título claro para encontrarla después.</p>
      </div>

      <div class="form-field">
        <div class="form-field__meta">
          <label for="note-content">Descripción</label>
          <span class="muted" aria-hidden="true">Obligatorio</span>
        </div>
        <textarea
          id="note-content"
          class="textarea"
          v-model="content"
          name="content"
          placeholder="Escribe tus ideas, apuntes o recordatorios."
          required
          rows="6"
          @blur="validateField('content')"
          :aria-invalid="Boolean(errors.content)"
          aria-describedby="content-help"
        />
        <p v-if="errors.content" class="form-error" role="alert">{{ errors.content }}</p>
        <p v-else id="content-help" class="form-hint">Puedes editarla cuando quieras.</p>
      </div>
    </div>

    <footer class="note-form__actions form__actions">
      <button class="btn btn-primary note-form__submit" type="submit" :disabled="isSubmitting">
        <span v-if="isSubmitting" class="spinner" aria-hidden="true"></span>
        {{ isSubmitting ? 'Guardando…' : 'Guardar nota' }}
      </button>
    </footer>
  </form>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'submit', payload: { title: string; content: string }): void }>()
const title = ref('')
const content = ref('')
const isSubmitting = ref(false)
const firstField = ref<HTMLInputElement | null>(null)

type Field = 'title' | 'content'
const errors = reactive<Record<Field, string | null>>({ title: null, content: null })

const onSubmit = () => {
  const valid = validateAll()
  if (!valid) {
    focusFirstError()
    return
  }
  isSubmitting.value = true
  emit('submit', { title: title.value, content: content.value })
  title.value = ''
  content.value = ''
  resetErrors()
  nextTick(() => {
    isSubmitting.value = false
    firstField.value?.focus({ preventScroll: false })
  })
}

const validateField = (field: Field) => {
  if (field === 'title') {
    errors.title = title.value.trim() ? null : 'El título es obligatorio.'
  }
  if (field === 'content') {
    errors.content = content.value.trim() ? null : 'La descripción no puede estar vacía.'
  }
}

const validateAll = () => {
  validateField('title')
  validateField('content')
  return !errors.title && !errors.content
}

const focusFirstError = () => {
  if (!process.client) return
  if (errors.title && firstField.value) {
    firstField.value.focus({ preventScroll: false })
    return
  }
  if (errors.content) {
    const area = document.getElementById('note-content') as HTMLTextAreaElement | null
    area?.focus({ preventScroll: false })
  }
}

const resetErrors = () => {
  errors.title = null
  errors.content = null
}
</script>

<style scoped>
/* Estilos del formulario definidos en assets/css/main.css */
</style>

