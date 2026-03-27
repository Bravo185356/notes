<template>
  <div class="editor">
    <ul class="editor__list" aria-label="Редактирование задач">
      <li v-for="todo in todos" :key="todo.id" class="editor__row">
        <AppCheckbox
          :checked="todo.completed"
          @change="emit('toggle', todo.id)"
        >
          Выполнено
        </AppCheckbox>
        <AppInput
          v-model="todoTitles[todo.id]"
          class="editor__input-todo"
          :done="todo.completed"
          placeholder="Текст задачи"
          @input="(e: InputEvent) => onInput(todo.id, e)"
          @blur="onBlur(todo.id)"
        />
        <AppButton
          variant="danger"
          size="icon"
          aria-label="Удалить задачу"
          class="editor__button-remove"
          @click="emit('remove', todo.id)"
        >
          <Trash2 :size="20" />
        </AppButton>
      </li>
    </ul>
    <AppButton 
      variant="dashed" 
      class="editor__todo-add" 
      @click="emit('add')"
    >
      <Plus :size="16" />
      <span class="editor__todo-add-text">Добавить задачу</span>
    </AppButton>
  </div>
</template>

<script setup lang="ts">
import { Trash2, Plus } from 'lucide-vue-next'
import type { TodoItem } from '~/domain/note'

const props = defineProps<{
  todos: TodoItem[]
}>()

const emit = defineEmits<{
  toggle: [id: string]
  remove: [id: string]
  add: []
  'commit-todo-title': [id: string, text: string]
}>()

const todoTitles = reactive<Record<string, string>>({})

watch(() => props.todos,
  () => {
    for (const t of props.todos) {
      todoTitles[t.id] = t.text
    }
	// Удаляем задачи, которых нет в props.todos. Нужно для undo, чтобы в todoTitles не было id, которых нет в props.todos.
    for (const id of Object.keys(todoTitles)) {
      if (!props.todos.some((t) => t.id === id)) {
        delete todoTitles[id]
      }
    }
  },
  { deep: true, immediate: true },
)

const inputTimers: Record<string, ReturnType<typeof setTimeout>> = {}

function onInput(id: string, e: InputEvent) {
  const text = (e.target as HTMLInputElement).value
  
  if (inputTimers[id]) {
    clearTimeout(inputTimers[id])
  }
  
  inputTimers[id] = setTimeout(() => emit('commit-todo-title', id, text), 300)
}

function onBlur(id: string) {
  if (inputTimers[id]) {
    clearTimeout(inputTimers[id])
    delete inputTimers[id]
  }
  
  emit('commit-todo-title', id, todoTitles[id] ?? '')
}
</script>

<style scoped lang="scss">
.editor__list {
	padding: 0;
	margin: 0;
	list-style: none;
}

.editor__row {
	display: flex;
	align-items: center;
	gap: 0.5rem;
	margin-bottom: 0.5rem;
}

.editor__input-todo {
	flex: 1;
	min-width: 0;
	height: 2.25rem;
}

.editor__todo-add {
	height: 2.5rem;
	margin-top: 0.35rem;
	font-size: 0.9rem;
}

.editor__todo-add-text {
	margin-left: 0.2rem;
}

.editor__button-remove {
	height: 2.25rem;
}
</style>
