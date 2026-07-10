/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AgentId = 'insight' | 'monitor' | 'triage' | 'analytics';

export type AgentStatus = 'Idle' | 'Selected' | 'Processing' | 'Completed' | 'Error';

export interface PatientComment {
  id: string;
  comment: string;
  serviceLine?: string; // e.g., Emergency, Cardiology, Pediatrics, General Medicine, Orthopedics
  visitType?: string; // e.g., Inpatient, Outpatient, Emergency
  satisfactionScore?: number; // 1-5 or 1-10
  communicationRating?: number; // 1-5
  followUpCompliant?: boolean;
  timestamp?: string;
  demographics?: {
    ageGroup?: string;
    locationType?: string; // Rural, Urban, Suburban
    primaryLanguage?: string;
    digitalLiteracy?: 'Low' | 'Medium' | 'High';
    disabilityStatus?: boolean;
  };
}

export interface CSVValidationResult {
  isValid: boolean;
  totalRows: number;
  columnsDetected: { name: string; type: string }[];
  warnings: string[];
  dataPreview: Record<string, any>[];
  hasSensitiveDataPattern: boolean;
}

export interface AgentConfigOptions {
  insight: {
    focusTheme: string;
    detailLevel: 'Standard' | 'Deep';
  };
  monitor: {
    hcahpsFocus: boolean;
    satisfactionThreshold: number;
  };
  triage: {
    autoEscalateCritical: boolean;
    routeRules: string;
  };
  analytics: {
    includeNLP: boolean;
    compareServiceLines: boolean;
  };
}

// Agent 1 Outputs
export interface InsightResultRow {
  commentId: string;
  commentText: string;
  theme: 'Communication' | 'Scheduling' | 'Wait Time' | 'Technology / Patient Portal' | 'Billing' | 'Clinical Care' | 'Discharge / Follow-Up' | 'Accessibility / Equity' | 'Mixed or Ambiguous';
  sentiment: 'Positive' | 'Negative' | 'Neutral' | 'Mixed';
  reasoning: string;
  operationalIssue: string;
  riskOrBiasConcern: string;
  recommendedAction: string;
}

// Agent 2 Outputs
export interface MonitorResultRow {
  commentId: string;
  commentText: string;
  theme: 'Communication' | 'Scheduling' | 'Wait Time' | 'Technology / Patient Portal' | 'Billing' | 'Clinical Care' | 'Discharge and Follow-Up' | 'Accessibility and Equity' | 'Patient Safety' | 'Mixed or Ambiguous';
  secondaryThemes: string[];
  sentiment: 'Positive' | 'Negative' | 'Neutral' | 'Mixed';
  reasoning: string;
  operationalIssue: string;
  equityOrAccessibilityConcern: string;
  riskLevel: 'Low Risk' | 'Moderate Risk' | 'High Risk';
  managerialRecommendation: string;
  executiveSummary: {
    primaryIssue: string;
    severity: string;
    recommendedAction: string;
  };
}

// Agent 3 Outputs
export interface TriageResultRow {
  commentId: string;
  commentText: string;
  category: 'Communication' | 'Scheduling' | 'Wait Time' | 'Technology / Patient Portal' | 'Billing' | 'Clinical Care' | 'Discharge and Follow-Up' | 'Accessibility and Equity' | 'Patient Safety' | 'Privacy or Security' | 'Staff Conduct' | 'Other';
  secondaryCategories: string[];
  severityLevel: 'LEVEL 1 – Low' | 'LEVEL 2 – Moderate' | 'LEVEL 3 – High' | 'LEVEL 4 – Critical';
  severityJustification: string;
  riskFlags: string[]; // Patient Safety, Clinical, Compliance, Privacy, Accessibility, Equity, Reputational, Operational
  recommendedDepartment: 'Patient Experience Team' | 'Nursing Leadership' | 'Physician Leadership' | 'Quality Improvement Team' | 'Compliance Office' | 'Information Technology' | 'Revenue Cycle / Billing' | 'Accessibility Coordinator' | 'Risk Management' | 'Executive Review';
  escalationPriority: 'Routine' | 'Priority' | 'Immediate';
  humanReviewStatus: 'AI Review Only' | 'Human Review Recommended' | 'Human Review Required';
  executiveSummary: string;
  approvedByHuman?: boolean;
  humanDecisionText?: string;
  humanDecisionDate?: string;
}

// Agent 4 Outputs
export interface AnalyticsResult {
  overview: {
    totalCommentsAnalyzed: number;
    averageSatisfaction: number;
    averageCommunication: number;
    followUpComplianceRate: number;
    serviceLinesCount: number;
  };
  satisfactionDistribution: { score: number; count: number }[];
  satisfactionByServiceLine: { serviceLine: string; score: number }[];
  satisfactionByVisitType: { visitType: string; score: number }[];
  satisfactionByPersona: { persona: string; score: number }[];
  topThemes: { theme: string; count: number; sentimentPct: { positive: number; neutral: number; negative: number } }[];
  keywords: { word: string; count: number }[];
  serviceLineComplaints: { serviceLine: string; complaintRate: number }[];
  bottlenecks: { issue: string; count: number; impact: 'High' | 'Medium' | 'Low' }[];
  equityMetrics: {
    persona: string;
    accessibilityConcerns: number;
    languageBarriers: number;
    digitalLiteracyChallenges: number;
  }[];
  riskMonitoring: {
    hallucinationTraps: number;
    biasRelatedComments: number;
    humanReviewRequired: number;
  };
  opportunities: {
    name: string;
    purpose: string;
    impact: string;
  }[];
  executiveRecommendations: {
    priorities: string[];
    quickWins: string[];
    longTermAI: string[];
  };
}

export interface CombinedInsightItem {
  id: string;
  type: 'Supported finding' | 'Cross-agent pattern' | 'Conflicting interpretation' | 'High priority review';
  title: string;
  description: string;
  supportingEvidence: string;
  agentsInvolved: AgentId[];
  recommendedFollowUp: string;
  status: 'Open' | 'Addressed';
}
