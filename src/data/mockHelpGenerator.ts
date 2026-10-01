import React from 'react';

export interface HelpTopicContext {
  projectName?: string;
  organizationName?: string;
  currentValue?: number | string;
  trend?: 'up' | 'down' | 'flat';
  [key: string]: any;
}

export interface HelpFeatureLink {
  label: string;
  href: string;
}

export interface HelpTopicContent {
  id: string;
  title: string;
  shortDescription: string;
  whatIsThis: string;
  whyDoesItMatter: string;
  howIsItCalculated: { factor: string; weight?: number; description?: string }[];
  howShouldIUseIt: { condition: string; action: string }[];
  whatAffectsThisValue: string[];
  aiInsight: string;
  recommendedActions: string[];
  relatedFeatures: HelpFeatureLink[];
  example: string;
  lastUpdated: string;
  confidence: number;
}

// Fallback generator for generic topics
const generateFallbackHelp = (id: string, context?: HelpTopicContext): HelpTopicContent => {
  const title = id
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const contextName = context?.projectName || context?.organizationName || 'your current context';
  const val = context?.currentValue !== undefined ? context.currentValue : 'an average level';

  return {
    id,
    title,
    shortDescription: `AI-generated insights and definitions for ${title}.`,
    whatIsThis: `The ${title} is an AI-driven metric or feature indicating the status, health, or progression of a specific area within ${contextName}.`,
    whyDoesItMatter: `This helps your team quickly identify whether operations are proceeding smoothly or if intervention is needed.`,
    howIsItCalculated: [
      { factor: 'Historical Data', weight: 40 },
      { factor: 'Recent Activity', weight: 35 },
      { factor: 'Risk Indicators', weight: 25 },
    ],
    howShouldIUseIt: [
      { condition: 'High / Optimal', action: 'Continue monitoring normally.' },
      { condition: 'Moderate / Warning', action: 'Review during the next weekly sync.' },
      { condition: 'Low / Critical', action: 'Immediate leadership attention required.' },
    ],
    whatAffectsThisValue: [
      'Frequent requirement changes or scope creep.',
      'Unresolved risks or delayed approvals.',
      'Resource capacity and velocity fluctuations.',
    ],
    aiInsight: `Currently, ${contextName} shows a value of ${val} for ${title}. AI analysis suggests a stable trend with minor fluctuations based on recent data.`,
    recommendedActions: [
      'Review the latest activity logs.',
      'Check for any pending approvals.',
      'Ensure resources are properly allocated.',
    ],
    relatedFeatures: [
      { label: 'Project Dashboard', href: '/projects' },
      { label: 'Risk Intelligence', href: '/risks' },
    ],
    example: `For instance, if a critical bug is reported, the ${title} might temporarily drop, triggering an alert to the QA team to allocate more resources immediately.`,
    lastUpdated: new Date().toISOString(),
    confidence: 88,
  };
};

// Map of specific generators for known features
const generators: Record<string, (context?: HelpTopicContext) => HelpTopicContent> = {
  'organization-health': (context) => {
    const val = context?.currentValue ?? 85;
    const isGood = typeof val === 'number' && val >= 80;

    return {
      id: 'organization-health',
      title: 'Organization Health Score',
      shortDescription: 'AI-generated score representing the overall delivery health of your organization.',
      whatIsThis: 'The Organization Health Score is an AI-generated indicator showing the overall delivery health of your organization based on project progress, risks, requirement stability, delivery confidence, documentation quality, and team capacity.',
      whyDoesItMatter: 'This helps executives quickly identify whether projects across the portfolio are progressing successfully or whether intervention is needed at the leadership level.',
      howIsItCalculated: [
        { factor: 'Project Health', weight: 25 },
        { factor: 'Risk Trend', weight: 20 },
        { factor: 'Requirement Stability', weight: 15 },
        { factor: 'Delivery Confidence', weight: 15 },
        { factor: 'Team Capacity', weight: 10 },
        { factor: 'Client Satisfaction', weight: 15 },
      ],
      howShouldIUseIt: [
        { condition: '90+', action: 'Continue monitoring.' },
        { condition: '80-90', action: 'Review weekly.' },
        { condition: '60-80', action: 'Investigate risks.' },
        { condition: 'Below 60', action: 'Immediate leadership attention recommended.' },
      ],
      whatAffectsThisValue: [
        'Requirements frequently change (volatility).',
        'Critical risks increase across multiple projects.',
        'Testing slows down or defect rates rise.',
        'Approvals are delayed by stakeholders.',
        'Sprint goals fail consistently.',
      ],
      aiInsight: isGood
        ? `The current score is strong at ${val}. AI detects stable requirement pipelines and excellent sprint completion rates over the last 14 days.`
        : `The current score dropped to ${val} this week due to increased requirement volatility and two new critical risks in core projects.`,
      recommendedActions: [
        'Schedule a cross-project requirement review.',
        'Assign additional QA resources to bottlenecks.',
        'Approve pending architecture decisions.',
      ],
      relatedFeatures: [
        { label: 'Project Health', href: '/health' },
        { label: 'Risk Intelligence', href: '/risks' },
        { label: 'Executive Reports', href: '/executive/reports' },
      ],
      example: `Project Atlas Health: 94.\nClient changed only two requirements. No critical risks. Sprint completed on time. Testing coverage is at 98%.`,
      lastUpdated: new Date().toISOString(),
      confidence: 94,
    };
  },
  'delivery-confidence': (context) => ({
    id: 'delivery-confidence',
    title: 'Delivery Confidence',
    shortDescription: 'Predictive metric estimating the likelihood of on-time delivery.',
    whatIsThis: 'Delivery Confidence is a machine learning prediction that estimates the probability of completing a project or sprint on time and within budget, based on historical velocity and current blockers.',
    whyDoesItMatter: 'It acts as an early warning system, allowing project managers to proactively address bottlenecks before they cause missed deadlines.',
    howIsItCalculated: [
      { factor: 'Current Velocity vs Target', weight: 40 },
      { factor: 'Active Blocker Resolution Time', weight: 30 },
      { factor: 'Scope Creep Rate', weight: 30 },
    ],
    howShouldIUseIt: [
      { condition: 'High (>85%)', action: 'On track. No intervention needed.' },
      { condition: 'Medium (70-85%)', action: 'Review active blockers.' },
      { condition: 'Low (<70%)', action: 'De-scope or add resources immediately.' },
    ],
    whatAffectsThisValue: [
      'Unexpected complex bugs.',
      'Team members taking unplanned leave.',
      'Scope added mid-sprint without adjusting deadlines.',
    ],
    aiInsight: `Based on current sprint velocity and historical performance, there is a ${context?.currentValue ?? 75}% confidence of meeting the deadline. The main risk factor is a persistent blocker on the backend API.`,
    recommendedActions: [
      'Resolve backend API blocker.',
      'Review scope for potential descoping.',
    ],
    relatedFeatures: [
      { label: 'Project Overview', href: '/projects' },
      { label: 'Risk Predictions', href: '/projects/prj_1/risks/predictions' },
    ],
    example: `If a 2-week sprint has 5 days left but 70% of the points are uncompleted, Delivery Confidence will drop significantly, triggering a recommendation to de-scope.`,
    lastUpdated: new Date().toISOString(),
    confidence: 89,
  }),
};

/**
 * Generates dynamic mock help content based on the feature ID and context.
 */
export function getHelpTopicContent(id: string, context?: HelpTopicContext): HelpTopicContent {
  const generator = generators[id];
  if (generator) {
    return generator(context);
  }
  return generateFallbackHelp(id, context);
}
