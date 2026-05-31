/**
 * @param {{ icon: string, title: string, message: string }} props
 */
export function EmptyState({ icon, title, message }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="text-4xl mb-3 opacity-50">{icon}</div>
      <p className="font-condensed font-bold text-lg text-white/50 mb-1">{title}</p>
      <p className="text-sm text-white/30 max-w-xs">{message}</p>
    </div>
  );
}
