import { SpeechProvider, SpeechTranscript, TranscriptUtterance } from './SpeechProvider';
import { API_CONFIG } from '../api/apiConfig';
import { ApiError } from '../api/apiError';

export class ElevenLabsSpeechProvider implements SpeechProvider {
  public id = 'elevenlabs';
  public name = 'ElevenLabs Speech-to-Text';

  private getApiKey(overrideKey?: string): string {
    const key = overrideKey || API_CONFIG.elevenLabsApiKey || localStorage.getItem('elevenlabs_api_key') || '';
    return key.trim();
  }

  public async validateConnection(apiKey?: string): Promise<boolean> {
    const key = this.getApiKey(apiKey);
    if (!key) {
      throw new ApiError('ElevenLabs API key is missing. Please configure it in AI Platform Settings.', 401, 'ELEVENLABS_KEY_MISSING');
    }

    try {
      const response = await fetch(`${API_CONFIG.elevenLabsApiUrl}/user`, {
        method: 'GET',
        headers: {
          'xi-api-key': key,
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new ApiError('ElevenLabs authentication failed. Check the organization\'s Speech-to-Text configuration.', 401, 'ELEVENLABS_UNAUTHORIZED');
        }
        if (response.status === 429) {
          throw new ApiError('ElevenLabs rate limit reached. Please try again later.', 429, 'ELEVENLABS_RATE_LIMIT');
        }
        throw new ApiError(`ElevenLabs API returned status ${response.status}`, response.status, 'ELEVENLABS_ERROR');
      }

      return true;
    } catch (err: any) {
      if (err instanceof ApiError) throw err;
      throw new ApiError(`ElevenLabs is temporarily unavailable. Please try again. (${err.message || 'Network error'})`, 500, 'ELEVENLABS_NETWORK_ERROR');
    }
  }

  public async transcribe(audio: Blob | File | string): Promise<SpeechTranscript> {
    const key = this.getApiKey();
    if (!key) {
      throw new ApiError('ElevenLabs is not configured. Please enter your ElevenLabs API Key in AI Platform Settings.', 401, 'ELEVENLABS_KEY_MISSING');
    }

    if (process.env.NODE_ENV === 'development') {
      console.log('[Speech Service] Provider: ElevenLabs');
      console.log('[Speech Service] Transcription request started');
    }

    try {
      const formData = new FormData();
      if (typeof audio !== 'string') {
        const fileObj = audio as File;
        const mimeType = audio.type || 'audio/mp3';
        formData.append('file', audio, fileObj.name || `recording_${Date.now()}.${mimeType.split('/')[1] || 'mp3'}`);
      } else {
        const fetchedBlob = await fetch(audio).then((r) => r.blob());
        formData.append('file', fetchedBlob, 'meeting_recording.mp3');
      }
      formData.append('model_id', 'scribe_v1');

      const response = await fetch(`${API_CONFIG.elevenLabsApiUrl}/speech-to-text`, {
        method: 'POST',
        headers: {
          'xi-api-key': key,
        },
        body: formData,
      });

      if (!response.ok) {
        let errDetails = '';
        try {
          const json = await response.json();
          errDetails = json.detail?.message || JSON.stringify(json);
        } catch {}

        if (response.status === 401) {
          throw new ApiError('ElevenLabs authentication failed. Check the organization\'s Speech-to-Text configuration.', 401, 'ELEVENLABS_UNAUTHORIZED');
        }
        if (response.status === 429) {
          throw new ApiError('ElevenLabs rate limit reached. Please try again later.', 429, 'ELEVENLABS_RATE_LIMIT');
        }
        throw new ApiError(`ElevenLabs transcription failed (${response.status}): ${errDetails || response.statusText}`, response.status, 'ELEVENLABS_TRANSCRIBE_FAILED');
      }

      const result = await response.json();

      if (process.env.NODE_ENV === 'development') {
        console.log('[Speech Service] Transcription response received', result);
      }

      const text = result.text || result.transcript || 'Transcription completed.';
      
      // Parse Speaker Diarization by grouping words/segments by speaker_id
      let utterances: TranscriptUtterance[] = [];
      
      if (Array.isArray(result.words) && result.words.length > 0) {
        let currentSpeaker = '';
        let currentText = '';
        let currentStart = 0;
        let currentEnd = 0;
        let speakerMap: Record<string, string> = {};
        let speakerCount = 1;

        result.words.forEach((w: any) => {
          const rawSpeaker = w.speaker_id || w.speaker || 'speaker_0';
          if (!speakerMap[rawSpeaker]) {
            speakerMap[rawSpeaker] = `Speaker ${speakerCount++}`;
          }
          const speakerLabel = speakerMap[rawSpeaker];

          if (speakerLabel !== currentSpeaker) {
            if (currentText.trim()) {
              utterances.push({
                speaker: currentSpeaker,
                text: currentText.trim(),
                start: currentStart,
                end: currentEnd,
              });
            }
            currentSpeaker = speakerLabel;
            currentText = w.text || '';
            currentStart = w.start || 0;
          } else {
            currentText += ` ${w.text || ''}`;
          }
          currentEnd = w.end || currentStart;
        });

        if (currentText.trim()) {
          utterances.push({
            speaker: currentSpeaker,
            text: currentText.trim(),
            start: currentStart,
            end: currentEnd,
          });
        }
      } else if (Array.isArray(result.utterances)) {
        utterances = result.utterances.map((u: any, idx: number) => ({
          speaker: u.speaker ? (u.speaker.startsWith('Speaker') ? u.speaker : `Speaker ${u.speaker}`) : `Speaker ${(idx % 2) + 1}`,
          text: u.text || '',
          start: u.start || 0,
          end: u.end || 0,
        }));
      } else {
        // Single speaker fallback
        utterances = [
          {
            speaker: 'Speaker 1',
            text: text,
            start: 0,
            end: result.duration || 0,
          },
        ];
      }

      if (process.env.NODE_ENV === 'development') {
        console.log(`[Transcript] Segments: ${utterances.length}`);
      }

      return {
        id: `tr_${Date.now()}`,
        text,
        utterances,
        durationSeconds: Math.round(result.duration || (utterances.length ? utterances[utterances.length - 1].end || 60 : 60)),
        provider: 'ElevenLabs',
        language: result.language_code || 'en',
        createdAt: new Date().toISOString(),
      };
    } catch (err: any) {
      if (err instanceof ApiError) throw err;
      throw new ApiError(`ElevenLabs transcription error: ${err.message || 'Unknown failure'}`, 500, 'ELEVENLABS_ERROR');
    }
  }
}
