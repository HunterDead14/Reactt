import { useStopList } from '../model/stopListContext.js'
import StopListPanel from './StopListPanel.jsx'

/**
 * Контейнер панелі «Стоп-лист»: бере стоп-лист із контексту через
 * useStopList() і передає його презентаційній панелі пропсами. Так App
 * може поставити панель у шапку, не викликаючи хуків.
 */
export default function StopList() {
  const { stopped, toggle } = useStopList()

  return <StopListPanel stopped={stopped} onToggle={toggle} />
}
