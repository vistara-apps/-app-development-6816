export const mockData = {
  leagues: [
    {
      leagueId: '1',
      name: 'Premier League',
      countryCode: 'GB'
    },
    {
      leagueId: '2',
      name: 'La Liga',
      countryCode: 'ES'
    },
    {
      leagueId: '3',
      name: 'Serie A',
      countryCode: 'IT'
    }
  ],

  teams: [
    {
      teamId: '1',
      name: 'Manchester City',
      leagueId: '1'
    },
    {
      teamId: '2',
      name: 'Arsenal',
      leagueId: '1'
    },
    {
      teamId: '3',
      name: 'Real Madrid',
      leagueId: '2'
    },
    {
      teamId: '4',
      name: 'Barcelona',
      leagueId: '2'
    }
  ],

  players: [
    {
      playerId: '1',
      name: 'Erling Haaland',
      teamId: '1',
      position: 'Forward',
      currentStats: {
        goals: 12,
        assists: 3,
        minutes: 1080,
        rating: 8.5
      },
      historicalStats: {
        goalsLastSeason: 36,
        assistsLastSeason: 8,
        averageRating: 8.3
      },
      predictedStats: {
        nextMatchGoals: 1.2,
        nextMatchRating: 8.4,
        fantasyPoints: 14.5
      }
    },
    {
      playerId: '2',
      name: 'Kevin De Bruyne',
      teamId: '1',
      position: 'Midfielder',
      currentStats: {
        goals: 4,
        assists: 8,
        minutes: 980,
        rating: 8.1
      },
      historicalStats: {
        goalsLastSeason: 7,
        assistsLastSeason: 16,
        averageRating: 8.0
      },
      predictedStats: {
        nextMatchGoals: 0.4,
        nextMatchRating: 8.2,
        fantasyPoints: 12.3
      }
    },
    {
      playerId: '3',
      name: 'Bukayo Saka',
      teamId: '2',
      position: 'Forward',
      currentStats: {
        goals: 8,
        assists: 6,
        minutes: 1120,
        rating: 7.8
      },
      historicalStats: {
        goalsLastSeason: 14,
        assistsLastSeason: 11,
        averageRating: 7.6
      },
      predictedStats: {
        nextMatchGoals: 0.8,
        nextMatchRating: 7.9,
        fantasyPoints: 11.2
      }
    },
    {
      playerId: '4',
      name: 'Martin Ødegaard',
      teamId: '2',
      position: 'Midfielder',
      currentStats: {
        goals: 6,
        assists: 5,
        minutes: 1050,
        rating: 7.9
      },
      historicalStats: {
        goalsLastSeason: 15,
        assistsLastSeason: 7,
        averageRating: 7.7
      },
      predictedStats: {
        nextMatchGoals: 0.6,
        nextMatchRating: 8.0,
        fantasyPoints: 10.8
      }
    },
    {
      playerId: '5',
      name: 'Vinícius Jr.',
      teamId: '3',
      position: 'Forward',
      currentStats: {
        goals: 10,
        assists: 4,
        minutes: 1000,
        rating: 8.2
      },
      historicalStats: {
        goalsLastSeason: 21,
        assistsLastSeason: 20,
        averageRating: 8.1
      },
      predictedStats: {
        nextMatchGoals: 1.0,
        nextMatchRating: 8.3,
        fantasyPoints: 13.1
      }
    },
    {
      playerId: '6',
      name: 'Jude Bellingham',
      teamId: '3',
      position: 'Midfielder',
      currentStats: {
        goals: 9,
        assists: 3,
        minutes: 1150,
        rating: 8.4
      },
      historicalStats: {
        goalsLastSeason: 14,
        assistsLastSeason: 7,
        averageRating: 8.2
      },
      predictedStats: {
        nextMatchGoals: 0.7,
        nextMatchRating: 8.5,
        fantasyPoints: 12.8
      }
    }
  ],

  matches: [
    {
      matchId: '1',
      leagueId: '1',
      homeTeamId: '1',
      awayTeamId: '2',
      startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      endTime: null,
      status: 'upcoming',
      score: { home: 0, away: 0 },
      possessionStats: { home: 50, away: 50 },
      eventAlerts: []
    },
    {
      matchId: '2',
      leagueId: '1',
      homeTeamId: '2',
      awayTeamId: '1',
      startTime: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      endTime: null,
      status: 'live',
      score: { home: 1, away: 2 },
      possessionStats: { home: 45, away: 55 },
      eventAlerts: [
        { minute: 15, type: 'goal', team: 'away', player: 'Haaland' },
        { minute: 32, type: 'goal', team: 'home', player: 'Saka' },
        { minute: 67, type: 'goal', team: 'away', player: 'De Bruyne' }
      ]
    },
    {
      matchId: '3',
      leagueId: '2',
      homeTeamId: '3',
      awayTeamId: '4',
      startTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      endTime: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      status: 'finished',
      score: { home: 3, away: 1 },
      possessionStats: { home: 60, away: 40 },
      eventAlerts: []
    }
  ],

  watchlists: [
    {
      watchlistId: '1',
      userId: '1',
      name: 'My Favorites',
      playerIds: ['1', '2'],
      teamIds: ['1'],
      leagueIds: ['1']
    }
  ],

  fantasyTeams: [
    {
      teamId: '1',
      userId: '1',
      name: 'My Squad',
      playerIds: ['1', '2', '3'],
      formation: '4-3-3'
    }
  ]
}