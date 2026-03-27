import type { Note } from '~/domain/note'

export interface NotesStorage {
  load(): Note[]
  save(notes: Note[]): void
}

const STORAGE_KEY = 'notes'

export function localStorageNotes(): NotesStorage {
  return {
    load(): Note[] {
      const raw = localStorage.getItem(STORAGE_KEY)

      if (!raw) {
        return []
      }

      const parsed = JSON.parse(raw) as unknown

      if (!Array.isArray(parsed)) {
        return []
      }

      return parsed as Note[]
    },
    save(notes: Note[]): void {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    },
  }
}
