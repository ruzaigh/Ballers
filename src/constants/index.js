export const POSITIONS = ['GK', 'DEF', 'MID', 'FWD', 'ANY'];

export const POINT_VALUES = { goal: 3, assist: 2, cleanSheet: 1 };

export const PLAYER_COLORS = [
  '#ef4444', '#f97316', '#eab308', '#22c55e',
  '#14b8a6', '#3b82f6', '#8b5cf6', '#ec4899',
  '#f43f5e', '#06b6d4', '#84cc16', '#a855f7',
];

export const POSITION_COLORS = {
  GK: '#eab308',
  DEF: '#22c55e',
  MID: '#3b82f6',
  FWD: '#ef4444',
  ANY: '#6b7280',
};

export const STORAGE_KEYS = {
  players: 'sqm_players',
  session: 'sqm_session',
  games: 'sqm_games',
  ledger: 'sqm_ledger',
};

export const DEFAULT_SESSION = {
  checkedIn: [],
  teams: { A: [], B: [] },
  mode: 'none',
  history: [],
};
