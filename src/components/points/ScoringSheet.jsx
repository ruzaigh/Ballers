import { useState } from 'react';
import { Counter } from '../ui/Counter';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { TeamCard } from '../session/TeamCard';
import { calcPoints } from '../../utils/points';

/**
 * @param {{ game: object, players: object[], onSave: (scores: object) => void, onBack: () => void }} props
 */
export function ScoringSheet({ game, players, onSave, onBack }) {
  const allIds = [...new Set([
    ...(game.teamA ?? []),
    ...(game.teamB ?? []),
    ...Object.keys(game.scores ?? {}),
  ])];

  const initial = {};
  allIds.forEach(id => {
    initial[id] = game.scores?.[id] ?? { goals: 0, assists: 0, cleanSheet: false };
  });

  const [scores, setScores] = useState(initial);
  const [extraIds, setExtraIds] = useState([]);

  const updateScore = (id, field, value) => {
    setScores(prev => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  };

  const addExtra = (id) => {
    setExtraIds(prev => [...prev, id]);
    setScores(prev => ({ ...prev, [id]: { goals: 0, assists: 0, cleanSheet: false } }));
  };

  const knownIds = [...allIds, ...extraIds];
  const availableToAdd = players.filter(p => !knownIds.includes(p.id));
  const scoreEntries = knownIds.map(id => players.find(p => p.id === id)).filter(Boolean);

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-5">
        <Button variant="ghost" size="sm" onClick={onBack}>← Back</Button>
        <div>
          <h2 className="font-condensed font-bold text-lg text-white">Score Entry</h2>
          <p className="text-xs text-white/40">{scoreEntries.length} players</p>
        </div>
      </div>

      {(game.teamA?.length > 0 || game.teamB?.length > 0) && (
        <div className="flex gap-3 mb-5">
          <TeamCard team="A" playerIds={game.teamA ?? []} allPlayers={players} />
          <TeamCard team="B" playerIds={game.teamB ?? []} allPlayers={players} />
        </div>
      )}

      <div className="flex flex-col gap-3 mb-4">
        {scoreEntries.map(player => {
          const entry = scores[player.id] ?? { goals: 0, assists: 0, cleanSheet: false };
          const pts = calcPoints(entry);
          return (
            <div key={player.id} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <div className="flex items-center gap-3 mb-3">
                <Avatar name={player.name} colorIndex={player.colorIndex} />
                <span className="flex-1 font-semibold text-white">{player.name}</span>
                <span className={`font-condensed font-bold text-lg ${pts > 0 ? 'text-teal' : 'text-white/30'}`}>
                  {pts}pts
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <p className="text-xs text-white/40 font-condensed uppercase tracking-wider mb-2">Goals</p>
                  <Counter value={entry.goals} onChange={v => updateScore(player.id, 'goals', v)} />
                </div>
                <div className="text-center">
                  <p className="text-xs text-white/40 font-condensed uppercase tracking-wider mb-2">Assists</p>
                  <Counter value={entry.assists} onChange={v => updateScore(player.id, 'assists', v)} />
                </div>
                <div className="text-center">
                  <p className="text-xs text-white/40 font-condensed uppercase tracking-wider mb-2">Clean Sheet</p>
                  <div className="flex justify-center mt-1">
                    <button
                      onClick={() => updateScore(player.id, 'cleanSheet', !entry.cleanSheet)}
                      className={`w-8 h-8 rounded-lg border-2 transition-all text-sm font-bold ${
                        entry.cleanSheet
                          ? 'bg-teal/20 border-teal text-teal'
                          : 'bg-white/5 border-white/20 text-white/20'
                      }`}
                    >
                      {entry.cleanSheet ? '✓' : '○'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {availableToAdd.length > 0 && (
        <div className="mb-4">
          <p className="text-white/40 text-xs font-condensed uppercase tracking-wider mb-2">Add player to game</p>
          <div className="flex flex-wrap gap-2">
            {availableToAdd.map(p => (
              <button
                key={p.id}
                onClick={() => addExtra(p.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-teal/30 text-sm text-white/60 hover:text-teal transition-colors"
              >
                + {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <Button variant="primary" className="w-full" onClick={() => onSave(scores)}>
        💾 Save Scores
      </Button>
    </div>
  );
}
