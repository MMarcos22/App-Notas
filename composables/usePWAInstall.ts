// composables/usePWAInstall.ts
type InstallOutcome = 'accepted' | 'dismissed' | 'unavailable'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<{ outcome?: 'accepted' | 'dismissed' }>
  userChoice?: Promise<{ outcome?: 'accepted' | 'dismissed' }>
}

export const usePWAInstall = () => {
  const deferred = useState<BeforeInstallPromptEvent | null>('pwaInstallEvent', () => null)

  if (process.client) {
    window.addEventListener('beforeinstallprompt', (e: Event) => {
      e.preventDefault()
      deferred.value = e as BeforeInstallPromptEvent
    })
  }

  const canInstall = computed(() => !!deferred.value)

  const promptInstall = async (): Promise<InstallOutcome> => {
    if (!deferred.value) return 'unavailable'
    const ev = deferred.value
    deferred.value = null
    const res = (await ev.prompt()) as { outcome?: 'accepted' | 'dismissed' } | void
    let outcome = res?.outcome
    if (!outcome && ev.userChoice) {
      const choice = await ev.userChoice
      outcome = choice?.outcome
    }

    return outcome === 'accepted' ? 'accepted' : 'dismissed'
  }

  return { canInstall, promptInstall }
}
