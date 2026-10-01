# EchoAI Enterprise - Data Structures & Functions

This document serves as a reference for backend engineers and API developers. It outlines the data structures that the frontend expects. Previously, this data was mocked. 

## 1. Authentication & Users
Located in `src/authentication/types/auth.ts`

### `AuthUser`
Represents an authenticated user in the system.
```json
{
  "id": "u_1",
  "email": "owner@echoai.com",
  "name": "Sarah Owner",
  "organizations": [
    { "id": "org_echoai", "name": "EchoAI", "role": "Organization Owner" }
  ],
  "currentOrganization": { "id": "org_echoai", "name": "EchoAI", "role": "Organization Owner" },
  "permissions": ["all"],
  "assignedProjects": ["prj_001", "prj_002"]
}
```

## 2. Dashboard Data
Located in `src/types/dashboard.ts`

### `MockOrganization`
```json
{
  "id": "org_001",
  "name": "Acme Corporation",
  "slug": "acme-corporation",
  "plan": "Enterprise",
  "industry": "Technology & Software",
  "size": "101-500"
}
```

### `ActivityProject`
Represents a project in the active lists/dashboards.
```json
{
  "id": "prj-001",
  "name": "AI Intelligence Layer v3",
  "status": "active", // active, planning, completed
  "progress": 72,
  "members": 9,
  "dueDate": "Aug 14, 2026",
  "workspace": "Engineering"
}
```

### `ActivityMeeting`
```json
{
  "id": "mtg-001",
  "title": "Q3 Product Strategy Review",
  "participants": 14,
  "status": "live", // live, scheduled, completed
  "date": "Today, 5:00 PM",
  "duration": "38 min",
  "workspace": "Product"
}
```

### `ActivityDocument`
```json
{
  "id": "doc-001",
  "title": "Enterprise Architecture Proposal v2",
  "type": "proposal",
  "author": "Aria Patel",
  "updatedAt": "12 min ago",
  "workspace": "Engineering"
}
```

### `ActivityMember`
```json
{
  "id": "usr-001",
  "name": "Aria Patel",
  "email": "aria@acme.com",
  "role": "Admin",
  "joinedAt": "2 days ago",
  "status": "active" // active, pending
}
```

## 3. Help System Generator
Located in `src/data/mockHelpGenerator.ts`

### `getHelpTopicContent(id, context)`
Function that returns contextual help definitions.
```json
{
  "id": "delivery-confidence",
  "title": "Delivery Confidence",
  "shortDescription": "Predictive metric estimating the likelihood of on-time delivery.",
  "whatIsThis": "Delivery Confidence is a machine learning prediction...",
  "whyDoesItMatter": "It acts as an early warning system...",
  "howIsItCalculated": [
    { "factor": "Current Velocity vs Target", "weight": 40 }
  ],
  "howShouldIUseIt": [
    { "condition": "High (>85%)", "action": "On track." }
  ],
  "whatAffectsThisValue": [
    "Unexpected complex bugs."
  ],
  "aiInsight": "Based on current sprint velocity...",
  "recommendedActions": [
    "Resolve backend API blocker."
  ],
  "relatedFeatures": [
    { "label": "Project Overview", "href": "/projects" }
  ],
  "example": "If a 2-week sprint has 5 days left...",
  "lastUpdated": "2026-07-28T00:00:00.000Z",
  "confidence": 89
}
```

## 4. Form Options
Located in `src/data/formOptions.ts`
Includes dropdown values for Industry, Size, Country, Timezone, used in the Onboarding flow and settings.
