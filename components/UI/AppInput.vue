<template>
  <input
    class="input"
    :class="{ 'input--done': done }"
    :value="modelValue"
    v-bind="$attrs"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue?: string
    done?: boolean
  }>(),
  {
    modelValue: '',
    done: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<style scoped lang="scss">
.input {
	width: 100%;
	padding: 0.45rem 0.6rem;
	color: $color-text;
	font: inherit;
	font-weight: 600;
	background: $color-bg;
	background: $color-surface;
	border: 1px solid $color-border;
	border-radius: $radius-sm;

	&::placeholder {
		font-weight: 500;
	}

	&::placeholder {
		color: $color-text-muted;
		opacity: 0.8;
	}

	&:focus {
		box-shadow: 0 0 0 1px rgba($color-accent, 0.35);
		border-color: $color-accent;
		outline: none;
	}
}

.input--done {
	text-decoration: line-through;
	opacity: 0.75;
}
</style>
