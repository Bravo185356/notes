<template>
  <article class="card">
    <div class="card__head">
      <h2 class="card__title">
        <NuxtLink :to="`/notes/${note.id}`" class="card__link">
          {{ displayTitle }}
        </NuxtLink>
      </h2>
      <div class="card__actions">
        <NuxtLink :to="`/notes/${note.id}`" class="link-btn">Изменить</NuxtLink>
        <button type="button" class="link-btn link-btn--danger" @click="emit('delete')">
          Удалить
        </button>
      </div>
    </div>
    <TodoListPreview :todos="note.todos" :max-items="4" />
  </article>
</template>

<script setup lang="ts">
import type { Note } from '~/domain/note'

const props = defineProps<{
  note: Note
}>()

const emit = defineEmits<{
  delete: []
}>()

const displayTitle = computed(() => {
  const title = props.note.title.trim()
  return title.length > 0 ? title : 'Без названия'
})
</script>

<style scoped lang="scss">
@use "sass:color";

.card {
	padding: 1.1rem 1.2rem;
	background: $color-surface;
	box-shadow: $shadow-card;
	border: 1px solid $color-border;
	border-radius: $radius-lg;
	transition: border-color $transition-fast,
	transform $transition-fast;

	&:hover {
		border-color: rgba($color-accent, .35);
	}
}

.card__head {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: flex-start;
	gap: .75rem;
	margin-bottom: .75rem;
}

.card__title {
	flex: 1;
	min-width: 0;
	margin: 0;
	font-size: 1.1rem;
	font-weight: 600;
	line-height: 1.3;
}

.card__link {
	color: inherit;

	&:hover {
		color: $color-accent;
	}
}

.card__actions {
	display: flex;
	flex-wrap: wrap;
	gap: .65rem;
}

.link-btn {
	padding: 0;
	color: $color-accent;
	font-size: .875rem;
	font-weight: 600;
	background: none;
	border: none;
	cursor: pointer;

	&:hover {
		text-decoration: underline;
	}

	&:focus-visible {
		@include focus-ring;
		border-radius: $radius-sm;
	}
}

.link-btn--danger {
	color: color.adjust($color-danger, $lightness: 8%);
}
</style>
