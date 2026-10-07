// ── RecordingPlayer Component ────────────────────────────────────────────────
import { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Download,
  Trash2,
} from 'lucide-react';
import Button from '../ui/Button';

interface RecordingPlayerProps {
  fileName: string;
  durationMinutes: number;
  onDownload?: () => void;
  onDelete?: () => void;
}

export default function RecordingPlayer({
  fileName,
  durationMinutes,
  onDownload,
  onDelete,
}: RecordingPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // In seconds
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);

  const durationSeconds = durationMinutes * 60;
  const intervalRef = useRef<any>(null);

  // Simulation timer for play/pause
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= durationSeconds) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1 * playbackSpeed;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, playbackSpeed, durationSeconds]);

  // Format HH:MM:SS or MM:SS
  const formatTime = (secs: number) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const remainingSecs = Math.floor(secs % 60);
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  // Skip handlers
  const handleBackward = () => {
    setCurrentTime((prev) => Math.max(0, prev - 10));
  };
  const handleForward = () => {
    setCurrentTime((prev) => Math.min(durationSeconds, prev + 10));
  };

  // Mock Waveform representation bars
  const totalBars = 35;
  const barHeights = [
    12, 24, 36, 16, 8, 20, 32, 40, 24, 18, 30, 26, 14, 22, 34, 18, 8, 12, 28, 36,
    18, 24, 30, 42, 32, 20, 16, 26, 38, 24, 12, 18, 32, 14, 8,
  ];

  return (
    <div
      className="p-5 rounded-[var(--radius-lg)] border flex flex-col gap-6"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: 'var(--color-border)',
        boxShadow: '0 4px 25px rgba(0,0,0,0.3)',
      }}
    >
      {/* Player Header / Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-accent-teal)]">audio playback</span>
          <h4 className="text-xs font-bold truncate mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
            {fileName}
          </h4>
        </div>

        <div className="flex gap-2">
          {onDownload && (
            <Button variant="secondary" size="sm" icon={<Download size={13} />} onClick={onDownload}>
              Download
            </Button>
          )}
          {onDelete && (
            <Button variant="ghost" size="sm" className="text-[var(--color-error)] hover:bg-[var(--color-error)]/10" icon={<Trash2 size={13} />} onClick={onDelete}>
              Delete
            </Button>
          )}
        </div>
      </div>

      {/* Waveform Visualizer */}
      <div className="h-16 flex items-center justify-between gap-1.5 px-4 bg-[var(--color-bg-secondary)] border rounded-[var(--radius-sm)]" style={{ borderColor: 'var(--color-border)' }}>
        {barHeights.map((ht, idx) => {
          // Determine if this bar represents past timeline play progress
          const thresholdIdx = Math.floor((currentTime / durationSeconds) * totalBars);
          const isActive = idx <= thresholdIdx;

          return (
            <div
              key={idx}
              className="flex-1 rounded-full transition-all duration-300"
              style={{
                height: `${ht}%`,
                background: isActive ? 'var(--color-accent-teal)' : 'var(--color-border)',
                boxShadow: isActive ? '0 0 8px var(--color-accent-teal)' : 'none',
              }}
            />
          );
        })}
      </div>

      {/* Progress timeline slider */}
      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between items-center text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(durationSeconds)}</span>
        </div>

        <input
          type="range"
          min="0"
          max={durationSeconds}
          className="w-full h-1 bg-[var(--color-border)] rounded-lg appearance-none cursor-pointer accent-[var(--color-accent-teal)]"
          value={currentTime}
          onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
        />
      </div>

      {/* Primary Player Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Playback rate */}
        <div className="flex items-center gap-1">
          {[0.5, 1, 1.5, 2].map((speed) => (
            <button
              key={speed}
              type="button"
              onClick={() => setPlaybackSpeed(speed)}
              className="px-2.5 py-1 text-[10px] rounded font-semibold border transition-all"
              style={{
                background: playbackSpeed === speed ? 'var(--color-accent-teal)/10'.replace('/10', '1a') : 'transparent',
                borderColor: playbackSpeed === speed ? 'var(--color-accent-teal)' : 'var(--color-border)',
                color: playbackSpeed === speed ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
              }}
            >
              {speed}x
            </button>
          ))}
        </div>

        {/* Play / Skip Buttons */}
        <div className="flex items-center gap-3 justify-center">
          <button
            type="button"
            onClick={handleBackward}
            className="p-2 rounded-full border transition-colors hover:bg-[var(--color-bg-secondary)] cursor-pointer"
            style={{ color: 'var(--color-text-primary)', borderColor: 'var(--color-border)' }}
            title="Rewind 10s"
          >
            <RotateCcw size={14} />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-105 cursor-pointer text-black"
            style={{ background: 'var(--color-accent-teal)' }}
          >
            {isPlaying ? <Pause size={18} fill="black" /> : <Play size={18} fill="black" className="ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={handleForward}
            className="p-2 rounded-full border transition-colors hover:bg-[var(--color-bg-secondary)] cursor-pointer"
            style={{ color: 'var(--color-text-primary)', borderColor: 'var(--color-border)' }}
            title="Fast forward 10s"
          >
            <RotateCw size={14} />
          </button>
        </div>

        {/* Volume controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsMuted(!isMuted)}
            className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
          >
            {isMuted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            className="w-20 h-1 bg-[var(--color-border)] rounded-lg appearance-none cursor-pointer accent-[var(--color-text-muted)]"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseInt(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
          />
        </div>
      </div>
    </div>
  );
}
