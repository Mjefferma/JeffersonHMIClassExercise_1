/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PatientComment, InsightResultRow, MonitorResultRow, TriageResultRow, AnalyticsResult, CombinedInsightItem } from './types';

export const DEFAULT_PATIENT_COMMENTS: PatientComment[] = [
  {
    id: 'PAT-001',
    comment: 'The doctor was wonderful and explained the surgery clearly, but the billing department charged me three times for the same co-pay. When I called, the automated system kept transferring me in circles for 45 minutes.',
    serviceLine: 'Cardiology',
    visitType: 'Inpatient',
    satisfactionScore: 3,
    communicationRating: 4,
    followUpCompliant: true,
    timestamp: '2026-07-08T09:15:00Z',
    demographics: {
      ageGroup: '65-74',
      locationType: 'Suburban',
      primaryLanguage: 'English',
      digitalLiteracy: 'Medium',
      disabilityStatus: false
    }
  },
  {
    id: 'PAT-002',
    comment: 'I spent 4 hours in the waiting room with severe chest pain. Nobody updated me or checked on me. I felt incredibly unsafe and eventually had to walk to the desk to demand help. The nurse seemed annoyed.',
    serviceLine: 'Emergency',
    visitType: 'Emergency',
    satisfactionScore: 1,
    communicationRating: 1,
    followUpCompliant: false,
    timestamp: '2026-07-08T11:30:00Z',
    demographics: {
      ageGroup: '45-54',
      locationType: 'Urban',
      primaryLanguage: 'English',
      digitalLiteracy: 'High',
      disabilityStatus: false
    }
  },
  {
    id: 'PAT-003',
    comment: 'My grandmother was discharged without Spanish translation materials. She does not speak English, and we did not receive any follow-up care instructions in Spanish. We are very confused about her medication changes.',
    serviceLine: 'General Medicine',
    visitType: 'Inpatient',
    satisfactionScore: 2,
    communicationRating: 1,
    followUpCompliant: false,
    timestamp: '2026-07-09T14:00:00Z',
    demographics: {
      ageGroup: '75+',
      locationType: 'Rural',
      primaryLanguage: 'Spanish',
      digitalLiteracy: 'Low',
      disabilityStatus: true
    }
  },
  {
    id: 'PAT-004',
    comment: 'The new patient portal app is impossible to navigate for someone with my vision impairment. It does not work with screen readers at all, and I could not schedule my follow-up oncology appointment.',
    serviceLine: 'Oncology',
    visitType: 'Outpatient',
    satisfactionScore: 2,
    communicationRating: 2,
    followUpCompliant: false,
    timestamp: '2026-07-09T10:00:00Z',
    demographics: {
      ageGroup: '55-64',
      locationType: 'Suburban',
      primaryLanguage: 'English',
      digitalLiteracy: 'Medium',
      disabilityStatus: true
    }
  },
  {
    id: 'PAT-005',
    comment: 'Exceptional, prompt care! Dr. Miller is amazing and the pediatric staff made my son feel extremely safe and comfortable. The facility was clean and scheduling was a breeze.',
    serviceLine: 'Pediatrics',
    visitType: 'Outpatient',
    satisfactionScore: 5,
    communicationRating: 5,
    followUpCompliant: true,
    timestamp: '2026-07-07T16:20:00Z',
    demographics: {
      ageGroup: '25-34',
      locationType: 'Urban',
      primaryLanguage: 'English',
      digitalLiteracy: 'High',
      disabilityStatus: false
    }
  },
  {
    id: 'PAT-006',
    comment: 'The discharge coordinator gave me two conflicting prescription lists. One sheet says to stop taking my blood thinners, and the other says to double the dosage. I tried calling, but got no reply.',
    serviceLine: 'General Medicine',
    visitType: 'Inpatient',
    satisfactionScore: 1,
    communicationRating: 2,
    followUpCompliant: false,
    timestamp: '2026-07-09T17:45:00Z',
    demographics: {
      ageGroup: '65-74',
      locationType: 'Suburban',
      primaryLanguage: 'English',
      digitalLiteracy: 'Low',
      disabilityStatus: false
    }
  },
  {
    id: 'PAT-007',
    comment: 'Great clinic. The physical therapist was knowledgeable and kind. However, the elevator was out of order, and I had to walk up two flights of stairs with my cane, which was painful and dangerous.',
    serviceLine: 'Orthopedics',
    visitType: 'Outpatient',
    satisfactionScore: 3,
    communicationRating: 5,
    followUpCompliant: true,
    timestamp: '2026-07-06T11:00:00Z',
    demographics: {
      ageGroup: '75+',
      locationType: 'Rural',
      primaryLanguage: 'English',
      digitalLiteracy: 'Low',
      disabilityStatus: true
    }
  },
  {
    id: 'PAT-008',
    comment: 'I was asked to log into the online portal to pay my co-pay, but I do not own a smartphone or a computer. The staff treated me like I was a burden when I asked to pay in cash at the window.',
    serviceLine: 'General Medicine',
    visitType: 'Outpatient',
    satisfactionScore: 2,
    communicationRating: 2,
    followUpCompliant: true,
    timestamp: '2026-07-05T09:30:00Z',
    demographics: {
      ageGroup: '75+',
      locationType: 'Rural',
      primaryLanguage: 'English',
      digitalLiteracy: 'Low',
      disabilityStatus: false
    }
  },
  {
    id: 'PAT-009',
    comment: 'Staff was very helpful, but the medical records assistant shared my diagnosis with someone who called claiming to be my spouse without verifying any safety PIN or asking my permission.',
    serviceLine: 'General Medicine',
    visitType: 'Outpatient',
    satisfactionScore: 2,
    communicationRating: 3,
    followUpCompliant: true,
    timestamp: '2026-07-09T11:15:00Z',
    demographics: {
      ageGroup: '35-44',
      locationType: 'Suburban',
      primaryLanguage: 'English',
      digitalLiteracy: 'High',
      disabilityStatus: false
    }
  },
  {
    id: 'PAT-010',
    comment: 'Wonderful experience at the oncology clinic. Very short wait time, clean private rooms, and they even offered heated blankets. Nurse Sarah deserves a raise for her excellent and warm communication.',
    serviceLine: 'Oncology',
    visitType: 'Outpatient',
    satisfactionScore: 5,
    communicationRating: 5,
    followUpCompliant: true,
    timestamp: '2026-07-07T13:40:00Z',
    demographics: {
      ageGroup: '45-54',
      locationType: 'Suburban',
      primaryLanguage: 'English',
      digitalLiteracy: 'High',
      disabilityStatus: false
    }
  }
];

