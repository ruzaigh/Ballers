import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from './firebase/client';
import { createCloudStore } from './data/cloudStore';
import { StoreContext } from './data/StoreContext';
import { useStoreSnapshot } from './hooks/useSquadState';
import { AccountMenu } from './components/account/AccountMenu';
import { ImportModal } from './components/account/ImportModal';
import { AuthScreen } from './components/auth/AuthScreen';
import { Splash } from './components/layout/Splash';
import SquadApp from './SquadApp';

function SignedInApp({ user }) {
  const [store] = useState(() => createCloudStore(db, user.uid));
  useEffect(() => store.start(), [store]);

  return (
    <StoreContext value={store}>
      <SquadLoader user={user} store={store} />
    </StoreContext>
  );
}

function loadingMessage(error) {
  if (!error) return 'Loading your squad…';
  if (error.code === 'permission-denied') {
    return "The database refused access to your squad. Check that firestore.rules has been published to the Firebase project.";
  }
  return "Couldn't load your squad. Check your connection and reopen the app.";
}

function SquadLoader({ user, store }) {
  const { ready, error, importChoice } = useStoreSnapshot();
  const account = <AccountMenu email={user.email} />;

  if (!ready) {
    return (
      <Splash message={loadingMessage(error)}>
        {account}
      </Splash>
    );
  }

  return (
    <>
      <SquadApp account={account} />
      <ImportModal
        choice={importChoice}
        onUseDevice={store.uploadDeviceData}
        onKeepAccount={store.keepAccountData}
        onClose={store.dismissImport}
      />
    </>
  );
}

export default function CloudApp() {
  const [user, setUser] = useState(undefined); // undefined until Firebase has checked
  useEffect(() => onAuthStateChanged(auth, setUser), []);

  if (user === undefined) return <Splash />;
  if (!user) return <AuthScreen />;
  return <SignedInApp key={user.uid} user={user} />;
}
