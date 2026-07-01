import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

/**
 * @param {{ open: boolean, onClose: () => void, onAdd: (description: string, amount: number) => void }} props
 */
export function AddAdjustmentModal({ open, onClose, onAdd }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [direction, setDirection] = useState('in');

  const reset = () => {
    setDescription('');
    setAmount('');
    setDirection('in');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = parseFloat(amount);
    if (!description.trim() || !value || value <= 0) return;
    onAdd(description.trim(), direction === 'in' ? value : -value);
    reset();
    onClose();
  };

  return (
    <Modal open={open} onClose={() => { reset(); onClose(); }} title="Log Transaction">
      <form onSubmit={handleSubmit} className="px-5 pb-5 flex flex-col gap-3">
        <input
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="e.g. Bought a new ball"
          className="h-11 px-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal/50 transition-colors"
          autoComplete="off"
        />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setDirection('in')}
            className={`flex-1 h-11 rounded-lg text-sm font-condensed font-bold transition-all ${
              direction === 'in'
                ? 'bg-teal/20 border border-teal text-teal'
                : 'bg-white/5 border border-white/10 text-white/40'
            }`}
          >
            + Money In
          </button>
          <button
            type="button"
            onClick={() => setDirection('out')}
            className={`flex-1 h-11 rounded-lg text-sm font-condensed font-bold transition-all ${
              direction === 'out'
                ? 'bg-danger/20 border border-danger text-danger'
                : 'bg-white/5 border border-white/10 text-white/40'
            }`}
          >
            − Money Out
          </button>
        </div>
        <input
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          placeholder="Amount (R)"
          className="h-11 px-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal/50 transition-colors"
        />
        <Button type="submit" variant="primary" className="w-full" disabled={!description.trim() || !amount}>
          Save
        </Button>
      </form>
    </Modal>
  );
}
