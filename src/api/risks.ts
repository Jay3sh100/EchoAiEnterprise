// ── AI Risk Intelligence — Mock API ──────────────────────────────────────────
import type {
  Risk,
  RiskSeverity,
  RiskProbability,
  RiskStatus,
  RiskType,
  RiskSource,
  RiskPrediction,
  HeatmapCell,
  RiskAnalytics,
  RiskExecutiveReport,
  RiskGraphData,
  RiskMitigationStep,
  RiskComment,
} from '../types/risks';
import { AiRuntime } from '../services/ai/AiRuntime';

// ── Helpers ──────────────────────────────────────────────────────────────────
const delay = (ms = 150) => new Promise((r) => setTimeout(r, ms));

function riskScore(severity: RiskSeverity, probability: RiskProbability): number {
  const s: Record<RiskSeverity, number> = { Critical: 4, High: 3, Medium: 2, Low: 1 };
  const p: Record<RiskProbability, number> = { 'Very High': 4, High: 3, Medium: 2, Low: 1 };
  return Math.round((s[severity] * p[probability]) / 16 * 100);
}

// ── Seeded Risks ─────────────────────────────────────────────────────────────
const RISKS: Risk[] = [
  {
    id: 'RSK-001',
    projectId: 'prj_001',
    title: 'OAuth Provider Dependency — Vendor Lock-in Risk',
    description: 'The project relies exclusively on a single OAuth provider (AuthZero). If the provider changes pricing, API, or SLA, there is no fallback. AI detected this after analyzing vendor dependency patterns across 3 sprints.',
    category: 'Third Party',
    severity: 'Critical',
    probability: 'High',
    impact: 'Critical',
    riskScore: riskScore('Critical', 'High'),
    status: 'Open',
    source: 'AI',
    owner: 'Vikram Patel',
    aiConfidence: 92,
    businessImpact: 'Complete authentication system failure if vendor changes terms. Affects all user-facing features.',
    technicalImpact: 'Deep integration with AuthZero SDK across 14 microservices. Migration would require 3–4 weeks of engineering.',
    financialImpact: 'Estimated $45,000 remediation cost if forced migration. Potential $120,000 revenue loss during downtime.',
    affectedTeams: ['Backend', 'Architecture', 'Security'],
    sprint: 'Sprint 7',
    release: 'v2.0',
    expectedResolution: '2025-07-01',
    createdAt: '2025-06-03T09:00:00Z',
    lastUpdated: '2025-06-09T14:22:00Z',
    rootCauses: [
      {
        id: 'rc_r1_01',
        title: 'Single-vendor authentication dependency',
        description: 'All 14 microservices directly import AuthZero SDK with no abstraction layer. This was identified by AI analyzing import graphs.',
        evidence: ['14 microservices import AuthZero SDK directly', 'No abstraction layer exists', 'Vendor contract reviewed — 90-day termination clause'],
        linkedMeetings: [{ id: 'mtg_039', title: 'Architecture Review Sprint 7', date: '2025-06-05' }],
        linkedRequirements: [{ id: 'REQ-089', title: 'Authentication must support SSO' }],
        linkedDecisions: [{ id: 'DEC-103', title: 'API Gateway Strategy' }],
        linkedDependencies: [{ id: 'DEP-001', title: 'OAuth Provider Access' }],
        historicalPattern: 'Similar vendor lock-in occurred in Release 1.0 with payment provider — resolved after 4-week migration.',
        confidenceScore: 92,
        likelihood: 'High',
        relatedObjects: ['DEP-001', 'DEC-103', 'REQ-089'],
      },
    ],
    mitigationSteps: [
      {
        id: 'mit_r1_01',
        title: 'Create authentication abstraction layer',
        description: 'Introduce an auth adapter interface that decouples business logic from AuthZero SDK.',
        owner: 'Vikram Patel',
        priority: 'Critical',
        status: 'Pending',
        estimatedResolution: '2025-06-21',
        expectedHealthImprovement: 8,
        dependencies: ['DEC-103 approval'],
        createdAt: '2025-06-05T10:00:00Z',
      },
      {
        id: 'mit_r1_02',
        title: 'Evaluate alternative OAuth providers',
        description: 'Research and PoC with Clerk, Firebase Auth, and Keycloak as fallback options.',
        owner: 'Sarah Kim',
        priority: 'High',
        status: 'In Progress',
        estimatedResolution: '2025-06-14',
        expectedHealthImprovement: 4,
        dependencies: [],
        createdAt: '2025-06-05T10:30:00Z',
      },
    ],
    timeline: [
      { id: 'tl_r1_01', date: '2025-06-03', event: 'Risk Detected', stage: 'Detected', description: 'AI detected vendor lock-in pattern after analyzing import dependency graph.', owner: 'AI Engine' },
      { id: 'tl_r1_02', date: '2025-06-05', event: 'Risk Reviewed', stage: 'Approved', description: 'Architecture team confirmed risk severity. Mitigation plan requested.', owner: 'Vikram Patel', linkedMeetingId: 'mtg_039', linkedMeetingTitle: 'Architecture Review Sprint 7' },
      { id: 'tl_r1_03', date: '2025-06-09', event: 'Severity Escalated', stage: 'Escalated', description: 'Risk escalated to Critical after vendor pricing change announcement.', owner: 'Marcus Webb' },
    ],
    comments: [
      { id: 'cmt_r1_01', author: 'Vikram Patel', role: 'Architecture Lead', text: 'We need to prioritize the abstraction layer in Sprint 8. This is a blocker for long-term stability.', createdAt: '2025-06-05T11:00:00Z' },
      { id: 'cmt_r1_02', author: 'Sarah Kim', role: 'Backend Engineer', text: 'Started PoC with Clerk — initial results promising. Will present findings by Friday.', createdAt: '2025-06-07T09:30:00Z' },
    ],
    linkedData: {
      meetings: [{ id: 'mtg_039', title: 'Architecture Review Sprint 7', date: '2025-06-05' }, { id: 'mtg_041', title: 'Sprint 7 Retrospective', date: '2025-06-09' }],
      requirements: [{ id: 'REQ-089', title: 'SSO Authentication Support', type: 'Non-Functional' }],
      decisions: [{ id: 'DEC-103', title: 'API Gateway Strategy', status: 'Pending' }],
      documents: [{ id: 'DOC-018', title: 'Auth Architecture Spec' }],
      sprints: [{ id: 'spr_007', name: 'Sprint 7' }],
      tasks: [{ id: 'TSK-412', title: 'Create auth adapter interface', status: 'To Do' }],
      dependencies: [{ id: 'DEP-001', title: 'OAuth Provider Access', relationType: 'blocks' }],
    },
    aiInsights: {
      detectionReason: 'AI analyzed import dependency graphs and found AuthZero SDK used in 14 of 14 microservices with no abstraction layer. Combined with vendor contract analysis showing 90-day termination clause, risk was flagged as Critical.',
      detectionSource: { type: 'Code Analysis', sourceTitle: 'Import Dependency Graph Scanner', snippet: 'import { AuthZeroClient } from "@authzero/sdk" — found in 14 files' },
      confidenceScore: 92,
      confidenceBreakdown: [
        { factor: 'Dependency depth', score: 95 },
        { factor: 'Vendor contract terms', score: 88 },
        { factor: 'Historical pattern match', score: 90 },
        { factor: 'Alternative availability', score: 85 },
      ],
      relatedDiscussions: ['Architecture Review mentioned vendor risk concerns', 'Sprint 6 retro flagged dependency overhead'],
      missingInfo: ['Vendor roadmap for next 12 months', 'Exact migration effort estimate'],
      similarHistoricalRisks: [{ id: 'RSK-HIST-004', title: 'Payment provider lock-in (Release 1.0)', similarity: 87, outcome: 'Resolved after 4-week migration' }],
      aiRecommendations: ['Create vendor-agnostic abstraction immediately', 'Negotiate multi-year contract for price stability', 'Maintain at least 2 viable alternatives'],
    },
  },
  {
    id: 'RSK-002',
    projectId: 'prj_001',
    title: 'GDPR Compliance Gap — Data Residency Violation',
    description: 'User data for EU customers is being stored in US-East region without proper data residency controls. AI detected this after analyzing data flow patterns and compliance requirements.',
    category: 'Compliance',
    severity: 'Critical',
    probability: 'High',
    impact: 'Critical',
    riskScore: riskScore('Critical', 'High'),
    status: 'Mitigating',
    source: 'AI',
    owner: 'Elena Rodriguez',
    aiConfidence: 88,
    businessImpact: 'Potential GDPR fine of up to €20M or 4% of annual turnover. Reputational damage in EU market.',
    technicalImpact: 'Requires multi-region data routing, encryption-at-rest per region, and data residency tagging.',
    financialImpact: 'Regulatory fine risk: €2M–€20M. Implementation cost: ~$35,000 for multi-region setup.',
    affectedTeams: ['Legal', 'Infrastructure', 'Backend', 'Security'],
    sprint: 'Sprint 7',
    release: 'v2.0',
    expectedResolution: '2025-06-28',
    createdAt: '2025-06-04T11:00:00Z',
    lastUpdated: '2025-06-09T10:15:00Z',
    rootCauses: [
      {
        id: 'rc_r2_01',
        title: 'Missing data residency routing layer',
        description: 'All user data routes through US-East regardless of customer region. No geo-routing exists.',
        evidence: ['Data flow analysis: 100% of EU data in US-East', 'No geo-routing middleware exists', 'GDPR Article 44 requires adequate safeguards for cross-border transfer'],
        linkedMeetings: [{ id: 'mtg_040', title: 'Compliance Review Meeting', date: '2025-06-06' }],
        linkedRequirements: [{ id: 'REQ-201', title: 'GDPR Data Residency Compliance' }],
        linkedDecisions: [],
        linkedDependencies: [],
        historicalPattern: 'No previous compliance violations, but current architecture was not designed for multi-region.',
        confidenceScore: 88,
        likelihood: 'High',
        relatedObjects: ['REQ-201'],
      },
    ],
    mitigationSteps: [
      {
        id: 'mit_r2_01',
        title: 'Deploy EU-West data region',
        description: 'Set up EU-West database cluster with automated data routing based on customer region.',
        owner: 'Elena Rodriguez',
        priority: 'Critical',
        status: 'In Progress',
        estimatedResolution: '2025-06-21',
        expectedHealthImprovement: 12,
        dependencies: [],
        createdAt: '2025-06-06T14:00:00Z',
      },
      {
        id: 'mit_r2_02',
        title: 'Implement data residency tagging',
        description: 'Tag all user records with residency region and enforce routing in API gateway.',
        owner: 'James Chen',
        priority: 'High',
        status: 'Pending',
        estimatedResolution: '2025-06-25',
        expectedHealthImprovement: 5,
        dependencies: ['EU-West region deployment'],
        createdAt: '2025-06-06T14:30:00Z',
      },
    ],
    timeline: [
      { id: 'tl_r2_01', date: '2025-06-04', event: 'Risk Detected', stage: 'Detected', description: 'AI compliance scanner detected GDPR data residency gap.', owner: 'AI Engine' },
      { id: 'tl_r2_02', date: '2025-06-06', event: 'Risk Approved', stage: 'Approved', description: 'Legal and infrastructure teams confirmed violation. Mitigation initiated.', owner: 'Elena Rodriguez', linkedMeetingId: 'mtg_040', linkedMeetingTitle: 'Compliance Review Meeting' },
      { id: 'tl_r2_03', date: '2025-06-08', event: 'Mitigation Started', stage: 'Mitigating', description: 'EU-West region provisioning initiated. ETA: 2 weeks.', owner: 'Elena Rodriguez' },
    ],
    comments: [
      { id: 'cmt_r2_01', author: 'Elena Rodriguez', role: 'Compliance Lead', text: 'EU-West cluster provisioning started. We need legal sign-off on the data transfer agreement by Friday.', createdAt: '2025-06-08T10:00:00Z' },
    ],
    linkedData: {
      meetings: [{ id: 'mtg_040', title: 'Compliance Review Meeting', date: '2025-06-06' }],
      requirements: [{ id: 'REQ-201', title: 'GDPR Data Residency Compliance', type: 'Compliance' }],
      decisions: [],
      documents: [{ id: 'DOC-022', title: 'Data Residency Architecture Proposal' }],
      sprints: [{ id: 'spr_007', name: 'Sprint 7' }],
      tasks: [{ id: 'TSK-445', title: 'Deploy EU-West region', status: 'In Progress' }],
      dependencies: [],
    },
    aiInsights: {
      detectionReason: 'AI analyzed data flow patterns and cross-referenced with GDPR Article 44 requirements. Detected that 100% of EU customer data is stored in US-East without Standard Contractual Clauses.',
      detectionSource: { type: 'Compliance Scan', sourceTitle: 'Data Flow Analyzer', snippet: 'EU user records: 2,341 — all stored in us-east-1' },
      confidenceScore: 88,
      confidenceBreakdown: [
        { factor: 'Data location analysis', score: 95 },
        { factor: 'Regulation match', score: 92 },
        { factor: 'Impact assessment', score: 80 },
        { factor: 'Remediation complexity', score: 75 },
      ],
      relatedDiscussions: ['Compliance meeting discussed EU expansion without addressing data residency'],
      missingInfo: ['Standard Contractual Clauses status', 'DPA with cloud provider'],
      similarHistoricalRisks: [],
      aiRecommendations: ['Deploy EU-West region immediately', 'Implement geo-routing middleware', 'Obtain legal review of data transfer mechanisms'],
    },
  },
  {
    id: 'RSK-003',
    projectId: 'prj_001',
    title: 'Sprint Velocity Declining — Team Burnout Indicators',
    description: 'Sprint velocity has declined 18% over 3 consecutive sprints. AI sentiment analysis from meetings detected frustration and burnout signals across the backend team.',
    category: 'Resource',
    severity: 'High',
    probability: 'High',
    impact: 'High',
    riskScore: riskScore('High', 'High'),
    status: 'Monitoring',
    source: 'Meeting',
    owner: 'Jordan Riley',
    aiConfidence: 79,
    businessImpact: 'Continued velocity decline will delay v2.0 release by 2–3 weeks.',
    technicalImpact: 'Reduced code quality, increased technical debt, higher bug introduction rate.',
    financialImpact: 'Estimated $18,000 in delayed delivery costs per week of slip.',
    affectedTeams: ['Backend', 'QA', 'Product'],
    sprint: 'Sprint 7',
    release: 'v2.0',
    expectedResolution: '2025-06-25',
    createdAt: '2025-06-05T08:00:00Z',
    lastUpdated: '2025-06-09T11:30:00Z',
    rootCauses: [
      {
        id: 'rc_r3_01',
        title: 'Consecutive sprint overloading without buffer',
        description: 'The team has been loaded at 105–110% capacity for 3 sprints with no slack time. AI detected declining meeting sentiment scores.',
        evidence: ['Sprint 5: 48 SP, Sprint 6: 44 SP, Sprint 7: 42 SP (planned: 51)', 'Meeting sentiment scores: 3.8 → 3.2 → 2.9/5.0', 'Overtime hours: +22% in last 3 sprints'],
        linkedMeetings: [{ id: 'mtg_041', title: 'Sprint 7 Retrospective', date: '2025-06-09' }, { id: 'mtg_035', title: 'Sprint 6 Planning', date: '2025-05-26' }],
        linkedRequirements: [],
        linkedDecisions: [],
        linkedDependencies: [],
        historicalPattern: 'Similar velocity decline occurred in Q1 2025 — resolved after 1 sprint of reduced load.',
        confidenceScore: 79,
        likelihood: 'High',
        relatedObjects: ['SPR-005', 'SPR-006', 'SPR-007'],
      },
    ],
    mitigationSteps: [
      {
        id: 'mit_r3_01',
        title: 'Reduce Sprint 8 scope by 20%',
        description: 'Lower sprint capacity target to 41 SP and add 2 slack days for tech debt work.',
        owner: 'Jordan Riley',
        priority: 'High',
        status: 'Pending',
        estimatedResolution: '2025-06-21',
        expectedHealthImprovement: 5,
        dependencies: [],
        createdAt: '2025-06-09T12:00:00Z',
      },
    ],
    timeline: [
      { id: 'tl_r3_01', date: '2025-06-05', event: 'Risk Detected', stage: 'Detected', description: 'AI detected velocity decline pattern and negative meeting sentiment trend.', owner: 'AI Engine' },
      { id: 'tl_r3_02', date: '2025-06-09', event: 'Under Review', stage: 'Approved', description: 'Product Manager acknowledged risk. Sprint 8 planning adjustment under discussion.', owner: 'Jordan Riley', linkedMeetingId: 'mtg_041', linkedMeetingTitle: 'Sprint 7 Retrospective' },
    ],
    comments: [
      { id: 'cmt_r3_01', author: 'Jordan Riley', role: 'Product Manager', text: 'Agreed — we need to reduce load for Sprint 8. Proposing a 20% scope reduction.', createdAt: '2025-06-09T13:00:00Z' },
    ],
    linkedData: {
      meetings: [{ id: 'mtg_041', title: 'Sprint 7 Retrospective', date: '2025-06-09' }],
      requirements: [],
      decisions: [],
      documents: [],
      sprints: [{ id: 'spr_005', name: 'Sprint 5' }, { id: 'spr_006', name: 'Sprint 6' }, { id: 'spr_007', name: 'Sprint 7' }],
      tasks: [],
      dependencies: [],
    },
    aiInsights: {
      detectionReason: 'AI correlated declining sprint velocity (−18% over 3 sprints) with negative meeting sentiment analysis and overtime hour patterns to identify team burnout risk.',
      detectionSource: { type: 'Meeting Analysis', sourceTitle: 'Sprint 7 Retrospective', snippet: 'Team expressed frustration about consecutive overloading without recovery time.' },
      confidenceScore: 79,
      confidenceBreakdown: [
        { factor: 'Velocity trend analysis', score: 88 },
        { factor: 'Meeting sentiment', score: 76 },
        { factor: 'Overtime correlation', score: 72 },
        { factor: 'Historical pattern', score: 81 },
      ],
      relatedDiscussions: ['Sprint 6 retro flagged overtime concerns', 'Sprint 7 retro: team morale discussion'],
      missingInfo: ['Individual developer workload data', '1-on-1 meeting feedback'],
      similarHistoricalRisks: [{ id: 'RSK-HIST-008', title: 'Q1 2025 velocity decline', similarity: 82, outcome: 'Resolved after 1 sprint of reduced load' }],
      aiRecommendations: ['Reduce Sprint 8 scope by 20%', 'Introduce 2 slack days per sprint', 'Schedule team wellness check-in'],
    },
  },
  {
    id: 'RSK-004',
    projectId: 'prj_001',
    title: 'Payment Gateway Integration — API Breaking Changes',
    description: 'The third-party payment gateway (Stripe v2024) announced breaking API changes effective July 1. Current integration uses deprecated endpoints. AI detected this from changelog monitoring.',
    category: 'Technical',
    severity: 'High',
    probability: 'Very High',
    impact: 'High',
    riskScore: riskScore('High', 'Very High'),
    status: 'Mitigating',
    source: 'AI',
    owner: 'Sarah Kim',
    aiConfidence: 95,
    businessImpact: 'Payment processing will fail for all customers after July 1 if not migrated.',
    technicalImpact: 'Migration requires updating 8 API endpoints, webhook handlers, and retry logic.',
    financialImpact: 'Potential $50,000/day revenue loss during payment outage.',
    affectedTeams: ['Backend', 'QA', 'DevOps'],
    sprint: 'Sprint 8',
    release: 'v2.0',
    expectedResolution: '2025-06-25',
    createdAt: '2025-06-02T15:00:00Z',
    lastUpdated: '2025-06-09T16:00:00Z',
    rootCauses: [
      {
        id: 'rc_r4_01',
        title: 'Deprecated Stripe API endpoints in production',
        description: 'Current codebase uses 8 deprecated Stripe v2023 endpoints scheduled for removal on July 1.',
        evidence: ['Stripe changelog: v2023 endpoints deprecated July 1', '8 endpoints flagged by dependency scanner', 'No migration plan existed before AI detection'],
        linkedMeetings: [],
        linkedRequirements: [{ id: 'REQ-092', title: 'Payment processing requirements' }],
        linkedDecisions: [],
        linkedDependencies: [{ id: 'DEP-002', title: 'Payment Gateway Sandbox' }],
        historicalPattern: 'First occurrence — no prior Stripe migration.',
        confidenceScore: 95,
        likelihood: 'High',
        relatedObjects: ['DEP-002', 'REQ-092'],
      },
    ],
    mitigationSteps: [
      {
        id: 'mit_r4_01',
        title: 'Migrate to Stripe v2024 API endpoints',
        description: 'Update all 8 deprecated endpoints to v2024 equivalents. Update webhook handlers.',
        owner: 'Sarah Kim',
        priority: 'High',
        status: 'In Progress',
        estimatedResolution: '2025-06-20',
        expectedHealthImprovement: 10,
        dependencies: ['Payment gateway sandbox access'],
        createdAt: '2025-06-04T09:00:00Z',
      },
    ],
    timeline: [
      { id: 'tl_r4_01', date: '2025-06-02', event: 'Risk Detected', stage: 'Detected', description: 'AI changelog monitor detected breaking changes in Stripe v2024.', owner: 'AI Engine' },
      { id: 'tl_r4_02', date: '2025-06-04', event: 'Mitigation Started', stage: 'Mitigating', description: 'Backend team began API migration work.', owner: 'Sarah Kim' },
    ],
    comments: [
      { id: 'cmt_r4_01', author: 'Sarah Kim', role: 'Backend Engineer', text: '4 of 8 endpoints migrated. Webhook handler needs more work — Stripe changed the event schema.', createdAt: '2025-06-09T15:00:00Z' },
    ],
    linkedData: {
      meetings: [],
      requirements: [{ id: 'REQ-092', title: 'Payment Processing Requirements', type: 'Functional' }],
      decisions: [],
      documents: [{ id: 'DOC-015', title: 'Stripe Migration Guide' }],
      sprints: [{ id: 'spr_008', name: 'Sprint 8' }],
      tasks: [{ id: 'TSK-456', title: 'Migrate Stripe v2024 endpoints', status: 'In Progress' }],
      dependencies: [{ id: 'DEP-002', title: 'Payment Gateway Sandbox', relationType: 'blocks' }],
    },
    aiInsights: {
      detectionReason: 'AI changelog monitoring service detected that 8 Stripe API endpoints currently in production are scheduled for deprecation on July 1, 2025.',
      detectionSource: { type: 'Changelog Monitor', sourceTitle: 'Stripe API Changelog v2024', snippet: 'Endpoints /v1/charges, /v1/tokens marked deprecated — removal: July 1' },
      confidenceScore: 95,
      confidenceBreakdown: [
        { factor: 'Changelog verification', score: 98 },
        { factor: 'Code dependency scan', score: 95 },
        { factor: 'Timeline urgency', score: 92 },
        { factor: 'Impact scope', score: 90 },
      ],
      relatedDiscussions: [],
      missingInfo: ['Stripe v2024 sandbox access confirmation'],
      similarHistoricalRisks: [],
      aiRecommendations: ['Complete migration by June 20', 'Add API version monitoring to CI/CD', 'Set up automated deprecation alerts'],
    },
  },
  {
    id: 'RSK-005',
    projectId: 'prj_001',
    title: 'Database Migration — Data Loss Window During Cutover',
    description: 'The planned PostgreSQL to CockroachDB migration has a 15-minute data loss window during cutover. AI calculated this from migration script analysis and write throughput patterns.',
    category: 'Architecture',
    severity: 'High',
    probability: 'Medium',
    impact: 'Critical',
    riskScore: riskScore('Critical', 'Medium'),
    status: 'Open',
    source: 'Decision',
    owner: 'Alex Thompson',
    aiConfidence: 74,
    businessImpact: 'Up to 15 minutes of transaction data could be lost during migration cutover.',
    technicalImpact: 'Requires dual-write architecture or change data capture to eliminate data loss window.',
    financialImpact: 'Estimated $8,000 in lost transaction data per minute of gap.',
    affectedTeams: ['Database', 'Backend', 'DevOps'],
    sprint: 'Sprint 9',
    release: 'v2.0',
    expectedResolution: '2025-07-10',
    createdAt: '2025-06-06T10:00:00Z',
    lastUpdated: '2025-06-08T09:00:00Z',
    rootCauses: [
      {
        id: 'rc_r5_01',
        title: 'Migration script lacks CDC (Change Data Capture)',
        description: 'Current migration plan uses dump-and-restore approach without continuous replication, creating a data gap.',
        evidence: ['Migration script uses pg_dump → import flow', 'Write throughput: 1,200 writes/min during peak', '15-min gap estimated from data volume analysis'],
        linkedMeetings: [],
        linkedRequirements: [],
        linkedDecisions: [{ id: 'DEC-107', title: 'Database Migration Approach' }],
        linkedDependencies: [],
        historicalPattern: 'No prior database migration at this scale.',
        confidenceScore: 74,
        likelihood: 'Medium',
        relatedObjects: ['DEC-107'],
      },
    ],
    mitigationSteps: [
      {
        id: 'mit_r5_01',
        title: 'Implement Change Data Capture with Debezium',
        description: 'Set up CDC pipeline to replicate changes in real-time during migration, eliminating the data loss window.',
        owner: 'Alex Thompson',
        priority: 'High',
        status: 'Pending',
        estimatedResolution: '2025-07-05',
        expectedHealthImprovement: 8,
        dependencies: ['DEC-107 approval'],
        createdAt: '2025-06-06T11:00:00Z',
      },
    ],
    timeline: [
      { id: 'tl_r5_01', date: '2025-06-06', event: 'Risk Detected', stage: 'Detected', description: 'AI analyzed migration script and identified data loss window based on write throughput.', owner: 'AI Engine' },
    ],
    comments: [],
    linkedData: {
      meetings: [],
      requirements: [],
      decisions: [{ id: 'DEC-107', title: 'Database Migration Approach', status: 'Pending' }],
      documents: [{ id: 'DOC-019', title: 'DB Migration Plan' }],
      sprints: [{ id: 'spr_009', name: 'Sprint 9' }],
      tasks: [],
      dependencies: [],
    },
    aiInsights: {
      detectionReason: 'AI analyzed the migration script execution plan and cross-referenced with production write throughput metrics to calculate the data loss window.',
      detectionSource: { type: 'Script Analysis', sourceTitle: 'migrate_to_cockroach.sh', snippet: 'pg_dump + restore estimated at 15 min, write buffer: 0' },
      confidenceScore: 74,
      confidenceBreakdown: [
        { factor: 'Script analysis', score: 82 },
        { factor: 'Throughput modeling', score: 71 },
        { factor: 'Data volume estimate', score: 68 },
        { factor: 'CDC availability', score: 75 },
      ],
      relatedDiscussions: [],
      missingInfo: ['Exact data volume at cutover time', 'CockroachDB import performance benchmarks'],
      similarHistoricalRisks: [],
      aiRecommendations: ['Implement CDC with Debezium for zero-downtime migration', 'Schedule cutover during lowest traffic window', 'Create rollback plan with point-in-time recovery'],
    },
  },
  {
    id: 'RSK-006',
    projectId: 'prj_001',
    title: 'Security Vulnerability — Unpatched Log4j in Legacy Service',
    description: 'Legacy notification service still runs Log4j 2.14.1 (CVE-2021-44228). AI detected this from dependency scan results that were not actioned for 3 sprints.',
    category: 'Security',
    severity: 'Critical',
    probability: 'Medium',
    impact: 'Critical',
    riskScore: riskScore('Critical', 'Medium'),
    status: 'Mitigating',
    source: 'AI',
    owner: 'Marcus Webb',
    aiConfidence: 97,
    businessImpact: 'Remote code execution vulnerability. Potential for complete system compromise.',
    technicalImpact: 'Legacy notification service requires Java runtime update and Log4j patch.',
    financialImpact: 'Data breach cost estimated at $150–$500 per record. 50,000 user records exposed.',
    affectedTeams: ['Security', 'Backend', 'DevOps'],
    sprint: 'Sprint 7',
    release: 'v2.0',
    expectedResolution: '2025-06-14',
    createdAt: '2025-06-01T08:00:00Z',
    lastUpdated: '2025-06-09T08:00:00Z',
    rootCauses: [
      {
        id: 'rc_r6_01',
        title: 'Unactioned dependency scan results',
        description: 'Dependency scanner flagged Log4j vulnerability 3 sprints ago but no action was taken.',
        evidence: ['CVE-2021-44228 — CVSS 10.0', 'Log4j 2.14.1 in notification-service/pom.xml', 'Flagged in Sprint 5 scan — unresolved'],
        linkedMeetings: [],
        linkedRequirements: [],
        linkedDecisions: [],
        linkedDependencies: [],
        historicalPattern: 'Dependency scan results not reviewed consistently — 40% of findings go unactioned.',
        confidenceScore: 97,
        likelihood: 'Medium',
        relatedObjects: [],
      },
    ],
    mitigationSteps: [
      {
        id: 'mit_r6_01',
        title: 'Patch Log4j to 2.21.0',
        description: 'Update Log4j dependency in notification-service to latest patched version.',
        owner: 'Marcus Webb',
        priority: 'Critical',
        status: 'In Progress',
        estimatedResolution: '2025-06-11',
        expectedHealthImprovement: 15,
        dependencies: [],
        createdAt: '2025-06-01T10:00:00Z',
      },
    ],
    timeline: [
      { id: 'tl_r6_01', date: '2025-06-01', event: 'Risk Detected', stage: 'Detected', description: 'AI flagged unpatched Log4j after 3 sprints of inaction.', owner: 'AI Engine' },
      { id: 'tl_r6_02', date: '2025-06-02', event: 'Mitigation Started', stage: 'Mitigating', description: 'Security team began patching process.', owner: 'Marcus Webb' },
    ],
    comments: [
      { id: 'cmt_r6_01', author: 'Marcus Webb', role: 'Security Lead', text: 'Patch in staging now. Testing webhook compatibility before prod deploy.', createdAt: '2025-06-08T16:00:00Z' },
    ],
    linkedData: {
      meetings: [],
      requirements: [],
      decisions: [],
      documents: [{ id: 'DOC-025', title: 'Security Vulnerability Report Q2' }],
      sprints: [{ id: 'spr_007', name: 'Sprint 7' }],
      tasks: [{ id: 'TSK-460', title: 'Patch Log4j in notification-service', status: 'In Progress' }],
      dependencies: [],
    },
    aiInsights: {
      detectionReason: 'AI cross-referenced dependency scan results with NIST NVD database and identified a CVSS 10.0 vulnerability that has been unactioned for 3 consecutive sprints.',
      detectionSource: { type: 'Dependency Scan', sourceTitle: 'OWASP Dependency Check', snippet: 'CVE-2021-44228: Log4j 2.14.1 — CVSS 10.0 (Critical)' },
      confidenceScore: 97,
      confidenceBreakdown: [
        { factor: 'CVE verification', score: 100 },
        { factor: 'Version match', score: 98 },
        { factor: 'Exposure assessment', score: 92 },
        { factor: 'Exploit availability', score: 95 },
      ],
      relatedDiscussions: [],
      missingInfo: ['Network exposure assessment of notification service'],
      similarHistoricalRisks: [],
      aiRecommendations: ['Patch immediately — CVSS 10.0', 'Implement automated dependency patching', 'Add security scan gate to CI/CD pipeline'],
    },
  },
  {
    id: 'RSK-007',
    projectId: 'prj_001',
    title: 'Budget Overrun — Scope Additions Exceeding Approved Baseline',
    description: 'Uncontrolled scope additions over the last 3 sprints have pushed estimated costs 12% above the approved budget baseline. AI detected this by correlating scope changes with cost projections.',
    category: 'Budget',
    severity: 'Medium',
    probability: 'High',
    impact: 'Medium',
    riskScore: riskScore('Medium', 'High'),
    status: 'Monitoring',
    source: 'Requirement',
    owner: 'Anjali Desai',
    aiConfidence: 82,
    businessImpact: 'Project may require additional budget approval or scope descoping.',
    technicalImpact: 'No direct technical impact — budget constraint may limit feature scope.',
    financialImpact: 'Current overrun: $34,000 (12% above baseline). Projected overrun at current rate: $52,000.',
    affectedTeams: ['Product', 'Finance', 'Engineering'],
    sprint: 'Sprint 7',
    release: 'v2.0',
    expectedResolution: '2025-06-30',
    createdAt: '2025-06-07T10:00:00Z',
    lastUpdated: '2025-06-09T09:00:00Z',
    rootCauses: [
      {
        id: 'rc_r7_01',
        title: 'Uncontrolled scope additions without budget impact assessment',
        description: '8 features added in last 3 sprints without formal change requests or cost estimates.',
        evidence: ['8 unreviewed scope additions in Sprints 5–7', 'No change request process enforced', 'Budget tracking shows 112% burn rate'],
        linkedMeetings: [],
        linkedRequirements: [{ id: 'REQ-214', title: 'Enhanced payment retry logic' }, { id: 'REQ-215', title: 'Offline sync mode' }],
        linkedDecisions: [],
        linkedDependencies: [],
        historicalPattern: 'Budget exceeded in 3 of last 5 projects due to scope creep.',
        confidenceScore: 82,
        likelihood: 'High',
        relatedObjects: ['REQ-214', 'REQ-215', 'REQ-216'],
      },
    ],
    mitigationSteps: [
      {
        id: 'mit_r7_01',
        title: 'Implement mandatory cost impact assessment for scope changes',
        description: 'Require budget impact estimate for every new requirement or scope addition before approval.',
        owner: 'Anjali Desai',
        priority: 'Medium',
        status: 'Pending',
        estimatedResolution: '2025-06-14',
        expectedHealthImprovement: 4,
        dependencies: [],
        createdAt: '2025-06-07T11:00:00Z',
      },
    ],
    timeline: [
      { id: 'tl_r7_01', date: '2025-06-07', event: 'Risk Detected', stage: 'Detected', description: 'AI detected budget trend exceeding baseline after correlating scope changes with cost projections.', owner: 'AI Engine' },
    ],
    comments: [],
    linkedData: {
      meetings: [],
      requirements: [{ id: 'REQ-214', title: 'Enhanced payment retry logic', type: 'Functional' }, { id: 'REQ-215', title: 'Offline sync mode', type: 'Non-Functional' }],
      decisions: [],
      documents: [],
      sprints: [{ id: 'spr_007', name: 'Sprint 7' }],
      tasks: [],
      dependencies: [],
    },
    aiInsights: {
      detectionReason: 'AI correlated scope additions with budget burn rate and projected a 12% overrun based on current trajectory.',
      detectionSource: { type: 'Budget Analysis', sourceTitle: 'Burn Rate Tracker', snippet: 'Current burn: $284,000 / Budget: $250,000 (112%)' },
      confidenceScore: 82,
      confidenceBreakdown: [
        { factor: 'Budget trend analysis', score: 88 },
        { factor: 'Scope change correlation', score: 80 },
        { factor: 'Historical pattern', score: 78 },
        { factor: 'Projection accuracy', score: 75 },
      ],
      relatedDiscussions: [],
      missingInfo: ['Approved budget for v2.1 features', 'Client willingness to fund additions'],
      similarHistoricalRisks: [{ id: 'RSK-HIST-012', title: 'Release 1.0 budget overrun', similarity: 76, outcome: 'Resolved with scope descoping — 2 features deferred' }],
      aiRecommendations: ['Implement change request process with budget impact', 'Freeze scope for remaining sprints', 'Present budget impact report to stakeholders'],
    },
  },
  {
    id: 'RSK-008',
    projectId: 'prj_001',
    title: 'Client Timeline Expectation Mismatch — Release Date Confusion',
    description: 'Client stakeholders expect v2.0 delivery on June 14 (original date), but the actual release was pushed to June 18. AI detected this from meeting transcript analysis showing conflicting date references.',
    category: 'Client',
    severity: 'Medium',
    probability: 'Medium',
    impact: 'High',
    riskScore: riskScore('High', 'Medium'),
    status: 'Resolved',
    source: 'Meeting',
    owner: 'Lena Choi',
    aiConfidence: 71,
    businessImpact: 'Client may escalate if not proactively informed. Trust erosion risk.',
    technicalImpact: 'No technical impact — communication issue only.',
    financialImpact: 'Potential contract penalty clause: $5,000/week late delivery.',
    affectedTeams: ['Product', 'Client Success'],
    sprint: 'Sprint 7',
    release: 'v2.0',
    expectedResolution: '2025-06-10',
    createdAt: '2025-06-08T14:00:00Z',
    lastUpdated: '2025-06-10T09:00:00Z',
    rootCauses: [
      {
        id: 'rc_r8_01',
        title: 'Timeline change not communicated to client',
        description: 'Release date was updated in the internal project tracker but the client was not notified.',
        evidence: ['Client email references June 14 delivery', 'Internal tracker shows June 18', 'No client communication about date change'],
        linkedMeetings: [{ id: 'mtg_042', title: 'Client Status Update', date: '2025-06-10' }],
        linkedRequirements: [],
        linkedDecisions: [],
        linkedDependencies: [],
        historicalPattern: 'First occurrence of timeline miscommunication with this client.',
        confidenceScore: 71,
        likelihood: 'Medium',
        relatedObjects: [],
      },
    ],
    mitigationSteps: [
      {
        id: 'mit_r8_01',
        title: 'Send proactive timeline update to client',
        description: 'Draft and send email explaining the 4-day delay with clear reasoning and new timeline.',
        owner: 'Lena Choi',
        priority: 'Medium',
        status: 'Completed',
        estimatedResolution: '2025-06-10',
        expectedHealthImprovement: 3,
        dependencies: [],
        createdAt: '2025-06-08T15:00:00Z',
        completedAt: '2025-06-10T09:00:00Z',
      },
    ],
    timeline: [
      { id: 'tl_r8_01', date: '2025-06-08', event: 'Risk Detected', stage: 'Detected', description: 'AI detected conflicting date references in client meeting vs internal tracker.', owner: 'AI Engine' },
      { id: 'tl_r8_02', date: '2025-06-10', event: 'Risk Resolved', stage: 'Resolved', description: 'Client notified and acknowledged new date. No escalation.', owner: 'Lena Choi', linkedMeetingId: 'mtg_042', linkedMeetingTitle: 'Client Status Update' },
    ],
    comments: [
      { id: 'cmt_r8_01', author: 'Lena Choi', role: 'Client Success Manager', text: 'Client confirmed receipt and accepted the new timeline. No escalation.', createdAt: '2025-06-10T10:00:00Z' },
    ],
    linkedData: {
      meetings: [{ id: 'mtg_042', title: 'Client Status Update', date: '2025-06-10' }],
      requirements: [],
      decisions: [],
      documents: [],
      sprints: [{ id: 'spr_007', name: 'Sprint 7' }],
      tasks: [],
      dependencies: [],
    },
    aiInsights: {
      detectionReason: 'AI analyzed meeting transcripts and found client still referencing June 14 delivery date while internal tracker shows June 18.',
      detectionSource: { type: 'Meeting Analysis', sourceTitle: 'Client Sync Call Transcript', snippet: '"We\'re looking forward to the June 14th delivery" — Client PM' },
      confidenceScore: 71,
      confidenceBreakdown: [
        { factor: 'Transcript analysis', score: 78 },
        { factor: 'Date conflict detection', score: 85 },
        { factor: 'Communication gap', score: 65 },
        { factor: 'Escalation probability', score: 55 },
      ],
      relatedDiscussions: ['Client Sync Call — June 14 reference', 'Internal sprint planning — June 18 confirmed'],
      missingInfo: [],
      similarHistoricalRisks: [],
      aiRecommendations: ['Notify client immediately', 'Set up automated timeline change alerts for stakeholders'],
    },
  },
];

