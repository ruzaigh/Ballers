import { useState } from 'react';
import { POSITIONS } from '../../constants';
import { Button } from '../ui/Button';

/**
 * @param {{ onAdd: (name: string, position: string) => void }} props
 */
export function AddPlayerForm({ onAdd }) {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('ANY');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name.trim(), position);
    setName('');
    setPosition('ANY');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Player name..."
        className="flex-1 h-11 px-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal/50 transition-colors"
        autoComplete="off"
      />
      <select
        value={position}
        onChange={e => setPosition(e.target.value)}
        className="h-11 px-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-teal/50 appearance-none cursor-pointer"
        style={{ minWidth: '70px' }}
      >
        {POSITIONS.map(pos => (
          <option key={pos} value={pos}>{pos}</option>
        ))}
      </select>
      <Button type="submit" variant="primary" size="md" disabled={!name.trim()}>
        Add
      </Button>
    </form>
  );
}