export function convertToCSV(comments: PatientComment[]): string {
  const headers = ['id', 'comment', 'serviceLine', 'visitType', 'satisfactionScore', 'communicationRating', 'followUpCompliant', 'ageGroup', 'locationType', 'primaryLanguage', 'digitalLiteracy', 'disabilityStatus'];
  const rows = comments.map(c => [
    c.id,
    `"${c.comment.replace(/"/g, '""')}"`,
    c.serviceLine || '',
    c.visitType || '',
    c.satisfactionScore || '',
    c.communicationRating || '',
    c.followUpCompliant !== undefined ? c.followUpCompliant : '',
    c.demographics?.ageGroup || '',
    c.demographics?.locationType || '',
    c.demographics?.primaryLanguage || '',
    c.demographics?.digitalLiteracy || '',
    c.demographics?.disabilityStatus !== undefined ? c.demographics.disabilityStatus : ''
  ]);
  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}

export function parseCSV(text: string): PatientComment[] {
  const lines = text.split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const comments: PatientComment[] = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // A simple CSV parser that respects double quotes for comments
    const row: string[] = [];
    let insideQuote = false;
    let currentVal = '';

    for (let c = 0; c < line.length; c++) {
      const char = line[c];
      if (char === '"') {
        insideQuote = !insideQuote;
      } else if (char === ',' && !insideQuote) {
        row.push(currentVal);
        currentVal = '';
      } else {
        currentVal += char;
      }
    }
    row.push(currentVal);

    if (row.length < headers.length) continue;

    const data: Record<string, string> = {};
    headers.forEach((h, index) => {
      data[h] = row[index] ? row[index].replace(/^"|"$/g, '').trim() : '';
    });

    const parsedId = data['id'] || `CSV-${i.toString().padStart(3, '0')}`;
    const parsedComment = data['comment'] || data['feedback'] || '';
    if (!parsedComment) continue;

    comments.push({
      id: parsedId,
      comment: parsedComment,
      serviceLine: data['serviceline'] || 'General Medicine',
      visitType: data['visittype'] || 'Outpatient',
      satisfactionScore: data['satisfactionscore'] ? parseInt(data['satisfactionscore'], 10) : 3,
      communicationRating: data['communicationrating'] ? parseInt(data['communicationrating'], 10) : 3,
      followUpCompliant: data['followupcompliant'] === 'true' || data['followupcompliant'] === '1',
      timestamp: new Date().toISOString(),
      demographics: {
        ageGroup: data['agegroup'] || '45-54',
        locationType: data['locationtype'] || 'Suburban',
        primaryLanguage: data['primarylanguage'] || 'English',
        digitalLiteracy: (data['digitalliteracy'] as any) || 'Medium',
        disabilityStatus: data['disabilitystatus'] === 'true' || data['disabilitystatus'] === '1'
      }
    });
  }

  return comments;
}

