import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';

/**
 * @param {{ players: object[], checkedIn: string[], onToggle: (id: string) => void }} props
 */
export function CheckInGrid({ players, checkedIn, onToggle }) {
  return (
    <div className="grid grid-cols-2 gap-2 mb-4">
      {players.map(player => {
        const isIn = checkedIn.includes(player.id);
        return (
          <button
            key={player.id}
            onClick={() => onToggle(player.id)}
            className={`flex items-center gap-2.5 p-3 rounded-xl border transition-all duration-150 text-left active:scale-[0.98] ${
              isIn
                ? 'bg-teal/10 border-teal/40 text-white'
                : 'bg-white/[0.02] border-white/[0.06] text-white/50 hover:bg-white/[0.05]'
            }`}
          >
            <Avatar name={player.name} colorIndex={player.colorIndex} size="sm" />
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate leading-tight">{player.name}</div>
              <div className="flex items-center gap-1 mt-0.5">
                <Badge label={player.position} />
                {player.points > 0 && (
                  <span className="text-[10px] text-white/30 font-condensed">{player.points}pts</span>
                )}
              </div>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-all ${
              isIn ? 'bg-teal border-teal' : 'border-white/20'
            }`}>
              {isIn && <span className="text-bg text-xs flex items-center justify-center h-full font-bold">✓</span>}
            </div>
          </button>
        );
      })}
    </div>
  );
}
