<template>
  <div class="layout">
    <header class="layout__header">
      <div class="layout__inner">
        <NuxtLink to="/" class="layout__brand">Заметки</NuxtLink>
      </div>
    </header>
    <main class="layout__main">
      <slot />
    </main>
    <ConfirmDialog />
  </div>
</template>

<style scoped lang="scss">
.layout {
	display: flex;
	flex-direction: column;
	min-height: 100vh;
}

.layout__header {
	background: rgba($color-surface, .85);
	border-bottom: 1px solid $color-border;
	backdrop-filter: blur(10px);
}

.layout__inner {
	@include container;
	padding-block: 1rem 1.25rem;
}

.layout__brand {
	color: $color-text;
	font-size: 1.35rem;
	font-weight: 700;
	letter-spacing: -.02em;

	&:hover {
		color: $color-accent;
	}
}

.layout__main {
	display: flex;
	flex: 1;
	padding-block: 1.5rem 2.5rem;
}
</style>
