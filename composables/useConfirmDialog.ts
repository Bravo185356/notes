let resolver: ((value: boolean) => void) | null = null

export function useConfirmDialog() {
  const open = useState('confirm-dialog-open', () => false)
  const title = useState('confirm-dialog-title', () => '')
  const message = useState('confirm-dialog-message', () => '')
  const confirmLabel = useState('confirm-dialog-confirm-label', () => 'Подтвердить')
  const cancelLabel = useState('confirm-dialog-cancel-label', () => 'Отмена')
  const danger = useState('confirm-dialog-danger', () => false)

  function ask(options: {
    title: string
    message: string
    confirmLabel?: string
    cancelLabel?: string
    danger?: boolean
  }): Promise<boolean> {
    title.value = options.title
    message.value = options.message
    confirmLabel.value = options.confirmLabel ?? 'Подтвердить'
    cancelLabel.value = options.cancelLabel ?? 'Отмена'
    danger.value = options.danger ?? false
    open.value = true
    
    return new Promise((resolve) => {
      resolver = resolve
    })
  }

  function confirm() {
    open.value = false
    resolver?.(true)
    resolver = null
  }

  function cancel() {
    open.value = false
    resolver?.(false)
    resolver = null
  }

  return {
    open,
    title,
    message,
    confirmLabel,
    cancelLabel,
    danger,
    ask,
    confirm,
    cancel,
  }
}
