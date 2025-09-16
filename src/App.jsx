import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import RosterBuilder from './pages/RosterBuilder'
import PlayerComparison from './pages/PlayerComparison'
import Watchlists from './pages/Watchlists'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/roster" element={<RosterBuilder />} />
          <Route path="/compare" element={<PlayerComparison />} />
          <Route path="/watchlists" element={<Watchlists />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App