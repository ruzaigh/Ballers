import { useState } from 'react';
import { usePlayers } from './hooks/usePlayers';
import { useSession } from './hooks/useSession';
import { useGames } from './hooks/useGames';
import { useLedger } from './hooks/useLedger';
import { Header } from './components/layout/Header';
import { TabBar } from './components/layout/TabBar';
import { PageWrapper } from './components/layout/PageWrapper';
import PlayersTab from './components/players/PlayersTab';
import SessionTab from './components/session/SessionTab';
import PointsTab from './components/points/PointsTab';
import LeaderboardTab from './components/leaderboard/LeaderboardTab';
import PotTab from './components/pot/PotTab';

/** @param {{ account?: React.ReactNode }} props */
export default function SquadApp({ account }) {
  const [activeTab, setActiveTab] = useState('players');
  const { games, pendingGames, scoredGames, addGame, saveScores, savePayments } = useGames();
  const { players, addPlayer, updatePlayer, removePlayer } = usePlayers(games);
  const { session, toggleCheckIn, randomizeTeams, startManualDraft, assignToTeam, lockInGame } = useSession();
  const { transactions, potBalance, addAdjustment, settleGamePayments } = useLedger();

  const handleLockIn = () => {
    addGame({ teams: session.teams, players: session.checkedIn });
    lockInGame();
    setActiveTab('points');
  };

  const handleSavePayments = (game, payments, cost) => {
    savePayments(game.id, payments, cost);
    settleGamePayments(game, payments, cost, players);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header activeTab={activeTab}>{account}</Header>
      <PageWrapper>
        {activeTab === 'players' && (
          <PlayersTab
            players={players}
            onAdd={addPlayer}
            onUpdate={updatePlayer}
            onRemove={removePlayer}
          />
        )}
        {activeTab === 'session' && (
          <SessionTab
            players={players}
            session={session}
            onToggle={toggleCheckIn}
            onRandomize={randomizeTeams}
            onManualDraft={startManualDraft}
            onAssign={assignToTeam}
            onLockIn={handleLockIn}
          />
        )}
        {activeTab === 'points' && (
          <PointsTab
            pendingGames={pendingGames}
            scoredGames={scoredGames}
            players={players}
            onSaveScores={saveScores}
            onSavePayments={handleSavePayments}
          />
        )}
        {activeTab === 'leaderboard' && (
          <LeaderboardTab players={players} games={games} />
        )}
        {activeTab === 'pot' && (
          <PotTab
            transactions={transactions}
            potBalance={potBalance}
            players={players}
            onAddAdjustment={addAdjustment}
          />
        )}
      </PageWrapper>
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
