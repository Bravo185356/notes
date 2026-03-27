export interface TodoItem {
  id: string
  text: string
  completed: boolean
}

export interface Note {
  id: string
  title: string
  todos: TodoItem[]
  updatedAt: number
}

export function createEmptyNote(partial?: Partial<Pick<Note, 'id' | 'title'>>): Note {
  return {
    id: partial?.id ?? crypto.randomUUID(),
    title: partial?.title ?? '',
    todos: [],
    updatedAt: Date.now(),
  }
}

export function cloneNote(note: Note): Note {
  return JSON.parse(JSON.stringify(note)) as Note
}

export function createTodoItem(text = ''): TodoItem {
  return { id: crypto.randomUUID(), text, completed: false }
}
