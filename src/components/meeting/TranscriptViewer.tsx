// ── TranscriptViewer Component ───────────────────────────────────────────────
import { useState } from 'react';
import { Search, Copy, Download, User, Play, Check } from 'lucide-react';
import type { TranscriptUtterance } from '../../types/meetings';
import Button from '../ui/Button';

interface TranscriptViewerProps {
  transcript: TranscriptUtterance[];
  onPlayTimestamp?: (timestamp: string) => void;
}

export default function TranscriptViewer({
  transcript,
  onPlayTimestamp,
}: TranscriptViewerProps) {
  const [search, setSearch] = useState('');
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Extract unique speaker list
  const speakers = Array.from(new Set(transcript.map((u) => u.speaker)));

  // Copy single utterance
  const handleCopyUtterance = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Download TXT transcript
  const handleDownloadTxt = () => {
    const content = transcript
      .map((u) => `[${u.timestamp}] ${u.speaker}: ${u.text}`)
      .join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'transcript.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  // Download JSON transcript
  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(transcript, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'transcript.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  // Filtered utterances
  const filteredUtterances = transcript.filter((u) => {
    const matchesSearch = u.text.toLowerCase().includes(search.toLowerCase());
    const matchesSpeaker = selectedSpeaker ? u.speaker === selectedSpeaker : true;
    return matchesSearch && matchesSpeaker;
  });

  return (
    <div
      className="rounded-[var(--radius-lg)] border p-5 flex flex-col gap-5"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Header bar controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Speaker filter selector */}
          <select
            id="transcript-speaker-select"
            value={selectedSpeaker}
            onChange={(e) => setSelectedSpeaker(e.target.value)}
            className="px-3 py-1.5 text-xs rounded border outline-none cursor-pointer"
            style={{
              background: 'var(--color-bg-secondary)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-primary)',
            }}
          >
            <option value="">All Speakers</option>
            {speakers.map((sp) => (
              <option key={sp} value={sp}>
                {sp}
              </option>
            ))}
          </select>

          {/* Export buttons */}
          <Button variant="secondary" size="sm" icon={<Download size={12} />} onClick={handleDownloadTxt}>
            TXT
          </Button>
          <Button variant="secondary" size="sm" icon={<Download size={12} />} onClick={handleDownloadJson}>
            JSON
          </Button>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
          <input
            id="transcript-search-input"
            type="text"
            placeholder="Search words in transcript..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 text-xs rounded border outline-none bg-[var(--color-bg-secondary)]"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
          />
        </div>
      </div>

      {/* Utterances List */}
      <div className="flex flex-col gap-4 max-h-[450px] overflow-y-auto pr-1">
        {filteredUtterances.length === 0 ? (
          <div className="text-center py-12 text-xs" style={{ color: 'var(--color-text-muted)' }}>
            No results match your search filters.
          </div>
        ) : (
          filteredUtterances.map((u) => (
            <div
              key={u.id}
              className="group p-3 rounded-[var(--radius-sm)] border flex gap-4 transition-colors hover:bg-[var(--color-bg-secondary)]/30"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {/* Speaker logo */}
              <div className="w-8 h-8 rounded-full bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)] flex items-center justify-center shrink-0">
                <User size={14} />
              </div>

              {/* Body */}
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold" style={{ color: 'var(--color-text-primary)' }}>
                      {u.speaker}
                    </span>
                    <button
                      type="button"
                      onClick={() => onPlayTimestamp?.(u.timestamp)}
                      className="text-[10px] font-semibold text-[var(--color-accent-teal)] flex items-center gap-0.5 hover:underline cursor-pointer"
                    >
                      <Play size={8} fill="currentColor" />
                      {u.timestamp}
                    </button>
                  </div>

                  {/* Confidence Score */}
                  <span className="text-[9px]" style={{ color: 'var(--color-text-muted)' }}>
                    Confidence: {(u.confidence * 100).toFixed(0)}%
                  </span>
                </div>

                <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {u.text}
                </p>
              </div>

              {/* Utility shortcuts */}
              <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all shrink-0 justify-center">
                <button
                  type="button"
                  onClick={() => handleCopyUtterance(u.id, u.text)}
                  className="p-1 rounded border hover:bg-[var(--color-bg-card-hover)] text-[var(--color-text-muted)] cursor-pointer"
                  style={{ borderColor: 'var(--color-border)' }}
                  title="Copy to clipboard"
                >
                  {copiedId === u.id ? <Check size={11} className="text-[var(--color-success)]" /> : <Copy size={11} />}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
