import { useState, useEffect } from 'react';
import type { 
  MockOrganization, 
  ActivityMeeting, 
  ActivityDocument, 
  ActivityProject, 
  ActivityMember 
} from '../types/dashboard';

export function useAppData() {
  const [org, setOrg] = useState<MockOrganization>({
    id: 'org_echoai',
    name: 'EchoAI',
    slug: 'echoai',
    plan: 'Enterprise',
    industry: 'Software',
    size: '100-500',
  });
  
  const [stats, setStats] = useState<any[]>([]);
  const [quickActions, setQuickActions] = useState<any[]>([]);
  const [meetings, setMeetings] = useState<ActivityMeeting[]>([]);
  const [documents, setDocuments] = useState<ActivityDocument[]>([]);
  const [projects, setProjects] = useState<ActivityProject[]>([]);
  const [members, setMembers] = useState<ActivityMember[]>([]);

  // Simulation of an API fetch to make the app feel alive and ensure loading states work
  useEffect(() => {
    // Here you would put your actual fetch calls
    // fetch('/api/organization').then(res => res.json()).then(setOrg)
  }, []);

  return { org, stats, quickActions, meetings, documents, projects, members };
}
