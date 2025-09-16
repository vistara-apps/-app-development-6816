import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import StatDisplay from '../components/StatDisplay'
import PlayerAvatar from '../components/PlayerAvatar'
import { 
  Clock, 
  Play, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  Target,
  Activity
} from 'lucide-react'

const Dashboard = () => {
  const { mockData, user } = useApp()
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const getMatchStatus = (match) => {
    const now = new Date()
    const startTime = new Date(match.startTime)
    
    if (match.status === 'live') {
      const elapsed = Math.floor((now - startTime) / (1000 * 60))
      return { status: 'live', display: `${elapsed}'`, color: 'text-red-500' }
    } else if (match.status === 'finished') {
      return { status: 'finished', display: 'FT', color: 'text-green-500' }
    } else {
      const timeDiff = startTime - now
      const hours = Math.floor(timeDiff / (1000 * 60 * 60))
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60))
      return { 
        status: 'upcoming', 
        display: hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`,
        color: 'text-primary'
      }
    }
  }

  const getTeamName = (teamId) => {
    const team = mockData.teams.find(t => t.teamId === teamId)
    return team ? team.name : 'Unknown'
  }

  const topPlayers = mockData.players
    .sort((a, b) => b.predictedStats.fantasyPoints - a.predictedStats.fantasyPoints)
    .slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">
            Welcome back! Here's what's happening in fantasy football.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <div className="text-sm text-text-secondary">
            {currentTime.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="statHighlight">
          <StatDisplay
            icon={Users}
            label="Active Players"
            value="6"
            variant="iconLeft"
            className="text-white"
          />
        </Card>
        
        <Card>
          <StatDisplay
            icon={Target}
            label="Fantasy Points"
            value="284"
            variant="iconLeft"
          />
        </Card>
        
        <Card>
          <StatDisplay
            icon={TrendingUp}
            label="League Rank"
            value="#3"
            variant="iconLeft"
          />
        </Card>
        
        <Card>
          <StatDisplay
            icon={Activity}
            label="Watchlist Items"
            value="12"
            variant="iconLeft"
          />
        </Card>
      </div>

      {/* Live Matches */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text-primary">Live Matches</h2>
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-text-secondary">Live Updates</span>
              </div>
            </div>
            
            <div className="space-y-4">
              {mockData.matches.map((match) => {
                const status = getMatchStatus(match)
                const StatusIcon = status.status === 'live' ? Play : 
                                  status.status === 'finished' ? CheckCircle : Clock
                
                return (
                  <div key={match.matchId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <StatusIcon className={`h-4 w-4 ${status.color}`} />
                        <span className={`text-sm font-medium ${status.color}`}>
                          {status.display}
                        </span>
                      </div>
                      <div className="text-sm text-text-secondary">
                        {mockData.leagues.find(l => l.leagueId === match.leagueId)?.name}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-text-primary">
                          {getTeamName(match.homeTeamId)}
                        </div>
                        <div className="text-sm font-medium text-text-primary mt-1">
                          {getTeamName(match.awayTeamId)}
                        </div>
                      </div>
                      
                      <div className="text-center px-4">
                        <div className="text-lg font-bold text-text-primary">
                          {match.score.home}
                        </div>
                        <div className="text-lg font-bold text-text-primary">
                          {match.score.away}
                        </div>
                      </div>
                      
                      {match.status === 'live' && (
                        <div className="flex-1 text-right">
                          <div className="text-xs text-text-secondary">Possession</div>
                          <div className="text-sm font-medium text-text-primary">
                            {match.possessionStats.home}% - {match.possessionStats.away}%
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {match.eventAlerts.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="text-xs text-text-secondary mb-2">Recent Events</div>
                        <div className="space-y-1">
                          {match.eventAlerts.slice(-3).map((event, index) => (
                            <div key={index} className="text-xs text-text-primary">
                              <span className="font-medium">{event.minute}'</span>
                              <span className="mx-2">⚽</span>
                              <span>{event.player}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Top Performers */}
        <div>
          <Card>
            <h2 className="text-xl font-semibold text-text-primary mb-6">
              Top Fantasy Picks
            </h2>
            
            <div className="space-y-4">
              {topPlayers.map((player, index) => (
                <div key={player.playerId} className="flex items-center space-x-3">
                  <div className={`
                    w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                    ${index === 0 ? 'bg-yellow-400 text-yellow-900' : 
                      index === 1 ? 'bg-gray-300 text-gray-700' :
                      index === 2 ? 'bg-orange-400 text-orange-900' :
                      'bg-gray-100 text-gray-600'}
                  `}>
                    {index + 1}
                  </div>
                  
                  <PlayerAvatar player={player} size="small" showName={true} />
                  
                  <div className="flex-1 text-right">
                    <div className="text-sm font-medium text-text-primary">
                      {player.predictedStats.fantasyPoints.toFixed(1)}
                    </div>
                    <div className="text-xs text-text-secondary">pts</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Dashboard