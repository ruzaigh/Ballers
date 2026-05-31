import { PLAYER_COLORS, POSITION_COLORS } from '../constants';

export function getPlayerColor(index) {
  return PLAYER_COLORS[index % PLAYER_COLORS.length];
}

export function getPositionColor(position) {
  return POSITION_COLORS[position] ?? '#6b7280';
}

export function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map(w => w[0]?.toUpperCase() ?? '')
    .slice(0, 2)
    .join('');
}
