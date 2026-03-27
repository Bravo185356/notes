<template>
  <label class="checkbox">
    <input 
      type="checkbox"
      class="checkbox__input" 
      v-bind="$attrs" 
    />
  </label>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })
</script>

<style scoped lang="scss">
.checkbox {
	display: flex;
	align-items: center;
	flex-shrink: 0;
	cursor: pointer;
}

.checkbox__input {
	width: 1.25rem;
	height: 1.25rem;
	cursor: pointer;
	accent-color: $color-success;
}
</style>
