// User types
export interface User {
  id: number;
  email: string;
  username: string;
}

// Auth types
export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  username: string;
}

// Match types
export interface Match {
  id: number;
  home_team: string;
  away_team: string;
  home_team_logo?: string;
  away_team_logo?: string;
  league: string;
  league_code: string;
  match_date: string;
  kickoff_time: string;
  status: 'scheduled' | 'live' | 'finished' | 'postponed';
  home_score?: number;
  away_score?: number;
  venue?: string;
}

// Prediction types
export interface Probabilities {
  home: number;
  draw: number;
  away: number;
}

export interface ResultVerification {
  actual_score: string;
  actual_result: 'HOME' | 'DRAW' | 'AWAY';
  predicted_result: string;
  predicted_score?: string;
  is_correct: boolean;
}

export interface Prediction {
  id: number;
  match: Match;
  confidence_score: string;
  probabilities: Probabilities;
  recommended_outcome: 'HOME' | 'DRAW' | 'AWAY';
  predicted_home_score?: number;
  predicted_away_score?: number;
  is_value_bet: boolean;
  value_bet_odds?: number;
  result_verification?: ResultVerification;
  created_at: string;
}

export interface PredictionFilters {
  date_from?: string;
  date_to?: string;
  min_confidence?: number;
  league_code?: string;
}

// League types
export interface League {
  id: number;
  name: string;
  code: string;
  country: string;
  logo?: string;
  tier: number;
}

export interface LeagueStanding {
  position: number;
  team: string;
  team_id: number;
  team_logo?: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goals_for: number;
  goals_against: number;
  goal_difference: number;
  points: number;
  form?: string;
}

// Team types
export interface Team {
  id: number;
  name: string;
  logo?: string;
  league: string;
  league_code: string;
}

export interface TeamForm {
  team_id: number;
  team_name: string;
  form: string; // e.g., "WWDLW"
  form_points: number;
  recent_matches: Match[];
}

// AI Recommendation types
export interface AIRecommendation {
  id: number;
  prediction_id: number;
  provider: string;
  recommendation: string;
  confidence: string;
  risk_level: string;
  key_factors: string[];
  analysis: string;
  created_at: string;
}

export interface AIProvider {
  id: string;
  name: string;
  available: boolean;
}

// API Response types
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface APIError {
  detail?: string;
  message?: string;
  errors?: Record<string, string[]>;
}
