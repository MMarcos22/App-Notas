<template>
  <article class="note-card" :aria-label="`Nota titulada ${note.title}`">
    <header class="note-card__header">
      <div class="note-card__title">
        <input
          v-if="editing"
          ref="titleInput"
          v-model="editTitle"
          class="input input--title"
          type="text"
          required
          placeholder="Título de la nota"
          :aria-invalid="!editTitle.trim()"
          @keydown.enter.prevent="saveEdit"
          @blur="autoSave('title')"
        />
        <div v-else class="note-card__title-display">
          <h3 :title="note.title || 'Nota sin título'">{{ note.title || 'Nota sin título' }}</h3>
        </div>
        <div class="note-card__meta" aria-live="polite">
          <span class="muted">Creada</span>
          <time :datetime="createdISO">{{ createdLabel }}</time>
          <span class="note-card__meta-dot" aria-hidden="true">•</span>
          <span class="muted">Actualizada</span>
          <time :datetime="updatedISO">{{ updatedLabel }}</time>
        </div>
      </div>
      <div class="note-card__actions">
        <template v-if="editing">
          <button class="btn btn-muted" type="button" @click="cancelEdit">
            Cancelar
          </button>
          <button class="btn btn-primary" type="button" @click="saveEdit" :disabled="isSaving">
            {{ isSaving ? 'Guardando…' : 'Guardar' }}
          </button>
        </template>
        <template v-else>
          <button class="icon-button icon-button--brand" type="button" aria-label="Editar nota" @click="startEdit">
            <span aria-hidden="true">✏️</span>
          </button>
        </template>
        <button
          class="icon-button icon-button--danger"
          type="button"
          aria-label="Eliminar nota"
          data-note-focus-anchor
          @click="confirmDelete"
        >
          <span aria-hidden="true">🗑️</span>
        </button>
      </div>
    </header>

    <section class="note-card__body">
      <textarea
        v-if="editing"
        ref="contentInput"
        v-model="editContent"
        class="textarea textarea--content"
        rows="4"
        required
        placeholder="Escribe tu nota aquí"
        :aria-invalid="!editContent.trim()"
        @input="autoResize"
        @blur="autoSave('content')"
      />
      <p v-else class="note-card__content">{{ note.content }}</p>
    </section>
  </article>
</template>

<script setup lang="ts">
import type { Note } from '~/composables/useNotes'
import { useConfirm } from '~/composables/useConfirm'

const props = defineProps<{ note: Note }>()
const emit = defineEmits<{ (e: 'update', id: string, patch: { title?: string; content?: string }): void; (e: 'remove', id: string): void }>()

const editing = ref(false)
const editTitle = ref(props.note.title)
const editContent = ref(props.note.content)
const isSaving = ref(false)
const titleInput = ref<HTMLInputElement | null>(null)
const contentInput = ref<HTMLTextAreaElement | null>(null)

const createdDate = computed(() => new Date(props.note.createdAt))
const updatedDate = computed(() => new Date(props.note.updatedAt))
const createdLabel = computed(() => createdDate.value.toLocaleString())
const updatedLabel = computed(() => updatedDate.value.toLocaleString())
const createdISO = computed(() => createdDate.value.toISOString())
const updatedISO = computed(() => updatedDate.value.toISOString())

const startEdit = () => {
  editing.value = true
  nextTick(() => {
    titleInput.value?.focus({ preventScroll: false })
    autoResize()
  })
}

const cancelEdit = () => {
  editing.value = false
  editTitle.value = props.note.title
  editContent.value = props.note.content
}

const saveEdit = async () => {
  if (!editTitle.value.trim() || !editContent.value.trim()) {
    titleInput.value?.focus()
    return
  }
  isSaving.value = true
  emit('update', props.note.id, { title: editTitle.value.trim(), content: editContent.value.trim() })
  await nextTick()
  isSaving.value = false
  editing.value = false
}

const autoSave = (field: 'title' | 'content') => {
  if (!editing.value) return
  if (field === 'title' && !editTitle.value.trim()) {
    editTitle.value = props.note.title
  }
  if (field === 'content' && !editContent.value.trim()) {
    editContent.value = props.note.content
  }
}

const { open: openConfirm } = useConfirm()

const confirmDelete = async () => {
  const confirmed = await openConfirm({
    title: 'Eliminar nota',
    description: 'Esta nota se eliminará de forma permanente. ¿Deseas continuar?',
    confirmText: 'Eliminar',
    cancelText: 'Cancelar',
    tone: 'danger'
  })

  if (confirmed) emit('remove', props.note.id)
}

const autoResize = () => {
  if (!contentInput.value) return
  contentInput.value.style.height = 'auto'
  contentInput.value.style.height = `${contentInput.value.scrollHeight}px`
}

watch(
  () => [props.note.title, props.note.content],
  ([newTitle, newContent]) => {
    if (!editing.value) {
      editTitle.value = newTitle
      editContent.value = newContent
    }
  }
)

watch(editing, value => {
  if (value) {
    nextTick(() => {
      autoResize()
    })
  }
})
</script>

<style scoped>
.note-card {
  display: grid;
  gap: var(--spacing-md);
}

.note-card__title {
  display: grid;
  gap: var(--spacing-sm);
}

.note-card__title-display h3 {
  font-size: 1.15rem;
  margin: 0;
}

.note-card__actions {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.textarea--content {
  resize: none;
}

@media (max-width: 639px) {
  .note-card__actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
