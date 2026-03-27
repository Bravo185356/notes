export function useUndoRedo<T>(initial?: T) {
  const past = ref<T[]>([]) as Ref<T[]>
  const future = ref<T[]>([]) as Ref<T[]>
  const state = ref(initial ?? null) as Ref<T>

  function clone(value: T): T {
    return JSON.parse(JSON.stringify(value)) as T
  }

  function init(initial: T) {
    past.value = []
    future.value = []
    state.value = clone(initial)
  }

  function commit(mutator: (draft: T) => void) {
    past.value.push(clone(state.value))
    future.value = []
    const next = clone(state.value)
    mutator(next)
    state.value = next
  }

  function undo() {
    if (past.value.length === 0) {
      return
    }
    
    const prev = past.value.pop()!
    future.value.unshift(clone(state.value))
    state.value = clone(prev)
  }

  function redo() {
    if (future.value.length === 0) {
      return
    }
    
    const next = future.value.shift()!
    past.value.push(clone(state.value))
    state.value = clone(next)
  }

  const canUndo = computed(() => past.value.length > 0)
  const canRedo = computed(() => future.value.length > 0)

  return { state, init, commit, undo, redo, canUndo, canRedo }
}
