// ── AI Project Health Engine — Mock API ──────────────────────────────────────
import type {
  ProjectHealth,
  HealthHistoryData,
  RootCause,
  Prediction,
  Recommendation,
  HealthBreakdownItem,
  ExecutiveSummary,
  WhatChangedData,
  SimulatorAction,
  SimulationResult,
  HealthGraphData,
  HealthDimension,
  CompareMode,
  HistoryRange,
} from '../types/health';
import { AiRuntime } from '../services/ai/AiRuntime';

// ── Helpers ──────────────────────────────────────────────────────────────────
const grade = (s: number) =>
  s >= 85 ? 'Excellent' : s >= 70 ? 'Healthy' : s >= 50 ? 'Warning' : 'Critical';

const trend = (curr: number, prev: number) =>
  curr > prev ? 'up' : curr < prev ? 'down' : 'stable';

const sparkline = (base: number, variance = 8): number[] =>
  Array.from({ length: 7 }, (_, i) =>
    Math.min(100, Math.max(0, base + (Math.random() - 0.5) * variance + i * 0.5))
  ).map(Math.round);

// ── Dimension Definitions ─────────────────────────────────────────────────────
const DIMENSIONS: Omit<HealthDimension, 'history'>[] = [
  {
    id: 'timeline',
    label: 'Timeline Health',
    icon: '⏱',
    score: 74,
    previousScore: 81,
    trend: 'down',
    grade: 'Healthy',
    aiReason: 'Release milestone slipped by 4 days due to API dependency blocker.',
    aiExplanation:
      'Sprint 7 overran by 3 days after the third-party OAuth provider delayed sandbox access. The original release was June 14th but has been pushed to June 18th. All downstream tasks have been shifted. The risk of a second slip is rated medium.',
    evidence: [
      'Sprint 7 closed 3 days late (Meeting M-038)',
      'API dependency blocked for 5 days (Risk R-012)',
      'Release date shifted: Jun 14 → Jun 18',
    ],
  },
  {
    id: 'scope',
    label: 'Scope Health',
    icon: '🎯',
    score: 68,
    previousScore: 72,
    trend: 'down',
    grade: 'Warning',
    aiReason: '3 out-of-scope items added without formal change request in last sprint.',
    aiExplanation:
      'Scope creep detected: three new features were added in Sprint 7 without a formal change request. The AI has flagged a pattern — 8 of the last 12 sprints have had at least one unreviewed scope addition. Immediate scope freeze and change control review is recommended.',
    evidence: [
      'REQ-214 added without CR (Business Analyst: Anjali)',
      'REQ-215, REQ-216 flagged by AI scope monitor',
      'No change request raised in last 9 days',
    ],
  },
  {
    id: 'requirements',
    label: 'Requirement Stability',
    icon: '📋',
    score: 61,
    previousScore: 67,
    trend: 'down',
    grade: 'Warning',
    aiReason: '14% of requirements changed in last 2 sprints, above 10% threshold.',
    aiExplanation:
      'Requirement volatility index is at 14% — above the 10% acceptable threshold. Key changers: Payment module requirements changed 4 times. AI suggests a requirement freeze for the next sprint while a formal review takes place.',
    evidence: [
      '22 requirements modified in last 14 days',
      'Payment module: 4 revisions (REQ-089, REQ-091, REQ-092, REQ-097)',
      'Volatility index: 14% (threshold: 10%)',
    ],
  },
  {
    id: 'decisions',
    label: 'Decision Health',
    icon: '⚖️',
    score: 55,
    previousScore: 55,
    trend: 'stable',
    grade: 'Warning',
    aiReason: '2 high-impact decisions pending approval for more than 7 days.',
    aiExplanation:
      'Two critical architectural decisions remain unresolved: DEC-103 (API Gateway Strategy) and DEC-107 (Database Migration Approach). Both have been pending for 9 and 12 days respectively, and are blocking sprint planning for Sprint 9.',
    evidence: [
      'DEC-103 pending 9 days (blocks Sprint 9 planning)',
      'DEC-107 pending 12 days (blocks DB team)',
      '1 decision rejected without alternative proposed',
    ],
  },
  {
    id: 'risks',
    label: 'Risk Exposure',
    icon: '⚠️',
    score: 48,
    previousScore: 62,
    trend: 'down',
    grade: 'Critical',
    aiReason: '2 new critical risks created, 0 mitigated in last sprint.',
    aiExplanation:
      'Risk exposure jumped significantly this sprint. Two new critical risks were created (vendor dependency and data privacy compliance) while no existing risks were closed. The risk register now has 4 open critical risks and 7 high risks — the highest this project has seen.',
    evidence: [
      'RSK-018: Vendor lock-in (Critical, unmitigated)',
      'RSK-019: GDPR compliance gap (Critical, unmitigated)',
      '4 critical + 7 high risks open (risk-register)',
    ],
  },
  {
    id: 'resources',
    label: 'Resource Health',
    icon: '👥',
    score: 78,
    previousScore: 75,
    trend: 'up',
    grade: 'Healthy',
    aiReason: 'Dev team capacity improved after 2 new engineers onboarded last week.',
    aiExplanation:
      'Resource utilization is now at 82% — optimal range. Two senior engineers joined the backend team on June 3rd, reducing single-point-of-failure risk on the API layer. Current team composition covers all critical skill areas.',
    evidence: [
      '2 engineers onboarded Jun 3 (Backend team)',
      'Utilization: 82% (target: 75–90%)',
      'No skill gap identified in current sprint',
    ],
  },
  {
    id: 'quality',
    label: 'Quality Health',
    icon: '✅',
    score: 82,
    previousScore: 79,
    trend: 'up',
    grade: 'Healthy',
    aiReason: 'Test coverage increased to 78% and 0 critical bugs in last release.',
    aiExplanation:
      'Code quality improved this sprint. Test coverage grew from 71% to 78%. The QA team completed all acceptance tests for the payment module. No critical bugs were detected in the Sprint 7 release. Technical debt index dropped from 23% to 19%.',
    evidence: [
      'Test coverage: 71% → 78%',
      '0 critical bugs in Sprint 7 release',
      'Technical debt index: 23% → 19%',
    ],
  },
  {
    id: 'budget',
    label: 'Budget Health',
    icon: '💰',
    score: 71,
    previousScore: 76,
    trend: 'down',
    grade: 'Healthy',
    aiReason: 'Scope additions pushed estimated cost 8% above approved budget baseline.',
    aiExplanation:
      'Budget health declined due to unplanned scope additions. The current burn rate is projected to exceed the approved baseline by approximately $28,000 if scope is not controlled. Two change requests are pending financial approval.',
    evidence: [
      'Estimated overrun: $28,000 (8% above baseline)',
      '2 CRs pending financial approval',
      'Burn rate: 112% of planned rate',
    ],
  },
  {
    id: 'sprint',
    label: 'Sprint Health',
    icon: '🏃',
    score: 69,
    previousScore: 74,
    trend: 'down',
    grade: 'Warning',
    aiReason: 'Sprint velocity dropped 18% — 3 stories moved to backlog mid-sprint.',
    aiExplanation:
      'Sprint 7 velocity was 42 story points vs planned 51. Three stories were deprioritized mid-sprint due to the API blocker. Team morale indicators (meeting sentiment analysis) show mild frustration. Sprint 8 planning needs to account for carry-over.',
    evidence: [
      'Velocity: 42 SP vs planned 51 SP (−18%)',
      '3 stories in carry-over backlog',
      'Meeting sentiment: mildly negative (M-041, M-042)',
    ],
  },
  {
    id: 'documentation',
    label: 'Documentation Health',
    icon: '📄',
    score: 58,
    previousScore: 61,
    trend: 'down',
    grade: 'Warning',
    aiReason: '6 features shipped without corresponding documentation updates.',
    aiExplanation:
      'Documentation debt is accumulating. Six features from Sprint 6 and Sprint 7 have no corresponding documentation. Three API endpoints lack reference documentation. The AI has identified a consistent documentation gap pattern — features are shipped but docs are deferred.',
    evidence: [
      '6 features undocumented from Sprint 6–7',
      '3 API endpoints missing reference docs',
      'Doc coverage: 64% (target: 85%)',
    ],
  },
  {
    id: 'stakeholder',
    label: 'Stakeholder Alignment',
    icon: '🤝',
    score: 85,
    previousScore: 82,
    trend: 'up',
    grade: 'Excellent',
    aiReason: 'Client approved Sprint 7 demo, satisfaction score 4.6/5.',
    aiExplanation:
      'Stakeholder alignment reached its highest point this quarter. The client provided formal written approval for the Sprint 7 scope demonstration. NPS score from the last stakeholder survey was 4.6/5. No escalations have occurred in 4 weeks.',
    evidence: [
      'Sprint 7 demo approved by client (Jun 8)',
      'Stakeholder NPS: 4.6/5 (survey Jun 5)',
      '0 escalations in last 4 weeks',
    ],
  },
  {
    id: 'dependencies',
    label: 'Dependency Health',
    icon: '🔗',
    score: 44,
    previousScore: 58,
    trend: 'down',
    grade: 'Critical',
    aiReason: '3 critical external dependencies unresolved — blocking 2 sprints.',
    aiExplanation:
      'Dependency health is the most critical dimension this sprint. Three external dependencies remain unresolved: OAuth provider access, third-party payment gateway sandbox, and legacy system migration team handoff. Together these are blocking Sprint 8 and Sprint 9 planning.',
    evidence: [
      'DEP-001: OAuth provider access (blocked 14 days)',
      'DEP-002: Payment gateway sandbox (blocked 9 days)',
      'DEP-003: Legacy migration handoff (scheduled 3 weeks late)',
    ],
  },
];

