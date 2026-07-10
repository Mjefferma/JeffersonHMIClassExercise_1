/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AgentId, InsightResultRow, MonitorResultRow, TriageResultRow, AnalyticsResult, PatientComment } from '../types';
import { AGENT_INFO } from './VirtualOffice';
import { Search, Filter, Download, Sparkles, AlertTriangle, ShieldCheck, HelpCircle, Check, Info, ArrowUpRight, CheckSquare, RefreshCw, Layers } from 'lucide-react';

interface ResultsDashboardProps {
  comments: PatientComment[];
  insightResults: InsightResultRow[];
  monitorResults: MonitorResultRow[];
  triageResults: TriageResultRow[];
  analyticsResults: AnalyticsResult | null;
  selectedAgents: Record<AgentId, boolean>;
  onNavigateToScreen: (screen: string) => void;
  onUpdateTriageResult: (commentId: string, approved: boolean, decisionText: string) => void;
  activeTab: AgentId;
  onActiveTabChange: (id: AgentId) => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  comments,
  insightResults,
  monitorResults,
  triageResults,
  analyticsResults,
  selectedAgents,
  onNavigateToScreen,
  onUpdateTriageResult,
  activeTab,
  onActiveTabChange
}) => {
  const activeAgents = (Object.keys(selectedAgents) as AgentId[]).filter(id => selectedAgents[id]);
  
  // Search and Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTheme, setFilterTheme] = useState('All');
  const [filterSentiment, setFilterSentiment] = useState('All');

  // Trigger download of findings
  const triggerExportJSON = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      datasetSize: comments.length,
      insights: insightResults,
      monitoring: monitorResults,
      triage: triageResults,
      analytics: analyticsResults
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'medisync_clinical_agents_findings.json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Helper theme classes for badges
  const getSentimentBadge = (sentiment: string) => {
    if (sentiment === 'Positive') return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
    if (sentiment === 'Negative') return 'bg-rose-100 text-rose-800 border border-rose-200';
    if (sentiment === 'Mixed') return 'bg-amber-100 text-amber-800 border border-amber-200';
    return 'bg-gray-100 text-gray-800 border border-gray-200';
  };

  const getSeverityBadge = (level: string) => {
    if (level.includes('Critical')) return 'bg-red-600 text-white font-bold';
    if (level.includes('High')) return 'bg-amber-500 text-white font-semibold';
    if (level.includes('Moderate')) return 'bg-blue-500 text-white font-medium';
    return 'bg-gray-100 text-gray-700 border border-gray-300';
  };

  const getPriorityBadge = (priority: string) => {
    if (priority === 'Immediate') return 'bg-red-100 text-red-800 border border-red-300 animate-pulse';
    if (priority === 'Priority') return 'bg-amber-100 text-amber-800 border border-amber-300';
    return 'bg-blue-100 text-blue-800 border border-blue-200';
  };

  // Filter lists based on inputs
  const filteredInsight = insightResults.filter(row => {
    const textMatch = row.commentText.toLowerCase().includes(searchQuery.toLowerCase());
    const themeMatch = filterTheme === 'All' || row.theme === filterTheme;
    const sentMatch = filterSentiment === 'All' || row.sentiment === filterSentiment;
    return textMatch && themeMatch && sentMatch;
  });

  const filteredMonitor = monitorResults.filter(row => {
    const textMatch = row.commentText.toLowerCase().includes(searchQuery.toLowerCase());
    const themeMatch = filterTheme === 'All' || row.theme === filterTheme;
    const sentMatch = filterSentiment === 'All' || row.sentiment === filterSentiment;
    return textMatch && themeMatch && sentMatch;
  });

  const filteredTriage = triageResults.filter(row => {
    const textMatch = row.commentText.toLowerCase().includes(searchQuery.toLowerCase());
    const themeMatch = filterTheme === 'All' || row.category === filterTheme;
    const sentMatch = filterSentiment === 'All'; // triage doesn't have explicit sentiment field
    return textMatch && themeMatch && sentMatch;
  });

  return (
    <div className="space-y-lg" id="results-dashboard-screen">
      {/* Title */}
      <section className="space-y-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-headline-lg text-3xl text-on-surface font-bold tracking-tight">
            Specialized Agent Dashboard
          </h2>
          <p className="font-body-lg text-on-surface-variant max-w-3xl">
            Review detailed findings produced by each LLM container node, with professional clinical filtering and export controls.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={triggerExportJSON}
            className="border border-outline-variant text-on-surface hover:bg-surface-container-low px-4 py-2.5 rounded-full font-label-md text-xs transition-colors flex items-center gap-1 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" /> Export All Findings (JSON)
          </button>
          <button
            onClick={() => onNavigateToScreen('combined')}
            id="view-executive-synthesis-btn"
            className="bg-primary text-on-primary hover:opacity-90 px-5 py-2.5 rounded-full font-label-md text-xs transition-colors flex items-center gap-1 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5" /> Combined Executive Synthesis
          </button>
        </div>
      </section>

      {/* Tab Selectors */}
      <div className="border-b border-outline-variant/30 flex overflow-x-auto gap-4 scrollbar-none">
        {(Object.keys(AGENT_INFO) as AgentId[]).map((id) => {
          const info = AGENT_INFO[id];
          const isSelected = selectedAgents[id];
          const isActive = activeTab === id;

          return (
            <button
              key={id}
              disabled={!isSelected}
              onClick={() => onActiveTabChange(id)}
              id={`result-tab-btn-${id}`}
              className={`pb-3 pt-1 px-1 font-headline-md text-sm font-bold border-b-2 transition-all whitespace-nowrap flex items-center gap-2 relative ${
                isActive
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              } ${!isSelected ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <img
                src={info.avatar}
                alt=""
                className="w-6 h-6 rounded-full object-cover border border-outline-variant/20"
              />
              {info.name.split(' ')[1]} Office
              {isActive && (
                <span className="absolute -bottom-[2px] left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Global Filters bar (only for tabular results) */}
      {activeTab !== 'analytics' && (
        <div className="glass-card rounded-xl p-4 border border-outline-variant/30 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-outline" />
            <input
              type="text"
              placeholder="Search comments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-outline-variant rounded-lg bg-white"
            />
          </div>
          <div>
            <select
              value={filterTheme}
              onChange={(e) => setFilterTheme(e.target.value)}
              className="w-full py-2 px-3 border border-outline-variant rounded-lg bg-white"
            >
              <option value="All">All Primary Themes</option>
              <option value="Communication">Communication</option>
              <option value="Wait Time">Wait Time</option>
              <option value="Billing">Billing</option>
              <option value="Clinical Care">Clinical Care</option>
              <option value="Discharge / Follow-Up">Discharge / Follow-Up</option>
              <option value="Accessibility / Equity">Accessibility / Equity</option>
            </select>
          </div>
          <div>
            <select
              value={filterSentiment}
              onChange={(e) => setFilterSentiment(e.target.value)}
              className="w-full py-2 px-3 border border-outline-variant rounded-lg bg-white"
            >
              <option value="All">All Sentiments</option>
              <option value="Positive">Positive</option>
              <option value="Negative">Negative</option>
              <option value="Mixed">Mixed</option>
              <option value="Neutral">Neutral</option>
            </select>
          </div>
        </div>
      )}

      {/* Active Tab Panels */}
      <div className="space-y-6">
        
        {/* Agent 1 Panel */}
        {activeTab === 'insight' && (
          <section className="glass-card rounded-2xl overflow-hidden border border-outline-variant/40 space-y-4 p-5">
            <div className="flex justify-between items-center pb-3 border-b border-outline-variant/30">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-secondary/10 text-secondary font-bold font-mono rounded text-[10px]">
                  AGENT_001_NLP
                </span>
                <h3 className="font-bold text-on-surface text-base">
                  Theme &amp; Sentiment Narrative Analysis Table
                </h3>
              </div>
              <span className="text-outline text-xs">Last compiled: {new Date().toLocaleDateString()}</span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-outline-variant/30">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-surface-container border-b border-outline-variant/40 text-on-surface">
                    <th className="p-3 font-bold uppercase tracking-wider">Comment ID</th>
                    <th className="p-3 font-bold uppercase tracking-wider w-1/4">Raw Comment</th>
                    <th className="p-3 font-bold uppercase tracking-wider">Theme &amp; Sentiment</th>
                    <th className="p-3 font-bold uppercase tracking-wider">Reasoning / Operational Issue</th>
                    <th className="p-3 font-bold uppercase tracking-wider">Risk or Bias concern</th>
                    <th className="p-3 font-bold uppercase tracking-wider">Managerial Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {filteredInsight.map((row, idx) => (
                    <tr key={idx} className="hover:bg-surface-container-lowest transition-colors">
                      <td className="p-3 font-mono font-bold text-on-surface">{row.commentId}</td>
                      <td className="p-3 text-on-surface-variant leading-relaxed text-[11px]">{row.commentText}</td>
                      <td className="p-3 space-y-1.5">
                        <span className="px-2 py-0.5 bg-blue-50 text-primary border border-blue-100 rounded text-[10px] font-bold block w-max">
                          {row.theme}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold block w-max ${getSentimentBadge(row.sentiment)}`}>
                          {row.sentiment}
                        </span>
                      </td>
                      <td className="p-3 space-y-1 text-[11px] text-on-surface-variant">
                        <p><strong className="text-on-surface">Reason:</strong> {row.reasoning}</p>
                        <p className="mt-1"><strong className="text-on-surface">Issue:</strong> {row.operationalIssue}</p>
                      </td>
                      <td className="p-3">
                        {row.riskOrBiasConcern !== 'None identified.' ? (
                          <span className="text-red-700 bg-red-50 p-2 rounded border border-red-100 block text-[11px] leading-relaxed">
                            <AlertTriangle className="w-3.5 h-3.5 text-red-600 inline mr-1 -mt-0.5 shrink-0" />
                            {row.riskOrBiasConcern}
                          </span>
                        ) : (
                          <span className="text-outline text-[11px]">No risks flagged</span>
                        )}
                      </td>
                      <td className="p-3 text-[11px] font-semibold text-primary">
                        {row.recommendedAction}
                      </td>
                    </tr>
                  ))}
                  {filteredInsight.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-outline font-medium italic">
                        No patient rows match the selected filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Agent 2 Panel */}
        {activeTab === 'monitor' && (
          <section className="space-y-6">
            {filteredMonitor.map((row, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-5 border border-outline-variant/40 space-y-4"
              >
                {/* Header row */}
                <div className="flex flex-wrap justify-between items-center gap-3 pb-3 border-b border-outline-variant/20 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-on-surface bg-surface-container px-2 py-1 rounded">
                      {row.commentId}
                    </span>
                    <span className="px-2.5 py-0.5 bg-secondary/15 text-secondary rounded font-bold">
                      {row.theme}
                    </span>
                    {row.secondaryThemes.map((sec, sIdx) => (
                      <span key={sIdx} className="px-2.5 py-0.5 bg-gray-100 text-gray-600 rounded">
                        {sec}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getSentimentBadge(row.sentiment)}`}>
                      {row.sentiment}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      row.riskLevel === 'High Risk' ? 'bg-red-600 text-white' :
                      row.riskLevel === 'Moderate Risk' ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {row.riskLevel}
                    </span>
                  </div>
                </div>

                {/* Comment row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                  <div className="md:col-span-2 space-y-3">
                    <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/20 italic text-on-surface-variant leading-relaxed">
                      "{row.commentText}"
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="font-bold text-on-surface block">Classification Explanation</span>
                        <p className="text-on-surface-variant text-[11px] leading-relaxed">{row.reasoning}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="font-bold text-on-surface block">Operational process bottleneck</span>
                        <p className="text-on-surface-variant text-[11px] leading-relaxed">{row.operationalIssue}</p>
                      </div>
                    </div>
                  </div>

                  {/* Operational Summary Checklist */}
                  <div className="p-4 bg-surface-container rounded-2xl space-y-3">
                    <h4 className="font-bold text-on-surface text-xs flex items-center gap-1.5 border-b border-outline-variant/30 pb-1.5">
                      <ShieldCheck className="w-4 h-4 text-primary" /> Monitoring Checklists
                    </h4>
                    
                    <div className="space-y-2.5 text-[11px]">
                      <div>
                        <span className="text-outline uppercase font-bold text-[9px] tracking-wider block">Equity &amp; Accessibility Audit</span>
                        <p className="text-on-surface-variant font-medium mt-0.5">{row.equityOrAccessibilityConcern}</p>
                      </div>

                      <div>
                        <span className="text-outline uppercase font-bold text-[9px] tracking-wider block">Clinical manager action</span>
                        <p className="text-primary font-semibold mt-0.5">{row.managerialRecommendation}</p>
                      </div>

                      <div className="pt-2 border-t border-outline-variant/30 space-y-1">
                        <span className="text-outline uppercase font-bold text-[9px] tracking-wider block">Executive Summary Report</span>
                        <div className="flex justify-between items-center">
                          <span className="text-on-surface-variant">Primary issue:</span>
                          <span className="font-semibold text-on-surface truncate max-w-[120px]" title={row.executiveSummary.primaryIssue}>
                            {row.executiveSummary.primaryIssue}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-on-surface-variant">Severity Index:</span>
                          <span className="font-semibold text-red-600">{row.executiveSummary.severity}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filteredMonitor.length === 0 && (
              <div className="p-8 text-center text-outline font-medium italic glass-card rounded-2xl">
                No active records match selected filters.
              </div>
            )}
          </section>
        )}

        {/* Agent 3 Panel */}
        {activeTab === 'triage' && (
          <section className="space-y-6">
            {filteredTriage.map((row, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-5 border border-outline-variant/40 space-y-4"
              >
                {/* Header info */}
                <div className="flex flex-wrap justify-between items-center gap-3 pb-3 border-b border-outline-variant/20 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-on-surface bg-surface-container px-2 py-1 rounded">
                      {row.commentId}
                    </span>
                    <span className="px-2.5 py-0.5 bg-primary/10 text-primary rounded font-bold">
                      {row.category}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${getSeverityBadge(row.severityLevel)}`}>
                      {row.severityLevel}
                    </span>
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${getPriorityBadge(row.escalationPriority)}`}>
                      {row.escalationPriority} PRIORITY
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                  <div className="md:col-span-2 space-y-4">
                    <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/20 italic text-on-surface-variant leading-relaxed">
                      "{row.commentText}"
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="font-bold text-on-surface block">Severity Justification</span>
                        <p className="text-on-surface-variant text-[11px] leading-relaxed">{row.severityJustification}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="font-bold text-on-surface block">Compliance &amp; Risk Flags</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {row.riskFlags.map((rf, rIdx) => (
                            <span key={rIdx} className="px-2 py-0.5 bg-red-50 text-red-800 border border-red-100 rounded text-[10px] font-semibold">
                              {rf}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Routing and Human Signoff */}
                  <div className="p-4 bg-surface-container rounded-2xl space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h4 className="font-bold text-on-surface text-xs flex items-center gap-1.5 border-b border-outline-variant/30 pb-1.5">
                        <Layers className="w-4 h-4 text-primary" /> Routing &amp; Signoff
                      </h4>

                      <div className="space-y-2 text-[11px]">
                        <div>
                          <span className="text-outline uppercase font-bold text-[9px] tracking-wider block">ROUTE COMPLAINT TO</span>
                          <span className="font-bold text-on-surface text-xs mt-0.5 block">{row.recommendedDepartment}</span>
                        </div>

                        <div>
                          <span className="text-outline uppercase font-bold text-[9px] tracking-wider block">Human Review Status</span>
                          <span className={`font-semibold mt-0.5 block ${
                            row.humanReviewStatus === 'Human Review Required' ? 'text-red-600 font-bold' : 'text-on-surface-variant'
                          }`}>{row.humanReviewStatus}</span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive review check */}
                    <div className="pt-3 border-t border-outline-variant/30 space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={row.approvedByHuman || false}
                          id={`triage-approve-checkbox-${row.commentId}`}
                          onChange={(e) => onUpdateTriageResult(row.commentId, e.target.checked, row.humanDecisionText || 'Signoff completed')}
                          className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer"
                        />
                        <label className="text-[11px] font-bold text-on-surface cursor-pointer" htmlFor={`triage-approve-checkbox-${row.commentId}`}>
                          Approve Escalation Route
                        </label>
                      </div>
                      
                      {row.approvedByHuman && (
                        <div className="text-[10px] text-secondary font-bold flex items-center gap-1 bg-secondary/10 p-1.5 rounded">
                          <Check className="w-3.5 h-3.5" /> Checked on {row.humanDecisionDate || new Date().toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filteredTriage.length === 0 && (
              <div className="p-8 text-center text-outline font-medium italic glass-card rounded-2xl">
                No active complaints match selected categories.
              </div>
            )}
          </section>
        )}

        {/* Agent 4 Panel (Executive Analytics Dashboard) */}
        {activeTab === 'analytics' && analyticsResults && (
          <section className="space-y-6">
            
            {/* Section 1: KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="p-4 bg-white rounded-xl border border-outline-variant/30 shadow-sm text-center">
                <span className="text-outline uppercase font-bold text-[10px] tracking-wider block">Comments Analyzed</span>
                <span className="text-2xl font-bold text-on-surface font-mono block mt-1">{analyticsResults.overview.totalCommentsAnalyzed}</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-outline-variant/30 shadow-sm text-center">
                <span className="text-outline uppercase font-bold text-[10px] tracking-wider block">Avg Satisfaction</span>
                <span className="text-2xl font-bold text-secondary font-mono block mt-1">{analyticsResults.overview.averageSatisfaction} / 5</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-outline-variant/30 shadow-sm text-center">
                <span className="text-outline uppercase font-bold text-[10px] tracking-wider block">Communication Rating</span>
                <span className="text-2xl font-bold text-primary font-mono block mt-1">{analyticsResults.overview.averageCommunication} / 5</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-outline-variant/30 shadow-sm text-center">
                <span className="text-outline uppercase font-bold text-[10px] tracking-wider block">Follow-Up Compliance</span>
                <span className="text-2xl font-bold text-secondary font-mono block mt-1">{analyticsResults.overview.followUpComplianceRate}%</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-outline-variant/30 shadow-sm text-center">
                <span className="text-outline uppercase font-bold text-[10px] tracking-wider block">Service Lines</span>
                <span className="text-2xl font-bold text-on-surface font-mono block mt-1">{analyticsResults.overview.serviceLinesCount} Active</span>
              </div>
            </div>

            {/* Section 2 & 3: Visualizations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
              
              {/* Satisfaction by Service Line Custom Bar Chart */}
              <div className="glass-card rounded-2xl p-5 border border-outline-variant/40 space-y-4">
                <h4 className="font-bold text-on-surface text-sm flex items-center gap-1.5 pb-2 border-b border-outline-variant/20">
                  Patient Satisfaction score by Clinical Ward
                </h4>
                <div className="space-y-3.5 pt-1">
                  {analyticsResults.satisfactionByServiceLine.map((sl, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between font-semibold">
                        <span>{sl.serviceLine} Clinic</span>
                        <span className="font-mono text-secondary">{sl.score} / 5</span>
                      </div>
                      <div className="w-full bg-surface-container h-3.5 rounded-md overflow-hidden relative">
                        <div
                          className="bg-secondary h-full rounded-md transition-all duration-500"
                          style={{ width: `${(sl.score / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Theme Sentiment Distributions Custom Component */}
              <div className="glass-card rounded-2xl p-5 border border-outline-variant/40 space-y-4">
                <h4 className="font-bold text-on-surface text-sm flex items-center gap-1.5 pb-2 border-b border-outline-variant/20">
                  NLP Quality Theme Distributions with Sentiment Splits
                </h4>
                <div className="space-y-4 pt-1">
                  {analyticsResults.topThemes.map((theme, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between font-semibold">
                        <span>{theme.theme}</span>
                        <span className="font-mono text-outline">{theme.count} comment records</span>
                      </div>
                      <div className="w-full h-4 rounded-md overflow-hidden flex">
                        {theme.sentimentPct.positive > 0 && (
                          <div
                            className="bg-emerald-500 h-full text-[9px] text-white flex items-center justify-center font-bold"
                            style={{ width: `${theme.sentimentPct.positive}%` }}
                            title={`Positive: ${theme.sentimentPct.positive}%`}
                          >
                            {theme.sentimentPct.positive > 15 ? `${theme.sentimentPct.positive}%` : ''}
                          </div>
                        )}
                        {theme.sentimentPct.neutral > 0 && (
                          <div
                            className="bg-gray-400 h-full text-[9px] text-white flex items-center justify-center font-bold"
                            style={{ width: `${theme.sentimentPct.neutral}%` }}
                            title={`Neutral: ${theme.sentimentPct.neutral}%`}
                          >
                            {theme.sentimentPct.neutral > 15 ? `${theme.sentimentPct.neutral}%` : ''}
                          </div>
                        )}
                        {theme.sentimentPct.negative > 0 && (
                          <div
                            className="bg-rose-500 h-full text-[9px] text-white flex items-center justify-center font-bold"
                            style={{ width: `${theme.sentimentPct.negative}%` }}
                            title={`Negative: ${theme.sentimentPct.negative}%`}
                          >
                            {theme.sentimentPct.negative > 15 ? `${theme.sentimentPct.negative}%` : ''}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 4 & 6: Hidden Problems & Equity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
              
              {/* Hidden Problems / Bottlenecks */}
              <div className="glass-card rounded-2xl p-5 border border-outline-variant/40 space-y-4">
                <h4 className="font-bold text-on-surface text-sm flex items-center gap-1.5 pb-2 border-b border-outline-variant/20 text-red-600">
                  <AlertTriangle className="w-4 h-4 text-red-600" /> Hidden Organizational Bottlenecks Detected
                </h4>
                <div className="divide-y divide-outline-variant/20">
                  {analyticsResults.bottlenecks.map((bot, idx) => (
                    <div key={idx} className="py-3 flex justify-between items-center gap-2">
                      <div>
                        <span className="font-bold text-on-surface text-xs block">{bot.issue}</span>
                        <span className="text-on-surface-variant text-[11px] block mt-0.5">Discovered via NLP thematic clustering</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        bot.impact === 'High' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {bot.impact} Impact ({bot.count} cases)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Equity & Accessibility Metrics */}
              <div className="glass-card rounded-2xl p-5 border border-outline-variant/40 space-y-4">
                <h4 className="font-bold text-on-surface text-sm flex items-center gap-1.5 pb-2 border-b border-outline-variant/20">
                  Healthcare Equity &amp; Access Barriers by Persona
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-outline-variant/40 text-on-surface font-semibold">
                        <th className="pb-2">Patient Persona</th>
                        <th className="pb-2 text-center">Accessibility Barriers</th>
                        <th className="pb-2 text-center">Language Obstacles</th>
                        <th className="pb-2 text-center">Digital Literacy Needs</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/20">
                      {analyticsResults.equityMetrics.map((eq, idx) => (
                        <tr key={idx} className="hover:bg-surface-container-low/50">
                          <td className="py-2.5 font-semibold text-on-surface">{eq.persona}</td>
                          <td className="py-2.5 text-center font-bold text-red-600">{eq.accessibilityConcerns || '-'}</td>
                          <td className="py-2.5 text-center font-bold text-red-600">{eq.languageBarriers || '-'}</td>
                          <td className="py-2.5 text-center font-bold text-red-600">{eq.digitalLiteracyChallenges || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Section 7 & 8: AI Risks & Opportunities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
              
              {/* Risk Monitoring */}
              <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-200/50 space-y-3">
                <h4 className="font-bold text-amber-800 text-sm flex items-center gap-1.5 border-b border-amber-200 pb-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-700" /> AI Risk Guard &amp; Monitoring
                </h4>
                
                <div className="grid grid-cols-3 gap-3 text-center pt-1">
                  <div className="p-3 bg-white rounded-xl border border-amber-100">
                    <span className="text-xl font-bold text-amber-700 font-mono block">
                      {analyticsResults.riskMonitoring.hallucinationTraps}
                    </span>
                    <span className="text-[10px] font-semibold text-on-surface-variant">Hallucination Trap Comments</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-amber-100">
                    <span className="text-xl font-bold text-amber-700 font-mono block">
                      {analyticsResults.riskMonitoring.biasRelatedComments}
                    </span>
                    <span className="text-[10px] font-semibold text-on-surface-variant">Bias-prone Variables</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-amber-100">
                    <span className="text-xl font-bold text-red-600 font-mono block">
                      {analyticsResults.riskMonitoring.humanReviewRequired}
                    </span>
                    <span className="text-[10px] font-semibold text-red-700">Required Human Reviews</span>
                  </div>
                </div>
                <p className="text-[11px] text-amber-800 leading-relaxed italic">
                  Note: The system monitors high-risk medication overlaps, Spanish translation breakdowns, and unverified release of records, routing them automatically to clinical review queues.
                </p>
              </div>

              {/* AI Agent Opportunities */}
              <div className="glass-card rounded-2xl p-5 border border-outline-variant/40 space-y-4">
                <h4 className="font-bold text-on-surface text-sm flex items-center gap-1.5 pb-2 border-b border-outline-variant/20">
                  Recommended Healthcare AI Agent Integrations
                </h4>
                <div className="space-y-3">
                  {analyticsResults.opportunities.map((opp, idx) => (
                    <div key={idx} className="p-3 bg-primary/5 rounded-xl border border-primary/10">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-primary">{opp.name}</span>
                        <span className="text-[9px] uppercase font-bold text-secondary bg-white px-2 py-0.5 rounded border">Future Agent</span>
                      </div>
                      <p className="text-on-surface-variant text-[11px] mt-1"><strong className="text-on-surface">Task:</strong> {opp.purpose}</p>
                      <p className="text-secondary text-[11px] font-medium mt-0.5"><strong className="text-on-surface-variant">Expected Impact:</strong> {opp.impact}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 9: Executive Recommendations */}
            <div className="glass-card rounded-2xl p-5 border border-outline-variant/40 space-y-4 text-xs">
              <h4 className="font-bold text-on-surface text-sm flex items-center gap-1.5 pb-2 border-b border-outline-variant/20">
                Top 5 Hospital Leadership Priorities &amp; Action Plan
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <span className="font-bold text-on-surface block border-b pb-1">Primary Operational Priorities</span>
                  <ul className="space-y-2 text-[11px] text-on-surface-variant list-decimal pl-4 leading-relaxed">
                    {analyticsResults.executiveRecommendations.priorities.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <span className="font-bold text-secondary block">Quick Wins (Within 3 Months)</span>
                    <ul className="space-y-1.5 text-[11px] text-on-surface-variant list-disc pl-4">
                      {analyticsResults.executiveRecommendations.quickWins.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <span className="font-bold text-primary block">Long-Term AI Horizons (6-12 Months)</span>
                    <ul className="space-y-1.5 text-[11px] text-on-surface-variant list-disc pl-4">
                      {analyticsResults.executiveRecommendations.longTermAI.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

          </section>
        )}

      </div>
    </div>
  );
};
