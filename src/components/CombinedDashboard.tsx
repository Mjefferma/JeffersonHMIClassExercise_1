/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CombinedInsightItem, PatientComment } from '../types';
import { AGENT_INFO } from './VirtualOffice';
import { Sparkles, ShieldAlert, CheckCircle2, UserCheck, AlertTriangle, ArrowUpRight, HelpCircle, FileText, Check, ChevronRight } from 'lucide-react';

interface CombinedDashboardProps {
  comments: PatientComment[];
  combinedInsights: CombinedInsightItem[];
  onNavigateToScreen: (screen: string) => void;
  onUpdateInsightStatus: (id: string, status: 'Open' | 'Addressed') => void;
}

export const CombinedDashboard: React.FC<CombinedDashboardProps> = ({
  comments,
  combinedInsights,
  onNavigateToScreen,
  onUpdateInsightStatus
}) => {
  // Local state for interactive human review queue
  const [reviewDecision, setReviewDecision] = useState<Record<string, { approved: boolean; text: string; date: string }>>({});
  const [expandedInsight, setExpandedInsight] = useState<string | null>(null);

  const handleSignoff = (id: string, approved: boolean, note: string) => {
    setReviewDecision(prev => ({
      ...prev,
      [id]: {
        approved,
        text: note || 'Human verified compliance',
        date: new Date().toLocaleDateString()
      }
    }));
  };

  const getInsightTypeBadge = (type: string) => {
    if (type === 'Supported finding') return 'bg-blue-100 text-blue-800 border border-blue-200';
    if (type === 'High priority review') return 'bg-red-100 text-red-800 border border-red-300 animate-pulse';
    if (type === 'Conflicting interpretation') return 'bg-amber-100 text-amber-800 border border-amber-300';
    return 'bg-purple-100 text-purple-800 border border-purple-200';
  };

  return (
    <div className="space-y-lg" id="combined-executive-screen">
      {/* Title */}
      <section className="space-y-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-headline-lg text-3xl text-on-surface font-bold tracking-tight">
            Combined Executive Synthesis
          </h2>
          <p className="font-body-lg text-on-surface-variant max-w-3xl">
            Consolidated cross-agent patterns, conflicting interpretations, and critical human-review queues.
          </p>
        </div>
        <button
          onClick={() => onNavigateToScreen('results')}
          className="border border-outline-variant text-on-surface hover:bg-surface-container-low px-5 py-2 rounded-full font-label-md text-xs transition-colors flex items-center gap-1 shrink-0"
        >
          Back to Agent Tabs <ChevronRight className="w-4 h-4" />
        </button>
      </section>

      {/* Mandatory Responsible Use Warning Banner */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl flex items-start gap-3">
        <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-amber-800 text-sm font-headline-md">Mandatory Human Review Disclaimer</h4>
          <p className="text-xs text-amber-800/90 leading-relaxed">
            These specialized AI agents support clinical experience analysis, compliance triage, and decision-making but <strong>do not independently make clinical diagnoses, treatment decisions, pharmaceutical dosage adjustments, employment actions, or final regulatory compliance determinations.</strong> All observations and recommendations are AI-generated and MUST undergo authorized professional, clinical, or managerial human review before implementation.
          </p>
        </div>
      </div>

      {/* Cross-Agent Joint Findings Section */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-on-surface text-base flex items-center gap-1.5">
            <Sparkles className="w-5 h-5 text-primary" /> Multi-Agent Joint Analysis &amp; Consensus
          </h3>
          <span className="text-outline text-xs font-semibold">Consolidated from 4 LLM agents</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {combinedInsights.map((insight) => {
            const isExpanded = expandedInsight === insight.id;
            const signoff = reviewDecision[insight.id];

            return (
              <div
                key={insight.id}
                id={`insight-block-${insight.id}`}
                className={`glass-card rounded-2xl p-5 border transition-all duration-300 ${
                  signoff?.approved ? 'border-emerald-500 bg-emerald-50/10' : 'border-outline-variant/50 hover:shadow-md'
                }`}
              >
                {/* Header row */}
                <div className="flex flex-wrap justify-between items-start gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${getInsightTypeBadge(insight.type)}`}>
                        {insight.type}
                      </span>
                      <span className="text-[10px] text-outline font-mono">Consensus: {insight.agentsInvolved.length} Agents</span>
                    </div>
                    <h4 className="font-bold text-on-surface text-sm md:text-base mt-1">{insight.title}</h4>
                  </div>

                  {/* Badges of involved agents */}
                  <div className="flex -space-x-1.5">
                    {insight.agentsInvolved.map((agentId) => {
                      const agent = AGENT_INFO[agentId];
                      return (
                        <img
                          key={agentId}
                          src={agent.avatar}
                          alt={agent.name}
                          title={agent.name}
                          className="w-7 h-7 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Short narrative description */}
                <p className="text-xs text-on-surface-variant leading-relaxed mt-2.5">
                  {insight.description}
                </p>

                {/* Expandable Evidence / Recommendations section */}
                <div className="pt-3 border-t border-outline-variant/20 mt-3.5 space-y-3.5 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="font-bold text-on-surface block mb-1">Supporting Clinical Evidence</span>
                      <div className="p-2.5 bg-surface-container-low rounded-lg italic text-[11px] text-on-surface-variant leading-relaxed">
                        "{insight.supportingEvidence}"
                      </div>
                    </div>
                    <div>
                      <span className="font-bold text-primary block mb-1">Recommended Joint Action</span>
                      <p className="text-on-surface-variant text-[11px] leading-relaxed">
                        {insight.recommendedFollowUp}
                      </p>
                    </div>
                  </div>

                  {/* Interactive human signoff checkpoint */}
                  <div className="p-4 bg-surface-container rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <span className="text-outline uppercase font-bold text-[9px] tracking-wider block">Clinical Human Review Checkpoint</span>
                      <p className="text-[11px] text-on-surface-variant">Verify this multi-agent consensus finding and sign off on follow-up tasks.</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      {signoff?.approved ? (
                        <div className="bg-emerald-100 text-emerald-800 border border-emerald-300 p-2 rounded-xl text-xs flex items-center gap-1.5 font-semibold w-full sm:w-auto justify-center">
                          <Check className="w-4 h-4 text-emerald-600" /> Human Approved on {signoff.date}
                        </div>
                      ) : (
                        <div className="flex gap-2 w-full sm:w-auto">
                          <input
                            type="text"
                            placeholder="Enter human overriding decision note..."
                            id={`signoff-note-${insight.id}`}
                            className="bg-white border border-outline-variant rounded-lg p-2 text-xs w-full sm:w-48"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                const val = (e.currentTarget as HTMLInputElement).value;
                                handleSignoff(insight.id, true, val);
                              }
                            }}
                          />
                          <button
                            onClick={() => {
                              const inputEl = document.getElementById(`signoff-note-${insight.id}`) as HTMLInputElement;
                              handleSignoff(insight.id, true, inputEl?.value || 'Decision approved');
                            }}
                            className="bg-secondary text-on-secondary hover:opacity-90 px-4 py-2 rounded-lg font-bold text-xs transition-colors shrink-0"
                          >
                            Signoff
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* Human Review Queue - Side-by-Side overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
        
        {/* Verification Checkbox checklists */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-5 border border-outline-variant/40 space-y-4">
          <h3 className="font-bold text-on-surface text-base flex items-center gap-1.5">
            <UserCheck className="w-5 h-5 text-primary" /> Administrative Human Action Queue
          </h3>
          <p className="text-xs text-on-surface-variant">
            Mark clinical checklists as signed-off or input human overrides based on organizational policies.
          </p>

          <div className="space-y-3 pt-1">
            <div className="p-3.5 bg-surface-container-low rounded-xl border border-outline-variant/20 flex items-start gap-3">
              <input
                type="checkbox"
                id="review-checkbox-1"
                className="w-4.5 h-4.5 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer mt-0.5"
              />
              <div className="space-y-0.5">
                <label className="font-bold text-on-surface cursor-pointer text-xs" htmlFor="review-checkbox-1">
                  Re-evaluate Inpatient Medication Discharge Guidelines (General Medicine)
                </label>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Required due to high risk pharmacy double dosage flags detected on PAT-006.
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-surface-container-low rounded-xl border border-outline-variant/20 flex items-start gap-3">
              <input
                type="checkbox"
                id="review-checkbox-2"
                className="w-4.5 h-4.5 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer mt-0.5"
              />
              <div className="space-y-0.5">
                <label className="font-bold text-on-surface cursor-pointer text-xs" htmlFor="review-checkbox-2">
                  Verify Spanish translation packet provisions for discharged patients
                </label>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Jointly flagged by Insight and Monitoring agents as a Title VI language compliance risk.
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-surface-container-low rounded-xl border border-outline-variant/20 flex items-start gap-3">
              <input
                type="checkbox"
                id="review-checkbox-3"
                className="w-4.5 h-4.5 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer mt-0.5"
              />
              <div className="space-y-0.5">
                <label className="font-bold text-on-surface cursor-pointer text-xs" htmlFor="review-checkbox-3">
                  Audit Online Patient Portal app visually for screen readers
                </label>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Submit ticket to technical IT leads to resolve WCAG 2.1 screen compliance issues.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Responsible use framework sidebar */}
        <div className="p-5 bg-surface-container rounded-2xl border border-outline-variant/40 space-y-4">
          <h4 className="font-bold text-on-surface text-xs flex items-center gap-1.5 border-b border-outline-variant/30 pb-1.5">
            <FileText className="w-4 h-4 text-primary" /> AI Supervision Protocol
          </h4>

          <div className="space-y-3.5 text-[11px] leading-relaxed text-on-surface-variant">
            <div className="space-y-1">
              <strong className="text-on-surface block">AI-Generated Observations</strong>
              <p>Latent thematic clustering and sentiment analysis of raw commentary datasets.</p>
            </div>
            
            <div className="space-y-1">
              <strong className="text-on-surface block">AI-Generated Recommendations</strong>
              <p>Managerial suggest list appropriate for immediate action within 3 months.</p>
            </div>

            <div className="space-y-1">
              <strong className="text-primary block">Clinical Human Overseer Duties</strong>
              <p>Direct patient outreach to verify health states, medication changes, and legal complaints.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
