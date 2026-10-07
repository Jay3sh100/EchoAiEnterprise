import { SpeechProvider, SpeechTranscript } from './SpeechProvider';

export class MockSpeechProvider implements SpeechProvider {
  public id = 'mock';
  public name = 'Mock Speech Service (Demo)';

  public async validateConnection(): Promise<boolean> {
    return true;
  }

  public async transcribe(audio: Blob | File | string): Promise<SpeechTranscript> {
    // Simulate API network latency
    await new Promise(resolve => setTimeout(resolve, 1200));

    const fileName = typeof audio === 'string' ? audio : (audio as File).name || 'audio_recording.mp3';

    return {
      id: `tr_mock_${Date.now()}`,
      text: `Meeting recording (${fileName}) transcribed successfully. Key discussions covered API contracts, sprint milestones, release readiness, and requirement validation.`,
      utterances: [
        { speaker: 'Jessica PM', text: 'Welcome everyone to the sprint review meeting.', start: 0, end: 5 },
        { speaker: 'Mike Dev', text: 'The payment gateway refund API endpoints are completed and ready for testing.', start: 6, end: 15 },
        { speaker: 'Lisa QA', text: 'Great. QA will execute the automated regression test suite.', start: 16, end: 25 },
      ],
      durationSeconds: 180,
      provider: 'Mock Speech Service',
      language: 'en',
      createdAt: new Date().toISOString(),
    };
  }
}
