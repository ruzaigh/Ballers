import { Avatar } from '../ui/Avatar';

/**
 * @param {{ team: 'A' | 'B', playerIds: string[], allPlayers: object[] }} props
 */
export function TeamCard({ team, playerIds, allPlayers }) {
  const players = playerIds.map(id => allPlayers.find(p => p.id === id)).filter(Boolean);
  const isA = team === 'A';

  return (
    <div className={`flex-1 rounded-xl border p-3 ${
      isA ? 'bg-red-500/5 border-red-500/20' : 'bg-blue-500/5 border-blue-500/20'
    }`}>
      <div className={`font-condensed font-bold text-sm mb-2 ${isA ? 'text-red-400' : 'text-blue-400'}`}>
        Team {team} · {players.length}
      </div>
      {players.length === 0 ? (
        <p className="text-white/20 text-xs">No players</p>
      ) : (
        <div className="flex flex-col gap-1.5">
          {players.map(p => (
            <div key={p.id} className="flex items-center gap-2">
              <Avatar name={p.name} colorIndex={p.colorIndex} size="sm" />
              <span className="text-sm text-white/80 truncate">{p.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
