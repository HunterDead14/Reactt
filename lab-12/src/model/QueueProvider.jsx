import { useState } from 'react'
import { QueueStoreContext } from './queueContext.js'
import { createQueueStore } from './queueStore.js'

/**
 * Компонент-провайдер черги: створює сховище Zustand і тримає його весь час,
 * поки провайдер на сторінці, а через контекст передає саме сховище своїм
 * children. Сам більше нічого не рендерить.
 */
export default function QueueProvider({ children }) {
  const [store] = useState(createQueueStore)

  return <QueueStoreContext value={store}>{children}</QueueStoreContext>
}
