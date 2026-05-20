import React from 'react'
import { ToastProvider } from './context/toast.context'
import AppRouter from './router/AppRouter'

const App: React.FC = () => {
  return (
    <ToastProvider>
      <AppRouter />
    </ToastProvider>
  )
}

export default App
