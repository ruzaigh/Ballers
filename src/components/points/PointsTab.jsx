import { useState } from 'react';
import { GameRow } from './GameRow';
import { ScoringSheet } from './ScoringSheet';
import { PaymentSheet } from './PaymentSheet';
import { EmptyState } from '../ui/EmptyState';

/**
 * @param {{ pendingGames: object[], scoredGames: object[], players: object[], onSaveScores: Function, onSavePayments: Function }} props
 */
export default function PointsTab({ pendingGames, scoredGames, players, onSaveScores, onSavePayments }) {
  const [activeGame, setActiveGame] = useState(null);
  const [paymentGame, setPaymentGame] = useState(null);

  if (activeGame) {
    return (
      <ScoringSheet
        game={activeGame}
        players={players}
        onSave={(scores) => {
          onSaveScores(activeGame.id, scores);
          setActiveGame(null);
        }}
        onBack={() => setActiveGame(null)}
      />
    );
  }

  if (paymentGame) {
    return (
      <PaymentSheet
        game={paymentGame}
        players={players}
        onSave={(payments, cost) => {
          onSavePayments(paymentGame, payments, cost);
          setPaymentGame(null);
        }}
        onBack={() => setPaymentGame(null)}
      />
    );
  }

  const totalGames = pendingGames.length + scoredGames.length;

  return (
    <div className="animate-fade-in">
      {totalGames === 0 ? (
        <EmptyState
          icon="🎯"
          title="No games yet"
          message="Lock in a session from the Session tab to create a game."
        />
      ) : (
        <>
          {pendingGames.length > 0 && (
            <div className="mb-6">
              <h2 className="font-condensed font-bold text-xs text-white/40 uppercase tracking-widest mb-3">
                Awaiting Scores · {pendingGames.length}
              </h2>
              <div className="flex flex-col gap-2">
                {pendingGames.map(game => (
                  <GameRow key={game.id} game={game} players={players} onScore={setActiveGame} onPayments={setPaymentGame} />
                ))}
              </div>
            </div>
          )}
          {scoredGames.length > 0 && (
            <div>
              <h2 className="font-condensed font-bold text-xs text-white/40 uppercase tracking-widest mb-3">
                Scored Games · {scoredGames.length}
              </h2>
              <div className="flex flex-col gap-2">
                {scoredGames.map(game => (
                  <GameRow key={game.id} game={game} players={players} onScore={setActiveGame} onPayments={setPaymentGame} />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
