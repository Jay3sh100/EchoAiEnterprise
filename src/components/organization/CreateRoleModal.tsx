import { useEffect, useState } from 'react';
import { ShieldAlert, Plus } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import type { Role } from '../../types/roles';

interface CreateRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (payload: { name: string; description: string; baseRoleId?: string }) => Promise<void>;
  existingRoles: Role[];
  defaultBaseRoleId?: string | null;
}

export default function CreateRoleModal({
  isOpen,
  onClose,
  onSave,
  existingRoles,
  defaultBaseRoleId,
}: CreateRoleModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [baseRoleId, setBaseRoleId] = useState('');
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setName('');
    setDescription('');
    setBaseRoleId(defaultBaseRoleId || '');
    setError(undefined);
  }, [isOpen, defaultBaseRoleId]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(undefined);

    if (!name.trim()) {
      setError('Role name is required.');
      return;
    }

    setSubmitting(true);
    try {
      await onSave({
        name: name.trim(),
        description: description.trim(),
        baseRoleId: baseRoleId || undefined,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error && err.message === 'ROLE_EXISTS'
        ? 'A role with this name already exists.'
        : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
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
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md rounded-[var(--radius-lg)] border p-6 shadow-2xl animate-fadeIn"
        style={{
          background: 'var(--color-bg-card)',
          borderColor: 'var(--color-border)',
        }}
      >
        <h3
          className="text-lg font-semibold mb-4 flex items-center gap-2"
          style={{ color: 'var(--color-text-primary)' }}
        >
          <Plus size={18} style={{ color: 'var(--color-accent-teal)' }} />
          Create Custom Role
        </h3>

        {error && (
          <div
            className="mb-4 rounded-[var(--radius-sm)] px-4 py-2.5 text-xs flex items-center gap-2 border animate-fadeIn"
            style={{
              background: 'var(--color-error)/10',
              borderColor: 'var(--color-error)/30',
              color: 'var(--color-error)',
            }}
            role="alert"
          >
            <ShieldAlert size={14} className="shrink-0" />
            {error}
          </div>
        )}

        <div className="flex flex-col gap-4">
          <Input
            id="modal-role-name"
            label="Role Name"
            required
            placeholder="e.g. Lead Developer, External Auditor"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />

          <Input
            id="modal-role-desc"
            label="Description"
            placeholder="Explain the responsibilities and scope of this role..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <Select
            id="modal-role-base"
            label="Duplicate Permissions From (Optional)"
            hint="Copies all active matrix flags from the selected base role."
            options={existingRoles.map((r) => ({ value: r.id, label: r.name }))}
            placeholder="Start with empty permissions"
            value={baseRoleId}
            onChange={(e) => setBaseRoleId(e.target.value)}
          />
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <Button
            id="btn-role-modal-cancel"
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            id="btn-role-modal-submit"
            type="submit"
            variant="primary"
            loading={submitting}
          >
            Create Role
          </Button>
        </div>
      </form>
    </div>
  );
}