// ── Project Health Store ──────────────────────────────────────────────────────
const PROJECT_HEALTH: ProjectHealth = {
  projectId: 'prj_001',
  projectName: 'EchoAI Platform v2',
  currentSprint: 'Sprint 7',
  lastUpdated: '2025-06-09T08:34:00Z',
  overallScore: 68,
  previousScore: 73,
  grade: 'Warning',
  trend: 'down',
  aiSummary:
    'Project health declined by 5 points this sprint driven primarily by dependency blockers and risk exposure growth. Stakeholder alignment and resource health are bright spots. Immediate action on critical dependencies and pending decisions is recommended.',
  dimensions: DIMENSIONS.map((d) => ({ ...d, history: sparkline(d.score) })),
  keyWins: [
    'Stakeholder NPS reached 4.6/5 — highest this quarter',
    'Quality improved: 0 critical bugs in Sprint 7 release',
    'Resource capacity fully restored after 2 new onboards',
  ],
  keyConcerns: [
    '3 external dependencies unresolved — blocking 2 upcoming sprints',
    '2 critical risks created with no mitigation plan',
    'Requirements volatility at 14% — above threshold',
  ],
};

// ── Health History ────────────────────────────────────────────────────────────
const HISTORY_EVENTS = [
  {
    id: 'evt_001', date: '2025-06-09', score: 68, previousScore: 73, delta: -5,
    reason: 'Critical dependency blocker created: OAuth provider access delayed 14 days',
    linkedMeetingId: 'mtg_041', linkedMeetingTitle: 'Sprint 7 Retrospective',
    category: 'Dependencies',
    aiExplanation: 'The OAuth provider delay directly affected Timeline and Dependency dimensions, dropping overall score by 5 points.',
  },
  {
    id: 'evt_002', date: '2025-06-07', score: 73, previousScore: 70, delta: +3,
    reason: 'Sprint 7 demo approved by client — stakeholder alignment improved',
    linkedMeetingId: 'mtg_039', linkedMeetingTitle: 'Client Demo Sprint 7',
    category: 'Stakeholder',
    aiExplanation: 'Client approval increased Stakeholder Alignment from 82 to 85, contributing +3 to overall health.',
  },
  {
    id: 'evt_003', date: '2025-06-05', score: 70, previousScore: 74, delta: -4,
    reason: '2 new critical risks raised: Vendor lock-in and GDPR compliance gap',
    linkedRiskId: 'rsk_018',
    category: 'Risks',
    aiExplanation: 'Risk exposure dimension dropped from 62 to 48, contributing −4 to overall health score.',
  },
  {
    id: 'evt_004', date: '2025-06-03', score: 74, previousScore: 71, delta: +3,
    reason: '2 senior engineers onboarded — resource health improved',
    category: 'Resources',
    aiExplanation: 'Resource Health increased from 75 to 78 after successful onboarding, team capacity gap resolved.',
  },
  {
    id: 'evt_005', date: '2025-06-01', score: 71, previousScore: 68, delta: +3,
    reason: 'Test coverage increased to 78%; 0 critical bugs in last QA cycle',
    category: 'Quality',
    aiExplanation: 'Quality Health improved from 79 to 82 after QA cycle completion.',
  },
  {
    id: 'evt_006', date: '2025-05-28', score: 68, previousScore: 73, delta: -5,
    reason: 'Sprint 6 velocity dropped 18% — 3 stories moved to backlog',
    linkedMeetingId: 'mtg_035', linkedMeetingTitle: 'Sprint 6 Planning',
    category: 'Sprint',
    aiExplanation: 'Sprint velocity decline and scope additions pushed Sprint Health down significantly.',
  },
  {
    id: 'evt_007', date: '2025-05-25', score: 73, previousScore: 76, delta: -3,
    reason: 'Requirement volatility exceeded 10% threshold for second consecutive sprint',
    linkedRequirementId: 'req_089',
    category: 'Requirements',
    aiExplanation: 'Payment module requirements changed 4 times — volatility index now at 14%.',
  },
];

