import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import UsersPage from '../pages/UsersPage'

const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/users" element={<UsersPage />} />
      <Route path="*" element={<Navigate to="/users" replace />} />
    </Routes>
  )
}

export default AppRouter
