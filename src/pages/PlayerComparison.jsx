import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import PlayerAvatar from '../components/PlayerAvatar'
import StatDisplay from '../components/StatDisplay'
import { Search, TrendingUp, Target, Users, Activity } from 'lucide-react'

const PlayerComparison = () => {
  const { mockData } = useApp()
  const [player1, setPlayer1] = useState(null)
  const [player2, setPlayer2] = useState(null)
  const [searchTerm1, setSearchTerm1] = useState('')
  const [searchTerm2, setSearchTerm2] = useState('')

  const getFilteredPlayers = (searchTerm) => {
    return mockData.players.filter(player =>
      player.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  const getTeamName = (teamId) => {
    const team = mockData.teams.find(t => t.teamId === teamId)
    return team ? team.name : 'Unknown'
  }

  const ComparisonStat = ({ label, value1, value2, isHigherBetter = true }) => {
    const winner = isHigherBetter ? (value1 > value2 ? 1 : value1 < value2 ? 2 : 0) : (value1 < value2 ? 1 : value1 > value2 ? 2 : 0)
    
    return (
      <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100 last:border-b-0">
        <div className={`text-right ${winner === 1 ? 'font-bold text-primary' : 'text-text-primary'}`}>
          {value1}
        </div>
        <div className="text-center text-sm text-text-secondary font-medium">
          {label}
        </div>
        <div className={`text-left ${winner === 2 ? 'font-bold text-primary' : 'text-text-primary'}`}>
          {value2}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Player Comparison</h1>
        <p className="text-text-secondary mt-1">
          Compare two players side-by-side to make informed fantasy decisions.
        </p>
      </div>

      {/* Player Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Player 1 Selection */}
        <Card>
          <h2 className="text-lg font-semibold text-text-primary mb-4">Select Player 1</h2>
          
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search for a player..."
              value={searchTerm1}
              onChange={(e) => setSearchTerm1(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {player1 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-primary bg-opacity-5 rounded-lg">
                <PlayerAvatar player={player1} showName={true} />
                <button
                  onClick={() => setPlayer1(null)}
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <StatDisplay
                  icon={Target}
                  label="Goals"
                  value={player1.currentStats.goals}
                  variant="textOnly"
                />
                <StatDisplay
                  icon={Users}
                  label="Assists"
                  value={player1.currentStats.assists}
                  variant="textOnly"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {searchTerm1 && getFilteredPlayers(searchTerm1).slice(0, 5).map(player => (
                <button
                  key={player.playerId}
                  onClick={() => setPlayer1(player)}
                  className="w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <PlayerAvatar player={player} showName={true} />
                </button>
              ))}
            </div>
          )}
        </Card>

        {/* Player 2 Selection */}
        <Card>
          <h2 className="text-lg font-semibold text-text-primary mb-4">Select Player 2</h2>
          
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search for a player..."
              value={searchTerm2}
              onChange={(e) => setSearchTerm2(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {player2 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-accent bg-opacity-5 rounded-lg">
                <PlayerAvatar player={player2} showName={true} />
                <button
                  onClick={() => setPlayer2(null)}
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <StatDisplay
                  icon={Target}
                  label="Goals"
                  value={player2.currentStats.goals}
                  variant="textOnly"
                />
                <StatDisplay
                  icon={Users}
                  label="Assists"
                  value={player2.currentStats.assists}
                  variant="textOnly"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {searchTerm2 && getFilteredPlayers(searchTerm2).slice(0, 5).map(player => (
                <button
                  key={player.playerId}
                  onClick={() => setPlayer2(player)}
                  className="w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <PlayerAvatar player={player} showName={true} />
                </button>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Comparison Results */}
      {player1 && player2 && (
        <Card variant="comparison">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-text-primary text-center mb-4">
              Head-to-Head Comparison
            </h2>
            
            <div className="grid grid-cols-3 gap-4 items-center">
              <div className="text-center">
                <PlayerAvatar player={player1} showName={true} className="justify-center" />
                <p className="text-sm text-text-secondary mt-2">
                  {getTeamName(player1.teamId)}
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-text-primary">VS</div>
              </div>
              
              <div className="text-center">
                <PlayerAvatar player={player2} showName={true} className="justify-center" />
                <p className="text-sm text-text-secondary mt-2">
                  {getTeamName(player2.teamId)}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Current Season Stats */}
            <div>
              <h3 className="text-lg font-medium text-text-primary mb-4">Current Season</h3>
              <div className="space-y-1">
                <ComparisonStat 
                  label="Goals"
                  value1={player1.currentStats.goals}
                  value2={player2.currentStats.goals}
                />
                <ComparisonStat 
                  label="Assists"
                  value1={player1.currentStats.assists}
                  value2={player2.currentStats.assists}
                />
                <ComparisonStat 
                  label="Minutes Played"
                  value1={player1.currentStats.minutes}
                  value2={player2.currentStats.minutes}
                />
                <ComparisonStat 
                  label="Average Rating"
                  value1={player1.currentStats.rating.toFixed(1)}
                  value2={player2.currentStats.rating.toFixed(1)}
                />
              </div>
            </div>

            {/* Fantasy Predictions */}
            <div>
              <h3 className="text-lg font-medium text-text-primary mb-4">Fantasy Predictions</h3>
              <div className="space-y-1">
                <ComparisonStat 
                  label="Predicted Fantasy Points"
                  value1={player1.predictedStats.fantasyPoints.toFixed(1)}
                  value2={player2.predictedStats.fantasyPoints.toFixed(1)}
                />
                <ComparisonStat 
                  label="Next Match Goals"
                  value1={player1.predictedStats.nextMatchGoals.toFixed(1)}
                  value2={player2.predictedStats.nextMatchGoals.toFixed(1)}
                />
                <ComparisonStat 
                  label="Predicted Rating"
                  value1={player1.predictedStats.nextMatchRating.toFixed(1)}
                  value2={player2.predictedStats.nextMatchRating.toFixed(1)}
                />
              </div>
            </div>

            {/* Historical Performance */}
            <div>
              <h3 className="text-lg font-medium text-text-primary mb-4">Last Season</h3>
              <div className="space-y-1">
                <ComparisonStat 
                  label="Goals"
                  value1={player1.historicalStats.goalsLastSeason}
                  value2={player2.historicalStats.goalsLastSeason}
                />
                <ComparisonStat 
                  label="Assists"
                  value1={player1.historicalStats.assistsLastSeason}
                  value2={player2.historicalStats.assistsLastSeason}
                />
                <ComparisonStat 
                  label="Average Rating"
                  value1={player1.historicalStats.averageRating.toFixed(1)}
                  value2={player2.historicalStats.averageRating.toFixed(1)}
                />
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default PlayerComparison