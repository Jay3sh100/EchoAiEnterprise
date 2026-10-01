// ── RichEditor Component ──────────────────────────────────────────────────────
import { useState, useEffect, useRef } from 'react';
import {
  Undo2,
  Redo2,
  Heading,
  AlignLeft,
  List,
  Table,
  Terminal,
  Quote,
  Image,
  CheckSquare,
  Sparkles,
  FileCheck2,
  AlertCircle,
  FolderSync,
} from 'lucide-react';


interface AiSuggestion {
  id: string;
  targetText: string;
  suggestedText: string;
  explanation: string;
  section: string;
}

interface RichEditorProps {
  initialContent: string;
  onContentChange: (content: string) => void;
  onSave?: (content: string) => void;
}

// Initial mock inline AI suggestions for document content
const MOCK_SUGGESTIONS: AiSuggestion[] = [];

export default function RichEditor({
  initialContent,
  onContentChange,
  onSave,
}: RichEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [saveStatus, setSaveStatus] = useState<'Saved' | 'Saving...' | 'Unsaved Changes'>('Saved');
  const [suggestions, setSuggestions] = useState<AiSuggestion[]>(MOCK_SUGGESTIONS);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const autoSaveTimerRef = useRef<any>(null);

  // Sync content state when parent loads a new document
  useEffect(() => {
    setContent(initialContent);
  }, [initialContent]);

  // Handle local change and trigger auto-save simulation
  const handleLocalChange = (val: string) => {
    // Save previous state to undo stack
    setUndoStack((prev) => [...prev.slice(-30), content]);
    setRedoStack([]); // Clear redo
    setContent(val);
    onContentChange(val);
    setSaveStatus('Unsaved Changes');

    // Simulate auto-save after 1.5s of inactivity
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    setSaveStatus('Saving...');
    autoSaveTimerRef.current = setTimeout(() => {
      onSave?.(val);
      setSaveStatus('Saved');
    }, 1500);
  };

  useEffect(() => {
    return () => {
      if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    };
  }, []);

  // Undo / Redo Actions
  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, content]);
    setContent(previous);
    onContentChange(previous);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setUndoStack((prev) => [...prev, content]);
    setContent(next);
    onContentChange(next);
  };

  // Helper to insert markdown tags at selection index
  const insertMarkdown = (prefix: string, suffix = '') => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const text = el.value;

    const selectedText = text.substring(start, end);
    const replacement = prefix + selectedText + suffix;

    const nextContent = text.substring(0, start) + replacement + text.substring(end);
    handleLocalChange(nextContent);

    // Reposition cursor
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + prefix.length, start + prefix.length + selectedText.length);
    }, 50);
  };

  // Toolbar action options mapper
  const toolbarActions = [
    { label: 'Heading', icon: <Heading size={13} />, action: () => insertMarkdown('\n### ') },
    { label: 'Paragraph', icon: <AlignLeft size={13} />, action: () => insertMarkdown('\n') },
    { label: 'Bullet List', icon: <List size={13} />, action: () => insertMarkdown('\n- ') },
    { label: 'Checklist', icon: <CheckSquare size={13} />, action: () => insertMarkdown('\n- [ ] ') },
    { label: 'Table', icon: <Table size={13} />, action: () => insertMarkdown('\n| Column 1 | Column 2 |\n|---|---|\n| Cell | Cell |\n') },
    { label: 'Code Block', icon: <Terminal size={13} />, action: () => insertMarkdown('\n```typescript\n', '\n```\n') },
    { label: 'Quote', icon: <Quote size={13} />, action: () => insertMarkdown('\n> ') },
    { label: 'Image', icon: <Image size={13} />, action: () => insertMarkdown('![caption](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80)') },
    { label: 'Divider', icon: <span className="font-bold text-[9px]">-</span>, action: () => insertMarkdown('\n---\n') },
  ];

  // Inline AI suggestion handlers
  const handleAcceptSuggestion = (s: AiSuggestion) => {
    if (content.includes(s.targetText)) {
      const nextContent = content.replace(s.targetText, s.suggestedText);
      handleLocalChange(nextContent);
      setSuggestions((prev) => prev.filter((item) => item.id !== s.id));
    } else {
      alert('Unable to automatically merge: Target text has been modified manually.');
    }
  };

  const handleRejectSuggestion = (id: string) => {
    setSuggestions((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col xl:flex-row gap-5 items-start w-full">
      
      {/* Editor Body */}
      <div
        className="flex-1 rounded-[var(--radius-lg)] border flex flex-col w-full"
        style={{
          background: 'var(--color-bg-card)',
          borderColor: 'var(--color-border)',
        }}
      >
        {/* Editor Toolbar bar */}
        <div className="flex items-center justify-between p-3 border-b flex-wrap gap-2" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={handleUndo}
              disabled={undoStack.length === 0}
              className="p-1.5 rounded hover:bg-[var(--color-bg-card-hover)] text-[var(--color-text-muted)] disabled:opacity-30 cursor-pointer"
              title="Undo"
            >
              <Undo2 size={13} />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              className="p-1.5 rounded hover:bg-[var(--color-bg-card-hover)] text-[var(--color-text-muted)] disabled:opacity-30 cursor-pointer"
              title="Redo"
            >
              <Redo2 size={13} />
            </button>
            
            <div className="w-px h-4 mx-1.5 bg-[var(--color-border)]" />

            {toolbarActions.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={item.action}
                className="p-1.5 rounded hover:bg-[var(--color-bg-card-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors flex items-center gap-1 text-[10px] font-semibold cursor-pointer"
                title={item.label}
              >
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span
              className="text-[9px] font-bold px-2 py-0.5 rounded border flex items-center gap-1"
              style={{
                borderColor: saveStatus === 'Saved' ? 'var(--color-border)' : 'var(--color-accent-teal)/30'.replace('/30', '4d'),
                color: saveStatus === 'Saved' ? 'var(--color-text-muted)' : 'var(--color-accent-teal)',
                background: saveStatus === 'Saving...' ? 'var(--color-accent-teal)/5'.replace('/5', '0d') : 'transparent',
              }}
            >
              <FolderSync size={10} className={saveStatus === 'Saving...' ? 'animate-spin' : ''} />
              {saveStatus}
            </span>
          </div>
        </div>

        {/* Text Area */}
        <textarea
          ref={textareaRef}
          id="document-rich-textarea"
          value={content}
          onChange={(e) => handleLocalChange(e.target.value)}
          className="w-full min-h-[400px] p-5 font-mono text-xs leading-relaxed outline-none resize-y"
          style={{
            background: 'transparent',
            color: 'var(--color-text-secondary)',
          }}
          placeholder="# Outline your document here using standard markdown syntax..."
        />
      </div>

      {/* AI Inline suggestion sidebar */}
      {suggestions.length > 0 && (
        <div className="w-full xl:w-72 flex flex-col gap-4 shrink-0">
          <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-[var(--color-accent-teal)]">
            <Sparkles size={14} />
            AI Inline Copilot
          </h4>

          <div className="flex flex-col gap-3">
            {suggestions.map((s) => (
              <div
                key={s.id}
                className="p-4 rounded-[var(--radius-lg)] border flex flex-col gap-3"
                style={{
                  background: 'var(--color-bg-card)',
                  borderColor: 'var(--color-border)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                }}
              >
                <div>
                  <span className="text-[8px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Section: {s.section}
                  </span>
                  <div className="flex items-start gap-1.5 mt-1">
                    <AlertCircle size={12} className="text-[var(--color-accent-teal)] mt-0.5 shrink-0" />
                    <p className="text-[10px] leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                      {s.explanation}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 p-2 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[9px] font-mono leading-relaxed">
                  <div className="text-[var(--color-error)] line-through">
                    - {s.targetText}
                  </div>
                  <div className="text-[var(--color-success)]">
                    + {s.suggestedText}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleRejectSuggestion(s.id)}
                    className="flex-1 py-1 text-[9px] font-bold rounded border hover:bg-[var(--color-bg-secondary)] cursor-pointer"
                    style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
                  >
                    Dismiss
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAcceptSuggestion(s)}
                    className="flex-1 py-1 text-[9px] font-bold rounded text-black bg-[var(--color-accent-teal)] flex items-center justify-center gap-1 cursor-pointer hover:opacity-95"
                  >
                    <FileCheck2 size={10} />
                    Apply Change
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