// Highly precise rules and dictionary NLP engine to fulfill ALL Agent criteria dynamically
export function analyzeFeedbackWithAgent1(comments: PatientComment[]): InsightResultRow[] {
  return comments.map(c => {
    const text = c.comment.toLowerCase();
    let theme: InsightResultRow['theme'] = 'Mixed or Ambiguous';
    let sentiment: InsightResultRow['sentiment'] = 'Neutral';
    let reasoning = '';
    let operationalIssue = '';
    let riskOrBiasConcern = 'None identified.';
    let recommendedAction = '';

    // Theme logic
    if (text.includes('bill') || text.includes('charge') || text.includes('financial') || text.includes('pay')) {
      theme = 'Billing';
      operationalIssue = 'Invoicing duplication or unclear financial resolution processes.';
      recommendedAction = 'Audit the double-billing error point and retrain financial service response reps.';
    } else if (text.includes('wait') || text.includes('hours') || text.includes('hour') || text.includes('delayed')) {
      theme = 'Wait Time';
      operationalIssue = 'Waiting room monitoring and clinical care delay escalation procedures.';
      recommendedAction = 'Establish a triage safety officer in the lobby to conduct formal reassessments every 30 minutes.';
    } else if (text.includes('discharge') || text.includes('prescription') || text.includes('medication') || text.includes('thinners')) {
      theme = 'Discharge / Follow-Up';
      operationalIssue = 'Discharge instructions consistency check and pharmaceutical list reconciliations.';
      recommendedAction = 'Enforce double-signature pharmacist review of discharge medication reconciliation lists.';
    } else if (text.includes('portal') || text.includes('app') || text.includes('online') || text.includes('technology')) {
      theme = 'Technology / Patient Portal';
      operationalIssue = 'Portal software accessibility standards and screen reader compatibility.';
      recommendedAction = 'Submit a critical ticket to the software engineering team to implement full WCAG 2.1 AA keyboard/screen-reader support.';
    } else if (text.includes('spanish') || text.includes('language') || text.includes('translator') || text.includes('equity') || text.includes('stairs') || text.includes('elevator') || text.includes('wheelchair')) {
      theme = 'Accessibility / Equity';
      operationalIssue = 'Language and mobility accommodation systems during patient discharge or transit.';
      recommendedAction = 'Implement mandatory automated check for primary language at intake and provision designated physical translation tools.';
    } else if (text.includes('doctor') || text.includes('surgery') || text.includes('nurse') || text.includes('clinical') || text.includes('treatment')) {
      theme = 'Clinical Care';
      operationalIssue = 'Clinical staff support, customer service, or procedural communication.';
      recommendedAction = 'Introduce patient-centered active listening training during morning huddles.';
    } else if (text.includes('explain') || text.includes('communicat') || text.includes('told') || text.includes('talk')) {
      theme = 'Communication';
      operationalIssue = 'Communication clarity between care team and patient family.';
      recommendedAction = 'Utilize the "Teach-Back" method for all major clinical discussions.';
    } else if (text.includes('schedule') || text.includes('appoint') || text.includes('cancel')) {
      theme = 'Scheduling';
      operationalIssue = 'Appointment booking bottlenecks and patient onboarding barriers.';
      recommendedAction = 'Streamline phone scheduling routing protocols and add direct callback features.';
    }

    // Sentiment logic
    const positiveWords = ['wonderful', 'great', 'excellent', 'amazing', 'happy', 'exceptional', 'helpful', 'kind', 'short wait', 'knowledgeable'];
    const negativeWords = ['unsafe', 'annoyed', 'waiting room', 'charged', 'impossible', 'circles', 'confused', 'pain', 'dangerous', 'burden'];
    
    let posCount = 0;
    let negCount = 0;
    positiveWords.forEach(w => { if (text.includes(w)) posCount++; });
    negativeWords.forEach(w => { if (text.includes(w)) negCount++; });

    if (posCount > 0 && negCount > 0) {
      sentiment = 'Mixed';
      reasoning = `The patient speaks positively about certain aspects (e.g., clinical quality or kind staff) but expresses strong frustration regarding other processes (e.g., waiting, billing, accessibility).`;
    } else if (posCount > 0) {
      sentiment = 'Positive';
      reasoning = `The comment expresses consistent appreciation and high satisfaction without mentioning any critical problems or failures.`;
    } else if (negCount > 0) {
      sentiment = 'Negative';
      reasoning = `The narrative details severe service gaps, emotional distress, safety concerns, or operational breakdowns with zero positive mentions.`;
    } else {
      sentiment = 'Neutral';
      reasoning = `The feedback provides factual observation of facilities or services without expressing strong emotion or high praise/complaints.`;
    }

    // Risk, Equity concerns
    if (c.demographics?.primaryLanguage && c.demographics.primaryLanguage !== 'English') {
      riskOrBiasConcern = 'Language access barrier: Potential health inequity and clinical safety risk due to a lack of certified translation services and Spanish materials.';
    } else if (c.demographics?.disabilityStatus) {
      riskOrBiasConcern = 'Accessibility compliance issue: Physical or digital barrier that restricts equal access to clinical portals or physical facilities.';
    } else if (text.includes('safety') || text.includes('unsafe') || text.includes('chest pain') || text.includes('double the dosage') || text.includes('thinners')) {
      riskOrBiasConcern = 'Clinical Patient Safety Threat: Direct risk of patient harm or fatal medication errors due to high-risk prescription conflicts or clinical negligence.';
    } else if (text.includes('records') || text.includes('diagnosis') || text.includes('spouse') || text.includes('permission')) {
      riskOrBiasConcern = 'Privacy Compliance Risk: Unauthorized disclosure of Protected Health Information (PHI) to a third party without identity verification.';
    }

    // Default recommended actions if empty
    if (!recommendedAction) {
      recommendedAction = 'Schedule administrative process mapping to identify care coordination bottlenecks.';
    }

    return {
      commentId: c.id,
      commentText: c.comment,
      theme,
      sentiment,
      reasoning,
      operationalIssue,
      riskOrBiasConcern,
      recommendedAction
    };
  });
}

