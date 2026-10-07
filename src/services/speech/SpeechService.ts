import { SpeechProvider, SpeechTranscript } from './SpeechProvider';
import { ElevenLabsSpeechProvider } from './ElevenLabsSpeechProvider';
import { MockSpeechProvider } from './MockSpeechProvider';

export class SpeechService {
  private static providers: Record<string, SpeechProvider> = {
    elevenlabs: new ElevenLabsSpeechProvider(),
    mock: new MockSpeechProvider(),
  };

  public static getActiveProviderId(): string {
    return localStorage.getItem('speech_provider') || 'elevenlabs';
  }

  public static setActiveProviderId(providerId: string) {
    localStorage.setItem('speech_provider', providerId);
  }

  public static getProvider(providerId?: string): SpeechProvider {
    const id = providerId || this.getActiveProviderId();
    return this.providers[id] || this.providers['elevenlabs'];
  }

  public static async transcribe(audio: Blob | File | string, providerId?: string): Promise<SpeechTranscript> {
    const provider = this.getProvider(providerId);
    return provider.transcribe(audio);
  }

  public static async validateConnection(providerId?: string, apiKey?: string): Promise<boolean> {
    const provider = this.getProvider(providerId);
    return provider.validateConnection(apiKey);
  }
}
