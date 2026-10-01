// ── Create / Edit Workspace Modal ────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { ShieldAlert, Plus, Folder, Layout, Code, Palette, Briefcase, Megaphone, Shield, Eye, EyeOff } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import type { Workspace, WorkspaceVisibility } from '../../types/workspaces';
import { cn } from '../../utils/helpers';

interface WorkspaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (payload: { name: string; description: string; icon: string; visibility: WorkspaceVisibility }) => Promise<void>;
  workspace?: Workspace | null; // If provided, modal operates in Edit Mode
}

const ICONS = [
  { name: 'layout', icon: <Layout size={16} /> },
  { name: 'code', icon: <Code size={16} /> },
  { name: 'palette', icon: <Palette size={16} /> },
  { name: 'briefcase', icon: <Briefcase size={16} /> },
  { name: 'megaphone', icon: <Megaphone size={16} /> },
  { name: 'shield', icon: <Shield size={16} /> },
  { name: 'folder', icon: <Folder size={16} /> },
];

export default function WorkspaceModal({
  isOpen,
  onClose,
  onSave,
  workspace,
}: WorkspaceModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('folder');
  const [visibility, setVisibility] = useState<WorkspaceVisibility>('Public');
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (workspace) {
      setName(workspace.name);
      setDescription(workspace.description);
      setSelectedIcon(workspace.icon);
      setVisibility(workspace.visibility);
    } else {
      setName('');
      setDescription('');
      setSelectedIcon('folder');
      setVisibility('Public');
    }
    setError(undefined);
  }, [workspace, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(undefined);

    if (!name.trim()) {
      setError('Workspace name is required.');
      return;
    }

    setSubmitting(true);
    try {
      await onSave({
        name: name.trim(),
        description: description.trim(),
        icon: selectedIcon,
        visibility,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error && err.message === 'WORKSPACE_EXISTS'
        ? 'A workspace with this name already exists.'
        : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const isEdit = !!workspace;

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
          {isEdit ? 'Edit Workspace Settings' : 'Create New Workspace'}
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
            id="modal-workspace-name"
            label="Workspace Name"
            required
            placeholder="e.g. Sales APAC, R&D Labs"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />

          <Textarea
            id="modal-workspace-desc"
            label="Description"
            placeholder="What will this workspace be used for?"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {/* Icon Selector Grid */}
          <div>
            <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
              Workspace Icon
            </label>
            <div className="flex flex-wrap gap-2 mt-1">
              {ICONS.map((ico) => (
                <button
                  key={ico.name}
                  id={`btn-workspace-icon-${ico.name}`}
                  type="button"
                  onClick={() => setSelectedIcon(ico.name)}
                  className={cn(
                    'w-9 h-9 rounded flex items-center justify-center transition-all cursor-pointer border',
                    selectedIcon === ico.name
                      ? 'bg-[var(--color-accent-teal)]/10 border-[var(--color-accent-teal)] text-[var(--color-accent-teal)]'
                      : 'bg-[var(--color-bg-secondary)] border-[var(--color-border)] hover:bg-[var(--color-bg-card-hover)] text-[var(--color-text-muted)]',
                  )}
                >
                  {ico.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Visibility selection */}
          <div>
            <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
              Visibility Mode
            </label>
            <div className="grid grid-cols-2 gap-3 mt-1">
              {/* Public Card */}
              <button
                id="btn-visibility-public"
                type="button"
                onClick={() => setVisibility('Public')}
                className={cn(
                  'p-3 rounded border text-left cursor-pointer transition-all flex flex-col gap-1',
                  visibility === 'Public'
                    ? 'bg-[var(--color-accent-teal)]/10 border-[var(--color-accent-teal)]'
                    : 'bg-[var(--color-bg-secondary)] border-[var(--color-border)] hover:bg-[var(--color-bg-card-hover)]',
                )}
              >
                <span className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: visibility === 'Public' ? 'var(--color-accent-teal)' : 'var(--color-text-primary)' }}>
                  <Eye size={13} />
                  Public Workspace
                </span>
                <span className="text-[10px] leading-normal" style={{ color: 'var(--color-text-muted)' }}>
                  Visible to all members of the organization.
                </span>
              </button>

              {/* Private Card */}
              <button
                id="btn-visibility-private"
                type="button"
                onClick={() => setVisibility('Private')}
                className={cn(
                  'p-3 rounded border text-left cursor-pointer transition-all flex flex-col gap-1',
                  visibility === 'Private'
                    ? 'bg-[var(--color-accent-teal)]/10 border-[var(--color-accent-teal)]'
                    : 'bg-[var(--color-bg-secondary)] border-[var(--color-border)] hover:bg-[var(--color-bg-card-hover)]',
                )}
              >
                <span className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: visibility === 'Private' ? 'var(--color-accent-teal)' : 'var(--color-text-primary)' }}>
                  <EyeOff size={13} />
                  Private Workspace
                </span>
                <span className="text-[10px] leading-normal" style={{ color: 'var(--color-text-muted)' }}>
                  Invite-only. Access restricted to approved members.
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <Button
            id="btn-workspace-modal-cancel"
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            id="btn-workspace-modal-submit"
            type="submit"
            variant="primary"
            loading={submitting}
          >
            {isEdit ? 'Save Workspace' : 'Create Workspace'}
          </Button>
        </div>
      </form>
    </div>
  );
}
