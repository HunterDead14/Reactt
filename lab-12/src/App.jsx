import { useState } from 'react'
import HistoryButtons from './components/HistoryButtons.jsx'
import OrderBoard from './components/OrderBoard.jsx'
import OrderComposer from './components/OrderComposer.jsx'
import OrderDetails from './components/OrderDetails.jsx'
import QueueProvider from './model/QueueProvider.jsx'

/**
 * Сторінка «Черга замовлень». Чергу зберігає QueueProvider, а App — лише id
 * замовлення, відкритого в «Деталях». У історію черги цей id не входить:
 * «Скасувати дію» не закриває й не відкриває «Деталі».
 */
export default function App() {
  const [openedId, setOpenedId] = useState(null)

  return (
    <QueueProvider>
      <div className="app">
        <header className="app-header">
          <h1>Черга замовлень</h1>
          <p className="lead">
            Нове замовлення приймають у формі, а далі воно йде колонками зліва
            направо.
          </p>
        </header>
        <div className="workspace">
          <OrderComposer />
          <main className="queue">
            <HistoryButtons />
            <OrderDetails
              orderId={openedId}
              onClose={() => setOpenedId(null)}
            />
            <OrderBoard onOpen={(order) => setOpenedId(order.id)} />
          </main>
        </div>
      </div>
    </QueueProvider>
  )
}
