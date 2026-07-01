import { formatRelativeDate, formatCurrency } from '../../utils/format';

const TYPE_LABELS = {
  payment: 'Payment',
  cost: 'Cost',
  adjustment: 'Adjustment',
};

/**
 * @param {{ transaction: object, players: object[] }} props
 */
export function LedgerRow({ transaction, players }) {
  const player = transaction.playerId ? players.find(p => p.id === transaction.playerId) : null;
  const isPositive = transaction.amount >= 0;

  return (
    <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-white text-sm truncate">{transaction.description}</p>
        <div className="text-xs text-white/40 font-condensed">
          {formatRelativeDate(transaction.date)} · {TYPE_LABELS[transaction.type] ?? transaction.type}
          {player && <span> · {player.name}</span>}
        </div>
      </div>
      <span className={`font-condensed font-bold text-base flex-shrink-0 ${isPositive ? 'text-teal' : 'text-danger'}`}>
        {isPositive ? '+' : ''}{formatCurrency(transaction.amount)}
      </span>
    </div>
  );
}
