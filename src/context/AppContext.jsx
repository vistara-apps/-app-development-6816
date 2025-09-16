import React, { createContext, useContext, useState, useEffect } from 'react'
import { mockData } from '../data/mockData'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'user@example.com',
    subscriptionTier: 'Premium',
    watchlistIds: ['1'],
    teamIds: ['1']
  })

  const [watchlists, setWatchlists] = useState(mockData.watchlists)
  const [fantasyTeams, setFantasyTeams] = useState(mockData.fantasyTeams)
  const [selectedPlayers, setSelectedPlayers] = useState([])

  const addToWatchlist = (watchlistId, item) => {
    setWatchlists(prev => prev.map(wl => {
      if (wl.watchlistId === watchlistId) {
        const itemType = item.playerId ? 'playerIds' : item.teamId ? 'teamIds' : 'leagueIds'
        const itemId = item.playerId || item.teamId || item.leagueId
        
        if (!wl[itemType].includes(itemId)) {
          return {
            ...wl,
            [itemType]: [...wl[itemType], itemId]
          }
        }
      }
      return wl
    }))
  }

  const removeFromWatchlist = (watchlistId, itemId, itemType) => {
    setWatchlists(prev => prev.map(wl => {
      if (wl.watchlistId === watchlistId) {
        return {
          ...wl,
          [itemType]: wl[itemType].filter(id => id !== itemId)
        }
      }
      return wl
    }))
  }

  const addPlayerToRoster = (playerId) => {
    if (selectedPlayers.length < 11 && !selectedPlayers.find(p => p.playerId === playerId)) {
      const player = mockData.players.find(p => p.playerId === playerId)
      if (player) {
        setSelectedPlayers(prev => [...prev, player])
      }
    }
  }

  const removePlayerFromRoster = (playerId) => {
    setSelectedPlayers(prev => prev.filter(p => p.playerId !== playerId))
  }

  const value = {
    user,
    watchlists,
    fantasyTeams,
    selectedPlayers,
    addToWatchlist,
    removeFromWatchlist,
    addPlayerToRoster,
    removePlayerFromRoster,
    mockData
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}