// ── Root Causes ───────────────────────────────────────────────────────────────
const ROOT_CAUSES: RootCause[] = [
  {
    id: 'rc_001', signal: 'negative', category: 'dependency_issues',
    title: 'External API Dependency Blocking 2 Sprints',
    description: 'OAuth provider has not responded to sandbox access request in 14 days. Three downstream teams are blocked.',
    evidence: ['DEP-001 raised Jun 3, no response from vendor', 'Sprint 8 planning cannot begin', 'Two developer days wasted in workaround attempts'],
    affectedModules: ['Meetings', 'Decisions', 'Sprint', 'Timeline'],
    suggestedAction: 'Escalate to vendor account manager and begin mock integration in parallel.',
    expectedImpact: 'Resolving this will add +8 to overall health score.',
    healthDelta: -8, severity: 'high',
  },
  {
    id: 'rc_002', signal: 'negative', category: 'high_risk',
    title: '2 Critical Risks Created Without Mitigation Plans',
    description: 'RSK-018 (Vendor lock-in) and RSK-019 (GDPR compliance gap) were created this sprint but have no assigned mitigation owner.',
    evidence: ['RSK-018: 0 mitigation actions defined', 'RSK-019: Legal review not scheduled', 'Risk exposure: highest in project history'],
    affectedModules: ['Risks', 'Budget', 'Timeline'],
    suggestedAction: 'Assign mitigation owners and schedule risk review meeting within 48 hours.',
    expectedImpact: 'Closing both risks would add +12 to Risk Exposure dimension.',
    healthDelta: -6, severity: 'high',
  },
  {
    id: 'rc_003', signal: 'negative', category: 'delayed_decisions',
    title: '2 High-Impact Decisions Stalled for 9–12 Days',
    description: 'DEC-103 and DEC-107 are blocking sprint planning. Stakeholders have not responded to the decision requests.',
    evidence: ['DEC-103: Architecture decision pending 9 days', 'DEC-107: DB migration pending 12 days', 'Sprint 9 planning blocked'],
    affectedModules: ['Decisions', 'Sprint', 'Timeline'],
    suggestedAction: 'Schedule a 30-minute decision meeting with the Architecture and DB leads.',
    expectedImpact: 'Resolving will add +6 to Decision Health and unblock Sprint 9 planning.',
    healthDelta: -4, severity: 'medium',
  },
  {
    id: 'rc_004', signal: 'negative', category: 'requirement_volatility',
    title: 'Payment Module Requirements Changed 4 Times',
    description: 'Requirements REQ-089, REQ-091, REQ-092, REQ-097 have been revised repeatedly without change requests.',
    evidence: ['4 revisions in 14 days on payment module', 'No formal change request raised', 'Development team blocked pending stable spec'],
    affectedModules: ['Requirements', 'Scope', 'Budget'],
    suggestedAction: 'Freeze payment module requirements and conduct formal change request review.',
    expectedImpact: 'Stabilizing requirements will improve Requirement Stability by +8.',
    healthDelta: -3, severity: 'medium',
  },
  {
    id: 'rc_005', signal: 'negative', category: 'documentation_gaps',
    title: '6 Features Shipped Without Documentation',
    description: 'Documentation coverage is at 64%, well below the 85% target. Six features from Sprint 6 and 7 are undocumented.',
    evidence: ['6 features undocumented in sprint 6–7', '3 API endpoints missing reference docs', 'Doc coverage: 64% (target: 85%)'],
    affectedModules: ['Documentation', 'Quality'],
    suggestedAction: 'Allocate one developer per sprint to documentation and track as sprint story.',
    expectedImpact: 'Closing docs gap will increase Documentation Health from 58 to 72.',
    healthDelta: -2, severity: 'low',
  },
  {
    id: 'rc_006', signal: 'positive', category: 'on_track',
    title: 'Client Satisfaction Reached Highest Point This Quarter',
    description: 'Stakeholder NPS of 4.6/5 and formal approval of Sprint 7 demo indicate strong client alignment.',
    evidence: ['NPS: 4.6/5 (Jun 5 survey)', 'Sprint 7 scope approved in writing', '0 escalations in 4 weeks'],
    affectedModules: ['Stakeholder'],
    suggestedAction: 'Maintain current stakeholder communication cadence.',
    expectedImpact: 'Continued alignment protects timeline and budget approval.',
    healthDelta: +5, severity: 'low',
  },
  {
    id: 'rc_007', signal: 'positive', category: 'risk_resolved',
    title: 'Quality Metrics Improved — Technical Debt Reduced',
    description: 'Test coverage grew from 71% to 78%. Technical debt index dropped from 23% to 19%.',
    evidence: ['Test coverage: 71% → 78%', 'Technical debt: 23% → 19%', '0 critical bugs in Sprint 7 release'],
    affectedModules: ['Quality'],
    suggestedAction: 'Continue current QA practices and target 85% test coverage by Sprint 9.',
    expectedImpact: 'Quality trajectory is positive — project on track to hit 90 quality score by release.',
    healthDelta: +3, severity: 'low',
  },
];

