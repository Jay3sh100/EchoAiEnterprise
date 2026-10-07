/**
 * Unified API Response & Pagination Type Contracts
 */
export interface ApiResponse<T = any> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: string;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface RequestOptions extends RequestInit {
  timeoutMs?: number;
  customHeaders?: Record<string, string>;
  skipMockFallback?: boolean;
}