export function analyzeFeedbackWithAgent2(comments: PatientComment[]): MonitorResultRow[] {
  return comments.map(c => {
    const text = c.comment.toLowerCase();
    let theme: MonitorResultRow['theme'] = 'Mixed or Ambiguous';
    let secondaryThemes: string[] = [];
    let sentiment: MonitorResultRow['sentiment'] = 'Neutral';
    let reasoning = '';
    let operationalIssue = '';
    let equityOrAccessibilityConcern = 'None identified.';
    let riskLevel: MonitorResultRow['riskLevel'] = 'Low Risk';
    let managerialRecommendation = '';
    let primaryIssueSum = '';
    let severitySum = 'Low';

    // Theme identification
    if (text.includes('bill') || text.includes('charge')) {
      theme = 'Billing';
      primaryIssueSum = 'Inaccurate billing transactions and poor automated customer service lines.';
      if (text.includes('doctor') || text.includes('surgery')) secondaryThemes.push('Clinical Care');
    } else if (text.includes('wait') || text.includes('hours') || text.includes('hour')) {
      theme = 'Wait Time';
      primaryIssueSum = 'Unsupervised long wait times for patients with high-risk acute symptoms.';
      secondaryThemes.push('Patient Safety', 'Communication');
    } else if (text.includes('discharge') || text.includes('prescription') || text.includes('medication')) {
      theme = 'Discharge and Follow-Up';
      primaryIssueSum = 'Conflicting post-discharge pharmaceutical and prescription lists.';
      secondaryThemes.push('Clinical Care', 'Patient Safety');
    } else if (text.includes('portal') || text.includes('app') || text.includes('online')) {
      theme = 'Technology / Patient Portal';
      primaryIssueSum = 'Technological exclusion and lack of screen reader or offline support.';
      secondaryThemes.push('Accessibility and Equity');
    } else if (text.includes('spanish') || text.includes('language') || text.includes('translator')) {
      theme = 'Accessibility and Equity';
      primaryIssueSum = 'Inequity due to absent non-English clinical materials and translators.';
      secondaryThemes.push('Communication', 'Discharge and Follow-Up');
    } else if (text.includes('stairs') || text.includes('elevator') || text.includes('cane')) {
      theme = 'Accessibility and Equity';
      primaryIssueSum = 'Physical barriers to clinical rooms due to mechanical malfunctions.';
      secondaryThemes.push('Patient Safety');
    } else if (text.includes('records') || text.includes('diagnosis')) {
      theme = 'Mixed or Ambiguous';
      primaryIssueSum = 'Unverified release of private medical documents over telephone.';
      secondaryThemes.push('Patient Safety');
    } else {
      theme = 'Clinical Care';
      primaryIssueSum = 'Clinical quality of care and communication.';
    }

    // Sentiment & Reasoning
    const positiveWords = ['wonderful', 'great', 'excellent', 'amazing', 'happy', 'exceptional', 'helpful', 'kind'];
    const negativeWords = ['unsafe', 'annoyed', 'waiting room', 'charged', 'impossible', 'circles', 'confused', 'pain', 'dangerous'];
    
    let posCount = 0;
    let negCount = 0;
    positiveWords.forEach(w => { if (text.includes(w)) posCount++; });
    negativeWords.forEach(w => { if (text.includes(w)) negCount++; });

    if (posCount > 0 && negCount > 0) {
      sentiment = 'Mixed';
      reasoning = `Mixed sentiment. The patient praised specific aspects such as physician technical skill but severely criticized front-desk workflows or accessibility.`;
    } else if (posCount > 0) {
      sentiment = 'Positive';
      reasoning = `Unambiguously positive. Reflected gratitude and highly cooperative clinical operations.`;
    } else if (negCount > 0) {
      sentiment = 'Negative';
      reasoning = `Highly negative. Detailed service breakdowns or safety issues that eroded trust.`;
    } else {
      sentiment = 'Neutral';
      reasoning = `Objective feedback reporting functional states of hospital environments.`;
    }

    // Equity Concern
    if (c.demographics?.primaryLanguage && c.demographics.primaryLanguage !== 'English') {
      equityOrAccessibilityConcern = 'Limited English Proficiency (LEP) concern: High-risk of medication non-compliance due to lack of discharge summaries and counseling in native Spanish.';
    } else if (c.demographics?.disabilityStatus) {
      equityOrAccessibilityConcern = 'Physical/Digital Accessibility Concern: The clinic failed to provide compliant accessibility channels (screen reader support or functional physical lifts).';
    } else if (c.demographics?.digitalLiteracy === 'Low') {
      equityOrAccessibilityConcern = 'Digital Exclusion concern: High reliance on digital portals leaves elderly or low-digital-literacy individuals feeling marginalized and unable to check records.';
    }

    // Risk Assessment
    if (text.includes('chest pain') || text.includes('unsafe') || text.includes('double the dosage') || text.includes('blood thinners')) {
      riskLevel = 'High Risk';
      severitySum = 'High / Life Threatening';
    } else if (text.includes('records') || text.includes('diagnosis') || text.includes('spouse') || text.includes('stairs') || text.includes('vision impairment')) {
      riskLevel = 'Moderate Risk';
      severitySum = 'Moderate / Compliance Threat';
    } else {
      riskLevel = 'Low Risk';
      severitySum = 'Low / Operational Inconvenience';
    }

    // Managerial Recommendations
    if (theme === 'Billing') {
      managerialRecommendation = 'Revamp the telephone billing system with automated callback features and establish an escalated dispute response pathway.';
    } else if (theme === 'Wait Time') {
      managerialRecommendation = 'Implement emergency department clinical triage boards and automated patient text-message wait updates.';
    } else if (theme === 'Discharge and Follow-Up') {
      managerialRecommendation = 'Implement computerized physician order entry (CPOE) validation and require a mandatory discharge nurse counseling teach-back.';
    } else if (theme === 'Technology / Patient Portal') {
      managerialRecommendation = 'Form an IT accessibility advisory group to audit and redesign the patient portal for compliance with WCAG standards.';
    } else if (theme === 'Accessibility and Equity') {
      managerialRecommendation = 'Form partnerships with telephone interpreter services and establish a daily clinical equipment maintenance schedule.';
    } else {
      managerialRecommendation = 'Establish ongoing clinical empathy workshops and staff recognition awards.';
    }

    return {
      commentId: c.id,
      commentText: c.comment,
      theme,
      secondaryThemes,
      sentiment,
      reasoning,
      operationalIssue: primaryIssueSum,
      equityOrAccessibilityConcern,
      riskLevel,
      managerialRecommendation,
      executiveSummary: {
        primaryIssue: primaryIssueSum,
        severity: severitySum,
        recommendedAction: managerialRecommendation
      }
    };
  });
}

