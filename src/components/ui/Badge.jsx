import { getPositionColor } from '../../utils/colors';

/**
 * @param {{ label: string, variant?: 'position' | 'status' | 'mvp', color?: string }} props
 */
export function Badge({ label, variant = 'position', color }) {
  if (variant === 'mvp') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-condensed font-bold bg-yellow-400/20 text-yellow-400 border border-yellow-400/30">
        👑 MVP
      </span>
    );
  }
  if (variant === 'status') {
    const isPending = label === 'Pending' || label === 'Unpaid' || label === 'Partial';
    return (
      <span className={`px-2 py-0.5 rounded text-xs font-condensed font-semibold ${
        isPending ? 'bg-orange/20 text-orange border border-orange/30' : 'bg-teal/20 text-teal border border-teal/30'
      }`}>
        {label}
      </span>
    );
  }
  const c = color ?? getPositionColor(label);
  return (
    <span
      className="px-1.5 py-0.5 rounded text-xs font-condensed font-bold flex-shrink-0"
      style={{ backgroundColor: c + '22', color: c, border: `1px solid ${c}44` }}
    >
      {label}
    </span>
  );
}
