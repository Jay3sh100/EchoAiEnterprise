export type IntegrationStatus = 'Connected' | 'Failed' | 'Pending' | 'Disconnected';
export type SyncStatus = 'Running' | 'Queued' | 'Completed' | 'Failed' | 'Retrying';

export interface Integration {
  id: string;
  platform: string;
  logo: string;
  status: IntegrationStatus;
  lastSync?: string;
  health: number; // 0-100
  version: string;
  owner: string;
  syncFrequency: string;
}

export interface SyncJob {
  id: string;
  integrationId: string;
  platform: string;
  objectType: string;
  status: SyncStatus;
  timestamp: string;
  durationMs?: number;
  itemsProcessed?: number;
}

export interface IntegrationLog {
  id: string;
  timestamp: string;
  platform: string;
  objectType: string;
  request: string;
  response: string;
  status: 'Success' | 'Error' | 'Warning';
  executionTimeMs: number;
}

export interface Webhook {
  id: string;
  name: string;
  type: 'Incoming' | 'Outgoing';
  url: string;
  status: 'Active' | 'Inactive';
  lastDelivery?: string;
  successRate: number;
}

export interface MarketplaceApp {
  id: string;
  name: string;
  category: string;
  description: string;
  installs: number;
  rating: number;
  isInstalled: boolean;
}