// ── Predictions ────────────────────────────────────────────────────────────────
const PREDICTIONS: Prediction[] = [
  {
    id: 'pred_001', type: 'deadline_miss', label: 'Probability of Missing Deadline',
    probability: 62, confidence: 78, predictionWindow: '3 weeks',
    reason: 'Current dependency blockage and scope additions create a 62% chance of at least a 1-week deadline slip.',
    contributingFactors: ['3 external dependencies unresolved', 'Sprint 7 velocity deficit', 'DEC-107 unresolved'],
    suggestedPrevention: 'Resolve OAuth dependency within 5 days and fast-track DEC-107 approval.',
    trend: 'up',
  },
  {
    id: 'pred_002', type: 'scope_creep', label: 'Probability of Scope Creep',
    probability: 74, confidence: 85, predictionWindow: '2 sprints',
    reason: 'Uncontrolled additions in last 3 sprints and missing change control process indicate high scope creep risk.',
    contributingFactors: ['8 of 12 sprints had unreviewed scope additions', 'No change freeze in place', 'Requirement volatility: 14%'],
    suggestedPrevention: 'Implement scope freeze for Sprint 8 and enforce formal change request process.',
    trend: 'up',
  },
  {
    id: 'pred_003', type: 'sprint_failure', label: 'Probability of Sprint 8 Failure',
    probability: 45, confidence: 71, predictionWindow: 'Next sprint',
    reason: 'Carry-over stories, unresolved dependency, and reduced velocity create medium risk for Sprint 8.',
    contributingFactors: ['3 carry-over stories from Sprint 7', 'OAuth dependency still blocking', 'Velocity trend: declining for 2 sprints'],
    suggestedPrevention: 'Reduce Sprint 8 story point target by 20% to account for carry-over and blockers.',
    trend: 'up',
  },
  {
    id: 'pred_004', type: 'budget_overrun', label: 'Probability of Budget Overrun',
    probability: 58, confidence: 74, predictionWindow: '6 weeks',
    reason: 'Burn rate at 112% of planned rate; unresolved scope additions estimated at $28K overage.',
    contributingFactors: ['Burn rate: 112% of planned', 'Estimated overage: $28,000', '2 CRs pending financial approval'],
    suggestedPrevention: 'Approve or reject pending CRs within 7 days and implement scope control.',
    trend: 'up',
  },
  {
    id: 'pred_005', type: 'requirement_change', label: 'Probability of Requirement Volatility',
    probability: 81, confidence: 88, predictionWindow: 'Next 2 sprints',
    reason: 'Payment module volatility pattern and absence of change control strongly predict continued instability.',
    contributingFactors: ['4 revisions on payment module in 14 days', 'No change request process enforced', 'Volatility index: 14%'],
    suggestedPrevention: 'Freeze payment requirements and mandate approval workflow for all changes.',
    trend: 'up',
  },
  {
    id: 'pred_006', type: 'release_delay', label: 'Probability of Release Delay',
    probability: 53, confidence: 69, predictionWindow: '5 weeks',
    reason: 'Combined effect of dependency blocks, scope additions, and velocity decline creates moderate release delay risk.',
    contributingFactors: ['Release already slipped once (Jun 14 → Jun 18)', 'OAuth dependency unresolved', 'Sprint velocity below target'],
    suggestedPrevention: 'Finalize dependency resolution plan and lock scope for last 2 sprints before release.',
    trend: 'stable',
  },
  {
    id: 'pred_007', type: 'client_escalation', label: 'Probability of Client Escalation',
    probability: 18, confidence: 82, predictionWindow: '4 weeks',
    reason: 'Strong stakeholder alignment and recent demo approval significantly reduce escalation probability.',
    contributingFactors: ['NPS: 4.6/5 (protective factor)', 'Formal approval received', '0 escalations in 4 weeks'],
    suggestedPrevention: 'Continue bi-weekly client updates and proactively communicate schedule changes.',
    trend: 'down',
  },
  {
    id: 'pred_008', type: 'technical_debt', label: 'Probability of Technical Debt Increase',
    probability: 39, confidence: 77, predictionWindow: '3 sprints',
    reason: 'Technical debt improved this sprint but undocumented features and scope additions may reverse the trend.',
    contributingFactors: ['6 features undocumented', 'Scope additions adding complexity', 'Test coverage still below 80%'],
    suggestedPrevention: 'Add documentation and test coverage targets as sprint acceptance criteria.',
    trend: 'down',
  },
];

