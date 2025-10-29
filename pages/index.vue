<template>
  <main>
    <div class="container stack">
      <header class="glass app-header" role="banner">
        <div class="app-header__top">
          <div class="app-header__title">
            <h1>App de Notas</h1>
            <p class="app-header__subtitle">Crea tus notas y puedes consultarlas de manera offline.</p>
            <transition name="fade-slide">
              <button
                v-if="canInstall"
                class="cta-secondary"
                type="button"
                @click="requestInstall"
              >
                <span aria-hidden="true">📲</span>
                Instalar la app
              </button>
            </transition>
          </div>
          <div class="app-header__cta">
            <div class="app-header__meta" aria-label="Características de la aplicación">
              <span class="app-header__meta-item">
                <span aria-hidden="true">⚡</span>
                Guardado instantáneo
              </span>
              <span class="app-header__meta-item">
                <span aria-hidden="true">📴</span>
                Funciona offline
              </span>
              <span class="app-header__meta-item">
                <span aria-hidden="true">🔐</span>
                Datos en tu dispositivo
              </span>
            </div>
          </div>
        </div>

        <InstallPrompt />
      </header>

      <section class="glass note-form-panel" aria-labelledby="note-form-heading">
        <NoteForm @submit="add" />
      </section>

      <ClientOnly>
        <section v-if="notes.length" class="glass notes-section" aria-live="polite">
          <header class="notes-section__header">
            <h2 id="notes-heading">Tus notas</h2>
            <p class="muted">
              Organiza tus ideas y recordatorios. Puedes editarlas cuando quieras.
            </p>
          </header>
          <transition-group
            name="fade-slide"
            tag="div"
            :class="['grid-notes', { 'grid-notes--columns': notes.length > 3 }]"
            aria-labelledby="notes-heading"
          >
            <NoteItem
              v-for="n in notes"
              :key="n.id"
              :note="n"
              @update="update"
              @remove="removeNote"
            />
          </transition-group>
        </section>
      </ClientOnly>

    </div>
    <ConfirmDialog />
  </main>
</template>

<script setup lang="ts">
import NoteForm from '~/components/NoteForm.vue'
import NoteItem from '~/components/NoteItem.vue'
import InstallPrompt from '~/components/InstallPrompt.vue'
import ConfirmDialog from '~/components/ConfirmDialog.vue'
import { useNotes } from '~/composables/useNotes'
import { usePWAInstall } from '~/composables/usePWAInstall'

const { notes, create, update, remove } = useNotes()
const { canInstall, promptInstall } = usePWAInstall()

const add = async (payload: { title: string; content: string }) => {
  await create(payload)
}
const removeNote = async (id: string) => {
  await remove(id)
}

const requestInstall = async () => {
  await promptInstall()
}

const focusForm = () => {
  if (!process.client) return
  const el = document.querySelector('[data-note-form-first]') as HTMLInputElement | null
  el?.focus({ preventScroll: false })
}
</script>

<style scoped>
/* Los estilos principales de esta vista viven en assets/css/main.css */
</style>
