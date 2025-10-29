<template>
  <transition name="fade-slide">
    <div
      v-if="toast.visible"
      class="install-toast"
      role="status"
      aria-live="polite"
    >
      <strong class="install-toast__title">{{ toast.title }}</strong>
      <button class="install-toast__dismiss" type="button" aria-label="Cerrar" @click="hideToast">
        ✕
      </button>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
const { canInstall, promptInstall } = usePWAInstall()

const dismissed = ref(false)
const showBanner = computed(() => canInstall.value && !dismissed.value)
type ToastTone = 'success' | 'info'

const toast = reactive({
  visible: false,
  title: '',
  message: '',
  tone: 'success' as ToastTone,
  timeout: null as ReturnType<typeof setTimeout> | null
})

onMounted(() => {
  if (!process.client) return
  dismissed.value = sessionStorage.getItem('install-banner-dismissed') === '1'
})

const install = async () => {
  const outcome = await promptInstall()

  if (outcome === 'accepted') {
    dismissed.value = true
    if (process.client) sessionStorage.setItem('install-banner-dismissed', '1')
    showToast({
      title: 'Instalación en curso',
      message: 'Busca el icono en tu pantalla de inicio.',
      tone: 'success'
    })
    return
  }

  if (outcome === 'dismissed') {
    showToast({
      title: 'Instalación cancelada',
      message: 'Puedes intentarlo más tarde desde el banner superior.',
      tone: 'info'
    })
  }
}

const dismiss = () => {
  dismissed.value = true
  if (process.client) sessionStorage.setItem('install-banner-dismissed', '1')
}

const showToast = (payload: { title: string; message: string; tone: ToastTone }) => {
  hideToast()
  toast.title = payload.title
  toast.message = payload.message
  toast.tone = payload.tone
  toast.visible = true
  toast.timeout = setTimeout(() => {
    toast.visible = false
    toast.timeout = null
  }, 4000)
}

const hideToast = () => {
  if (toast.timeout) {
    clearTimeout(toast.timeout)
    toast.timeout = null
  }
  toast.visible = false
}

onBeforeUnmount(() => {
  hideToast()
})
</script>

<style scoped>
/* Estilos específicos definidos en assets/css/main.css */
</style>
