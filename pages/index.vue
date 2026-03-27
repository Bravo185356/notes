<template>
  <div class="page">
    <div class="page__top">
      <h1 class="page__title">Все заметки</h1>
      <AppButton to="/notes/new">Новая заметка</AppButton>
    </div>

    <p v-if="!store.ready" class="page__hint">Загрузка…</p>

    <ul v-else-if="notes.length > 0" class="page__grid">
      <li v-for="note in notes" :key="note.id">
        <NoteCard :note="note" @delete="onDelete(note)" />
      </li>
    </ul>

    <p v-else class="page__empty">Пока нет заметок. Создайте первую.</p>
  </div>
</template>

<script setup lang="ts">
import { type Note } from '~/domain/note'
import { useNotesStore } from '~/stores/notes'

const store = useNotesStore()
const { ask } = useConfirmDialog()

useHead(() => ({
  title: 'Все заметки',
}))

const notes = computed(() => store.sortedByUpdated)

async function onDelete(note: Note) {
  const ok = await ask({
    title: 'Удалить заметку?',
    message: `«${note.title.trim() || 'Без названия'}» будет удалена без возможности восстановления.`,
    confirmLabel: 'Удалить',
    cancelLabel: 'Отмена',
    danger: true,
  })
  
  if (ok) {
	  store.removeNote(note.id)
  }
}
</script>

<style scoped lang="scss">
.page {
	@include container;
}

.page__top {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
	gap: 1rem;
	margin-bottom: 1.5rem;
}

.page__title {
	margin: 0;
	font-size: clamp(1.35rem, 3vw, 1.65rem);
	font-weight: 700;
}

.page__grid {
	display: flex;
	flex-direction: column;
	gap: 1rem;
	padding: 0;
	margin: 0;
	list-style: none;
}

.page__empty,
.page__hint {
	margin: 0;
	color: $color-text-muted;
	font-size: 1rem;
}
</style>
