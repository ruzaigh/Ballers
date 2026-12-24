/**
 * @param {{ activeTab: string, children?: React.ReactNode }} props
 */
export function Header({ activeTab, children }) {
  const titles = {
    players: 'Squad',
    session: 'Session',
    points: 'Points',
    leaderboard: 'Leaderboard',
    pot: 'Pot',
  };

  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-md border-b border-white/[0.06]">
      <div className="px-4 h-14 flex items-center gap-3">
        <div className="w-7 h-7 rounded-lg bg-teal/20 flex items-center justify-center">
          <span className="text-teal text-sm">⚽</span>
        </div>
        <div>
          <h1 className="font-condensed font-bold text-lg leading-tight text-white">
            {titles[activeTab] ?? 'Squad Manager'}
          </h1>
          <p className="text-[10px] text-white/30 leading-tight font-condensed uppercase tracking-wider">
            Squad Manager
          </p>
        </div>
        {children}
      </div>
    </header>
  );
}
