import { Suspense, lazy, useState } from 'react';
import { createLocalStore } from './data/localStore';
import { StoreContext } from './data/StoreContext';
import { isFirebaseConfigured } from './firebase/config';
import { Splash } from './components/layout/Splash';
import SquadApp from './SquadApp';

const CloudApp = lazy(() => import('./CloudApp'));

function LocalApp() {
  const [store] = useState(createLocalStore);
  return (
    <StoreContext value={store}>
      <SquadApp />
    </StoreContext>
  );
}

export default function App() {
  if (!isFirebaseConfigured) return <LocalApp />;
  return (
    <Suspense fallback={<Splash />}>
      <CloudApp />
    </Suspense>
  );
}
