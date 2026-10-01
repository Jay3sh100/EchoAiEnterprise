// ── Mock API — Organization Members ──────────────────────────────────────────
import type {
  Member,
  MemberStatus,
  InviteMemberPayload,
  EditMemberPayload,
} from '../types/members';

let membersStore: Member[] = [];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface ListMembersFilters {
  search?: string;
  role?: string;
  status?: string;
  sortBy?: 'name' | 'email' | 'role' | 'status' | 'lastActive';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface ListMembersResponse {
  members: Member[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ── GET MEMBERS ──
export async function getMembers(
  filters: ListMembersFilters = {},
): Promise<ListMembersResponse> {
  await delay(400);

  let filtered = [...membersStore];

  // Search
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q),
    );
  }

  // Filter: Role
  if (filters.role) {
    filtered = filtered.filter((m) => m.role === filters.role);
  }

  // Filter: Status
  if (filters.status) {
    filtered = filtered.filter((m) => m.status === filters.status);
  }

  // Sorting
  if (filters.sortBy) {
    const field = filters.sortBy;
    const isAsc = filters.sortOrder !== 'desc';
    filtered.sort((a, b) => {
      const valA = String(a[field]).toLowerCase();
      const valB = String(b[field]).toLowerCase();
      if (valA < valB) return isAsc ? -1 : 1;
      if (valA > valB) return isAsc ? 1 : -1;
      return 0;
    });
  }

  // Pagination
  const page = filters.page || 1;
  const pageSize = filters.pageSize || 5;
  const totalCount = filtered.length;
  const totalPages = Math.ceil(totalCount / pageSize);
  const offset = (page - 1) * pageSize;
  const paginated = filtered.slice(offset, offset + pageSize);

  return {
    members: paginated,
    totalCount,
    page,
    pageSize,
    totalPages,
  };
}

// ── INVITE MEMBER ──
export async function inviteMember(payload: InviteMemberPayload): Promise<Member> {
  await delay(600);
  const newMember: Member = {
    id: `mem_${Date.now()}`,
    name: payload.name,
    email: payload.email,
    department: payload.department || 'General',
    role: payload.role,
    status: 'Pending',
    lastActive: 'Never',
  };
  membersStore.unshift(newMember);
  return newMember;
}

// ── EDIT MEMBER ──
export async function updateMember(
  id: string,
  payload: EditMemberPayload,
): Promise<Member> {
  await delay(500);
  const idx = membersStore.findIndex((m) => m.id === id);
  if (idx === -1) throw new Error('MEMBER_NOT_FOUND');

  membersStore[idx] = {
    ...membersStore[idx],
    name: payload.name,
    role: payload.role,
    department: payload.department,
  };

  return membersStore[idx];
}

// ── DEACTIVATE / TOGGLE STATUS ──
export async function toggleMemberStatus(id: string): Promise<Member> {
  await delay(400);
  const idx = membersStore.findIndex((m) => m.id === id);
  if (idx === -1) throw new Error('MEMBER_NOT_FOUND');

  const current = membersStore[idx].status;
  const nextStatus: MemberStatus = current === 'Active' ? 'Deactivated' : 'Active';

  membersStore[idx] = {
    ...membersStore[idx],
    status: nextStatus,
    lastActive: nextStatus === 'Active' ? 'Just now' : membersStore[idx].lastActive,
  };

  return membersStore[idx];
}

// ── DELETE MEMBER ──
export async function deleteMember(id: string): Promise<void> {
  await delay(500);
  membersStore = membersStore.filter((m) => m.id !== id);
}

// ── RESET INVITATION ──
export async function resetInvitation(id: string): Promise<Member> {
  await delay(500);
  const idx = membersStore.findIndex((m) => m.id === id);
  if (idx === -1) throw new Error('MEMBER_NOT_FOUND');

  membersStore[idx] = {
    ...membersStore[idx],
    status: 'Pending',
    lastActive: 'Never',
  };

  return membersStore[idx];
}
