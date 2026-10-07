import React, { useState, useEffect, useRef } from 'react';
import { Mic, Square, Pause, Play, AlertCircle, CheckCircle2, RefreshCw, Trash2 } from 'lucide-react';
import Button from '../ui/Button';

export type RecordingStatusStep =
  | 'idle'
  | 'recording'
  | 'paused'
  | 'preparing'
  | 'uploading'
  | 'transcribing'
  | 'processing'
  | 'success'
  | 'error';

interface LiveAudioRecorderProps {
  onTranscribe: (audioFile: File) => Promise<void>;
  isTranscribing: boolean;
  onDeleteRecording?: () => void;
}

export default function LiveAudioRecorder({ onTranscribe, isTranscribing, onDeleteRecording }: LiveAudioRecorderProps) {
  const [statusStep, setStatusStep] = useState<RecordingStatusStep>('idle');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const lastRecordedFileRef = useRef<File | null>(null);
  const timerRef = useRef<any>(null);

  // Clean up recording tracks & timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const MAX_RECORDING_SECONDS = 4 * 60 * 60; // 4 Hours (14,400 seconds)

  const formatTime = (secs: number) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const stopTracks = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  const startRecording = async () => {
    setErrorMsg(null);
    audioChunksRef.current = [];
    lastRecordedFileRef.current = null;
    setElapsedSeconds(0);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg('Browser audio recording is not supported in this environment.');
      setStatusStep('error');
      return;
    }

    try {
      if (process.env.NODE_ENV === 'development') {
        console.log('[Audio Studio] 4-Hour Long Recording started');
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/mp4')
        ? 'audio/mp4'
        : 'audio/wav';

      const mediaRecorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.start(1000); // Slice data every 1s for memory efficiency over 4 hours
      setStatusStep('recording');

      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => {
          const next = prev + 1;
          if (next >= MAX_RECORDING_SECONDS) {
            stopRecordingAndTranscribe();
          }
          return next;
        });
      }, 1000);
    } catch (err: any) {
      stopTracks();
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setErrorMsg('Microphone permission was denied. Please allow microphone access and try again.');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setErrorMsg('No microphone was detected. Please connect a microphone and try again.');
      } else {
        setErrorMsg(`Unable to access microphone: ${err.message || 'Unknown error'}`);
      }
      setStatusStep('error');
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.pause();
      if (timerRef.current) clearInterval(timerRef.current);
      setStatusStep('paused');
    }
  };

  const resumeRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'paused') {
      mediaRecorderRef.current.resume();
      setStatusStep('recording');
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }
  };

  const processAndTranscribeAudio = async (file: File) => {
    lastRecordedFileRef.current = file;
    try {
      setStatusStep('preparing');
      await new Promise((r) => setTimeout(r, 400)); // Brief UX pause for preparing state

      setStatusStep('uploading');
      await new Promise((r) => setTimeout(r, 400)); // UX pause for uploading state

      setStatusStep('transcribing');
      await onTranscribe(file);

      setStatusStep('processing');
      await new Promise((r) => setTimeout(r, 400));

      setStatusStep('success');
    } catch (err: any) {
      setErrorMsg(err.message || 'Transcription failed. Please check ElevenLabs API Key or network connectivity.');
      setStatusStep('error');
    }
  };

  const stopRecordingAndTranscribe = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    const mediaRecorder = mediaRecorderRef.current;

    if (!mediaRecorder) {
      setErrorMsg('No active recorder found.');
      setStatusStep('error');
      return;
    }

    mediaRecorder.onstop = async () => {
      stopTracks();

      const mimeType = mediaRecorder.mimeType || 'audio/webm';
      const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });

      if (process.env.NODE_ENV === 'development') {
        console.log('[Audio Studio] Recording stopped');
        console.log(`Audio size: ${(audioBlob.size / 1024).toFixed(1)} KB`);
        console.log(`Audio type: ${audioBlob.type || mimeType}`);
      }

      if (!audioBlob || audioBlob.size === 0) {
        setErrorMsg('No audio was captured. Please record again.');
        setStatusStep('error');
        return;
      }

      const extension = mimeType.includes('webm') ? 'webm' : mimeType.includes('mp4') ? 'mp4' : 'wav';
      const audioFile = new File([audioBlob], `meeting_recording_${Date.now()}.${extension}`, { type: mimeType });

      await processAndTranscribeAudio(audioFile);
    };

    if (mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
  };

  const retryTranscription = async () => {
    if (lastRecordedFileRef.current) {
      setErrorMsg(null);
      await processAndTranscribeAudio(lastRecordedFileRef.current);
    } else {
      startRecording();
    }
  };

  return (
    <div
      className="p-5 rounded-[var(--radius-lg)] border flex flex-col gap-4"
      style={{
        background: 'var(--color-bg-card)',
        borderColor: statusStep === 'recording' ? 'rgba(239, 68, 68, 0.5)' : 'var(--color-border)',
        boxShadow: statusStep === 'recording' ? '0 0 20px rgba(239, 68, 68, 0.15)' : 'none',
      }}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-2">
          <div
            className={`w-3 h-3 rounded-full ${
              statusStep === 'recording'
                ? 'bg-rose-500 animate-pulse'
                : statusStep === 'paused'
                ? 'bg-amber-500'
                : ['preparing', 'uploading', 'transcribing', 'processing'].includes(statusStep)
                ? 'bg-sky-500 animate-spin border-2 border-transparent border-t-white'
                : statusStep === 'success'
                ? 'bg-emerald-500'
                : 'bg-zinc-500'
            }`}
          />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
            Live Audio Recording Studio
          </h4>
        </div>

        {statusStep === 'recording' && (
          <span className="text-xs font-mono font-bold text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded border border-rose-500/20">
            ● REC {formatTime(elapsedSeconds)} / 04:00:00
          </span>
        )}
      </div>

      {/* Recording State UI */}
      {statusStep === 'recording' || statusStep === 'paused' ? (
        <div className="flex flex-col items-center gap-4 py-5 bg-[var(--color-bg-secondary)] rounded-[var(--radius-md)] border" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center gap-1.5 h-12 px-6">
            {[40, 75, 30, 90, 60, 100, 45, 80, 50, 95, 35, 70, 85, 40, 60].map((ht, idx) => (
              <div
                key={idx}
                className="w-1.5 bg-rose-500 rounded-full transition-all duration-150"
                style={{
                  height: statusStep === 'paused' ? '20%' : `${Math.max(15, (ht * (idx % 3 + 1)) % 100)}%`,
                  opacity: statusStep === 'paused' ? 0.3 : 0.9,
                }}
              />
            ))}
          </div>

          <p className="text-xs text-[var(--color-text-secondary)] font-medium">
            {statusStep === 'paused' ? 'Recording paused' : 'Microphone is live and recording continuously (4-Hour Max Capacity Active)...'}
          </p>

          <div className="flex items-center gap-3">
            {statusStep === 'paused' ? (
              <Button variant="secondary" size="sm" icon={<Play size={14} />} onClick={resumeRecording}>
                Resume
              </Button>
            ) : (
              <Button variant="secondary" size="sm" icon={<Pause size={14} />} onClick={pauseRecording}>
                Pause
              </Button>
            )}

            <Button
              variant="primary"
              size="sm"
              className="bg-rose-600 hover:bg-rose-700 text-white border-none"
              icon={<Square size={14} />}
              onClick={stopRecordingAndTranscribe}
              disabled={isTranscribing}
            >
              Stop & Transcribe with ElevenLabs
            </Button>
          </div>
        </div>
      ) : ['preparing', 'uploading', 'transcribing', 'processing'].includes(statusStep) ? (
        <div className="flex flex-col items-center justify-center p-8 bg-[var(--color-bg-secondary)] rounded-[var(--radius-md)] border gap-3 text-center" style={{ borderColor: 'var(--color-border)' }}>
          <div className="w-8 h-8 rounded-full border-3 border-[var(--color-accent-violet)]/20 border-t-[var(--color-accent-violet)] animate-spin" />
          <div>
            <h5 className="text-xs font-bold text-[var(--color-text-primary)]">
              {statusStep === 'preparing'
                ? 'Preparing audio...'
                : statusStep === 'uploading'
                ? 'Uploading audio...'
                : statusStep === 'transcribing'
                ? 'Transcribing with ElevenLabs...'
                : 'Processing transcript & speaker diarization...'}
            </h5>
            <p className="text-[11px] text-[var(--color-text-muted)] mt-1">
              Sending audio stream to ElevenLabs Speech-to-Text engine.
            </p>
          </div>
        </div>
      ) : statusStep === 'success' ? (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-[var(--radius-md)] text-xs text-emerald-400">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
            <div>
              <span className="font-bold block">Transcription Completed</span>
              <span className="text-[11px] text-emerald-400/80">Transcript & speaker diarization ready.</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {onDeleteRecording && (
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-400 hover:bg-rose-500/10 text-xs"
                icon={<Trash2 size={13} />}
                onClick={() => {
                  if (confirm('Are you sure you want to delete this recording and transcript?')) {
                    setStatusStep('idle');
                    audioChunksRef.current = [];
                    lastRecordedFileRef.current = null;
                    onDeleteRecording();
                  }
                }}
              >
                Delete Recording
              </Button>
            )}
            <Button variant="secondary" size="sm" icon={<Mic size={13} />} onClick={startRecording}>
              Record Again
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[var(--color-bg-secondary)] rounded-[var(--radius-md)] border" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500 shrink-0">
              <Mic size={20} />
            </div>
            <div>
              <h5 className="text-xs font-bold text-[var(--color-text-primary)]">Start Live Microphone Recording</h5>
              <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                Capture audio live and transcribe with ElevenLabs Speech-to-Text.
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            size="sm"
            className="bg-rose-600 hover:bg-rose-700 text-white border-none shrink-0"
            icon={<Mic size={14} />}
            onClick={startRecording}
            disabled={isTranscribing}
          >
            Start Live Recording
          </Button>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-[var(--radius-md)] bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
          {lastRecordedFileRef.current && (
            <Button
              variant="secondary"
              size="sm"
              icon={<RefreshCw size={13} />}
              onClick={retryTranscription}
              disabled={isTranscribing}
              className="shrink-0 text-xs"
            >
              Retry Transcription
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
