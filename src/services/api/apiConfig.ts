/**
 * Centralized API Environment & Client Configuration
 */
export const API_CONFIG = {
  baseUrl: (import.meta.env.VITE_API_BASE_URL as string) || 'http://localhost:5000/api',
  aiGatewayUrl: (import.meta.env.VITE_AI_GATEWAY_URL as string) || 'http://localhost:5000/ai',
  elevenLabsApiUrl: (import.meta.env.VITE_ELEVENLABS_API_URL as string) || 'https://api.elevenlabs.io/v1',
  elevenLabsApiKey: (import.meta.env.VITE_ELEVENLABS_API_KEY as string) || '',
  timeoutMs: 15000,
  isDev: import.meta.env.DEV || false,
};

export function getApiHeaders(customHeaders?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...customHeaders,
  };

  // Attach auth token if available in storage
  const storedAuth = localStorage.getItem('echoai_auth_user') || localStorage.getItem('auth_token');
  if (storedAuth) {
    try {
      const parsed = JSON.parse(storedAuth);
      const token = parsed.token || parsed.accessToken || 'mock_bearer_token';
      headers['Authorization'] = `Bearer ${token}`;
      if (parsed.currentOrganization?.id) {
        headers['x-organization-id'] = parsed.currentOrganization.id;
      }
    } catch {
      headers['Authorization'] = `Bearer ${storedAuth}`;
    }
  }

  return headers;
}
