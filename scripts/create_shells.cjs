const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src');
const pagesDir = path.join(srcDir, 'pages/organization');

const files = [
  'projects/OrganizationProjectsPage.tsx',
  'projects/OrganizationProjectCreatePage.tsx',
  'projects/OrganizationProjectDetailsPage.tsx',
  'team/OrganizationTeamPage.tsx',
  'team/OrganizationTeamInvitePage.tsx',
  'OrganizationWorkspacesPage.tsx',
  'OrganizationReportsPage.tsx',
  'OrganizationAIPage.tsx',
  'OrganizationIntegrationsPage.tsx',
  'OrganizationBillingPage.tsx'
];

files.forEach(file => {
  const fullPath = path.join(pagesDir, file);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const compName = path.basename(file, '.tsx');
  fs.writeFileSync(fullPath, `import React from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { MOCK_ORG_DATA } from '../mockOrganizationData';

export default function ${compName}() {
  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG_DATA.organization} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG_DATA.organization} />
        <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1600px] w-full mx-auto">
          <h1 className="text-2xl font-bold">${compName}</h1>
        </main>
      </div>
    </div>
  );
}
`);
});

// Update App.tsx directly using string replacement
const appTsxPath = path.join(srcDir, 'App.tsx');
let appContent = fs.readFileSync(appTsxPath, 'utf-8');

const importsToAdd = `
import OrganizationProjectsPage from './pages/organization/projects/OrganizationProjectsPage';
import OrganizationProjectCreatePage from './pages/organization/projects/OrganizationProjectCreatePage';
import OrganizationProjectDetailsPage from './pages/organization/projects/OrganizationProjectDetailsPage';
import OrganizationTeamPage from './pages/organization/team/OrganizationTeamPage';
import OrganizationTeamInvitePage from './pages/organization/team/OrganizationTeamInvitePage';
import OrganizationWorkspacesPage from './pages/organization/OrganizationWorkspacesPage';
import OrganizationReportsPage from './pages/organization/OrganizationReportsPage';
import OrganizationAIPage from './pages/organization/OrganizationAIPage';
import OrganizationIntegrationsPage from './pages/organization/OrganizationIntegrationsPage';
import OrganizationBillingPage from './pages/organization/OrganizationBillingPage';
`;

// Only add if not already present
if (!appContent.includes('OrganizationProjectsPage')) {
  appContent = appContent.replace(
    'import OrganizationDashboardPage from \'./pages/organization/OrganizationDashboardPage\'',
    `import OrganizationDashboardPage from './pages/organization/OrganizationDashboardPage'\n${importsToAdd}`
  );
}

const routesToAdd = `
        {/* Organization Owner Workspace */}
        <Route path="/organization/projects" element={<OrganizationProjectsPage />} />
        <Route path="/organization/projects/create" element={<OrganizationProjectCreatePage />} />
        <Route path="/organization/projects/:projectId" element={<OrganizationProjectDetailsPage />} />
        <Route path="/organization/team" element={<OrganizationTeamPage />} />
        <Route path="/organization/team/invite" element={<OrganizationTeamInvitePage />} />
        <Route path="/organization/workspaces" element={<OrganizationWorkspacesPage />} />
        <Route path="/organization/reports" element={<OrganizationReportsPage />} />
        <Route path="/organization/ai" element={<OrganizationAIPage />} />
        <Route path="/organization/integrations" element={<OrganizationIntegrationsPage />} />
        <Route path="/organization/billing" element={<OrganizationBillingPage />} />
`;

if (!appContent.includes('<Route path="/organization/projects"')) {
  // Find where to insert routes - after OrganizationDashboardPage
  appContent = appContent.replace(
    '<Route path="/organization/dashboard" element={<OrganizationDashboardPage />} />',
    `<Route path="/organization/dashboard" element={<OrganizationDashboardPage />} />\n${routesToAdd}`
  );
}

fs.writeFileSync(appTsxPath, appContent, 'utf-8');
console.log('Success: Created shells and updated App.tsx');
