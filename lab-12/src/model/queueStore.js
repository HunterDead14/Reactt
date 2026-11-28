import { createStore } from 'zustand/vanilla'
import { loadOrders } from '../data/orders.js'
import { createInitialState, queueReducer } from './queueReducer.js'
import { createHistory, withUndo } from './withUndo.js'

// Створюється один раз, під час імпорту: усі сховища отримують той самий
// ред'юсер з історією.
const undoableQueue = withUndo(queueReducer)

/**
 * §4.9. Створює сховище черги: історію { past, present, future } і dispatch,
 * який обчислює нову історію через withUndo(queueReducer). Ред'юсери не
 * змінюються.
 *
 * Сховище створює QueueProvider — одне на кожен провайдер, а не одне на
 * модуль: інакше всі тести файлу ділили б одну чергу.
 */
export function createQueueStore() {
  return createStore((set, get) => ({
    history: createHistory(createInitialState(loadOrders())),
    dispatch(action) {
      const history = get().history
      const next = undoableQueue(history, action)
      // Якщо ред'юсер повернув ту саму історію, нічого не змінилося.
      if (next !== history) set({ history: next })
    },
  }))
}
