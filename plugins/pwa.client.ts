/// <reference types="vite-plugin-pwa/client" />
// plugins/pwa.client.ts
import { registerSW } from 'virtual:pwa-register'

const RETURN_KEY = 'offline-return-request'

export default defineNuxtPlugin(() => {
  if (!import.meta.client || import.meta.env.DEV) return

  const router = useRouter()

  const syncRouteWithStatus = () => {
    const isOffline = !navigator.onLine
    const currentPath = router.currentRoute.value.path
    const isOfflineRoute = currentPath.startsWith('/offline')
    const wantsReturn = sessionStorage.getItem(RETURN_KEY) === '1'

    if (isOffline) {
      if (wantsReturn) {
        if (isOfflineRoute) {
          router.replace('/')
        }
        return
      }

      if (!isOfflineRoute) {
        router.replace('/offline')
      }
      return
    }

    if (isOfflineRoute) {
      sessionStorage.removeItem(RETURN_KEY)
      router.replace('/')
    }
  }

  window.addEventListener('offline', syncRouteWithStatus)
  window.addEventListener('online', syncRouteWithStatus)

  router.beforeEach(to => {
    const isOffline = !navigator.onLine
    const wantsReturn = sessionStorage.getItem(RETURN_KEY) === '1'

    if (isOffline) {
      if (wantsReturn) {
        if (to.path === '/offline') {
          return '/'
        }
        return
      }

      if (to.path !== '/offline') {
        return '/offline'
      }
    } else if (to.path === '/offline') {
      sessionStorage.removeItem(RETURN_KEY)
      return '/'
    }
  })

  router.isReady().then(syncRouteWithStatus)

  registerSW({
    immediate: true,
    onNeedRefresh() {
      console.log('Nueva versión disponible. Recarga para actualizar.')
    },
    onRegisteredSW(swUrl: string, reg: ServiceWorkerRegistration | undefined) {
      console.log('Service Worker registrado:', swUrl, reg)
    }
  })
})
