<template>
  <ul class="preview" aria-label="Краткий список задач">
    <li v-for="item in visible" :key="item.id" class="preview__row">
      <span class="preview__check" :data-done="item.completed" aria-hidden="true" />
      <span class="preview__text" :class="{ 'preview__text--done': item.completed }">
        {{ item.text.trim() || 'Без названия' }}
      </span>
    </li>
    <li v-if="hiddenCount > 0" class="preview__more">+ ещё {{ hiddenCount }}</li>
    <li v-if="todos.length === 0" class="preview__empty">Нет задач</li>
  </ul>
</template>

<script setup lang="ts">
import type { TodoItem } from '~/domain/note'

const props = withDefaults(
  defineProps<{
    todos: TodoItem[]
    maxItems?: number
  }>(),
  { maxItems: 4 },
)

const visible = computed(() => props.todos.slice(0, props.maxItems))

const hiddenCount = computed(() => Math.max(0, props.todos.length - props.maxItems))
</script>

<style scoped lang="scss">
.preview {
	padding: 0;
	margin: 0;
	list-style: none;
}

.preview__row {
	display: flex;
	align-items: flex-start;
	gap: 0.5rem;
	padding: 0.25rem 0;
	font-size: 0.9rem;
}

.preview__check {
	display: flex;
	justify-content: center;
	align-items: center;
	flex-shrink: 0;
	width: 1rem;
	height: 1rem;
	margin-top: 0.15rem;
	background: $color-surface-elevated;
	border: 2px solid $color-border;
	border-radius: 4px;
	pointer-events: none;

	&[data-done="true"] {
		background: rgba($color-success, 0.25);
		border-color: $color-success;

		&::after {
			content: "";
			display: block;
			width: 0.25rem;
			height: 0.55rem;
			border: 2px solid $color-success;
			border-top: none;
			border-left: none;
			transform: rotate(45deg) translateY(-0.05rem);
		}
	}
}

.preview__text {
	color: $color-text-muted;
	word-break: break-word;

	&--done {
		text-decoration: line-through;
		opacity: 0.75;
	}
}

.preview__more {
	padding-top: 0.35rem;
	color: $color-text-muted;
	font-size: 0.85rem;
	font-style: italic;
}

.preview__empty {
	color: $color-text-muted;
	font-size: 0.9rem;
	font-style: italic;
}
</style>
