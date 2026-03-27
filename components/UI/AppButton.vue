<template>
  <component
    :is="tag"
    class="btn"
    :class="[variantClass, sizeClass, { 'btn--fluid': fluid }]"
    v-bind="attrs"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
type Variant = 'primary' | 'ghost' | 'danger' | 'dashed'
type Size = 'md' | 'sm' | 'icon'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    size?: Size
    to?: string
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    fluid?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
    fluid: false,
  },
)

const tag = computed(() => (props.to ? resolveComponent('NuxtLink') : 'button'))

const variantClass = computed(() => `btn--${props.variant}`)
const sizeClass = computed(() => {
  if (props.size === 'sm') return 'btn--small'
  if (props.size === 'icon') return 'btn--icon'
  return undefined
})

const attrs = computed(() => {
  if (props.to) {
    return { to: props.to }
  }
  return { type: props.type, disabled: props.disabled }
})
</script>
