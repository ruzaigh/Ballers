import { useState } from 'react';
import { POSITIONS } from '../../constants';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

/**
 * @param {{ player: object, onUpdate: (id: string, updates: object) => void, onDelete: (player: object) => void }} props
 */
export function PlayerRow({ player, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(player.name);
  const [editPos, setEditPos] = useState(player.position);

  const handleSave = () => {
    if (!editName.trim()) return;
    onUpdate(player.id, { name: editName.trim(), position: editPos });
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditing(false);
      setEditName(player.name);
      setEditPos(player.position);
    }
  };

  if (editing) {
    return (
      <div className="flex items-center gap-2 py-2 px-3 rounded-xl bg-white/5 border border-teal/30 animate-fade-in">
        <Avatar name={editName || player.name} colorIndex={player.colorIndex} />
        <input
          autoFocus
          value={editName}
          onChange={e => setEditName(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 h-9 px-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-teal/50"
        />
        <select
          value={editPos}
          onChange={e => setEditPos(e.target.value)}
          className="h-9 px-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-teal/50 appearance-none"
          style={{ minWidth: '60px' }}
        >
          {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <Button size="sm" variant="primary" onClick={handleSave}>Save</Button>
        <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>✕</Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-white/[0.03] transition-colors group">
      <Avatar name={player.name} colorIndex={player.colorIndex} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-white truncate text-sm">{player.name}</span>
          <Badge label={player.position} />
          {player.streak >= 3 && (
            <span className="text-xs text-orange font-condensed flex-shrink-0">🔥{player.streak}</span>
          )}
        </div>
        <div className="text-xs text-white/40 font-condensed mt-0.5">
          <span className="text-teal font-bold">{player.points}pts</span>
          <span className="mx-1 opacity-40">·</span>
          <span>{player.goals}G</span>
          <span className="mx-1 opacity-40">·</span>
          <span>{player.assists}A</span>
        </div>
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>Edit</Button>
        <Button size="sm" variant="danger" onClick={() => onDelete(player)}>✕</Button>
      </div>
    </div>
  );
}
