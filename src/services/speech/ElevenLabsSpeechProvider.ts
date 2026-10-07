import { SpeechProvider, SpeechTranscript } from './SpeechProvider';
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
      // Validate by querying ElevenLabs user endpoint or speech-to-text model info
      const response = await fetch(`${API_CONFIG.elevenLabsApiUrl}/user`, {
        method: 'GET',
        headers: {
          'xi-api-key': key,
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new ApiError('Invalid ElevenLabs API Key.', 401, 'ELEVENLABS_UNAUTHORIZED');
        }
        throw new ApiError(`ElevenLabs API returned status ${response.status}`, response.status, 'ELEVENLABS_ERROR');
      }

      return true;
    } catch (err: any) {
      if (err instanceof ApiError) throw err;
      throw new ApiError(`ElevenLabs connection test failed: ${err.message || 'Network error'}`, 500, 'ELEVENLABS_NETWORK_ERROR');
    }
  }

  public async transcribe(audio: Blob | File | string): Promise<SpeechTranscript> {
    const key = this.getApiKey();
    if (!key) {
      throw new ApiError('ElevenLabs is not configured. Please enter your ElevenLabs API Key in AI Platform Settings.', 401, 'ELEVENLABS_KEY_MISSING');
    }

    try {
      const formData = new FormData();
      if (typeof audio !== 'string') {
        const fileObj = audio as File;
        formData.append('file', audio, fileObj.name || 'meeting_recording.mp3');
      } else {
        // Fetch audio from URL if string
        const fetchedBlob = await fetch(audio).then(r => r.blob());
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
        throw new ApiError(`ElevenLabs transcription failed (${response.status}): ${errDetails || response.statusText}`, response.status, 'ELEVENLABS_TRANSCRIBE_FAILED');
      }

      const result = await response.json();

      const text = result.text || result.transcript || 'Transcription completed successfully.';
      const utterances = Array.isArray(result.words || result.utterances)
        ? (result.words || result.utterances).map((u: any) => ({
            speaker: u.speaker_id || u.speaker || 'Speaker',
            text: u.text || u.word || '',
            start: u.start || 0,
            end: u.end || 0,
          }))
        : undefined;

      return {
        id: `tr_${Date.now()}`,
        text,
        utterances,
        durationSeconds: result.duration || 120,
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
