import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';

/**
 * @param {{ players: object[], teams: { A: string[], B: string[] }, onAssign: (id: string, team: string) => void }} props
 */
export function ManualDraft({ players, teams, onAssign }) {
  return (
    <div className="flex flex-col gap-2 mb-4 animate-fade-in">
      <p className="text-white/40 text-xs font-condensed uppercase tracking-wider mb-1">Assign to team</p>
      {players.map(player => {
        const inA = teams.A.includes(player.id);
        const inB = teams.B.includes(player.id);
        return (
          <div key={player.id} className="flex items-center gap-3 py-2 px-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
            <Avatar name={player.name} colorIndex={player.colorIndex} size="sm" />
            <div className="flex-1 min-w-0">
              <span className="text-sm font-semibold text-white truncate block">{player.name}</span>
              <Badge label={player.position} />
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={() => onAssign(player.id, 'A')}
                className={`px-3 py-1 rounded-lg text-xs font-condensed font-bold transition-all ${
                  inA
                    ? 'bg-red-500/30 border border-red-500/50 text-red-400'
                    : 'bg-white/5 border border-white/10 text-white/40 hover:text-red-400'
                }`}
              >
                A
              </button>
              <button
                onClick={() => onAssign(player.id, 'B')}
                className={`px-3 py-1 rounded-lg text-xs font-condensed font-bold transition-all ${
                  inB
                    ? 'bg-blue-500/30 border border-blue-500/50 text-blue-400'
                    : 'bg-white/5 border border-white/10 text-white/40 hover:text-blue-400'
                }`}
              >
                B
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
