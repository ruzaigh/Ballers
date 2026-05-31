import { POINT_VALUES } from '../constants';

export function calcPoints({ goals = 0, assists = 0, cleanSheet = false }) {
  return (
    goals * POINT_VALUES.goal +
    assists * POINT_VALUES.assist +
    (cleanSheet ? POINT_VALUES.cleanSheet : 0)
  );
}

export function getPlayerTotals(playerId, games) {
  let goals = 0, assists = 0, cleanSheets = 0, points = 0;
  for (const game of games) {
    const entry = game.scores?.[playerId];
    if (!entry) continue;
    goals += entry.goals ?? 0;
    assists += entry.assists ?? 0;
    if (entry.cleanSheet) cleanSheets++;
    points += calcPoints(entry);
  }
  return { goals, assists, cleanSheets, points };
}

export function getPlayerFormDots(playerId, games, limit = 5) {
  const sorted = [...games].sort((a, b) => b.date - a.date).slice(0, limit);
  return sorted.map(game => {
    const allIds = [
      ...(game.teamA ?? []),
      ...(game.teamB ?? []),
      ...Object.keys(game.scores ?? {}),
    ];
    return allIds.includes(playerId) ? 'played' : 'absent';
  });
}

export function getGameMVP(game) {
  if (!game.scores) return null;
  let topId = null, topPts = -1;
  for (const [id, entry] of Object.entries(game.scores)) {
    const pts = calcPoints(entry);
    if (pts > topPts) { topPts = pts; topId = id; }
  }
  return topPts > 0 ? topId : null;
}
