/**
 * Simulates network latency for the mock API layer to mimic a real backend.
 */
export class MockApiSimulator {
  public static async delay<T>(data: T, ms: number = 300): Promise<T> {
    return new Promise((resolve) => setTimeout(() => resolve(data), ms));
  }

  public static async simulateError(probability: number = 0.05, message: string = 'Network Error') {
    if (Math.random() < probability) {
      throw new Error(message);
    }
  }
}
