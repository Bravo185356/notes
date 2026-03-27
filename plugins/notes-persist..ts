import { localStorageNotes } from '~/services/notesStorage'
import { useNotesStore } from '~/stores/notes'

export default defineNuxtPlugin(() => {
  const storage = localStorageNotes()
  const store = useNotesStore()

  store.hydrateFromStorage(storage.load())

  watch(() => store.notes, 
    (notes) => storage.save(notes),
    { deep: true },
  )
})
