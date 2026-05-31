import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatRelativeDate } from '../../utils/format';
import { getGameMVP } from '../../utils/points';

/**
 * @param {{ game: object, players: object[], onScore: (game: object) => void }} props
 */
export function GameRow({ game, players, onScore }) {
  const playerCount = [...new Set([...(game.teamA ?? []), ...(game.teamB ?? [])])].length;
  const mvpId = game.scored ? getGameMVP(game) : null;
  const mvpPlayer = mvpId ? players.find(p => p.id === mvpId) : null;

  return (
    <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] transition-colors">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="font-semibold text-white text-sm">{formatRelativeDate(game.date)}</span>
          <Badge label={game.scored ? 'Scored' : 'Pending'} variant="status" />
        </div>
        <div className="text-xs text-white/40 font-condensed">
          {playerCount} players
          {mvpPlayer && <span className="ml-2 text-yellow-400">👑 {mvpPlayer.name}</span>}
        </div>
      </div>
      {!game.scored ? (
        <Button size="sm" variant="primary" onClick={() => onScore(game)}>Score</Button>
      ) : (
        <Button size="sm" variant="ghost" onClick={() => onScore(game)}>View</Button>
      )}
    </div>
  );
}
