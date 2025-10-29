<template>
  <Teleport to="body">
    <transition name="confirm-fade">
      <div
        v-if="state.visible"
        class="confirm-backdrop"
        role="presentation"
        @click="onBackdropClick"
      >
        <transition name="confirm-pop">
          <div
            class="confirm-dialog glass"
            role="alertdialog"
            :aria-modal="true"
            :aria-labelledby="titleId"
            :aria-describedby="descriptionId"
          >
            <header class="confirm-dialog__header">
              <div class="confirm-dialog__icon" :data-tone="state.tone">
                <span aria-hidden="true">{{ state.tone === 'danger' ? '⚠️' : '💡' }}</span>
              </div>
              <div class="confirm-dialog__text">
                <h2 :id="titleId">{{ state.title }}</h2>
                <p v-if="state.description" :id="descriptionId">{{ state.description }}</p>
              </div>
            </header>

            <footer class="confirm-dialog__actions">
              <button
                ref="cancelButton"
                type="button"
                class="btn btn-muted"
                @click="cancel"
              >
                {{ state.cancelText }}
              </button>
              <button
                ref="confirmButton"
                type="button"
                class="btn"
                :class="state.tone === 'danger' ? 'btn-danger' : 'btn-primary'"
                @click="confirm"
              >
                {{ state.confirmText }}
              </button>
            </footer>
          </div>
        </transition>
      </div>
    </transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { useConfirm, useConfirmState } from '~/composables/useConfirm'

const state = useConfirmState()
const { confirm, cancel } = useConfirm()

const confirmButton = ref<HTMLButtonElement | null>(null)
const cancelButton = ref<HTMLButtonElement | null>(null)
const uid = useId()
const titleId = computed(() => `confirm-title-${uid}`)
const descriptionId = computed(() => `confirm-description-${uid}`)

const focusPrimary = () => {
  nextTick(() => {
    if (state.tone === 'danger') {
      confirmButton.value?.focus()
    } else {
      cancelButton.value?.focus()
    }
  })
}

const restoreFocus = () => {
  nextTick(() => {
    document.querySelector<HTMLElement>('[data-note-focus-anchor]')?.focus()
  })
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    cancel()
  }
  if (event.key === 'Enter') {
    confirm()
  }
}

const onBackdropClick = (event: MouseEvent) => {
  if (event.target === event.currentTarget) {
    cancel()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown)
})

watch(
  () => state.visible,
  visible => {
    if (visible) {
      focusPrimary()
    } else {
      restoreFocus()
    }
  }
)
</script>