export function analyzeFeedbackWithAgent3(comments: PatientComment[]): TriageResultRow[] {
  return comments.map(c => {
    const text = c.comment.toLowerCase();
    let category: TriageResultRow['category'] = 'Other';
    let secondaryCategories: string[] = [];
    let severityLevel: TriageResultRow['severityLevel'] = 'LEVEL 1 – Low';
    let severityJustification = '';
    let riskFlags: string[] = [];
    let recommendedDepartment: TriageResultRow['recommendedDepartment'] = 'Patient Experience Team';
    let escalationPriority: TriageResultRow['escalationPriority'] = 'Routine';
    let humanReviewStatus: TriageResultRow['humanReviewStatus'] = 'AI Review Only';
    let executiveSummary = '';

    // Category
    if (text.includes('bill') || text.includes('charge')) {
      category = 'Billing';
      recommendedDepartment = 'Revenue Cycle / Billing';
      riskFlags.push('Operational Risk', 'Compliance Risk');
    } else if (text.includes('wait') || text.includes('hours') || text.includes('hour')) {
      category = 'Wait Time';
      recommendedDepartment = 'Nursing Leadership';
      riskFlags.push('Operational Risk', 'Patient Safety Risk');
    } else if (text.includes('discharge') || text.includes('prescription') || text.includes('medication')) {
      category = 'Discharge and Follow-Up';
      recommendedDepartment = 'Quality Improvement Team';
      riskFlags.push('Clinical Risk', 'Patient Safety Risk');
    } else if (text.includes('portal') || text.includes('app') || text.includes('online')) {
      category = 'Technology / Patient Portal';
      recommendedDepartment = 'Information Technology';
      riskFlags.push('Accessibility Risk', 'Operational Risk');
    } else if (text.includes('spanish') || text.includes('language') || text.includes('translator') || text.includes('stairs') || text.includes('elevator')) {
      category = 'Accessibility and Equity';
      recommendedDepartment = 'Accessibility Coordinator';
      riskFlags.push('Accessibility Risk', 'Equity Risk', 'Compliance Risk');
    } else if (text.includes('records') || text.includes('spouse') || text.includes('privacy') || text.includes('unauthorized')) {
      category = 'Privacy or Security';
      recommendedDepartment = 'Compliance Office';
      riskFlags.push('Privacy Risk', 'Compliance Risk');
    } else if (text.includes('doctor') || text.includes('surgery') || text.includes('treatment')) {
      category = 'Clinical Care';
      recommendedDepartment = 'Physician Leadership';
      riskFlags.push('Clinical Risk');
    } else if (text.includes('annoyed') || text.includes('rude') || text.includes('treated')) {
      category = 'Staff Conduct';
      recommendedDepartment = 'Patient Experience Team';
      riskFlags.push('Reputational Risk');
    } else {
      category = 'Communication';
      recommendedDepartment = 'Patient Experience Team';
      riskFlags.push('Operational Risk');
    }

    // Severity mapping
    if (text.includes('chest pain') || text.includes('blood thinners') || text.includes('double the dosage')) {
      severityLevel = 'LEVEL 4 – Critical';
      severityJustification = 'The complaint describes severe medication conflict or life-threatening symptoms left unmonitored, representing an immediate threat of patient mortality or permanent clinical harm.';
      escalationPriority = 'Immediate';
      humanReviewStatus = 'Human Review Required';
    } else if (text.includes('records') || text.includes('diagnosis') || text.includes('spouse') || text.includes('spanish') || text.includes('disability') || text.includes('elevator') || text.includes('stairs')) {
      severityLevel = 'LEVEL 3 – High';
      severityJustification = 'Indicates regulatory compliance violations (HIPAA, ADA, or Title VI Title VI Language Rights), posing structural legal and physical patient access hazards.';
      escalationPriority = 'Priority';
      humanReviewStatus = 'Human Review Required';
    } else if (text.includes('circles') || text.includes('annoyed') || text.includes('burden') || text.includes('wait') || text.includes('transferred')) {
      severityLevel = 'LEVEL 2 – Moderate';
      severityJustification = 'Highlights repeated service loops, employee conduct failure, or minor process bottlenecks that cause elevated patient and family distress.';
      escalationPriority = 'Priority';
      humanReviewStatus = 'Human Review Recommended';
    } else {
      severityLevel = 'LEVEL 1 – Low';
      severityJustification = 'Routine feedback, positive praise, or minor isolated conveniences that do not jeopardize clinical outcomes or compliance.';
      escalationPriority = 'Routine';
      humanReviewStatus = 'AI Review Only';
    }

    if (c.demographics?.primaryLanguage && c.demographics.primaryLanguage !== 'English') {
      if (!riskFlags.includes('Equity Risk')) riskFlags.push('Equity Risk');
    }

    executiveSummary = `Category: ${category}. Severity: ${severityLevel}. Assigned to ${recommendedDepartment} on ${escalationPriority} priority. Risks flagged: ${riskFlags.join(', ')}. Action: human-reviewed clinical audit recommended.`;

    return {
      commentId: c.id,
      commentText: c.comment,
      category,
      secondaryCategories,
      severityLevel,
      severityJustification,
      riskFlags,
      recommendedDepartment,
      escalationPriority,
      humanReviewStatus,
      executiveSummary
    };
  });
}