// ── Filter / Query Functions ─────────────────────────────────────────────────
export interface RiskFilters {
  status?: RiskStatus;
  type?: RiskType;
  source?: RiskSource;
  severity?: RiskSeverity;
  owner?: string;
  sprint?: string;
  release?: string;
  search?: string;
}

export async function getRisks(projectId: string, filters?: RiskFilters): Promise<Risk[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getRiskById(_projectId: string, riskId: string): Promise<Risk | undefined> {
  await delay();
  return RISKS.find((r) => r.id === riskId);
}

export async function createRisk(data: Partial<Risk>): Promise<Risk> {
  await delay(200);
  const newRisk: Risk = {
    id: `RSK-${String(RISKS.length + 1).padStart(3, '0')}`,
    projectId: data.projectId ?? 'prj_001',
    title: data.title ?? 'New Risk',
    description: data.description ?? '',
    category: data.category ?? 'Technical',
    severity: data.severity ?? 'Medium',
    probability: data.probability ?? 'Medium',
    impact: data.impact ?? 'Medium',
    riskScore: riskScore(data.severity ?? 'Medium', data.probability ?? 'Medium'),
    status: 'Open',
    source: 'Manual',
    owner: data.owner ?? 'Unassigned',
    aiConfidence: 0,
    businessImpact: data.businessImpact ?? '',
    technicalImpact: data.technicalImpact ?? '',
    financialImpact: data.financialImpact ?? '',
    affectedTeams: data.affectedTeams ?? [],
    sprint: data.sprint ?? 'Sprint 8',
    release: data.release ?? 'v2.0',
    expectedResolution: data.expectedResolution ?? '',
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString(),
    rootCauses: [],
    mitigationSteps: [],
    timeline: [
      { id: `tl_new_01`, date: new Date().toISOString().split('T')[0], event: 'Risk Created', stage: 'Detected', description: 'Risk manually created.', owner: data.owner ?? 'Unassigned' },
    ],
    comments: [],
    linkedData: { meetings: [], requirements: [], decisions: [], documents: [], sprints: [], tasks: [], dependencies: [] },
    aiInsights: {
      detectionReason: 'Manually created risk.',
      detectionSource: { type: 'Manual', sourceTitle: 'User Input' },
      confidenceScore: 0,
      confidenceBreakdown: [],
      relatedDiscussions: [],
      missingInfo: [],
      similarHistoricalRisks: [],
      aiRecommendations: [],
    },
  };
  RISKS.push(newRisk);
  return newRisk;
}

export async function updateRisk(riskId: string, updates: Partial<Risk>): Promise<Risk | undefined> {
  await delay();
  const idx = RISKS.findIndex((r) => r.id === riskId);
  if (idx === -1) return undefined;
  RISKS[idx] = { ...RISKS[idx], ...updates, lastUpdated: new Date().toISOString() };
  return RISKS[idx];
}

export async function deleteRisk(riskId: string): Promise<boolean> {
  await delay();
  const idx = RISKS.findIndex((r) => r.id === riskId);
  if (idx === -1) return false;
  RISKS.splice(idx, 1);
  return true;
}

export async function addRiskComment(riskId: string, comment: Omit<RiskComment, 'id' | 'createdAt'>): Promise<RiskComment> {
  await delay();
  const risk = RISKS.find((r) => r.id === riskId);
  const newComment: RiskComment = {
    id: `cmt_${Date.now()}`,
    ...comment,
    createdAt: new Date().toISOString(),
  };
  if (risk) risk.comments.push(newComment);
  return newComment;
}

export async function updateMitigationStep(riskId: string, stepId: string, updates: Partial<RiskMitigationStep>): Promise<RiskMitigationStep | undefined> {
  await delay();
  const risk = RISKS.find((r) => r.id === riskId);
  if (!risk) return undefined;
  const step = risk.mitigationSteps.find((s) => s.id === stepId);
  if (!step) return undefined;
  Object.assign(step, updates);
  return step;
}

// ── Predictions ──────────────────────────────────────────────────────────────
const PREDICTIONS: RiskPrediction[] = [
  { id: 'rpred_001', title: 'Risks Likely Next Sprint', category: 'Technical', confidence: 78, expectedDate: '2025-06-21', probability: 72, businessImpact: 'Sprint 8 velocity may drop further if dependency blockers persist.', recommendedPrevention: 'Resolve OAuth and payment gateway dependencies before Sprint 8 kickoff.', contributingFactors: ['3 unresolved dependencies', 'Sprint velocity declining', 'Carry-over stories pending'], trend: 'increasing' },
  { id: 'rpred_002', title: 'Possible Scope Risks', category: 'Business', confidence: 85, expectedDate: '2025-06-28', probability: 74, businessImpact: 'Scope creep will push delivery beyond June 18 and budget beyond $250K baseline.', recommendedPrevention: 'Implement scope freeze and mandatory change request process.', contributingFactors: ['8 unreviewed additions in 3 sprints', 'No change control process', 'Requirements volatility 14%'], trend: 'increasing' },
  { id: 'rpred_003', title: 'Upcoming Delivery Risks', category: 'Timeline', confidence: 71, expectedDate: '2025-06-18', probability: 62, businessImpact: 'Beta release may slip further if Sprint 8 encounters blockers.', recommendedPrevention: 'Lock scope and resolve all critical dependencies by June 14.', contributingFactors: ['Release already slipped 4 days', 'OAuth dependency unresolved', 'Sprint velocity below target'], trend: 'stable' },
  { id: 'rpred_004', title: 'Security Risks', category: 'Security', confidence: 88, expectedDate: '2025-07-01', probability: 45, businessImpact: 'Unpatched vulnerabilities may be exploited before production release.', recommendedPrevention: 'Complete Log4j patch and add security scan gate to CI/CD.', contributingFactors: ['Log4j patch in progress', '40% of dependency scan results unactioned', 'No automated security gate'], trend: 'decreasing' },
  { id: 'rpred_005', title: 'Budget Risks', category: 'Budget', confidence: 74, expectedDate: '2025-07-15', probability: 58, businessImpact: 'Project may require additional $52K budget approval or feature descoping.', recommendedPrevention: 'Freeze scope additions and implement cost impact assessment.', contributingFactors: ['Burn rate at 112%', 'Projected $52K overrun', '2 CRs pending approval'], trend: 'increasing' },
  { id: 'rpred_006', title: 'Compliance Risks', category: 'Compliance', confidence: 82, expectedDate: '2025-06-30', probability: 38, businessImpact: 'GDPR fine risk if EU-West region not deployed before launch.', recommendedPrevention: 'Expedite EU-West region deployment and obtain legal sign-off.', contributingFactors: ['EU data in US-East region', 'No SCC in place', 'EU-West deployment in progress'], trend: 'decreasing' },
  { id: 'rpred_007', title: 'Resource Risks', category: 'Resource', confidence: 68, expectedDate: '2025-07-05', probability: 42, businessImpact: 'Team burnout may cause attrition if velocity pressure continues.', recommendedPrevention: 'Reduce Sprint 8 load and introduce slack time.', contributingFactors: ['3 sprints at 105–110% capacity', 'Negative meeting sentiment', 'Overtime +22%'], trend: 'stable' },
  { id: 'rpred_008', title: 'Architecture Risks', category: 'Architecture', confidence: 65, expectedDate: '2025-07-10', probability: 35, businessImpact: 'Database migration data loss could cause customer trust erosion.', recommendedPrevention: 'Implement CDC before cutover and schedule during lowest traffic.', contributingFactors: ['15-min data loss window', 'No CDC pipeline', 'Pending DEC-107 approval'], trend: 'stable' },
  { id: 'rpred_009', title: 'Release Risks', category: 'Timeline', confidence: 72, expectedDate: '2025-07-05', probability: 53, businessImpact: 'Production release may be pushed to July if Sprint 8 underperforms.', recommendedPrevention: 'Lock all features by Sprint 8 end and run full regression.', contributingFactors: ['Beta already slipped', '3 carry-over stories', 'Payment migration in progress'], trend: 'increasing' },
  { id: 'rpred_010', title: 'Customer Risks', category: 'Client', confidence: 60, expectedDate: '2025-06-25', probability: 22, businessImpact: 'Low risk — client satisfaction high but timeline confusion could reignite.', recommendedPrevention: 'Maintain proactive client communication and send weekly status updates.', contributingFactors: ['NPS 4.6/5 (protective)', 'Timeline confusion resolved', 'No active escalation'], trend: 'decreasing' },
];

export async function getRiskPredictions(_projectId: string): Promise<RiskPrediction[]> {
  await delay();
  return PREDICTIONS;
}

// ── Heatmap ──────────────────────────────────────────────────────────────────
export async function getRiskHeatmap(projectId: string): Promise<HeatmapCell[]> {
  await delay();
  const risks = RISKS.filter((r) => r.projectId === projectId && r.status !== 'Resolved' && r.status !== 'Closed');
  const probabilities: RiskProbability[] = ['Low', 'Medium', 'High', 'Very High'];
  const impacts: RiskSeverity[] = ['Low', 'Medium', 'High', 'Critical'];
  const cells: HeatmapCell[] = [];
  for (const p of probabilities) {
    for (const i of impacts) {
      const matching = risks.filter((r) => r.probability === p && r.impact === i);
      cells.push({
        probability: p,
        impact: i,
        risks: matching.map((r) => ({ id: r.id, title: r.title, score: r.riskScore })),
        count: matching.length,
      });
    }
  }
  return cells;
}

// ── Analytics ────────────────────────────────────────────────────────────────
export async function getRiskAnalytics(_projectId: string): Promise<RiskAnalytics> {
  await delay();
  return {
    riskTrend: [
      { period: 'Sprint 3', count: 4, score: 32 },
      { period: 'Sprint 4', count: 5, score: 38 },
      { period: 'Sprint 5', count: 6, score: 45 },
      { period: 'Sprint 6', count: 7, score: 52 },
      { period: 'Sprint 7', count: 8, score: 61 },
    ],
    riskByCategory: [
      { category: 'Technical', count: 2, color: '#6366f1' },
      { category: 'Security', count: 1, color: '#ef4444' },
      { category: 'Compliance', count: 1, color: '#f97316' },
      { category: 'Resource', count: 1, color: '#14b8a6' },
      { category: 'Third Party', count: 1, color: '#8b5cf6' },
      { category: 'Architecture', count: 1, color: '#3b82f6' },
      { category: 'Budget', count: 1, color: '#f59e0b' },
      { category: 'Client', count: 1, color: '#22c55e' },
    ],
    riskBySources: [
      { source: 'AI', count: 4 },
      { source: 'Meeting', count: 2 },
      { source: 'Decision', count: 1 },
      { source: 'Requirement', count: 1 },
    ],
    avgResolutionDays: 12.5,
    topOwners: [
      { owner: 'Vikram Patel', openRisks: 1, resolvedRisks: 0 },
      { owner: 'Elena Rodriguez', openRisks: 1, resolvedRisks: 0 },
      { owner: 'Sarah Kim', openRisks: 1, resolvedRisks: 0 },
      { owner: 'Marcus Webb', openRisks: 1, resolvedRisks: 0 },
      { owner: 'Lena Choi', openRisks: 0, resolvedRisks: 1 },
    ],
    openVsClosed: [
      { month: 'Mar', opened: 2, closed: 1 },
      { month: 'Apr', opened: 3, closed: 2 },
      { month: 'May', opened: 4, closed: 2 },
      { month: 'Jun', opened: 8, closed: 1 },
    ],
    riskBySprint: [
      { sprint: 'Sprint 4', critical: 0, high: 1, medium: 2, low: 1 },
      { sprint: 'Sprint 5', critical: 0, high: 2, medium: 2, low: 1 },
      { sprint: 'Sprint 6', critical: 1, high: 2, medium: 2, low: 1 },
      { sprint: 'Sprint 7', critical: 3, high: 3, medium: 2, low: 1 },
    ],
    riskByRelease: [
      { release: 'v1.0', total: 12, resolved: 12 },
      { release: 'v1.5', total: 8, resolved: 7 },
      { release: 'v2.0', total: 8, resolved: 1 },
    ],
    aiDetectionAccuracy: 91,
  };
}

// ── Executive Report ─────────────────────────────────────────────────────────
export async function getRiskExecutiveReport(_projectId: string): Promise<RiskExecutiveReport> {
  await delay();
  return {
    generatedAt: '2025-06-09T08:34:00Z',
    totalRisks: 8,
    criticalCount: 3,
    highCount: 3,
    resolvedThisSprint: 1,
    overallRiskScore: 61,
    topRisks: [
      { id: 'RSK-001', title: 'OAuth Provider Dependency — Vendor Lock-in', severity: 'Critical', probability: 'High', impact: 'Critical' },
      { id: 'RSK-002', title: 'GDPR Compliance Gap — Data Residency', severity: 'Critical', probability: 'High', impact: 'Critical' },
      { id: 'RSK-006', title: 'Unpatched Log4j in Legacy Service', severity: 'Critical', probability: 'Medium', impact: 'Critical' },
      { id: 'RSK-004', title: 'Payment Gateway API Breaking Changes', severity: 'High', probability: 'Very High', impact: 'High' },
      { id: 'RSK-005', title: 'Database Migration Data Loss Window', severity: 'High', probability: 'Medium', impact: 'Critical' },
    ],
    criticalIssues: [
      { title: 'Unpatched Log4j (CVSS 10.0)', detail: 'Legacy notification service vulnerable to remote code execution.', deadline: '2025-06-11' },
      { title: 'GDPR Data Residency Violation', detail: 'EU customer data stored in US-East without proper safeguards.', deadline: '2025-06-28' },
      { title: 'Vendor Lock-in — No Auth Fallback', detail: 'Single OAuth provider dependency across 14 microservices.', deadline: '2025-07-01' },
    ],
    upcomingRisks: [
      { title: 'Scope Creep Acceleration', expectedDate: '2025-06-28', probability: '74%' },
      { title: 'Sprint 8 Velocity Decline', expectedDate: '2025-06-21', probability: '72%' },
      { title: 'Budget Overrun Escalation', expectedDate: '2025-07-15', probability: '58%' },
    ],
    projectsAtRisk: [
      { project: 'EchoAI Platform v2', riskCount: 8, topRisk: 'OAuth Vendor Lock-in' },
    ],
    mitigationProgress: [
      { total: 10, completed: 1, inProgress: 4, pending: 5 },
    ],
    executiveRecommendations: [
      { action: 'Patch Log4j immediately — active vulnerability', expectedImpact: 'Eliminates Critical security exposure', priority: 'Critical', deadline: '2025-06-11' },
      { action: 'Expedite EU-West region deployment', expectedImpact: 'GDPR compliance achieved', priority: 'Critical', deadline: '2025-06-21' },
      { action: 'Create auth abstraction layer', expectedImpact: 'Vendor lock-in risk eliminated', priority: 'High', deadline: '2025-07-01' },
      { action: 'Implement scope freeze for Sprint 8', expectedImpact: 'Budget overrun prevented', priority: 'High', deadline: '2025-06-14' },
      { action: 'Reduce Sprint 8 scope by 20%', expectedImpact: 'Team burnout risk reduced', priority: 'Medium', deadline: '2025-06-14' },
    ],
    expectedDeliveryImpact: 'If all critical mitigations are executed, v2.0 can still deliver on June 18 with high confidence. Without mitigation, expect a 1–2 week delay.',
  };
}

// ── Knowledge Graph ──────────────────────────────────────────────────────────
export async function getRiskGraph(_projectId: string): Promise<RiskGraphData> {
  await delay();
  return {
    nodes: [
      { id: 'n_risk', label: 'Risks', type: 'risk', count: 8, score: 61, x: 400, y: 240, radius: 52, color: '#ef4444' },
      { id: 'n_meeting', label: 'Meetings', type: 'meeting', count: 4, x: 180, y: 100, radius: 34, color: '#14b8a6' },
      { id: 'n_requirement', label: 'Requirements', type: 'requirement', count: 6, x: 620, y: 100, radius: 36, color: '#6366f1' },
      { id: 'n_decision', label: 'Decisions', type: 'decision', count: 3, x: 140, y: 380, radius: 32, color: '#8b5cf6' },
      { id: 'n_task', label: 'Tasks', type: 'task', count: 12, x: 660, y: 380, radius: 35, color: '#3b82f6' },
      { id: 'n_sprint', label: 'Sprints', type: 'sprint', count: 5, x: 80, y: 240, radius: 30, color: '#f59e0b' },
      { id: 'n_developer', label: 'Developers', type: 'developer', count: 11, x: 720, y: 240, radius: 30, color: '#22c55e' },
      { id: 'n_document', label: 'Documents', type: 'document', count: 5, x: 260, y: 440, radius: 28, color: '#f97316' },
      { id: 'n_release', label: 'Releases', type: 'release', count: 3, x: 540, y: 440, radius: 28, color: '#ec4899' },
      { id: 'n_customer', label: 'Customers', type: 'customer', count: 1, x: 400, y: 460, radius: 26, color: '#a855f7' },
    ],
    edges: [
      { from: 'n_risk', to: 'n_meeting', weight: 2, label: 'detected in' },
      { from: 'n_risk', to: 'n_requirement', weight: 2, label: 'affects' },
      { from: 'n_risk', to: 'n_decision', weight: 2, label: 'impacts' },
      { from: 'n_risk', to: 'n_task', weight: 2, label: 'blocks' },
      { from: 'n_risk', to: 'n_sprint', weight: 2, label: 'spans' },
      { from: 'n_risk', to: 'n_developer', weight: 1, label: 'owned by' },
      { from: 'n_risk', to: 'n_document', weight: 1, label: 'documented in' },
      { from: 'n_risk', to: 'n_release', weight: 2, label: 'threatens' },
      { from: 'n_risk', to: 'n_customer', weight: 1, label: 'affects' },
      { from: 'n_meeting', to: 'n_decision', weight: 1 },
      { from: 'n_requirement', to: 'n_task', weight: 1 },
      { from: 'n_task', to: 'n_sprint', weight: 1 },
      { from: 'n_sprint', to: 'n_release', weight: 1 },
      { from: 'n_release', to: 'n_customer', weight: 1 },
    ],
  };
}
