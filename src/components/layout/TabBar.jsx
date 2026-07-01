const TABS = [
  { id: 'players', icon: '👥', label: 'Squad' },
  { id: 'session', icon: '📋', label: 'Session' },
  { id: 'points', icon: '🎯', label: 'Points' },
  { id: 'leaderboard', icon: '🏆', label: 'Board' },
  { id: 'pot', icon: '💰', label: 'Pot' },
];

/**
 * @param {{ activeTab: string, onTabChange: (tab: string) => void }} props
 */
export function TabBar({ activeTab, onTabChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0f1015]/95 backdrop-blur-md border-t border-white/[0.06] pb-safe">
      <div className="grid grid-cols-5 h-16">
        {TABS.map(tab => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
                active ? 'text-teal' : 'text-white/30 hover:text-white/60'
              }`}
            >
              <span className="text-xl leading-none">{tab.icon}</span>
              <span className="text-[10px] font-condensed font-semibold uppercase tracking-wider">
                {tab.label}
              </span>
              {active && (
                <span className="absolute bottom-0 w-8 h-0.5 bg-teal rounded-t-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
