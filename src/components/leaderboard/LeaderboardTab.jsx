import { LeaderboardRow } from './LeaderboardRow';
import { SeasonSummary } from './SeasonSummary';
import { EmptyState } from '../ui/EmptyState';

/**
 * @param {{ players: object[], games: object[] }} props
 */
export default function LeaderboardTab({ players, games }) {
  const sorted = [...players].sort((a, b) => b.points - a.points || b.goals - a.goals);
  const maxPoints = sorted[0]?.points ?? 0;

  return (
    <div className="animate-fade-in">
      <SeasonSummary players={players} games={games} />

      {players.length === 0 ? (
        <EmptyState
          icon="🏆"
          title="Leaderboard empty"
          message="Add players and score some games to see rankings."
        />
      ) : (
        <>
          <h2 className="font-condensed font-bold text-xs text-white/40 uppercase tracking-widest mb-3">
            Rankings · {players.length} players
          </h2>
          <div className="flex flex-col gap-2">
            {sorted.map((player, index) => (
              <LeaderboardRow
                key={player.id}
                player={player}
                rank={index + 1}
                maxPoints={maxPoints}
                games={games}
              />
            ))}
          </div>

          <div className="mt-6 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
            <p className="text-xs text-white/30 font-condensed uppercase tracking-wider mb-1">Points System</p>
            <div className="flex gap-4 text-xs text-white/50 font-condensed">
              <span>⚽ Goal = 3pts</span>
              <span>🅰️ Assist = 2pts</span>
              <span>🧤 Clean Sheet = 1pt</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
