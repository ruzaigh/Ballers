import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const describe = ({ players, games }) => `${plural(players, 'player')}, ${plural(games, 'game')}`;

/**
 * Shown when both the account and this device (from before login existed) have squad data.
 * @param {{ choice: { device: object, account: object } | null, onUseDevice: () => void, onKeepAccount: () => void, onClose: () => void }} props
 */
export function ImportModal({ choice, onUseDevice, onKeepAccount, onClose }) {
  return (
    <Modal open={!!choice} onClose={onClose} title="Which squad do you want?">
      {choice && (
        <div className="px-5 pb-5">
          <p className="text-white/70 text-sm mb-4">
            This device has a squad saved from before you had an account, and your account already has one.
          </p>
          <dl className="text-sm mb-4 flex flex-col gap-1">
            <div className="flex justify-between"><dt className="text-white/50">Your account</dt><dd className="text-white">{describe(choice.account)}</dd></div>
            <div className="flex justify-between"><dt className="text-white/50">This device</dt><dd className="text-white">{describe(choice.device)}</dd></div>
          </dl>
          <div className="flex flex-col gap-2">
            <Button variant="primary" onClick={onKeepAccount}>Keep my account&apos;s squad</Button>
            <Button variant="danger" onClick={onUseDevice}>Replace it with this device&apos;s</Button>
          </div>
          <p className="text-white/40 text-xs mt-3">
            Replacing deletes the squad currently in your account, on all your devices.
          </p>
        </div>
      )}
    </Modal>
  );
}