// ── Recommendations ────────────────────────────────────────────────────────────
const RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'rec_001', priority: 'critical',
    title: 'Resolve OAuth Provider Dependency (DEP-001)',
    description: 'Escalate to vendor account manager immediately and initiate parallel mock integration development to unblock Sprint 8.',
    module: 'Dependencies', moduleIcon: '🔗',
    linkedItemId: 'dep_001', linkedItemLabel: 'DEP-001: OAuth Provider Access',
    expectedHealthGain: 8, estimatedEffort: 'medium', affectedTeam: 'Backend + Architecture',
    deadline: '2025-06-14', actionLabel: 'Escalate Vendor',
    evidence: ['Dependency blocked 14 days', 'Sprint 8 planning blocked', '2 developer days wasted'],
    category: 'Dependencies',
  },
  {
    id: 'rec_002', priority: 'critical',
    title: 'Assign Mitigation for RSK-018 and RSK-019',
    description: 'Both critical risks have no mitigation owner. Assign owners and schedule a risk review meeting within 48 hours.',
    module: 'Risks', moduleIcon: '⚠️',
    linkedItemId: 'rsk_018', linkedItemLabel: 'RSK-018: Vendor Lock-in',
    expectedHealthGain: 6, estimatedEffort: 'low', affectedTeam: 'Architecture + Legal',
    deadline: '2025-06-11', actionLabel: 'Assign Owner',
    evidence: ['2 critical risks unmitigated', 'Risk exposure: highest in project history', 'Legal review not scheduled for RSK-019'],
    category: 'Risks',
  },
  {
    id: 'rec_003', priority: 'high',
    title: 'Approve Decision DEC-107 (DB Migration)',
    description: 'DEC-107 has been pending for 12 days and is blocking the Database team. Schedule a 30-minute decision meeting.',
    module: 'Decisions', moduleIcon: '⚖️',
    linkedItemId: 'dec_107', linkedItemLabel: 'DEC-107: Database Migration Approach',
    expectedHealthGain: 6, estimatedEffort: 'low', affectedTeam: 'Architecture + DB Team',
    deadline: '2025-06-12', actionLabel: 'Schedule Meeting',
    evidence: ['DEC-107 pending 12 days', 'DB team blocked on sprint planning', 'No alternative decision path defined'],
    category: 'Decisions',
  },
  {
    id: 'rec_004', priority: 'high',
    title: 'Freeze Payment Module Requirements',
    description: 'Requirements REQ-089, REQ-091, REQ-092, REQ-097 have changed 4 times in 14 days. Implement a temporary requirement freeze.',
    module: 'Requirements', moduleIcon: '📋',
    linkedItemId: 'req_089', linkedItemLabel: 'REQ-089: Payment Flow Specification',
    expectedHealthGain: 4, estimatedEffort: 'low', affectedTeam: 'Business Analysts + Product',
    deadline: '2025-06-13', actionLabel: 'Freeze Requirements',
    evidence: ['4 revisions in 14 days on payment module', 'No formal change request', 'Development team blocked'],
    category: 'Requirements',
  },
  {
    id: 'rec_005', priority: 'high',
    title: 'Reduce Sprint 8 Scope by 20%',
    description: 'Sprint 7 velocity deficit and carry-over indicate Sprint 8 needs a reduced target. Adjust sprint scope now.',
    module: 'Sprint', moduleIcon: '🏃',
    expectedHealthGain: 3, estimatedEffort: 'low', affectedTeam: 'Product Manager + Team Leads',
    deadline: '2025-06-14', actionLabel: 'Adjust Sprint Scope',
    evidence: ['Sprint 7 velocity: 42 vs 51 planned (−18%)', '3 stories in carry-over', 'OAuth dependency still blocking'],
    category: 'Sprint',
  },
  {
    id: 'rec_006', priority: 'medium',
    title: 'Close Documentation Gaps for Sprint 6–7 Features',
    description: 'Assign documentation tasks for 6 undocumented features as Sprint 8 stories to close the coverage gap.',
    module: 'Documentation', moduleIcon: '📄',
    expectedHealthGain: 3, estimatedEffort: 'medium', affectedTeam: 'Development + Technical Writers',
    deadline: '2025-06-21', actionLabel: 'Create Doc Stories',
    evidence: ['6 features undocumented', '3 API endpoints missing reference', 'Doc coverage: 64% (target: 85%)'],
    category: 'Documentation',
  },
  {
    id: 'rec_007', priority: 'medium',
    title: 'Approve Decision DEC-103 (API Gateway)',
    description: 'DEC-103 has been pending 9 days. Escalate to Architecture lead for a decision by end of week.',
    module: 'Decisions', moduleIcon: '⚖️',
    linkedItemId: 'dec_103', linkedItemLabel: 'DEC-103: API Gateway Strategy',
    expectedHealthGain: 3, estimatedEffort: 'low', affectedTeam: 'Architecture',
    deadline: '2025-06-13', actionLabel: 'Escalate Decision',
    evidence: ['DEC-103 pending 9 days', 'Sprint 9 planning blocked', 'API Gateway team waiting'],
    category: 'Decisions',
  },
  {
    id: 'rec_008', priority: 'low',
    title: 'Add Test Coverage Target to Sprint 8 DoD',
    description: 'Add minimum 80% test coverage as a Definition of Done item for Sprint 8 to continue the quality improvement trend.',
    module: 'Quality', moduleIcon: '✅',
    expectedHealthGain: 2, estimatedEffort: 'low', affectedTeam: 'QA + Development',
    deadline: '2025-06-21', actionLabel: 'Update DoD',
    evidence: ['Test coverage at 78% (target: 85%)', 'Technical debt trending down — maintain momentum'],
    category: 'Quality',
  },
];

