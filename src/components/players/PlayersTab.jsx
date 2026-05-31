import { useState } from 'react';
import { AddPlayerForm } from './AddPlayerForm';
import { PlayerRow } from './PlayerRow';
import { DeleteModal } from './DeleteModal';
import { EmptyState } from '../ui/EmptyState';

/**
 * @param {{ players: object[], onAdd: Function, onUpdate: Function, onRemove: Function }} props
 */
export default function PlayersTab({ players, onAdd, onUpdate, onRemove }) {
  const [deleteTarget, setDeleteTarget] = useState(null);

  return (
    <div className="animate-fade-in">
      <AddPlayerForm onAdd={onAdd} />

      <div className="flex items-center justify-between mb-3">
        <h2 className="font-condensed font-bold text-xs text-white/40 uppercase tracking-widest">
          Squad · {players.length} players
        </h2>
      </div>

      {players.length === 0 ? (
        <EmptyState icon="⚽" title="No players yet" message="Add your squad members above to get started." />
      ) : (
        <div className="flex flex-col gap-1">
          {players.map(player => (
            <PlayerRow
              key={player.id}
              player={player}
              onUpdate={onUpdate}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      <DeleteModal
        player={deleteTarget}
        onConfirm={() => { onRemove(deleteTarget.id); setDeleteTarget(null); }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
