import { getInitials, getPlayerColor } from '../../utils/colors';

/**
 * @param {{ name: string, colorIndex: number, size?: 'sm' | 'md' | 'lg' }} props
 */
export function Avatar({ name, colorIndex, size = 'md' }) {
  const color = getPlayerColor(colorIndex);
  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  return (
    <div
      className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-condensed font-bold flex-shrink-0`}
      style={{ backgroundColor: color + '33', border: `2px solid ${color}`, color }}
    >
      {getInitials(name)}
    </div>
  );
}