// ── Health Breakdown ──────────────────────────────────────────────────────────
const HEALTH_BREAKDOWN: HealthBreakdownItem[] = DIMENSIONS.map((d) => ({
  id: d.id,
  label: d.label,
  icon: d.icon,
  score: d.score,
  grade: d.grade,
  currentStatus: d.aiReason,
  trend: sparkline(d.score, 10),
  aiAnalysis: d.aiExplanation,
  supportingEvidence: d.evidence,
  recommendations: ['Monitor and review in next sprint health check.'],
  subMetrics: [],
}));

// ── Executive Summary ──────────────────────────────────────────────────────────
const EXECUTIVE_SUMMARY: ExecutiveSummary = {
  generatedAt: '2025-06-09T08:34:00Z',
  overallHealth: 68,
  grade: 'Warning',
  headline: 'Project health is at Warning level. Immediate action on critical dependencies and unresolved risks is required to prevent a release delay.',
  majorWins: [
    { title: 'Stakeholder Alignment at All-Time High', detail: 'Client NPS of 4.6/5 and formal Sprint 7 demo approval indicate strong relationship.' },
    { title: 'Quality Metrics Improving', detail: 'Test coverage grew from 71% to 78%. Zero critical bugs in Sprint 7 release.' },
    { title: 'Resource Gap Resolved', detail: 'Two senior engineers successfully onboarded, eliminating single-point-of-failure on API layer.' },
  ],
  majorConcerns: [
    { title: 'Critical Dependency Blockage', detail: 'OAuth provider unresponsive for 14 days — blocking Sprint 8 planning.', severity: 'Critical' },
    { title: 'Two Unmitigated Critical Risks', detail: 'RSK-018 and RSK-019 have no mitigation owners assigned.', severity: 'Critical' },
    { title: 'Requirement Volatility at 14%', detail: 'Payment module requirements changed 4 times in 14 days without formal change requests.', severity: 'High' },
  ],
  topRisks: [
    { title: 'Vendor Lock-in (RSK-018)', probability: '72%', impact: 'Critical — architectural rework required' },
    { title: 'GDPR Compliance Gap (RSK-019)', probability: '58%', impact: 'Critical — regulatory penalty risk' },
    { title: 'OAuth Dependency Slip (DEP-001)', probability: '85%', impact: 'High — 2-sprint delay potential' },
  ],
  pendingDecisions: [
    { title: 'DEC-107: Database Migration Approach', daysOpen: 12, priority: 'Critical' },
    { title: 'DEC-103: API Gateway Strategy', daysOpen: 9, priority: 'High' },
    { title: 'DEC-109: Cloud Provider Selection', daysOpen: 3, priority: 'Medium' },
  ],
  upcomingMilestones: [
    { title: 'Sprint 8 Kickoff', date: '2025-06-14', status: 'at_risk' },
    { title: 'Beta Release', date: '2025-06-18', status: 'at_risk' },
    { title: 'Client UAT Start', date: '2025-06-25', status: 'on_track' },
    { title: 'Production Release', date: '2025-07-05', status: 'on_track' },
  ],
  criticalDependencies: [
    { title: 'OAuth Provider Sandbox Access', owner: 'Vendor Team', status: 'Blocked 14 days' },
    { title: 'Payment Gateway Integration', owner: 'FinTech Partner', status: 'Blocked 9 days' },
    { title: 'Legacy Migration Handoff', owner: 'Infra Team', status: '3 weeks late' },
  ],
  recommendedActions: [
    { action: 'Escalate OAuth vendor dependency to C-level', expectedImpact: '+8 health score', deadline: '2025-06-11' },
    { action: 'Assign mitigation owners for RSK-018 and RSK-019', expectedImpact: '+6 health score', deadline: '2025-06-11' },
    { action: 'Approve DEC-107 and DEC-103 in emergency decision meeting', expectedImpact: '+6 health score', deadline: '2025-06-12' },
  ],
};

