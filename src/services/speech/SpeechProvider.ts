/**
 * Centralized Speech-to-Text Provider Contracts
 */

export interface TranscriptUtterance {
  speaker?: string;
  text: string;
  start?: number;
  end?: number;
}

export interface SpeechTranscript {
  id: string;
  text: string;
  utterances?: TranscriptUtterance[];
  durationSeconds?: number;
  provider: string;
  language?: string;
  createdAt: string;
}

export interface SpeechProvider {
  id: string;
  name: string;
  transcribe(audio: Blob | File | string): Promise<SpeechTranscript>;
  validateConnection(apiKey?: string): Promise<boolean>;
}
