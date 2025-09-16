import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import PlayerAvatar from '../components/PlayerAvatar'
import { 
  Plus, 
  Star, 
  Trash2, 
  Users, 
  Shield,
  Globe,
  Search,
  X
} from 'lucide-react'

const Watchlists = () => {
  const { mockData, watchlists, addToWatchlist, removeFromWatchlist } = useApp()
  const [selectedWatchlist, setSelectedWatchlist] = useState(watchlists[0]?.watchlistId || null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [addItemType, setAddItemType] = useState('players')

  const currentWatchlist = watchlists.find(wl => wl.watchlistId === selectedWatchlist)

  const getWatchlistItems = (watchlist) => {
    const items = []
    
    // Add players
    watchlist.playerIds.forEach(playerId => {
      const player = mockData.players.find(p => p.playerId === playerId)
      if (player) {
        items.push({ ...player, type: 'player' })
      }
    })
    
    // Add teams
    watchlist.teamIds.forEach(teamId => {
      const team = mockData.teams.find(t => t.teamId === teamId)
      if (team) {
        items.push({ ...team, type: 'team' })
      }
    })
    
    // Add leagues
    watchlist.leagueIds.forEach(leagueId => {
      const league = mockData.leagues.find(l => l.leagueId === leagueId)
      if (league) {
        items.push({ ...league, type: 'league' })
      }
    })
    
    return items
  }

  const getFilteredSearchItems = () => {
    if (!searchTerm) return []
    
    const searchLower = searchTerm.toLowerCase()
    let items = []
    
    if (addItemType === 'players') {
      items = mockData.players
        .filter(p => p.name.toLowerCase().includes(searchLower))
        .map(p => ({ ...p, type: 'player' }))
    } else if (addItemType === 'teams') {
      items = mockData.teams
        .filter(t => t.name.toLowerCase().includes(searchLower))
        .map(t => ({ ...t, type: 'team' }))
    } else if (addItemType === 'leagues') {
      items = mockData.leagues
        .filter(l => l.name.toLowerCase().includes(searchLower))
        .map(l => ({ ...l, type: 'league' }))
    }
    
    return items.slice(0, 5)
  }

  const handleAddToWatchlist = (item) => {
    if (currentWatchlist) {
      addToWatchlist(currentWatchlist.watchlistId, item)
      setSearchTerm('')
      setShowAddModal(false)
    }
  }

  const handleRemoveFromWatchlist = (item) => {
    if (currentWatchlist) {
      const itemType = item.type === 'player' ? 'playerIds' : 
                      item.type === 'team' ? 'teamIds' : 'leagueIds'
      const itemId = item.playerId || item.teamId || item.leagueId
      removeFromWatchlist(currentWatchlist.watchlistId, itemId, itemType)
    }
  }

  const getItemIcon = (type) => {
    switch (type) {
      case 'player': return Users
      case 'team': return Shield
      case 'league': return Globe
      default: return Star
    }
  }

  const getTeamName = (teamId) => {
    const team = mockData.teams.find(t => t.teamId === teamId)
    return team ? team.name : 'Unknown'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Watchlists</h1>
          <p className="text-text-secondary mt-1">
            Keep track of your favorite players, teams, and leagues.
          </p>
        </div>
        
        <button
          onClick={() => setShowAddModal(true)}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-80 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add to Watchlist
        </button>
      </div>

      {/* Watchlist Selection */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {watchlists.map(watchlist => (
          <button
            key={watchlist.watchlistId}
            onClick={() => setSelectedWatchlist(watchlist.watchlistId)}
            className={`
              flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-colors
              ${selectedWatchlist === watchlist.watchlistId
                ? 'bg-primary text-white'
                : 'bg-surface text-text-primary hover:bg-gray-100'
              }
            `}
          >
            {watchlist.name}
          </button>
        ))}
      </div>

      {/* Watchlist Content */}
      {currentWatchlist && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">
              {currentWatchlist.name}
            </h2>
            <div className="text-sm text-text-secondary">
              {getWatchlistItems(currentWatchlist).length} items
            </div>
          </div>

          <div className="space-y-3">
            {getWatchlistItems(currentWatchlist).length === 0 ? (
              <div className="text-center py-12">
                <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">
                  Empty Watchlist
                </h3>
                <p className="text-text-secondary mb-4">
                  Add players, teams, or leagues to start tracking them.
                </p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-80 transition-colors"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Items
                </button>
              </div>
            ) : (
              getWatchlistItems(currentWatchlist).map((item, index) => {
                const Icon = getItemIcon(item.type)
                
                return (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <Icon className="h-5 w-5 text-text-secondary" />
                      
                      <div>
                        {item.type === 'player' ? (
                          <div>
                            <p className="font-medium text-text-primary">{item.name}</p>
                            <p className="text-sm text-text-secondary">
                              {item.position} • {getTeamName(item.teamId)}
                            </p>
                          </div>
                        ) : (
                          <div>
                            <p className="font-medium text-text-primary">{item.name}</p>
                            <p className="text-sm text-text-secondary capitalize">
                              {item.type}
                              {item.type === 'team' && item.leagueId && 
                                ` • ${mockData.leagues.find(l => l.leagueId === item.leagueId)?.name}`
                              }
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleRemoveFromWatchlist(item)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-full transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )
              })
            )}
          </div>
        </Card>
      )}

      {/* Add to Watchlist Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowAddModal(false)} />
            
            <Card className="relative w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">Add to Watchlist</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Type
                  </label>
                  <select
                    value={addItemType}
                    onChange={(e) => setAddItemType(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="players">Players</option>
                    <option value="teams">Teams</option>
                    <option value="leagues">Leagues</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Search
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
                    <input
                      type="text"
                      placeholder={`Search ${addItemType}...`}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {getFilteredSearchItems().map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleAddToWatchlist(item)}
                      className="w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors flex items-center space-x-3"
                    >
                      {item.type === 'player' ? (
                        <PlayerAvatar player={item} size="small" showName={true} />
                      ) : (
                        <div className="flex items-center space-x-3">
                          <div className="h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center">
                            {React.createElement(getItemIcon(item.type), { className: "h-4 w-4 text-gray-500" })}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text-primary">{item.name}</p>
                            <p className="text-xs text-text-secondary capitalize">{item.type}</p>
                          </div>
                        </div>
                      )}
                    </button>
                  ))}
                  
                  {searchTerm && getFilteredSearchItems().length === 0 && (
                    <p className="text-center text-text-secondary py-4">
                      No {addItemType} found
                    </p>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}

export default Watchlists