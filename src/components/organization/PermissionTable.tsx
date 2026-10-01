// ── Reusable Permission Table Component ──────────────────────────────────────
import { Lock } from 'lucide-react';
import type { PermissionAction, PermissionResource, Role } from '../../types/roles';
import { cn } from '../../utils/helpers';

interface PermissionTableProps {
  role: Role;
  onChange: (permissions: Record<PermissionResource, Record<PermissionAction, boolean>>) => void;
  disabled?: boolean;
}

const RESOURCES: PermissionResource[] = [
  'Projects',
  'Meetings',
  'Documents',
  'AI Chat',
  'Analytics',
  'Billing',
  'Users',
  'Settings',
];

const ACTIONS: PermissionAction[] = ['View', 'Edit', 'Delete', 'Export', 'Approve'];

export default function PermissionTable({ role, onChange, disabled = false }: PermissionTableProps) {
  const handleToggle = (resource: PermissionResource, action: PermissionAction) => {
    if (disabled) return;

    // Deep copy permissions
    const nextPerms = JSON.parse(JSON.stringify(role.permissions)) as Record<
      PermissionResource,
      Record<PermissionAction, boolean>
    >;

    nextPerms[resource][action] = !nextPerms[resource][action];
    onChange(nextPerms);
  };

  const handleToggleAllRow = (resource: PermissionResource) => {
    if (disabled) return;

    const nextPerms = JSON.parse(JSON.stringify(role.permissions)) as Record<
      PermissionResource,
      Record<PermissionAction, boolean>
    >;

    // Check if all are currently true
    const allChecked = ACTIONS.every((act) => nextPerms[resource][act]);
    
    // Toggle all
    ACTIONS.forEach((act) => {
      nextPerms[resource][act] = !allChecked;
    });

    onChange(nextPerms);
  };

  return (
    <div className="border rounded-[var(--radius-md)] overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
              <th className="p-4 font-semibold text-[var(--color-text-secondary)] min-w-[150px]">Module / Feature</th>
              {ACTIONS.map((action) => (
                <th key={action} className="p-4 font-semibold text-center text-[var(--color-text-secondary)] w-[100px]">
                  {action}
                </th>
              ))}
              {!disabled && (
                <th className="p-4 font-semibold text-right text-[var(--color-text-secondary)] w-[90px]">Toggle All</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
            {RESOURCES.map((res) => (
              <tr key={res} className="transition-colors hover:bg-[var(--color-bg-card-hover)]">
                {/* Resource Label */}
                <td className="p-4 font-medium" style={{ color: 'var(--color-text-primary)' }}>
                  <div className="flex items-center gap-2">
                    {disabled && <Lock size={12} className="opacity-40" />}
                    {res}
                  </div>
                </td>

                {/* Actions Checkboxes */}
                {ACTIONS.map((action) => {
                  const isChecked = role.permissions[res]?.[action] || false;

                  return (
                    <td key={action} className="p-4 text-center">
                      <button
                        id={`perm-${res.toLowerCase().replace(/\s+/g, '-')}-${action.toLowerCase()}`}
                        type="button"
                        disabled={disabled}
                        onClick={() => handleToggle(res, action)}
                        className={cn(
                          'w-5 h-5 rounded border mx-auto flex items-center justify-center transition-all',
                          disabled ? 'cursor-not-allowed opacity-65' : 'cursor-pointer focus:ring-2 focus:ring-[var(--color-accent-teal)]/20',
                          isChecked
                            ? 'bg-[var(--color-accent-teal)] border-[var(--color-accent-teal)] text-[var(--color-bg-primary)]'
                            : 'border-[var(--color-border)] hover:border-[var(--color-accent-teal)]/50 bg-[var(--color-bg-secondary)]',
                        )}
                        aria-label={`Toggle ${action} permission for ${res}`}
                      >
                        {isChecked && (
                          <svg
                            className="w-3.5 h-3.5 stroke-[3px]"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    </td>
                  );
                })}

                {/* Toggle All Row Control */}
                {!disabled && (
                  <td className="p-4 text-right">
                    <button
                      id={`btn-toggle-row-${res.toLowerCase().replace(/\s+/g, '-')}`}
                      type="button"
                      onClick={() => handleToggleAllRow(res)}
                      className="text-[10px] font-semibold transition-colors hover:text-[var(--color-accent-teal)]"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      Select Row
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
