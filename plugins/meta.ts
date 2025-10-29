// plugins/meta.ts
export default defineNuxtPlugin(() => {
  useHead({
    meta: [{ name: 'application-name', content: 'Notas Rápidas' }]
  })
})
