import { type Note, cloneNote, createEmptyNote, createTodoItem } from '~/domain/note'
import { useNotesStore } from '~/stores/notes'

export function useNoteDraft(isActive: Ref<boolean>) {
  const store = useNotesStore()
  const route = useRoute()

  const titleNote = ref('')
  const baseline = ref<Note | null>(null)

  const {
    state: note,
    init: initDraftState,
    commit,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useUndoRedo<Note>(createEmptyNote())

  const paramId = computed(() => route.params.id as string)
  const isNew = computed(() => paramId.value === 'new')
  let titleDebounceTimer: ReturnType<typeof setTimeout> | null = null

  watch(() => [store.ready, paramId.value] as const,
    () => initDraft(),
    { immediate: true },
  )

  watch(note, syncNoteTitleFromDraft, { deep: true })

  watch(titleNote, (newTitle) => {
    if (newTitle === note.value.title) {
      return
    }
    
    if (titleDebounceTimer) {
      clearTimeout(titleDebounceTimer)
    }
    
    titleDebounceTimer = setTimeout(() => {
      if (newTitle !== note.value.title) {
        commit((draft) => { 
          draft.title = newTitle 
        })
      }
    }, 300)
  })

  onMounted(() => window.addEventListener('keydown', onKeyDown, true))
  
  onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKeyDown, true)
    
    if (titleDebounceTimer) {
      clearTimeout(titleDebounceTimer)
    }
  })
  
  function initDraft() {
    if (!store.ready) {
      return
    } else if (isNew.value) {
      const empty = createEmptyNote()
      initDraftState(empty)
      baseline.value = cloneNote(empty)
      syncNoteTitleFromDraft()
      return
    }

    const existing = store.byId(paramId.value)
    
    if (!existing) {
      return
    }

    const copy = cloneNote(existing)
    initDraftState(copy)
    baseline.value = cloneNote(copy)
    syncNoteTitleFromDraft()
  }

  function syncNoteTitleFromDraft() {
    titleNote.value = note.value.title
  }

  function commitNoteTitle() {
    if (titleDebounceTimer) {
      clearTimeout(titleDebounceTimer)
      titleDebounceTimer = null
    }
    
    if (titleNote.value === note.value.title) {
      return
    }
    
    commit((draft) => { 
      draft.title = titleNote.value
    })
  }
  
  function isDirty() {
    return JSON.stringify(note.value) !== JSON.stringify(baseline.value)
  }

  function toggleTodo(id: string) {
    commit((draft) => {
      const todo = draft.todos.find((t) => t.id === id)
      if (todo) {
        todo.completed = !todo.completed
      }
    })
  }

  function removeTodo(id: string) {
    commit((draft) => {
      draft.todos = draft.todos.filter((todo) => todo.id !== id)
    })
  }

  function addTodo() {
    commit((draft) => {
      draft.todos.push(createTodoItem())
    })
  }

  function commitTodoTitle(id: string, text: string) {
    const current = note.value.todos.find((todo) => todo.id === id)
    
    if (!current || current.text === text) {
      return
    }
    
    commit((draft) => {
      const todo = draft.todos.find((todo) => todo.id === id)
      
      if (todo) {
        todo.text = text
      }
    })
  }

  function onKeyDown(e: KeyboardEvent) {
    if (!isActive.value || e.defaultPrevented) {
      return
    }

    if (e.ctrlKey && !e.altKey && (e.key === 'z' || e.key === 'Z')) {
      if (e.shiftKey) {
        if (canRedo.value) { 
          e.preventDefault(); 
          redo(); 
        }
      } else if (canUndo.value) {
        e.preventDefault(); 
        undo();
      }
      return
    }

    if (e.ctrlKey && !e.shiftKey && (e.key === 'y' || e.key === 'Y')) {
      if (canRedo.value) { 
        e.preventDefault(); 
        redo(); 
      }
    }
  }

  function markSaved() {
    baseline.value = cloneNote(note.value)
  }

  function resetDraft() {
    if (titleDebounceTimer) {
      clearTimeout(titleDebounceTimer)
      titleDebounceTimer = null
    }
    
    initDraftState(cloneNote(baseline.value!))
    syncNoteTitleFromDraft()
  }

  return {
    paramId,
    isNew,
    titleNote,
    note,
    canUndo,
    canRedo,
    undo,
    redo,
    commitNoteTitle,
    toggleTodo,
    removeTodo,
    addTodo,
    commitTodoTitle,
    isDirty,
    markSaved,
    resetDraft,
  }
}
