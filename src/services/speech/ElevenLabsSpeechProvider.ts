import { SpeechProvider, SpeechTranscript } from './SpeechProvider';
import { ApiError } from '../api/apiError';
import { AiGatewayService } from '../ai/AiGatewayService';

export class ElevenLabsSpeechProvider implements SpeechProvider {
  public id = 'elevenlabs';
  public name = 'ElevenLabs Speech-to-Text';

  public async validateConnection(apiKey?: string): Promise<boolean> {
    if (apiKey) {
      // If temporary override key provided for testing
      await AiGatewayService.saveProviderConfig('elevenlabs', apiKey, 'scribe_v1', true);
    }
    const testResult = await AiGatewayService.testConnection('elevenlabs');
    if (!testResult.ok) {
      throw new ApiError(testResult.message, 401, 'ELEVENLABS_AUTH_FAILED');
    }
    return true;
  }

  public async transcribe(audio: Blob | File | string): Promise<SpeechTranscript> {
    try {
      return await AiGatewayService.transcribeAudio(audio);
    } catch (err: any) {
      if (err instanceof ApiError) throw err;
      throw new ApiError(err.message || 'ElevenLabs transcription failed.', 500, 'ELEVENLABS_ERROR');
    }
  }
}
