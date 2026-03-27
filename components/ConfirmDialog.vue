<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="open"
        class="overlay"
        role="presentation"
        @click.self="cancel"
      >
        <div
          class="dialog"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          :aria-describedby="descId"
        >
          <h2 :id="titleId" class="dialog__title">{{ title }}</h2>
          <p :id="descId" class="dialog__text">{{ message }}</p>
          <div class="dialog__actions">
            <AppButton :variant="danger ? 'danger' : 'primary'" @click="confirm">{{ confirmLabel }}</AppButton>
            <AppButton variant="ghost" @click="cancel">{{ cancelLabel }}</AppButton>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const {
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  danger,
  confirm,
  cancel,
} = useConfirmDialog()

const titleId = 'confirm-dialog-title'
const descId = 'confirm-dialog-desc'

watch(open, (v) => {
  if (!import.meta.client) return
  document.body.style.overflow = v ? 'hidden' : ''
})

function onEscape(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) cancel()
}

onMounted(() => {
  window.addEventListener('keydown', onEscape)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onEscape)
})
</script>

<style scoped lang="scss">
.overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.55);
}

.dialog {
  width: min(100%, 420px);
  padding: 1.35rem 1.35rem 1.15rem;
  border-radius: $radius-lg;
  background: $color-surface;
  border: 1px solid $color-border;
  box-shadow: $shadow-card;
}

.dialog__title {
  margin: 0 0 0.5rem;
  font-size: 1.15rem;
  font-weight: 600;
}

.dialog__text {
  margin: 0 0 1.25rem;
  color: $color-text-muted;
  font-size: 0.95rem;
}

.dialog__actions {
  display: flex;
  gap: 0.5rem;

  > * {
    flex: 1;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