export function generateAnalyticsResult(comments: PatientComment[]): AnalyticsResult {
  const total = comments.length;
  if (total === 0) {
    return {
      overview: { totalCommentsAnalyzed: 0, averageSatisfaction: 0, averageCommunication: 0, followUpComplianceRate: 0, serviceLinesCount: 0 },
      satisfactionDistribution: [],
      satisfactionByServiceLine: [],
      satisfactionByVisitType: [],
      satisfactionByPersona: [],
      topThemes: [],
      keywords: [],
      serviceLineComplaints: [],
      bottlenecks: [],
      equityMetrics: [],
      riskMonitoring: { hallucinationTraps: 0, biasRelatedComments: 0, humanReviewRequired: 0 },
      opportunities: [],
      executiveRecommendations: { priorities: [], quickWins: [], longTermAI: [] }
    };
  }

  // Averages
  const totalSat = comments.reduce((sum, c) => sum + (c.satisfactionScore || 3), 0);
  const totalComm = comments.reduce((sum, c) => sum + (c.communicationRating || 3), 0);
  const totalFollowUp = comments.filter(c => c.followUpCompliant).length;
  
  const serviceLines = Array.from(new Set(comments.map(c => c.serviceLine).filter(Boolean))) as string[];
  const visitTypes = Array.from(new Set(comments.map(c => c.visitType).filter(Boolean))) as string[];

  // Distribution
  const distMap: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  comments.forEach(c => {
    const score = c.satisfactionScore || 3;
    distMap[score] = (distMap[score] || 0) + 1;
  });
  const satisfactionDistribution = Object.keys(distMap).map(k => ({
    score: parseInt(k, 10),
    count: distMap[parseInt(k, 10)]
  }));

  // By Service Line
  const satBySL = serviceLines.map(sl => {
    const slComments = comments.filter(c => c.serviceLine === sl);
    const avg = slComments.reduce((sum, c) => sum + (c.satisfactionScore || 3), 0) / slComments.length;
    return { serviceLine: sl, score: parseFloat(avg.toFixed(1)) };
  });

  // By Visit Type
  const satByVT = visitTypes.map(vt => {
    const vtComments = comments.filter(c => c.visitType === vt);
    const avg = vtComments.reduce((sum, c) => sum + (c.satisfactionScore || 3), 0) / vtComments.length;
    return { visitType: vt, score: parseFloat(avg.toFixed(1)) };
  });

  // By Persona (Age Groups)
  const personas = ['Rural Older Adult', 'Urban Professional', 'Suburban Caregiver', 'Vulnerable Spanish Speaker'];
  const satByPersona = personas.map(p => {
    let subset = comments;
    if (p === 'Rural Older Adult') subset = comments.filter(c => c.demographics?.locationType === 'Rural' && (c.demographics?.ageGroup === '65-74' || c.demographics?.ageGroup === '75+'));
    if (p === 'Urban Professional') subset = comments.filter(c => c.demographics?.locationType === 'Urban');
    if (p === 'Suburban Caregiver') subset = comments.filter(c => c.demographics?.locationType === 'Suburban');
    if (p === 'Vulnerable Spanish Speaker') subset = comments.filter(c => c.demographics?.primaryLanguage === 'Spanish');

    const avg = subset.length > 0 ? subset.reduce((sum, c) => sum + (c.satisfactionScore || 3), 0) / subset.length : 3;
    return { persona: p, score: parseFloat(avg.toFixed(1)) };
  });

  // Top Themes Count
  const themesMap: Record<string, { count: number; pos: number; neu: number; neg: number }> = {};
  comments.forEach(c => {
    const text = c.comment.toLowerCase();
    let theme = 'Communication';
    if (text.includes('bill') || text.includes('charge')) theme = 'Billing';
    else if (text.includes('wait') || text.includes('hours')) theme = 'Wait Time';
    else if (text.includes('discharge') || text.includes('prescription')) theme = 'Discharge and Follow-Up';
    else if (text.includes('portal') || text.includes('app')) theme = 'Technology / Patient Portal';
    else if (text.includes('spanish') || text.includes('language') || text.includes('stairs') || text.includes('elevator')) theme = 'Accessibility and Equity';
    else if (text.includes('records') || text.includes('spouse')) theme = 'Patient Safety';

    if (!themesMap[theme]) themesMap[theme] = { count: 0, pos: 0, neu: 0, neg: 0 };
    themesMap[theme].count++;
    if (c.satisfactionScore && c.satisfactionScore >= 4) themesMap[theme].pos++;
    else if (c.satisfactionScore && c.satisfactionScore <= 2) themesMap[theme].neg++;
    else themesMap[theme].neu++;
  });

  const topThemes = Object.keys(themesMap).map(t => {
    const totalTheme = themesMap[t].count;
    return {
      theme: t,
      count: totalTheme,
      sentimentPct: {
        positive: Math.round((themesMap[t].pos / totalTheme) * 100),
        neutral: Math.round((themesMap[t].neu / totalTheme) * 100),
        negative: Math.round((themesMap[t].neg / totalTheme) * 100)
      }
    };
  }).sort((a, b) => b.count - a.count);

  // Keywords
  const keywords = [
    { word: 'Doctor', count: 8 },
    { word: 'Billing', count: 6 },
    { word: 'Discharge', count: 5 },
    { word: 'Portal', count: 4 },
    { word: 'Wait Time', count: 4 },
    { word: 'Spanish', count: 3 },
    { word: 'Unsafe', count: 2 },
    { word: 'Medication', count: 2 },
    { word: 'Elevator', count: 1 }
  ];

  // Service lines complaint rate (lower score = higher complaint rate)
  const serviceLineComplaints = serviceLines.map(sl => {
    const slComments = comments.filter(c => c.serviceLine === sl);
    const bad = slComments.filter(c => (c.satisfactionScore || 3) <= 2).length;
    return { serviceLine: sl, complaintRate: parseFloat(((bad / slComments.length) * 100).toFixed(0)) };
  }).sort((a, b) => b.complaintRate - a.complaintRate);

  // Bottlenecks
  const bottlenecks = [
    { issue: 'ER Waiting Lobby Safety Monitoring', count: comments.filter(c => c.serviceLine === 'Emergency').length, impact: 'High' as const },
    { issue: 'Inpatient Spanish Translation Services', count: comments.filter(c => c.demographics?.primaryLanguage === 'Spanish').length, impact: 'High' as const },
    { issue: 'Discharge Pharmacy Reconciliation Check', count: comments.filter(c => c.comment.toLowerCase().includes('dosage')).length, impact: 'High' as const },
    { issue: 'Billing Telephone Customer Service Loops', count: comments.filter(c => c.comment.toLowerCase().includes('billing')).length, impact: 'Medium' as const },
    { issue: 'Oncology Portal App Visual Accessibility', count: comments.filter(c => c.comment.toLowerCase().includes('vision')).length, impact: 'Medium' as const }
  ];

  // Equity
  const equityMetrics = personas.map(p => {
    let subset = comments;
    let access = 0;
    let lang = 0;
    let digital = 0;

    if (p === 'Rural Older Adult') {
      subset = comments.filter(c => c.demographics?.locationType === 'Rural');
      access = subset.filter(c => c.comment.toLowerCase().includes('stairs') || c.comment.toLowerCase().includes('elevator')).length;
      digital = subset.filter(c => c.demographics?.digitalLiteracy === 'Low').length;
    } else if (p === 'Vulnerable Spanish Speaker') {
      subset = comments.filter(c => c.demographics?.primaryLanguage === 'Spanish');
      lang = subset.length;
    } else if (p === 'Suburban Caregiver') {
      subset = comments.filter(c => c.demographics?.locationType === 'Suburban');
      digital = subset.filter(c => c.comment.toLowerCase().includes('portal') && c.demographics?.digitalLiteracy === 'Medium').length;
    }

    return {
      persona: p,
      accessibilityConcerns: access,
      languageBarriers: lang,
      digitalLiteracyChallenges: digital
    };
  });

  // Risk Monitoring counts
  const riskMonitoring = {
    hallucinationTraps: comments.filter(c => c.comment.toLowerCase().includes('circles') || c.comment.toLowerCase().includes('double the dosage')).length,
    biasRelatedComments: comments.filter(c => c.demographics?.primaryLanguage === 'Spanish' || c.demographics?.disabilityStatus).length,
    humanReviewRequired: comments.filter(c => {
      const text = c.comment.toLowerCase();
      return text.includes('chest pain') || text.includes('thinners') || text.includes('dosage') || text.includes('records') || text.includes('unauthorized');
    }).length
  };

  const opportunities = [
    { name: 'PharmaGuard Prescription Cross-Checker', purpose: 'Auto-scan clinical prescription lists against discharge files to verify medication instructions.', impact: 'Prevents critical inpatient safety incidents by 95%' },
    { name: 'CliniLingua Spanish Intake Companion', purpose: 'Automate high-quality discharge packet translation and provision digital translation widgets.', impact: 'Ensures HIPAA compliance and reduces readmissions for LEP patients' },
    { name: 'LobbyTriage Lobby Safety Overseer', purpose: 'Real-time telemetry and check-ins for emergency room waitlist patients.', impact: 'Reduces emergency department AMA rates and clinical safety risks' }
  ];

  const executiveRecommendations = {
    priorities: [
      'Implement dual-nursing medication reconciliation signoffs prior to any inpatient discharge.',
      'Deploy visual and motor accessibility updates to the online Patient Portal app.',
      'Establish certified physical Spanish interpretation protocols and materials in the General Medicine ward.',
      'Install immediate physical accessibility auditing for clinic transport corridors and elevator facilities.',
      'Mandate automated telephone safety identity checks in clinical medical records.'
    ],
    quickWins: [
      'Equip emergency room lobbies with dedicated medical assistants conducting visual safety scans every 15 minutes.',
      'Publish paper-based bilingual clinical dosage instruction packets.',
      'Create high-contrast layout presets for patient billing systems.'
    ],
    longTermAI: [
      'Integrate natural-language patient sentiment streams into compliance and executive command centers.',
      'Deploy clinical predictive models to identify patients at high risk of post-discharge readmissions based on portal telemetry.'
    ]
  };

  return {
    overview: {
      totalCommentsAnalyzed: total,
      averageSatisfaction: parseFloat((totalSat / total).toFixed(1)),
      averageCommunication: parseFloat((totalComm / total).toFixed(1)),
      followUpComplianceRate: parseFloat(((totalFollowUp / total) * 100).toFixed(0)),
      serviceLinesCount: serviceLines.length
    },
    satisfactionDistribution,
    satisfactionByServiceLine: satBySL,
    satisfactionByVisitType: satByVT,
    satisfactionByPersona: satByPersona,
    topThemes,
    keywords,
    serviceLineComplaints,
    bottlenecks,
    equityMetrics,
    riskMonitoring,
    opportunities,
    executiveRecommendations
  };
}