// ── What Changed ──────────────────────────────────────────────────────────────
const WHAT_CHANGED: Record<CompareMode, WhatChangedData> = {
  yesterday: {
    compareMode: 'yesterday', compareLabel: 'Yesterday vs Today',
    healthDelta: -5, overallBefore: 73, overallAfter: 68,
    newRisks: [
      { id: 'rsk_018', title: 'Vendor lock-in (RSK-018)', severity: 'Critical' },
      { id: 'rsk_019', title: 'GDPR compliance gap (RSK-019)', severity: 'Critical' },
    ],
    resolvedRisks: [],
    newRequirements: [
      { id: 'req_214', title: 'REQ-214: Enhanced payment retry logic', type: 'Functional' },
    ],
    removedRequirements: [],
    changedDecisions: [
      { id: 'dec_107', title: 'DEC-107: DB Migration Approach', change: 'Awaiting approval — day 12' },
    ],
    timelineChanges: [
      { item: 'Beta Release', change: 'Slipped', delta: '+4 days' },
      { item: 'Sprint 8 Kickoff', change: 'Pushed back', delta: '+3 days' },
    ],
    budgetChanges: [
      { category: 'Scope additions', delta: '$12,000', direction: 'up' },
    ],
    dimensionDeltas: [
      { dimension: 'Dependency Health', before: 58, after: 44 },
      { dimension: 'Risk Exposure', before: 62, after: 48 },
      { dimension: 'Stakeholder Alignment', before: 82, after: 85 },
    ],
  },
  sprint: {
    compareMode: 'sprint', compareLabel: 'Sprint 6 vs Sprint 7',
    healthDelta: -5, overallBefore: 73, overallAfter: 68,
    newRisks: [
      { id: 'rsk_018', title: 'RSK-018: Vendor lock-in', severity: 'Critical' },
      { id: 'rsk_019', title: 'RSK-019: GDPR compliance gap', severity: 'Critical' },
    ],
    resolvedRisks: [
      { id: 'rsk_012', title: 'RSK-012: API rate limiting (resolved)' },
    ],
    newRequirements: [
      { id: 'req_214', title: 'REQ-214: Enhanced payment retry', type: 'Functional' },
      { id: 'req_215', title: 'REQ-215: Offline sync mode', type: 'Non-functional' },
      { id: 'req_216', title: 'REQ-216: Multi-currency support', type: 'Functional' },
    ],
    removedRequirements: [
      { id: 'req_187', title: 'REQ-187: Legacy import wizard (descoped)' },
    ],
    changedDecisions: [
      { id: 'dec_103', title: 'DEC-103: API Gateway Strategy', change: 'Re-opened for review' },
      { id: 'dec_107', title: 'DEC-107: DB Migration Approach', change: 'Pending approval' },
    ],
    timelineChanges: [
      { item: 'Beta Release', change: 'Slipped', delta: '+4 days' },
      { item: 'Sprint velocity', change: 'Declined', delta: '51 → 42 SP' },
    ],
    budgetChanges: [
      { category: 'Scope additions', delta: '$28,000', direction: 'up' },
      { category: 'Resource cost', delta: '$8,000', direction: 'up' },
    ],
    dimensionDeltas: [
      { dimension: 'Risk Exposure', before: 62, after: 48 },
      { dimension: 'Documentation Health', before: 61, after: 58 },
      { dimension: 'Resource Health', before: 75, after: 78 },
      { dimension: 'Quality Health', before: 79, after: 82 },
    ],
  },
  release: {
    compareMode: 'release', compareLabel: 'Release 1.0 vs Release 2.0',
    healthDelta: +12, overallBefore: 56, overallAfter: 68,
    newRisks: [
      { id: 'rsk_018', title: 'RSK-018: Vendor lock-in', severity: 'Critical' },
    ],
    resolvedRisks: [
      { id: 'rsk_001', title: 'RSK-001: Authentication architecture' },
      { id: 'rsk_002', title: 'RSK-002: Database scalability' },
      { id: 'rsk_005', title: 'RSK-005: Payment integration complexity' },
    ],
    newRequirements: [
      { id: 'req_200', title: 'REQ-200: AI meeting summaries', type: 'Functional' },
      { id: 'req_201', title: 'REQ-201: Real-time collaboration', type: 'Functional' },
    ],
    removedRequirements: [
      { id: 'req_145', title: 'REQ-145: Manual CSV import (replaced)' },
    ],
    changedDecisions: [
      { id: 'dec_080', title: 'DEC-080: Frontend framework', change: 'Migrated from Angular to React' },
    ],
    timelineChanges: [
      { item: 'Sprint velocity', change: 'Improved', delta: '28 → 42 SP' },
      { item: 'Team size', change: 'Grew', delta: '6 → 11 members' },
    ],
    budgetChanges: [
      { category: 'Infrastructure', delta: '$14,000', direction: 'down' },
      { category: 'Licenses', delta: '$3,000', direction: 'up' },
    ],
    dimensionDeltas: [
      { dimension: 'Quality Health', before: 54, after: 82 },
      { dimension: 'Resource Health', before: 48, after: 78 },
      { dimension: 'Stakeholder Alignment', before: 61, after: 85 },
    ],
  },
};

// ── Simulator Actions ─────────────────────────────────────────────────────────
export const SIMULATOR_ACTIONS: SimulatorAction[] = [
  {
    id: 'sim_001', label: 'Approve All Pending Decisions',
    description: 'DEC-103, DEC-107, DEC-109 get approved immediately',
    category: 'decisions', healthGain: 6,
    timelineImpact: '−3 days average delay', costImpact: 'No change', riskReduction: 12,
  },
  {
    id: 'sim_002', label: 'Resolve 2 Critical Risks',
    description: 'RSK-018 and RSK-019 mitigation plans implemented',
    category: 'risks', healthGain: 8,
    timelineImpact: 'No direct impact', costImpact: '+$5,000 mitigation cost', riskReduction: 28,
  },
  {
    id: 'sim_003', label: 'Delay Release by 1 Week',
    description: 'Move Beta Release from Jun 18 to Jun 25',
    category: 'schedule', healthGain: 5,
    timelineImpact: '+7 days buffer created', costImpact: '+$3,000 carrying cost', riskReduction: 10,
  },
  {
    id: 'sim_004', label: 'Add 3 Developers to Team',
    description: 'Increase team capacity by 3 senior developers',
    category: 'team', healthGain: 4,
    timelineImpact: '−1 week estimated', costImpact: '+$24,000/sprint', riskReduction: 8,
  },
  {
    id: 'sim_005', label: 'Reduce Project Scope by 10%',
    description: 'Descope 3 low-priority features for next release',
    category: 'scope', healthGain: 7,
    timelineImpact: '−5 days risk buffer', costImpact: '−$18,000 saved', riskReduction: 15,
  },
  {
    id: 'sim_006', label: 'Move Beta Milestone Earlier',
    description: 'Accelerate Beta Release to Jun 14 with scope lock',
    category: 'schedule', healthGain: 2,
    timelineImpact: '−4 days risk exposure', costImpact: 'No change', riskReduction: 5,
  },
  {
    id: 'sim_007', label: 'Increase Sprint Capacity by 20%',
    description: 'Reduce meetings and increase development time per sprint',
    category: 'team', healthGain: 3,
    timelineImpact: '−3 days projected', costImpact: 'No change', riskReduction: 6,
  },
];

