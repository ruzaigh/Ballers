/**
 * @param {{ players: object[], games: object[] }} props
 */
export function SeasonSummary({ players, games }) {
  const scoredGames = games.filter(g => g.scored);
  if (players.length === 0) return null;

  const topScorer = [...players].sort((a, b) => b.points - a.points)[0];
  const totalGoals = players.reduce((sum, p) => sum + p.goals, 0);

  return (
    <div className="grid grid-cols-3 gap-2 mb-5">
      {[
        { label: 'Games', value: scoredGames.length, icon: '⚽' },
        { label: 'Goals', value: totalGoals, icon: '🥅' },
        { label: 'Top Scorer', value: topScorer?.name?.split(' ')[0] ?? '—', icon: '👑' },
      ].map(stat => (
        <div key={stat.label} className="flex flex-col items-center justify-center py-3 px-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="text-lg mb-0.5">{stat.icon}</span>
          <span className="font-condensed font-bold text-white text-lg leading-tight">{stat.value}</span>
          <span className="text-[10px] text-white/30 font-condensed uppercase tracking-wider">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
