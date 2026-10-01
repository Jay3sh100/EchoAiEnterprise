import { AiRuntime } from './AiRuntime';
import { ValidationEngine } from './ValidationEngine';

async function runDemo() {
  console.log('\n--- EchoAI AI Runtime Demo ---\n');

  // Scenario 1: Successful standard request
  console.log('Scenario 1: Standard Execution');
  const res1 = await AiRuntime.execute({
    capability: 'RequirementIntelligence',
    prompt: 'Generate a PRD for a new login system.',
  });
  console.log('Result:', res1);

  // Scenario 2: Streaming request
  console.log('\nScenario 2: Streaming Execution');
  const stream = AiRuntime.executeStream({
    capability: 'MeetingIntelligence',
    prompt: 'Summarize the Q3 planning meeting.',
  });

  process.stdout.write('Stream Output: ');
  for await (const chunk of stream) {
    process.stdout.write(chunk);
  }
  console.log('\n');

  // Scenario 3: AI Not Configured Fallback
  console.log('Scenario 3: Validation Failure (AI Not Configured)');
  // Simulate an administrator disabling all API keys
  ValidationEngine.setMockConfig({ hasApiKeys: false });
  
  const res3 = await AiRuntime.execute({
    capability: 'CopilotChat',
    prompt: 'What are my action items for today?',
  });
  console.log('Result:', res3);
  // Notice this doesn't throw an error, but returns { status: 'not_configured', message: '...' }
  
  // Reset config
  ValidationEngine.setMockConfig({ hasApiKeys: true });

  // Scenario 4: Request Cancellation (Timeout)
  console.log('\nScenario 4: Request Cancellation (AbortController)');
  const controller = new AbortController();
  
  // Trigger cancellation after 100ms
  setTimeout(() => controller.abort(), 100);

  const res4 = await AiRuntime.execute({
    capability: 'RiskIntelligence',
    prompt: 'Analyze project risk based on the latest delay.',
    signal: controller.signal
  });
  console.log('Result:', res4);

  console.log('\n--- Demo Complete ---');
}

// Ensure it can be run via tsx or ts-node
if (typeof require !== 'undefined' && require.main === module) {
  runDemo().catch(console.error);
}

export { runDemo };
