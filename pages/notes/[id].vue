<template>
  <div class="page" :class="{ 'page--empty': !isValid }">
    <div v-if="!store.ready" class="page__hint">Загрузка…</div>

    <div v-else-if="!isValid" class="page__hint">
      <h2 class="page__hint-title">Заметка не найдена.</h2>
      <AppButton to="/">На главную</AppButton>
    </div>

    <form v-else class="form" @submit.prevent="onSave">
      <div class="form__toolbar">
        <button type="button" class="link-back" @click="onBackToList">
          <ArrowLeft :size="18" />
          <span>К списку</span>
        </button>
        <div class="form__toolbar-actions">
          <AppButton
            variant="ghost"
            size="icon"
            :disabled="!canUndo"
            aria-label="Отменить изменение (Ctrl+Z)"
            @click="undo"
          >
            <Undo2 :size="18" />
          </AppButton>
          <AppButton
            variant="ghost"
            size="icon"
            :disabled="!canRedo"
            aria-label="Вернуть отменённое (Ctrl+Shift+Z)"
            @click="redo"
          >
            <Redo2 :size="18" />
          </AppButton>
        </div>
      </div>
      <AppInput
        id="note-title"
        v-model="titleNote"
        placeholder="Название заметки"
        autocomplete="off"
        @blur="commitNoteTitle"
      />
      <h2 class="form__subtitle">Задачи</h2>
      <TodoListEdit
        :todos="note.todos"
        @toggle="toggleTodo"
        @remove="removeTodo"
        @add="addTodo"
        @commit-todo-title="commitTodoTitle"
      />
      <div class="form__actions">
        <AppButton type="submit">Сохранить</AppButton>
        <AppButton variant="ghost" @click="onCancel" :disabled="!isDirty()">Отменить</AppButton>
        <AppButton v-if="!isNew" variant="danger" @click="onDelete">Удалить</AppButton>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft, Undo2, Redo2 } from 'lucide-vue-next'
import { cloneNote } from '~/domain/note'
import { useNotesStore } from '~/stores/notes'

const router = useRouter()
const store = useNotesStore()
const { ask } = useConfirmDialog()

const isValid = computed(() => {
  if (!store.ready) {
    return false
  } else if (isNew.value) {
    return true
  }
  
  return !!store.byId(paramId.value)
})

const {
  paramId,
  isNew,
  titleNote,
  note,
  canUndo,
  canRedo,
  undo,
  redo,
  commitNoteTitle,
  toggleTodo    ,
  removeTodo,
  addTodo,
  commitTodoTitle,
  isDirty,
  markSaved,
  resetDraft,
} = useNoteDraft(isValid)

const pageTitle = computed(() => {
  const title = note.value?.title?.trim()
  
  if (title) {
    return `${title} — редактирование`
  }
  
  return isNew.value ? 'Новая заметка' : 'Редактирование'
})

useHead(() => ({ title: pageTitle.value }))

async function onBackToList() {
  if (isDirty()) {
    const ok = await ask({
      title: 'Уйти без сохранения?',
      message: 'Несохранённые изменения будут потеряны.',
      confirmLabel: 'Да',
      cancelLabel: 'Нет',
      danger: true,
    })
    
    if (!ok) {
      return
    }
  }
  router.push('/')
}

async function onSave() {
  commitNoteTitle()
  store.upsertNote(cloneNote(note.value))
  markSaved()
  
  router.push('/')
}

async function onCancel() {
  if (isDirty()) {
    const ok = await ask({
      title: isNew.value ? 'Очистить заметку?' : 'Сбросить изменения?',
      message: isNew.value
        ? 'Все введённые данные будут удалены.'
        : 'Все изменения будут отменены, данные вернутся к сохранённому состоянию.',
      confirmLabel: isNew.value ? 'Очистить' : 'Сбросить',
      cancelLabel: 'Продолжить',
      danger: true,
    })
    
    if (!ok) {
      return
    }
  }

  resetDraft()
}

async function onDelete() {
  const ok = await ask({
    title: 'Удалить заметку?',
    message: 'Заметка будет удалена без возможности восстановления.',
    confirmLabel: 'Удалить',
    cancelLabel: 'Отмена',
    danger: true,
  })
  
  if (!ok) {
    return
  } else if (!isNew.value) {
    store.removeNote(paramId.value)
  }
  
  await router.push('/')
}
</script>

<style scoped lang="scss">
.page {
	@include container;
	flex: 1;

	&--empty {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}
}

.page__hint {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	gap: 1rem;
	margin: 0;
	color: $color-text-muted;

	&-title {
		margin: 0;
		color: $color-text;
		font-size: 1.5rem;
		font-weight: 600;
	}
}

.form {
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
	max-width: 720px;
}

.form__toolbar {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
	gap: 0.75rem;
	margin-bottom: 1rem;
}

.link-back {
	display: flex;
	align-items: center;
	gap: 0.3rem;
	color: $color-text-muted;
	font-weight: 600;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;

	&:hover {
		color: $color-accent;
	}
}

.form__subtitle {
	margin: 1rem 0 0;
	font-size: 1rem;
	font-weight: 600;
}

.form__toolbar-actions {
	display: flex;
	gap: 0.5rem;
}

.form__actions {
	display: flex;
	flex-wrap: wrap;
	justify-content: end;
	align-items: center;
	gap: 0.6rem;
	padding-top: 1rem;
	margin-top: 1.25rem;
	border-top: 1px solid $color-border;
}
</style>
