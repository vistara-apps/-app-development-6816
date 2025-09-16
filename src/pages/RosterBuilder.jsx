import React, { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import PlayerAvatar from '../components/PlayerAvatar'
import StatDisplay from '../components/StatDisplay'
import { 
  Plus, 
  Minus, 
  Search, 
  Filter,
  Target,
  TrendingUp,
  Users,
  X
} from 'lucide-react'

const RosterBuilder = () => {
  const { mockData, selectedPlayers, addPlayerToRoster, removePlayerFromRoster } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPosition, setFilterPosition] = useState('all')
  const [filterTeam, setFilterTeam] = useState('all')

  const filteredPlayers = useMemo(() => {
    return mockData.players.filter(player => {
      const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPosition = filterPosition === 'all' || player.position === filterPosition
      const matchesTeam = filterTeam === 'all' || player.teamId === filterTeam
      
      return matchesSearch && matchesPosition && matchesTeam
    })
  }, [mockData.players, searchTerm, filterPosition, filterTeam])

  const getTeamName = (teamId) => {
    const team = mockData.teams.find(t => t.teamId === teamId)
    return team ? team.name : 'Unknown'
  }

  const isPlayerSelected = (playerId) => {
    return selectedPlayers.some(p => p.playerId === playerId)
  }

  const totalFantasyPoints = selectedPlayers.reduce((sum, player) => {
    return sum + player.predictedStats.fantasyPoints
  }, 0)

  const positions = ['all', 'Forward', 'Midfielder', 'Defender', 'Goalkeeper']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Roster Builder</h1>
        <p className="text-text-secondary mt-1">
          Build your ultimate fantasy football team. Select up to 11 players.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Player Selection */}
        <div className="xl:col-span-2 space-y-6">
          {/* Filters */}
          <Card>
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -y-1/2 h-4 w-4 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search players..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Position
                  </label>
                  <select
                    value={filterPosition}
                    onChange={(e) => setFilterPosition(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    {positions.map(position => (
                      <option key={position} value={position}>
                        {position === 'all' ? 'All Positions' : position}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="flex-1">
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Team
                  </label>
                  <select
                    value={filterTeam}
                    onChange={(e) => setFilterTeam(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="all">All Teams</option>
                    {mockData.teams.map(team => (
                      <option key={team.teamId} value={team.teamId}>
                        {team.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </Card>

          {/* Player List */}
          <Card>
            <h2 className="text-xl font-semibold text-text-primary mb-4">
              Available Players ({filteredPlayers.length})
            </h2>
            
            <div className="space-y-3">
              {filteredPlayers.map(player => (
                <div key={player.playerId} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-4 flex-1">
                    <PlayerAvatar player={player} showName={true} />
                    
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-text-secondary">Team</p>
                        <p className="text-sm font-medium text-text-primary">
                          {getTeamName(player.teamId)}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-xs text-text-secondary">Current Form</p>
                        <p className="text-sm font-medium text-text-primary">
                          {player.currentStats.goals}G, {player.currentStats.assists}A
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-xs text-text-secondary">Fantasy Points</p>
                        <p className="text-sm font-medium text-primary">
                          {player.predictedStats.fantasyPoints.toFixed(1)}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => isPlayerSelected(player.playerId) 
                      ? removePlayerFromRoster(player.playerId)
                      : addPlayerToRoster(player.playerId)
                    }
                    disabled={!isPlayerSelected(player.playerId) && selectedPlayers.length >= 11}
                    className={`
                      p-2 rounded-full transition-colors
                      ${isPlayerSelected(player.playerId)
                        ? 'bg-red-100 text-red-600 hover:bg-red-200'
                        : selectedPlayers.length >= 11
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-primary text-white hover:bg-opacity-80'
                      }
                    `}
                  >
                    {isPlayerSelected(player.playerId) ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Selected Team */}
        <div>
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text-primary">
                My Squad ({selectedPlayers.length}/11)
              </h2>
              <div className="text-right">
                <div className="text-sm text-text-secondary">Total Points</div>
                <div className="text-lg font-bold text-primary">
                  {totalFantasyPoints.toFixed(1)}
                </div>
              </div>
            </div>

            {selectedPlayers.length === 0 ? (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-text-secondary">
                  No players selected yet. Start building your squad!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedPlayers.map(player => (
                  <div key={player.playerId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <PlayerAvatar player={player} size="small" showName={true} />
                    
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <div className="text-sm font-medium text-text-primary">
                          {player.predictedStats.fantasyPoints.toFixed(1)}
                        </div>
                        <div className="text-xs text-text-secondary">pts</div>
                      </div>
                      
                      <button
                        onClick={() => removePlayerFromRoster(player.playerId)}
                        className="p-1 text-red-600 hover:bg-red-100 rounded-full transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedPlayers.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  disabled={selectedPlayers.length !== 11}
                  className={`
                    w-full py-3 rounded-lg font-medium transition-colors
                    ${selectedPlayers.length === 11
                      ? 'bg-accent text-white hover:bg-opacity-80'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }
                  `}
                >
                  {selectedPlayers.length === 11 ? 'Save Squad' : `Need ${11 - selectedPlayers.length} more players`}
                </button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

export default RosterBuilder