import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

/**
 * @param {{ player: object|null, onConfirm: () => void, onCancel: () => void }} props
 */
export function DeleteModal({ player, onConfirm, onCancel }) {
  return (
    <Modal open={!!player} onClose={onCancel} title="Remove Player">
      <div className="px-5 pb-5">
        <p className="text-white/70 text-sm mb-1">
          Remove <span className="text-white font-semibold">{player?.name}</span> from the squad?
        </p>
        <p className="text-white/40 text-xs mb-5">
          Their stats from past games are preserved in game records.
        </p>
        <div className="flex gap-2">
          <Button variant="secondary" className="flex-1" onClick={onCancel}>Cancel</Button>
          <Button variant="danger" className="flex-1" onClick={onConfirm}>Remove</Button>
        </div>
      </div>
    </Modal>
  );
}
