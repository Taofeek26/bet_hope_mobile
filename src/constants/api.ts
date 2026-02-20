// API Configuration
// Change this to your production URL when deploying
export const API_BASE_URL = __DEV__
  ? 'http://localhost:8000/api/v1'
  : 'https://api.yourdomain.com/api/v1';

// For local development with physical device, use your computer's IP:
// export const API_BASE_URL = 'http://192.168.1.x:8000/api/v1';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/token/',
  REFRESH: '/auth/token/refresh/',
  REGISTER: '/auth/register/',

  // Predictions
  PREDICTIONS: '/predictions/',
  VALUE_BETS: '/predictions/value-bets/',
  PREDICTION_STATS: '/predictions/stats/',

  // Matches
  MATCHES: '/matches/',
  LIVE_MATCHES: '/matches/live/',
  UPCOMING_MATCHES: '/matches/upcoming/',
  TODAY_MATCHES: '/matches/today/',

  // Leagues
  LEAGUES: '/leagues/',
  LEAGUE_STANDINGS: (code: string) => `/leagues/${code}/standings/`,

  // Teams
  TEAMS: '/teams/',
  TEAM_FORM: (id: number) => `/teams/${id}/form/`,
  TEAM_FIXTURES: (id: number) => `/teams/${id}/fixtures/`,

  // AI
  AI_RECOMMENDATIONS: '/ai-recommendations/',
  AI_GENERATE: '/ai-recommendations/generate/',
  AI_PROVIDERS: '/ai-recommendations/providers/',

  // Devices (for push notifications)
  REGISTER_DEVICE: '/devices/register/',
};
