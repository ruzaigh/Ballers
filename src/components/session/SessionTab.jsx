import { CheckInGrid } from './CheckInGrid';
import { TeamCard } from './TeamCard';
import { ManualDraft } from './ManualDraft';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { EmptyState } from '../ui/EmptyState';
import { formatRelativeDate } from '../../utils/format';

/**
 * @param {{ players: object[], session: object, onToggle: Function, onRandomize: Function, onManualDraft: Function, onAssign: Function, onLockIn: Function }} props
 */
export default function SessionTab({ players, session, onToggle, onRandomize, onManualDraft, onAssign, onLockIn }) {
  const { checkedIn = [], teams = { A: [], B: [] }, mode = 'none', history = [] } = session;
  const checkedInPlayers = players.filter(p => checkedIn.includes(p.id));
  const hasTeams = mode === 'randomized' || mode === 'drafting';
  const canGenerate = checkedIn.length >= 2;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-condensed font-bold text-xs text-white/40 uppercase tracking-widest">
          Check-In · {checkedIn.length}/{players.length}
        </h2>
        <span className={`text-xs font-condensed font-bold px-2 py-0.5 rounded-full ${
          checkedIn.length >= 2 ? 'bg-teal/20 text-teal' : 'bg-white/5 text-white/30'
        }`}>
          {checkedIn.length} in
        </span>
      </div>

      {players.length === 0 ? (
        <EmptyState icon="👥" title="No players" message="Add players in the Squad tab first." />
      ) : (
        <CheckInGrid players={players} checkedIn={checkedIn} onToggle={onToggle} />
      )}

      {canGenerate && (
        <div className="flex gap-2 mb-4">
          <Button variant="primary" className="flex-1" onClick={onRandomize}>
            🎲 Randomize Teams
          </Button>
          <Button variant="secondary" onClick={onManualDraft}>
            ✏️ Manual Draft
          </Button>
        </div>
      )}

      {mode === 'drafting' && (
        <ManualDraft players={checkedInPlayers} teams={teams} onAssign={onAssign} />
      )}

      {hasTeams && (
        <div className="animate-fade-in">
          <p className="text-white/40 text-xs font-condensed uppercase tracking-wider mb-2">Teams</p>
          <div className="flex gap-3 mb-4">
            <TeamCard team="A" playerIds={teams.A} allPlayers={players} />
            <TeamCard team="B" playerIds={teams.B} allPlayers={players} />
          </div>
          <Button variant="primary" className="w-full mb-6" onClick={onLockIn}>
            ✅ Lock In & Start Game
          </Button>
        </div>
      )}

      {history.length > 0 && (
        <div>
          <h3 className="font-condensed font-bold text-xs text-white/40 uppercase tracking-widest mb-3">
            Past Sessions
          </h3>
          <div className="flex flex-col gap-2">
            {history.slice(0, 5).map(record => (
              <div key={record.id} className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div>
                  <p className="text-sm font-semibold text-white">{formatRelativeDate(record.date)}</p>
                  <p className="text-xs text-white/40 font-condensed">{record.playerCount} players</p>
                </div>
                <Badge label={record.scored ? 'Scored' : 'Pending'} variant="status" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
