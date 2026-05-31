import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { getPlayerFormDots } from '../../utils/points';

const MEDALS = ['🥇', '🥈', '🥉'];

/**
 * @param {{ player: object, rank: number, maxPoints: number, games: object[], rankDelta?: number }} props
 */
export function LeaderboardRow({ player, rank, maxPoints, games, rankDelta = 0 }) {
  const isTop3 = rank <= 3;
  const barWidth = maxPoints > 0 ? (player.points / maxPoints) * 100 : 0;
  const formDots = getPlayerFormDots(player.id, games, 5);

  const isMVP = games.some(g => {
    if (!g.scored || !g.scores) return false;
    let top = -1, topId = null;
    for (const [id, s] of Object.entries(g.scores)) {
      const p = (s.goals ?? 0) * 3 + (s.assists ?? 0) * 2 + (s.cleanSheet ? 1 : 0);
      if (p > top) { top = p; topId = id; }
    }
    return topId === player.id && top > 0;
  });

  return (
    <div className={`relative flex items-center gap-3 px-3 py-3 rounded-xl border transition-colors overflow-hidden ${
      isTop3
        ? 'bg-teal/5 border-teal/20 hover:bg-teal/10'
        : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.05]'
    }`}>
      {/* Background progress fill */}
      <div
        className="absolute inset-y-0 left-0 rounded-xl opacity-[0.04] transition-all duration-700"
        style={{ width: `${barWidth}%`, background: isTop3 ? '#2dd4bf' : '#fff' }}
      />

      <div className="relative w-8 text-center flex-shrink-0">
        {rank <= 3
          ? <span className="text-xl">{MEDALS[rank - 1]}</span>
          : <span className="font-condensed font-bold text-white/30 text-sm">#{rank}</span>
        }
      </div>

      <Avatar name={player.name} colorIndex={player.colorIndex} size={isTop3 ? 'md' : 'sm'} />

      <div className="flex-1 min-w-0 relative">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className={`font-semibold truncate ${isTop3 ? 'text-white text-sm' : 'text-white/80 text-sm'}`}>
            {player.name}
          </span>
          {isMVP && <Badge label="MVP" variant="mvp" />}
          {player.streak >= 3 && (
            <span className="text-xs text-orange flex-shrink-0">🔥{player.streak}</span>
          )}
        </div>
        <div className="flex items-center gap-3 mt-0.5">
          <span className="text-xs text-white/40 font-condensed">
            {player.goals}G · {player.assists}A · {player.cleanSheets}CS
          </span>
          <div className="flex gap-0.5">
            {formDots.map((dot, i) => (
              <span key={i} className={`w-1.5 h-1.5 rounded-full ${dot === 'played' ? 'bg-teal' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="relative flex-shrink-0 text-right">
        <span className={`font-condensed font-bold text-lg leading-tight ${isTop3 ? 'text-teal' : 'text-white/70'}`}>
          {player.points}
        </span>
        {rankDelta !== 0 && (
          <div className={`text-[10px] font-condensed font-bold ${rankDelta > 0 ? 'rank-up' : 'rank-down'}`}>
            {rankDelta > 0 ? `↑${rankDelta}` : `↓${Math.abs(rankDelta)}`}
          </div>
        )}
      </div>
    </div>
  );
}
