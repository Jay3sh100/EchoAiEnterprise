import { API_CONFIG, getApiHeaders } from './apiConfig';
import { ApiError } from './apiError';
import { ApiResponse, RequestOptions } from './apiTypes';

/**
 * Centralized Reusable API Client for EchoAI Enterprise.
 * Intercepts HTTP requests, handles headers, timeouts, logging, and error normalization.
 */
export class ApiClient {
  private static sanitizeLog(data: any): any {
    if (!data) return data;
    if (typeof data !== 'object') return data;
    const sanitized = Array.isArray(data) ? [...data] : { ...data };
    for (const key of Object.keys(sanitized)) {
      if (['password', 'token', 'apiKey', 'secret', 'authorization'].includes(key.toLowerCase())) {
        sanitized[key] = '***REDACTED***';
      }
    }
    return sanitized;
  }

  private static logRequest(method: string, url: string, body?: any) {
    if (API_CONFIG.isDev) {
      console.log(`%c[API REQUEST] %c${method.toUpperCase()} %c${url}`, 'color: #18D2D1; font-weight: bold;', 'color: #7C3AED; font-weight: bold;', 'color: #F8FAFC;', this.sanitizeLog(body) || '');
    }
  }

  private static logResponse(method: string, url: string, status: number, data?: any) {
    if (API_CONFIG.isDev) {
      console.log(`%c[API RESPONSE] %c${status} %c${method.toUpperCase()} %c${url}`, 'color: #22C55E; font-weight: bold;', 'color: #F59E0B; font-weight: bold;', 'color: #7C3AED;', 'color: #F8FAFC;', this.sanitizeLog(data) || '');
    }
  }

  private static logError(method: string, url: string, error: any) {
    if (API_CONFIG.isDev) {
      console.error(`%c[API ERROR] %c${method.toUpperCase()} %c${url}`, 'color: #EF4444; font-weight: bold;', 'color: #7C3AED;', 'color: #F8FAFC;', error);
    }
  }

  public static async request<T = any>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const method = (options.method || 'GET').toUpperCase();
    const url = endpoint.startsWith('http') ? endpoint : `${API_CONFIG.baseUrl}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
    const headers = getApiHeaders(options.customHeaders);
    const timeoutMs = options.timeoutMs || API_CONFIG.timeoutMs;

    this.logRequest(method, url, options.body ? JSON.parse(options.body as string) : undefined);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, {
        ...options,
        method,
        headers,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        let errorData: any = {};
        try {
          errorData = await response.json();
        } catch {}
        const error = new ApiError(
          errorData.message || `HTTP ${response.status}: ${response.statusText}`,
          response.status,
          errorData.code || `HTTP_${response.status}`,
          errorData
        );
        this.logError(method, url, error);
        throw error;
      }

      let responseData: any = null;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }

      this.logResponse(method, url, response.status, responseData);

      // Return inner data payload if wrapped in ApiResponse
      if (responseData && typeof responseData === 'object' && 'data' in responseData && 'success' in responseData) {
        return (responseData as ApiResponse<T>).data;
      }

      return responseData as T;
    } catch (err: any) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        const timeoutError = new ApiError(`Request to ${url} timed out after ${timeoutMs}ms`, 408, 'REQUEST_TIMEOUT');
        this.logError(method, url, timeoutError);
        throw timeoutError;
      }
      this.logError(method, url, err);
      throw err;
    }
  }

  public static async get<T = any>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  public static async post<T = any>(endpoint: string, body?: any, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  public static async put<T = any>(endpoint: string, body?: any, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  public static async patch<T = any>(endpoint: string, body?: any, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  public static async delete<T = any>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}
