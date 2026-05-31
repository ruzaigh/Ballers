/**
 * @param {{ value: number, onChange: (n: number) => void, min?: number }} props
 */
export function Counter({ value, onChange, min = 0 }) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-colors flex items-center justify-center text-lg leading-none"
        aria-label="decrease"
      >
        −
      </button>
      <span className="w-6 text-center font-condensed font-bold text-lg">{value}</span>
      <button
        onClick={() => onChange(value + 1)}
        className="w-8 h-8 rounded-lg bg-teal/20 hover:bg-teal/30 border border-teal/30 text-teal font-bold transition-colors flex items-center justify-center text-lg leading-none"
        aria-label="increase"
      >
        +
      </button>
    </div>
  );
}
