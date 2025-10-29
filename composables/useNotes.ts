// composables/useNotes.ts
import { get, set } from 'idb-keyval'
import { toRaw } from 'vue'

export interface Note {
  id: string
  title: string
  content: string
  createdAt: number
  updatedAt: number
}

const STORAGE_KEY = 'notas-rapidas:v1'
let loadingPromise: Promise<void> | null = null
const isClient = import.meta.client

export const useNotes = () => {
  const notes = useState<Note[]>('notes', () => [])
  const loaded = useState<boolean>('notesLoaded', () => false)

  const load = async () => {
    if (!isClient || loaded.value) return
    if (loadingPromise) {
      await loadingPromise
      return
    }

    loadingPromise = (async () => {
      let data: Note[] | undefined
      try {
        data = await get<Note[]>(STORAGE_KEY)
      } catch (error) {
        console.warn('[notes] No se pudo leer IndexedDB, usando fallback localStorage.', error)
      }

      if ((!Array.isArray(data) || !data.length) && isClient) {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY)
          if (raw) {
            data = JSON.parse(raw) as Note[]
          }
        } catch (error) {
          console.warn('[notes] Error leyendo de localStorage.', error)
        }
      }

      notes.value = Array.isArray(data) ? data.map(note => ({ ...note })) : []
      loaded.value = true
    })()

    try {
      await loadingPromise
    } finally {
      loadingPromise = null
    }
  }

  const persist = async () => {
    const rawNotes = toRaw(notes.value)
    const plainNotes = Array.isArray(rawNotes) ? rawNotes.map(note => ({ ...note })) : []

    try {
      await set(STORAGE_KEY, plainNotes)
    } catch (error) {
      console.warn('[notes] No se pudo escribir en IndexedDB.', error)
    }

    if (isClient) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plainNotes))
      } catch (error) {
        console.warn('[notes] No se pudo escribir en localStorage.', error)
      }
    }
  }

  const ensureLoaded = async () => {
    if (!loaded.value) {
      await load()
    }
  }

  const create = async (payload: { title: string; content: string }) => {
    await ensureLoaded()
    const now = Date.now()
    const n: Note = {
      id: (globalThis.crypto?.randomUUID?.() ?? `${now}-${Math.random().toString(36).slice(2)}`),
      title: payload.title.trim(),
      content: payload.content.trim(),
      createdAt: now,
      updatedAt: now,
    }
    notes.value.unshift(n)
    await persist()
  }

  const update = async (id: string, patch: Partial<Pick<Note, 'title' | 'content'>>) => {
    await ensureLoaded()
    const idx = notes.value.findIndex(n => n.id === id)
    if (idx === -1) return
    notes.value[idx] = { ...notes.value[idx], ...patch, updatedAt: Date.now() }
    await persist()
  }

  const remove = async (id: string) => {
    await ensureLoaded()
    notes.value = notes.value.filter(n => n.id !== id)
    await persist()
  }

  const clearAll = async () => {
    await ensureLoaded()
    notes.value = []
    await persist()
  }

  onMounted(load)

  if (isClient) {
    load()
  }

  return { notes, load, create, update, remove, clearAll }
}
