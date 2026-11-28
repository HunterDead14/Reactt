import { createContext, use } from 'react'
import { useStore } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

/**
 * §4.9. Через контекст передається саме сховище Zustand, а не стан, як у
 * посібнику Zustand «Initialize state with props». Компоненти читають
 * сховище лише через хуки useQueue і useQueueDispatch.
 */
export const QueueStoreContext = createContext(null)

function useQueueStore(hookName) {
  const store = use(QueueStoreContext)
  if (store === null) {
    throw new Error(`${hookName} must be used within a QueueProvider`)
  }
  return store
}

/** { queue, canUndo, canRedo } з найближчого QueueProvider. */
export function useQueue() {
  const store = useQueueStore('useQueue')
  // Селектор повертає новий об'єкт, тому useShallow порівнює його поля
  // поверхнево: без нього React нескінченно бачив би новий snapshot.
  return useStore(
    store,
    useShallow((state) => ({
      queue: state.history.present,
      canUndo: state.history.past.length > 0,
      canRedo: state.history.future.length > 0,
    })),
  )
}

/** dispatch ред'юсера черги з найближчого QueueProvider. */
export function useQueueDispatch() {
  const store = useQueueStore('useQueueDispatch')
  return useStore(store, (state) => state.dispatch)
}
