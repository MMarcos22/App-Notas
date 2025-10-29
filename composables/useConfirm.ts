import { reactive, readonly } from 'vue'

type ConfirmTone = 'default' | 'danger'

interface ConfirmOptions {
  title?: string
  description?: string
  confirmText?: string
  cancelText?: string
  tone?: ConfirmTone
}

interface ConfirmState extends Required<ConfirmOptions> {
  visible: boolean
  resolve?: (value: boolean) => void
}

const defaultState: ConfirmState = {
  visible: false,
  title: '¿Estás seguro?',
  description: '',
  confirmText: 'Aceptar',
  cancelText: 'Cancelar',
  tone: 'default'
}

const state = reactive<ConfirmState>({ ...defaultState })

export const useConfirmState = () => readonly(state)

export const useConfirm = () => {
  const open = (options: ConfirmOptions = {}) => {
    if (state.visible && state.resolve) {
      state.resolve(false)
    }

    return new Promise<boolean>(resolve => {
      Object.assign(state, defaultState, options, {
        visible: true,
        resolve
      })
    })
  }

  const confirm = () => {
    state.resolve?.(true)
    Object.assign(state, defaultState)
  }

  const cancel = () => {
    state.resolve?.(false)
    Object.assign(state, defaultState)
  }

  return { open, confirm, cancel }
}
