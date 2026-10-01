// ── Dashboard Types ───────────────────────────────────────────────────────────

export interface StatCard {
  id: string;
  label: string;
  value: string | number;
  delta?: string;
  deltaType?: 'up' | 'down' | 'neutral';
  icon: string; // lucide icon name
  color: string; // CSS var or hex
}

export interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: string;
  color: string;
  href: string;
}

export interface ActivityMeeting {
  id: string;
  title: string;
  participants: number;
  status: 'live' | 'scheduled' | 'completed';
  date: string;
  duration: string;
  workspace: string;
}

export interface ActivityDocument {
  id: string;
  title: string;
  type: 'report' | 'proposal' | 'summary' | 'brief' | 'spec';
  author: string;
  updatedAt: string;
  workspace: string;
}

export interface ActivityProject {
  id: string;
  name: string;
  status: 'active' | 'planning' | 'completed' | 'paused';
  progress: number;
  members: number;
  dueDate: string;
  workspace: string;
}

export interface ActivityMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Member' | 'Viewer';
  avatar?: string;
  joinedAt: string;
  status: 'active' | 'pending' | 'inactive';
}

export interface MockOrganization {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
  industry: string;
  size: string;
}

export type NavItem = {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
  active?: boolean;
};
