// ── Mock API — Organization ──────────────────────────────────────────────────
// Simulates a real REST API with async delays.
// Replace with real fetch/axios calls when backend is ready.

import type {
  CreateOrganizationPayload,
  CreateOrganizationResponse,
  Organization,
} from '../types/organization';

// ── In-memory "database" ─────────────────────────────────────────────────────
const orgStore: Organization[] = [];

// ── Helpers ──────────────────────────────────────────────────────────────────
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateId(): string {
  return `org_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function generateWorkspaceId(): string {
  return `ws_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

// ── Slug uniqueness check ─────────────────────────────────────────────────────
export async function checkSlugAvailability(slug: string): Promise<boolean> {
  await delay(300);
  return !orgStore.some((o) => o.slug === slug);
}

// ── Create Organization ───────────────────────────────────────────────────────
export async function createOrganization(
  payload: CreateOrganizationPayload,
): Promise<CreateOrganizationResponse> {
  await delay(800); // Simulate network latency

  // Slug uniqueness guard
  const slugTaken = orgStore.some((o) => o.slug === payload.slug);
  if (slugTaken) {
    throw new Error('SLUG_TAKEN');
  }

  const now = new Date().toISOString();
  const orgId = generateId();

  const organization: Organization = {
    id: orgId,
    name: payload.name,
    slug: payload.slug,
    website: payload.website,
    industry: payload.industry,
    size: payload.size,
    country: payload.country,
    timezone: payload.timezone,
    description: payload.description,
    logo: payload.logo,
    ownerId: 'user_mock_owner_001', // Mock authenticated user
    createdAt: now,
    updatedAt: now,
  };

  orgStore.push(organization);

  const defaultWorkspace = {
    id: generateWorkspaceId(),
    name: 'General',
    organizationId: orgId,
    createdAt: now,
  };

  return { organization, defaultWorkspace };
}

// ── Get all organizations (for debugging/future use) ─────────────────────────
export async function listOrganizations(): Promise<Organization[]> {
  await delay(200);
  return [];
}
