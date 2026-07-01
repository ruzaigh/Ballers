import { useState } from 'react';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { formatCurrency } from '../../utils/format';

/**
 * @param {{ game: object, players: object[], onSave: (payments: object, cost: number) => void, onBack: () => void }} props
 */
export function PaymentSheet({ game, players, onSave, onBack }) {
  const allIds = [...new Set([
    ...(game.players ?? []),
    ...(game.teamA ?? []),
    ...(game.teamB ?? []),
    ...Object.keys(game.payments ?? {}),
  ])];

  const initial = {};
  allIds.forEach(id => {
    initial[id] = game.payments?.[id] ?? { paid: false, amount: 0 };
  });

  const [payments, setPayments] = useState(initial);
  const [cost, setCost] = useState(game.cost ?? 0);

  const updatePayment = (id, field, value) => {
    setPayments(prev => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  };

  const attendees = allIds.map(id => players.find(p => p.id === id)).filter(Boolean);
  const collected = Object.values(payments).reduce((sum, p) => sum + (p.paid ? (p.amount || 0) : 0), 0);
  const toPot = collected - (cost || 0);

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-5">
        <Button variant="ghost" size="sm" onClick={onBack}>← Back</Button>
        <div>
          <h2 className="font-condensed font-bold text-lg text-white">Session Payments</h2>
          <p className="text-xs text-white/40">{attendees.length} players</p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] mb-4">
        <p className="text-xs text-white/40 font-condensed uppercase tracking-wider mb-2">Session Cost</p>
        <input
          type="number"
          min="0"
          step="0.01"
          value={cost}
          onChange={e => setCost(parseFloat(e.target.value) || 0)}
          className="w-full h-11 px-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-teal/50 transition-colors"
        />
      </div>

      <div className="flex flex-col gap-3 mb-4">
        {attendees.map(player => {
          const entry = payments[player.id] ?? { paid: false, amount: 0 };
          return (
            <div key={player.id} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <div className="flex items-center gap-3">
                <Avatar name={player.name} colorIndex={player.colorIndex} />
                <span className="flex-1 font-semibold text-white">{player.name}</span>
                <button
                  onClick={() => updatePayment(player.id, 'paid', !entry.paid)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-condensed font-bold transition-all ${
                    entry.paid
                      ? 'bg-teal/20 border border-teal text-teal'
                      : 'bg-white/5 border border-white/20 text-white/30'
                  }`}
                >
                  {entry.paid ? '✓ Paid' : 'Unpaid'}
                </button>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  disabled={!entry.paid}
                  value={entry.amount}
                  onChange={e => updatePayment(player.id, 'amount', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  className="w-24 h-9 px-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm text-right focus:outline-none focus:border-teal/50 transition-colors disabled:opacity-30"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] mb-4 flex items-center justify-between text-sm font-condensed">
        <span className="text-white/50">Collected {formatCurrency(collected)} · Cost {formatCurrency(cost)}</span>
        <span className={`font-bold ${toPot >= 0 ? 'text-teal' : 'text-danger'}`}>
          To Pot {formatCurrency(toPot)}
        </span>
      </div>

      <Button variant="primary" className="w-full" onClick={() => onSave(payments, cost)}>
        💾 Save Payments
      </Button>
    </div>
  );
}
