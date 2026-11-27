import { useReducer } from 'react'
import { loadOrders } from '../data/orders.js'
import {
  QueueContext,
  QueueDispatchContext,
} from './queueContext.js'
import { createInitialState, queueReducer } from './queueReducer.js'
import { createHistory, withUndo } from './withUndo.js'

// Створюється один раз, під час імпорту: у кожному рендері провайдера
// useReducer отримує той самий ред'юсер.
const undoableQueue = withUndo(queueReducer)

/**
 * Компонент-провайдер черги: зберігає стан черги й передає його через
 * QueueContext і QueueDispatchContext своїм children. Сам більше нічого не
 * рендерить.
 */
export default function QueueProvider({ children }) {
  const [history, dispatch] = useReducer(undoableQueue, null, () =>
    createHistory(createInitialState(loadOrders())),
  )
  const queue = history.present

  return (
    <QueueContext
      value={{
        queue,
        canUndo: history.past.length > 0,
        canRedo: history.future.length > 0,
      }}
    >
      <QueueDispatchContext value={dispatch}>{children}</QueueDispatchContext>
    </QueueContext>
  )
}