// ── Health Graph ───────────────────────────────────────────────────────────────
const HEALTH_GRAPH: HealthGraphData = {
  nodes: [
    { id: 'n_health', label: 'Overall Health', type: 'health', score: 68, x: 400, y: 240, radius: 52, color: '#f59e0b' },
    { id: 'n_requirements', label: 'Requirements', type: 'requirements', count: 87, score: 61, x: 180, y: 110, radius: 36, color: '#6366f1' },
    { id: 'n_meetings', label: 'Meetings', type: 'meetings', count: 42, x: 620, y: 110, radius: 34, color: '#14b8a6' },
    { id: 'n_decisions', label: 'Decisions', type: 'decisions', count: 12, score: 55, x: 160, y: 380, radius: 33, color: '#8b5cf6' },
    { id: 'n_risks', label: 'Risks', type: 'risks', count: 18, score: 48, x: 640, y: 380, radius: 38, color: '#ef4444' },
    { id: 'n_dependencies', label: 'Dependencies', type: 'dependencies', count: 8, score: 44, x: 80, y: 240, radius: 30, color: '#f97316' },
    { id: 'n_timeline', label: 'Timeline', type: 'timeline', score: 74, x: 720, y: 240, radius: 30, color: '#22c55e' },
    { id: 'n_release', label: 'Release', type: 'release', status: 'At Risk', x: 400, y: 440, radius: 28, color: '#f59e0b' },
  ],
  edges: [
    { from: 'n_health', to: 'n_requirements', weight: 2 },
    { from: 'n_health', to: 'n_meetings', weight: 2 },
    { from: 'n_health', to: 'n_decisions', weight: 2 },
    { from: 'n_health', to: 'n_risks', weight: 3 },
    { from: 'n_health', to: 'n_dependencies', weight: 3 },
    { from: 'n_health', to: 'n_timeline', weight: 2 },
    { from: 'n_health', to: 'n_release', weight: 2 },
    { from: 'n_requirements', to: 'n_decisions', weight: 1 },
    { from: 'n_meetings', to: 'n_risks', weight: 1 },
    { from: 'n_risks', to: 'n_timeline', weight: 2 },
    { from: 'n_dependencies', to: 'n_timeline', weight: 2 },
    { from: 'n_timeline', to: 'n_release', weight: 2 },
    { from: 'n_decisions', to: 'n_release', weight: 1 },
  ],
};

// ── API Functions ─────────────────────────────────────────────────────────────
export async function getProjectHealth(_projectId: string): Promise<ProjectHealth> {
    await new Promise(r => setTimeout(r, 200));
    return {
          projectId: _projectId,
          projectName: 'AI Not Configured',
          currentSprint: 'N/A',
          lastUpdated: new Date().toISOString(),
          overallScore: 0,
          previousScore: 0,
          grade: 'Critical',
          trend: 'stable',
          aiSummary: 'AI features must be configured to view project health insights.',
          dimensions: [],
          keyWins: [],
          keyConcerns: []
        };
}

export async function getHealthHistory(
  _projectId: string,
  _range: HistoryRange = 'weekly'
): Promise<HealthHistoryData> {
    await new Promise(r => setTimeout(r, 200));
    return { range: _range, events: [], overallTrend: [], dimensionTrends: {} as any };
}

export async function getRootCauses(_projectId: string): Promise<RootCause[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getPredictions(_projectId: string): Promise<Prediction[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getRecommendations(_projectId: string): Promise<Recommendation[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getHealthBreakdown(_projectId: string): Promise<HealthBreakdownItem[]> {
    await new Promise(r => setTimeout(r, 200));
    return [];
}

export async function getExecutiveSummary(_projectId: string): Promise<ExecutiveSummary> {
    await new Promise(r => setTimeout(r, 200));
    return {
          generatedAt: new Date().toISOString(),
          overallHealth: 0,
          grade: 'Critical',
          headline: 'AI Not Configured',
          majorWins: [],
          majorConcerns: [],
          topRisks: [],
          pendingDecisions: [],
          upcomingMilestones: [],
          criticalDependencies: [],
          recommendedActions: []
        };
}

export async function getWhatChanged(
  _projectId: string,
  mode: CompareMode = 'yesterday'
): Promise<WhatChangedData> {
    await new Promise(r => setTimeout(r, 200));
    return {
          compareMode: mode, compareLabel: '', healthDelta: 0, overallBefore: 0, overallAfter: 0,
          newRisks: [], resolvedRisks: [], newRequirements: [], removedRequirements: [], changedDecisions: [], timelineChanges: [], budgetChanges: [], dimensionDeltas: []
        };
}

export async function simulateScenario(
  _projectId: string,
  selectedActionIds: string[]
): Promise<SimulationResult> {
    await new Promise(r => setTimeout(r, 200));
    return {
          selectedActions: selectedActionIds,
          projectedScore: 0,
          currentScore: 0,
          scoreDelta: 0,
          projectedGrade: 'Critical',
          timelineImpact: 'N/A',
          costImpact: 'N/A',
          riskReduction: 0,
          dimensionImpacts: []
        };
}

export async function getHealthGraph(_projectId: string): Promise<HealthGraphData> {
    await new Promise(r => setTimeout(r, 200));
    return { nodes: [], edges: [] };
}

export { grade as gradeFromScore, trend as trendFromScores };
