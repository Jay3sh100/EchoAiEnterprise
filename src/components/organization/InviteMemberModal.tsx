// ── Invite / Edit Member Modal ───────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { Mail, Briefcase, User, ShieldAlert } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import type { Member, MemberRole } from '../../types/members';

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (payload: { name: string; email: string; role: MemberRole; department: string }) => Promise<void>;
  member?: Member | null; // If provided, modal acts as "Edit Mode"
}

const ROLES: MemberRole[] = [
  'Super Admin',
  'Admin',
  'Product Manager',
  'Business Analyst',
  'Developer',
  'QA',
  'Client',
];

export default function InviteMemberModal({
  isOpen,
  onClose,
  onSave,
  member,
}: InviteMemberModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<MemberRole>('Developer');
  const [department, setDepartment] = useState('');
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (member) {
      setName(member.name);
      setEmail(member.email);
      setRole(member.role);
      setDepartment(member.department);
    } else {
      setName('');
      setEmail('');
      setRole('Developer');
      setDepartment('');
    }
    setError(undefined);
  }, [member, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(undefined);

    if (!name.trim()) {
      setError('Name is required.');
      return;
    }
    if (!member && !email.trim()) {
      setError('Email is required.');
      return;
    }
    if (!member && !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!department.trim()) {
      setError('Department is required.');
      return;
    }

    setSubmitting(true);
    try {
      await onSave({
        name: name.trim(),
        email: email.trim(),
        role,
        department: department.trim(),
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  const isEdit = !!member;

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
          className="text-lg font-semibold mb-4"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {isEdit ? 'Edit Member Profile' : 'Invite New Member'}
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
            id="modal-member-name"
            label="Name"
            required
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            prefix={<User size={14} />}
            autoFocus
          />

          <Input
            id="modal-member-email"
            label="Email Address"
            required
            disabled={isEdit}
            placeholder="john@acme.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            prefix={<Mail size={14} />}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              id="modal-member-role"
              label="Role"
              required
              options={ROLES.map((r) => ({ value: r, label: r }))}
              value={role}
              onChange={(e) => setRole(e.target.value as MemberRole)}
            />
            <Input
              id="modal-member-dept"
              label="Department"
              required
              placeholder="e.g. Sales, R&D"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              prefix={<Briefcase size={14} />}
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <Button
            id="btn-modal-cancel"
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            id="btn-modal-save"
            type="submit"
            variant="primary"
            loading={submitting}
          >
            {isEdit ? 'Save Profile' : 'Send Invitation'}
          </Button>
        </div>
      </form>
    </div>
  );
}
