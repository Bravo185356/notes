import { defineStore } from 'pinia'
import type { Note } from '~/domain/note'

export const useNotesStore = defineStore('notes', {
  state: () => ({
    notes: [] as Note[],
    ready: false,
  }),

  getters: {
    sortedByUpdated: (state): Note[] =>
      [...state.notes].sort((note1, note2) => note2.updatedAt - note1.updatedAt),
    byId:
      (state) =>
      (id: string): Note | undefined =>
        state.notes.find((note) => note.id === id),
  },

  actions: {
    hydrateFromStorage(notes: Note[]) {
      this.notes = notes
      this.ready = true
    },

    upsertNote(note: Note) {
      const index = this.notes.findIndex((n) => n.id === note.id)
      const payload = { ...note, updatedAt: Date.now() }

      if (index === -1) {
        this.notes.push(payload)
      } else {
        this.notes[index] = payload
      }
    },

    removeNote(id: string) {
      const index = this.notes.findIndex((note) => note.id === id)

      if (index !== -1) {
        this.notes.splice(index, 1)
      }
    },
  },
})
