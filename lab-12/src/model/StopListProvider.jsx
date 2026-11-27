import { useState } from 'react'
import { StopListContext } from './stopListContext.js'

/**
 * Провайдер стоп-листа: зберігає назви того, що закінчилося, і передає
 * { stopped, toggle } через StopListContext своїм children. На початку
 * стоп-лист порожній і ніде не зберігається.
 */
export default function StopListProvider({ children }) {
  const [stopped, setStopped] = useState([])

  function toggle(name) {
    setStopped((names) =>
      names.includes(name)
        ? names.filter((stoppedName) => stoppedName !== name)
        : [...names, name],
    )
  }

  return (
    <StopListContext value={{ stopped, toggle }}>{children}</StopListContext>
  )
}
