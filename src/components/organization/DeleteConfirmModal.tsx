// ── Delete Confirmation Modal ────────────────────────────────────────────────
import { AlertTriangle } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useState } from 'react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  orgName: string;
}

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  orgName,
}: DeleteConfirmModalProps) {
  const [confirmText, setConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (confirmText !== orgName) return;
    setDeleting(true);
    setTimeout(() => {
      onConfirm();
      setDeleting(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        className="relative w-full max-w-md rounded-[var(--radius-lg)] border p-6 shadow-2xl animate-fadeIn"
        style={{
          background: 'var(--color-bg-card)',
          borderColor: 'var(--color-border)',
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="flex gap-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{ background: 'var(--color-error)/15', color: 'var(--color-error)' }}
          >
            <AlertTriangle size={20} />
          </div>
          <div className="flex-1">
            <h3
              id="modal-title"
              className="text-lg font-semibold"
              style={{ color: 'var(--color-text-primary)' }}
            >
              Delete Organization
            </h3>
            <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              This action is <strong style={{ color: 'var(--color-error)' }}>irreversible</strong>. 
              It will permanently delete the organization <strong style={{ color: 'var(--color-text-primary)' }}>{orgName}</strong>, 
              including all its workspaces, projects, teams, meetings, and AI intelligence.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-4">
          <Input
            id="delete-confirm-input"
            label={`To confirm, type "${orgName}" below`}
            placeholder={orgName}
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
          />
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <Button
            id="btn-delete-cancel"
            variant="secondary"
            onClick={onClose}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            id="btn-delete-confirm"
            variant="danger"
            onClick={handleConfirm}
            loading={deleting}
            disabled={confirmText !== orgName}
          >
            Delete Permanently
          </Button>
        </div>
      </div>
    </div>
  );
}
