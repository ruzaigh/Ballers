import { useState } from 'react';
import { createPortal } from 'react-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/client';
import { useStoreSnapshot } from '../../hooks/useSquadState';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

function syncStatus({ error, pending, online }) {
  if (error) return { dot: 'bg-danger', text: "Your last change couldn't be saved to your account. Reopen the app and try again." };
  if (pending && online) return { dot: 'bg-orange', text: 'Saving…' };
  if (pending) return { dot: 'bg-orange', text: "You're offline. Changes are saved on this device and will upload when you reconnect." };
  if (!online) return { dot: 'bg-muted', text: "You're offline. Showing the last saved data." };
  return { dot: 'bg-teal', text: 'All changes saved to your account.' };
}

/**
 * @param {{ email: string }} props
 */
export function AccountMenu({ email }) {
  const [open, setOpen] = useState(false);
  const snapshot = useStoreSnapshot();
  const status = syncStatus(snapshot);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="ml-auto h-9 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 text-sm font-condensed font-semibold flex items-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
      >
        <span className={`w-2 h-2 rounded-full ${status.dot}`} />
        Account
      </button>
      {/* Portalled: the header's backdrop-filter would otherwise trap the fixed overlay inside it. */}
      {createPortal(<Modal open={open} onClose={() => setOpen(false)} title="Account">
        <div className="px-5 pb-5">
          <p className="text-sm text-white break-all mb-3">{email}</p>
          <p role="status" className="text-sm text-white/60 mb-5">{status.text}</p>
          {snapshot.pending && (
            <p className="text-xs text-orange mb-3">
              If you sign out now, unsaved changes upload the next time you sign in on this device.
            </p>
          )}
          <Button variant="secondary" className="w-full" onClick={() => signOut(auth)}>Sign out</Button>
        </div>
      </Modal>, document.body)}
    </>
  );
}