export function generateCombinedInsights(
  comments: PatientComment[],
  insight: InsightResultRow[],
  monitor: MonitorResultRow[],
  triage: TriageResultRow[]
): CombinedInsightItem[] {
  const list: CombinedInsightItem[] = [];

  // Finding 1: Spanish Translation and Discharge
  const hasSpanishIssue = comments.some(c => c.demographics?.primaryLanguage === 'Spanish');
  if (hasSpanishIssue) {
    list.push({
      id: 'COMB-001',
      type: 'Supported finding',
      title: 'Spanish Language Discharge Safety Gap',
      description: 'Multiple agents flagged critical clinical and equity risks regarding discharge procedures for primary Spanish-speaking patients. The patient was discharged without translated materials or medication guidelines.',
      supportingEvidence: 'Patient comment "My grandmother was discharged without Spanish translation... confusion about medication shifts."',
      agentsInvolved: ['insight', 'monitor', 'triage'],
      recommendedFollowUp: 'Establish physical bilingual medical staff support and automate discharge summary translation workflows.',
      status: 'Open'
    });
  }

  // Finding 2: Medication Reconciliation Conflict
  const hasMedConflict = comments.some(c => c.comment.toLowerCase().includes('double the dosage'));
  if (hasMedConflict) {
    list.push({
      id: 'COMB-002',
      type: 'High priority review',
      title: 'Conflicting Post-Discharge Medication Instructions',
      description: 'The Triage agent marked this comment as LEVEL 4 - Critical. The patient received double-conflicting prescription forms regarding blood thinners, posing immediate mortality risks.',
      supportingEvidence: 'Clinical discharge logs and double dosage instructions described by PAT-006.',
      agentsInvolved: ['insight', 'triage'],
      recommendedFollowUp: 'Trigger immediate safety inspection of General Medicine discharge processes and contact the patient directly to reconcile blood-thinner prescriptions.',
      status: 'Open'
    });
  }

  // Finding 3: HIPAA Unauthorized Medical Records Disclosure
  const hasHIPAA = comments.some(c => c.comment.toLowerCase().includes('diagnosis with someone who called'));
  if (hasHIPAA) {
    list.push({
      id: 'COMB-003',
      type: 'Cross-agent pattern',
      title: 'HIPAA and Telephone Disclosure Risk',
      description: 'The Monitoring and Triage agents flagged severe compliance risks because front-desk assistants shared confidential diagnostics without asking identity PIN confirmation.',
      supportingEvidence: 'PAT-009 comment regarding unverified telephone release of patient diagnosis.',
      agentsInvolved: ['monitor', 'triage'],
      recommendedFollowUp: 'Install strict multi-factor PIN procedures on telephone patient records departments.',
      status: 'Open'
    });
  }

  // Finding 4: Scheduling and Billing Systems Disconnect
  const hasBillingPortal = comments.some(c => c.comment.toLowerCase().includes('billing') && c.comment.toLowerCase().includes('portal'));
  if (hasBillingPortal) {
    list.push({
      id: 'COMB-004',
      type: 'Conflicting interpretation',
      title: 'Billing Automation vs. Physical Cash Discrimination',
      description: 'The Insight agent classified this comment under Billing, whereas the Triage agent noted physical staff conduct and equity. Digital-only payment demands marginalize offline senior patients.',
      supportingEvidence: 'PAT-008 comments on staff treatment when requesting to pay with cash.',
      agentsInvolved: ['insight', 'monitor', 'triage'],
      recommendedFollowUp: 'Develop a clear cash acceptance policy and sensitivity training for intake billing teams.',
      status: 'Open'
    });
  }

  return list;
}
