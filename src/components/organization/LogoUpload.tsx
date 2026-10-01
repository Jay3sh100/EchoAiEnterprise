// ── LogoUpload Component ─────────────────────────────────────────────────────
// Drag-and-drop + click to upload company logo.

import { useCallback, useRef, useState } from 'react';
import { Upload, X, Building2 } from 'lucide-react';
import { cn } from '../../utils/helpers';

interface LogoUploadProps {
  value?: string;
  onChange: (dataUrl: string | undefined) => void;
  orgName?: string;
}

export default function LogoUpload({ value, onChange, orgName }: LogoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string>();

  const processFile = useCallback(
    (file: File) => {
      setError(undefined);

      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file.');
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setError('Image must be smaller than 2 MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        onChange(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    },
    [onChange],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile],
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
      // Reset input so the same file can be re-selected
      e.target.value = '';
    },
    [processFile],
  );

  const initials = orgName
    ? orgName
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase()
    : null;

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
        Company Logo
      </span>

      <div className="flex items-center gap-4">
        {/* Preview */}
        <div
          className="relative shrink-0 w-16 h-16 rounded-[var(--radius-md)] overflow-hidden flex items-center justify-center"
          style={{
            background: value ? 'transparent' : 'var(--color-bg-card)',
            border: '2px solid var(--color-border)',
          }}
        >
          {value ? (
            <>
              <img src={value} alt="Organization logo" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => onChange(undefined)}
                className={cn(
                  'absolute top-0.5 right-0.5 w-5 h-5 rounded-full flex items-center justify-center',
                  'transition-opacity hover:opacity-100 opacity-80',
                )}
                style={{ background: 'var(--color-error)', color: 'white' }}
                aria-label="Remove logo"
              >
                <X size={10} />
              </button>
            </>
          ) : initials ? (
            <span
              className="text-lg font-bold"
              style={{ color: 'var(--color-accent-teal)' }}
            >
              {initials}
            </span>
          ) : (
            <Building2 size={24} style={{ color: 'var(--color-text-muted)' }} />
          )}
        </div>

        {/* Drop zone */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload company logo"
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={cn(
            'flex-1 flex flex-col items-center justify-center gap-2 rounded-[var(--radius-sm)]',
            'border-2 border-dashed py-4 px-6 cursor-pointer transition-all duration-200',
            dragOver
              ? 'border-[var(--color-accent-teal)] bg-[var(--color-accent-teal)]/5'
              : 'border-[var(--color-border)] hover:border-[var(--color-accent-teal)]/60 hover:bg-[var(--color-bg-card)]',
          )}
        >
          <Upload size={18} style={{ color: dragOver ? 'var(--color-accent-teal)' : 'var(--color-text-muted)' }} />
          <div className="text-center">
            <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
              {dragOver ? 'Drop to upload' : 'Click or drag & drop'}
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
              PNG, JPG, SVG · max 2 MB
            </p>
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleFileInput}
          aria-hidden="true"
        />
      </div>

      {error && (
        <p className="text-xs" style={{ color: 'var(--color-error)' }}>
          {error}
        </p>
      )}
    </div>
  );
}
