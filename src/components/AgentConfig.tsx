/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AgentId, AgentConfigOptions, PatientComment } from '../types';
import { AGENT_INFO } from './VirtualOffice';
import { Settings, Cpu, ChevronRight, CheckSquare, Square, ToggleLeft, HelpCircle, Play, Info } from 'lucide-react';

interface AgentConfigProps {
  comments: PatientComment[];
  selectedAgents: Record<AgentId, boolean>;
  onToggleAgent: (id: AgentId) => void;
  onSelectAllAgents: (val: boolean) => void;
  configOptions: AgentConfigOptions;
  onUpdateConfig: (updater: (prev: AgentConfigOptions) => AgentConfigOptions) => void;
  onStartAnalysis: () => void;
}

export const AgentConfig: React.FC<AgentConfigProps> = ({
  comments,
  selectedAgents,
  onToggleAgent,
  onSelectAllAgents,
  configOptions,
  onUpdateConfig,
  onStartAnalysis
}) => {
  const activeCount = Object.values(selectedAgents).filter(Boolean).length;

  return (
    <div className="space-y-lg" id="agent-config-screen">
      {/* Title */}
      <section className="space-y-xs">
        <h2 className="font-headline-lg text-3xl text-on-surface font-bold tracking-tight">
          Configure Agent Parameters
        </h2>
        <p className="font-body-lg text-on-surface-variant max-w-3xl">
          Enable selected agents, review their specific functional instructions, and configure task parameters before running simultaneous analyses.
        </p>
      </section>

      {/* Select All and Quick Count */}
      <div className="flex flex-wrap justify-between items-center gap-3 bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-on-surface">Target dataset:</span>
          <span className="px-2.5 py-0.5 bg-primary/10 text-primary rounded font-mono font-bold">
            {comments.length} Patient Comments Loaded
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectAllAgents(true)}
            id="select-all-agents-btn"
            className="text-primary hover:underline font-semibold"
          >
            Select All Agents
          </button>
          <span className="text-outline">|</span>
          <button
            type="button"
            onClick={() => onSelectAllAgents(false)}
            id="clear-all-agents-btn"
            className="text-on-surface-variant hover:text-primary font-semibold"
          >
            Clear Selection
          </button>
        </div>
      </div>

      {/* Agents Configuration Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Agent Grid */}
        <div className="lg:col-span-2 space-y-6">
          {(Object.keys(AGENT_INFO) as AgentId[]).map((id) => {
            const info = AGENT_INFO[id];
            const isSelected = selectedAgents[id];

            return (
              <div
                key={id}
                className={`glass-card rounded-2xl overflow-hidden border transition-all duration-300 ${
                  isSelected ? 'border-primary ring-1 ring-primary/10' : 'border-outline-variant/50'
                }`}
              >
                {/* Header */}
                <div className="p-5 flex justify-between items-start gap-4 border-b border-outline-variant/30">
                  <div className="flex items-start gap-3">
                    <img
                      src={info.avatar}
                      alt={info.name}
                      className="w-12 h-12 rounded-xl object-cover border border-outline-variant/30 shrink-0"
                    />
                    <div>
                      <h3 className="font-headline-md text-base text-on-surface font-bold">{info.name}</h3>
                      <p className="text-xs text-primary/80 font-semibold">{info.role}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleAgent(id)}
                    id={`toggle-agent-checkbox-${id}`}
                    className="text-primary shrink-0 transition-colors"
                  >
                    {isSelected ? (
                      <CheckSquare className="w-6 h-6" />
                    ) : (
                      <Square className="w-6 h-6 text-outline-variant hover:text-outline" />
                    )}
                  </button>
                </div>

                {/* Configurations / Details */}
                <div className="p-5 bg-surface-container-lowest space-y-4 text-xs">
                  {/* Detailed Step Review */}
                  <div className="space-y-1 bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/20">
                    <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-outline block">
                      Assigned Agent Charter &amp; Steps
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] leading-relaxed text-on-surface-variant pt-1">
                      {id === 'insight' && (
                        <>
                          <li>• Classify Primary Quality Themes</li>
                          <li>• Assess Narrative Emotion / Sentiment</li>
                          <li>• Detect Process Breakdowns</li>
                          <li>• Highlight Patient Bias Concerns</li>
                        </>
                      )}
                      {id === 'monitor' && (
                        <>
                          <li>• Track Key HCAHPS Variables</li>
                          <li>• Flag Accessibility and Digital Exclusion</li>
                          <li>• Assign Severity Operational Risk Levels</li>
                          <li>• Issue Executive Summary Summaries</li>
                        </>
                      )}
                      {id === 'triage' && (
                        <>
                          <li>• Classify Urgent Grievances</li>
                          <li>• Score 4-tier Severity Indexes</li>
                          <li>• Flag Immediate Safety/HIPAA Compliance</li>
                          <li>• Route directly to Clinical Directors</li>
                        </>
                      )}
                      {id === 'analytics' && (
                        <>
                          <li>• Compile General KPI Overview Metrics</li>
                          <li>• Map Satisfaction by Service Lines</li>
                          <li>• Audit AI Traps &amp; Hallucinations</li>
                          <li>• Propose New Clinical AI Agents</li>
                        </>
                      )}
                    </ul>
                  </div>

                  {/* Customizable task options */}
                  {isSelected ? (
                    <div className="pt-2 border-t border-outline-variant/20 space-y-3">
                      <span className="font-bold text-on-surface flex items-center gap-1">
                        <Settings className="w-4 h-4 text-primary" /> Task Parameters
                      </span>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        {id === 'insight' && (
                          <>
                            <div className="space-y-1">
                              <label className="font-semibold text-on-surface">Primary Focus Theme</label>
                              <select
                                value={configOptions.insight.focusTheme}
                                onChange={(e) => onUpdateConfig(prev => ({
                                  ...prev,
                                  insight: { ...prev.insight, focusTheme: e.target.value }
                                }))}
                                className="w-full text-xs rounded border-outline-variant bg-white p-2"
                              >
                                <option value="All themes">All Quality Themes</option>
                                <option value="Communication">Communication Failures</option>
                                <option value="Billing">Billing Dispute Processes</option>
                                <option value="Clinical Care">Clinical Treatment Incidents</option>
                              </select>
                            </div>
                            <div className="space-y-1">
                              <label className="font-semibold text-on-surface">Analysis Detail Level</label>
                              <div className="flex gap-2">
                                {['Standard', 'Deep'].map((d) => (
                                  <button
                                    key={d}
                                    type="button"
                                    onClick={() => onUpdateConfig(prev => ({
                                      ...prev,
                                      insight: { ...prev.insight, detailLevel: d as any }
                                    }))}
                                    className={`flex-1 p-2 border rounded font-semibold text-center transition-all ${
                                      configOptions.insight.detailLevel === d
                                        ? 'border-primary bg-primary/5 text-primary'
                                        : 'border-outline-variant hover:bg-surface-container-low text-on-surface-variant'
                                    }`}
                                  >
                                    {d} Context
                                  </button>
                                ))}
                              </div>
                            </div>
                          </>
                        )}

                        {id === 'monitor' && (
                          <>
                            <div className="space-y-1">
                              <label className="font-semibold text-on-surface">HCAHPS Modeling Focus</label>
                              <select
                                value={configOptions.monitor.hcahpsFocus ? 'enabled' : 'disabled'}
                                onChange={(e) => onUpdateConfig(prev => ({
                                  ...prev,
                                  monitor: { ...prev.monitor, hcahpsFocus: e.target.value === 'enabled' }
                                }))}
                                className="w-full text-xs rounded border-outline-variant bg-white p-2"
                              >
                                  <option value="enabled">Inpatient Surveys (HCAHPS)</option>
                                  <option value="disabled">Raw Social Feedback Metrics</option>
                              </select>
                            </div>
                            <div className="space-y-1">
                              <label className="font-semibold text-on-surface">Satisfaction Severity Threshold</label>
                              <select
                                value={configOptions.monitor.satisfactionThreshold}
                                onChange={(e) => onUpdateConfig(prev => ({
                                  ...prev,
                                  monitor: { ...prev.monitor, satisfactionThreshold: parseInt(e.target.value, 10) }
                                }))}
                                className="w-full text-xs rounded border-outline-variant bg-white p-2"
                              >
                                <option value={2}>Flag 2 Stars or Lower (Critical)</option>
                                <option value={3}>Flag 3 Stars or Lower (Standard)</option>
                                <option value={4}>Flag All Narrative Comments</option>
                              </select>
                            </div>
                          </>
                        )}

                        {id === 'triage' && (
                          <>
                            <div className="space-y-1">
                              <label className="font-semibold text-on-surface">Escalate Critical Immediately</label>
                              <div className="flex gap-2">
                                {[true, false].map((b) => (
                                  <button
                                    key={b.toString()}
                                    type="button"
                                    onClick={() => onUpdateConfig(prev => ({
                                      ...prev,
                                      triage: { ...prev.triage, autoEscalateCritical: b }
                                    }))}
                                    className={`flex-1 p-2 border rounded font-semibold text-center transition-all ${
                                      configOptions.triage.autoEscalateCritical === b
                                        ? 'border-primary bg-primary/5 text-primary'
                                        : 'border-outline-variant hover:bg-surface-container-low text-on-surface-variant'
                                    }`}
                                  >
                                    {b ? 'Direct Routing' : 'Manual Signoff'}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="font-semibold text-on-surface">Custom Routing Rule Preset</label>
                              <select
                                value={configOptions.triage.routeRules}
                                onChange={(e) => onUpdateConfig(prev => ({
                                  ...prev,
                                  triage: { ...prev.triage, routeRules: e.target.value }
                                }))}
                                className="w-full text-xs rounded border-outline-variant bg-white p-2"
                              >
                                <option value="Default rules">Clinical Directors Routing</option>
                                <option value="Compliance priority">Compliance &amp; Legal Audit Routing</option>
                                <option value="Patient relations">Patient Relations Specialist Routing</option>
                              </select>
                            </div>
                          </>
                        )}

                        {id === 'analytics' && (
                          <>
                            <div className="space-y-1">
                              <label className="font-semibold text-on-surface">Include NLP Keyword Clouds</label>
                              <div className="flex gap-2">
                                {[true, false].map((b) => (
                                  <button
                                    key={b.toString()}
                                    type="button"
                                    onClick={() => onUpdateConfig(prev => ({
                                      ...prev,
                                      analytics: { ...prev.analytics, includeNLP: b }
                                    }))}
                                    className={`flex-1 p-2 border rounded font-semibold text-center transition-all ${
                                      configOptions.analytics.includeNLP === b
                                        ? 'border-primary bg-primary/5 text-primary'
                                        : 'border-outline-variant hover:bg-surface-container-low text-on-surface-variant'
                                    }`}
                                  >
                                    {b ? 'With Keyword Clouds' : 'Summary Lists'}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="font-semibold text-on-surface">Service Line Comparisons</label>
                              <div className="flex gap-2">
                                {[true, false].map((b) => (
                                  <button
                                    key={b.toString()}
                                    type="button"
                                    onClick={() => onUpdateConfig(prev => ({
                                      ...prev,
                                      analytics: { ...prev.analytics, compareServiceLines: b }
                                    }))}
                                    className={`flex-1 p-2 border rounded font-semibold text-center transition-all ${
                                      configOptions.analytics.compareServiceLines === b
                                        ? 'border-primary bg-primary/5 text-primary'
                                        : 'border-outline-variant hover:bg-surface-container-low text-on-surface-variant'
                                    }`}
                                  >
                                    {b ? 'Inter-Department' : 'Global Score'}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-2 text-outline font-medium flex items-center justify-center gap-1">
                      <ToggleLeft className="w-4 h-4 text-outline-variant" /> Toggle checkbox on top right to enable configuration options.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Panel Sidebar */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-outline-variant/50 space-y-4">
            <h3 className="font-bold text-on-surface text-base">Pipeline Verification</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Upon launching the analysis, the system will allocate secure container nodes to process the feedback according to each agent’s specific guidelines.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-on-surface-variant">Active Agents:</span>
                <span className="font-bold text-secondary font-mono">{activeCount} of 4</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-on-surface-variant">Estimated runtime:</span>
                <span className="font-bold text-primary font-mono">{activeCount * 2} seconds</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-on-surface-variant">Parallel processing:</span>
                <span className="text-secondary font-bold font-mono">Simultaneous (Multi-task)</span>
              </div>
            </div>

            <button
              onClick={onStartAnalysis}
              disabled={activeCount === 0 || comments.length === 0}
              id="start-simultaneous-btn"
              className="w-full bg-primary text-on-primary hover:bg-primary-container disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3.5 rounded-full font-label-md text-sm transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 text-white fill-white" />
              Start Simultaneous Analysis
            </button>
          </div>

          <div className="p-5 bg-surface-container-low rounded-2xl border border-outline-variant/30 text-xs space-y-2">
            <h4 className="font-bold text-on-surface flex items-center gap-1">
              <Info className="w-4 h-4 text-primary" /> Multi-Agent Pipelines
            </h4>
            <p className="text-on-surface-variant leading-relaxed">
              These processes run independently. You can cancel, restart, or run individual agents from the processing console at any time without blocking other active calculations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
