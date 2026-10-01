// ── Member Types ─────────────────────────────────────────────────────────────

export type MemberRole =
  | 'Super Admin'
  | 'Admin'
  | 'Product Manager'
  | 'Business Analyst'
  | 'Developer'
  | 'QA'
  | 'Client';

export type MemberStatus = 'Active' | 'Pending' | 'Deactivated';

export interface Member {
  id: string;
  name: string;
  email: string;
  department: string;
  role: MemberRole;
  status: MemberStatus;
  lastActive: string;
  avatar?: string;
}

export interface InviteMemberPayload {
  name: string;
  email: string;
  role: MemberRole;
  department: string;
}

export interface EditMemberPayload {
  name: string;
  role: MemberRole;
  department: string;
}
