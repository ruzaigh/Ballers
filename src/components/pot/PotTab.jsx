import { useState } from 'react';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { LedgerRow } from './LedgerRow';
import { AddAdjustmentModal } from './AddAdjustmentModal';
import { formatCurrency } from '../../utils/format';

/**
 * @param {{ transactions: object[], potBalance: number, players: object[], onAddAdjustment: Function }} props
 */
export default function PotTab({ transactions, potBalance, players, onAddAdjustment }) {
  const [modalOpen, setModalOpen] = useState(false);
  const sorted = [...transactions].sort((a, b) => b.date - a.date);

  return (
    <div className="animate-fade-in">
      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6 mb-4 text-center">
        <p className="text-xs text-white/40 font-condensed uppercase tracking-widest mb-2">Pot Balance</p>
        <p className={`font-condensed font-bold text-4xl ${potBalance >= 0 ? 'text-teal' : 'text-danger'}`}>
          {formatCurrency(potBalance)}
        </p>
      </div>

      <Button variant="primary" className="w-full mb-6" onClick={() => setModalOpen(true)}>
        + Log Transaction
      </Button>

      <h2 className="font-condensed font-bold text-xs text-white/40 uppercase tracking-widest mb-3">
        Ledger · {sorted.length}
      </h2>

      {sorted.length === 0 ? (
        <EmptyState icon="💰" title="No transactions yet" message="Settle a session's payments or log a transaction to get started." />
      ) : (
        <div className="flex flex-col gap-2">
          {sorted.map(t => (
            <LedgerRow key={t.id} transaction={t} players={players} />
          ))}
        </div>
      )}

      <AddAdjustmentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={onAddAdjustment}
      />
    </div>
  );
}
