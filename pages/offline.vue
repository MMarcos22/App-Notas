<template>
  <main>
    <div class="container offline-shell">
      <div class="glass" role="status">
        <div class="status-pill status-pill--offline">
          <span aria-hidden="true">⛔</span>
          Sin conexión
        </div>
        <h1>Seguimos contigo aunque no haya Internet</h1>
        <p>
          Tus notas están guardadas de forma segura en este dispositivo. Puedes consultarlas y editarlas sin
          problema. Cuando vuelvas a conectarte, todo seguirá igual.
        </p>
        <p class="muted">
          Pista: agrega esta página a tu pantalla de inicio para tener acceso instantáneo cuando lo necesites.
        </p>
        <button class="btn btn-primary" type="button" @click="openNotes">Volver a mis notas</button>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const router = useRouter()

const RETURN_KEY = 'offline-return-request'

const openNotes = () => {
  if (!navigator.onLine) {
    sessionStorage.setItem(RETURN_KEY, '1')
  }

  router.replace('/')
}
</script>

