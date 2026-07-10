/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AgentId, AgentStatus, PatientComment } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ShieldAlert, Sparkles, AlertCircle, HelpCircle, ArrowRight, Activity, Cpu, Upload } from 'lucide-react';

interface VirtualOfficeProps {
  agentStatuses: Record<AgentId, AgentStatus>;
  agentProgress: Record<AgentId, number>;
  selectedAgents: Record<AgentId, boolean>;
  onToggleAgent: (id: AgentId) => void;
  onSelectAgentTab: (id: AgentId) => void;
  onNavigateToScreen: (screen: string) => void;
  comments: PatientComment[];
  onTriggerAnalysis: () => void;
}

export const AGENT_INFO = {
  insight: {
    name: 'Patient Feedback Insight Agent',
    role: 'Clinical NLP Theme & Sentiment Specialist',
    description: 'Extracts latent medical quality themes, emotional sentiment, operational failures, and safety hazards from narrative patient comments.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYuKNx9LKV8Vzz0_ssFd23uFMtngjHribUyedhQTh_omMWD9eY0BnhaviMHir07xHBOxIKejekeT5yG9UB5DDPI8J0ejZpYWadwz1x4RAaODlo_j8bxkdk8d5jIFkaVQco0SNZeCx30epm5ah3VXnq7oeF5RU7q-5gGtRX3eTRjzHl-gxfBcVOG3AOMidE4ZzNlWuUNjpRvgmZu8s42rxd2rJEZD88kvKBMOX1Xy4kI-c73CurIohYnhlgWWs5crWG4Q_aHrrNpbw',
    color: 'border-secondary hover:shadow-secondary/10',
    badgeColor: 'bg-secondary/10 text-secondary'
  },
  monitor: {
    name: 'Patient Experience Monitoring Agent',
    role: 'HCAHPS Metric Tracker & Predictor',
    description: 'Tracks continuous patient scores, flags digital literacy exclusion, and maps out predictive equity risks and managerial remedies.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATLTO-XLIHmFiUWvQYbhB5_6cNUP4TzMHOh0HrbUtQSEi67kPG__5W1pzFGF2kQar6CS14j_hzsqUsEWoHWo1ZTL9fVIPH3vd8ZoA_3T3OzBd4pgyt_306C53U9H3I0ykJYS6aiQL36J3JN7F2xsCj3WsQWcjMecwGRkMaapT4Ssey-t0W-78f31jw7a-hgttMhGUCU9QXYmfBMqVTuFymkp84N-cvZveR6qbtnE00LSIVvpaNsCn2fWkpFtajkupGWVIuX0dJTag',
    color: 'border-primary hover:shadow-primary/10',
    badgeColor: 'bg-primary/10 text-primary'
  },
  triage: {
    name: 'Complaint Triage Agent',
    role: 'Regulatory Risk & Escalation Classifier',
    description: 'Prioritizes customer grievances into four severe levels, detects legal/HIPAA threats, and recommends appropriate clinical directors.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRQxgamlyqXmpApFzj_eVhU26n79-aLcBpyk3QQXZt493Mofv_ffEIFfsrBQYlnByvyOTmyN_niFke-BIMCO0QNWoEQ3wUhGI2YcV-TWO-_4ttz2K0yHqxqLMaixTIinxE_lI4fLJK4ENUMzZAmij1TYeRfdpuoApTIL5r34n_k971k8FhtIPb4GB7LQ4S5UqWHw64UQuT_X97qd5JniB2ubaGmDoC-sB6W4M_hPTzuF19KTTNjZXp75n88xC0rMlEvCm1aCeUn2o',
    color: 'border-tertiary hover:shadow-tertiary/10',
    badgeColor: 'bg-tertiary/10 text-tertiary'
  },
  analytics: {
    name: 'Healthcare Analytics Agent',
    role: 'Executive KPI Dashboard Modeler',
    description: 'Builds comprehensive executive data dashboards representing service lines, equity indices, hallucination tests, and AI opportunities.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvW16Dz-eNeqKrl_7U_4f_YTUebVRc7SgZk_uza7OvI5MW63WgWu-wQdoh9NUyM3q9r8WYvSPKwUG2hwk--adtKcNCImQ2O9WsI63ksbZw8FJL0FnrkrTsHsYtnqH7qEtFhkoJRJCR7jOFmPxU09eUyXvJYBGQ6Hs0eBXHFSAh5UZDKGE6z7Cq16JGD4ca_hAOpuKDt_XK7iyFk1Le0xeCChwU-1Vz1sgDhszPVcNwd6X0l6CQGJNhNkokUuWuGnrie0KNjeOgBio',
    color: 'border-blue-600 hover:shadow-blue-600/10',
    badgeColor: 'bg-blue-100 text-blue-800'
  }
};

export const VirtualOffice: React.FC<VirtualOfficeProps> = ({
  agentStatuses,
  agentProgress,
  selectedAgents,
  onToggleAgent,
  onSelectAgentTab,
  onNavigateToScreen,
  comments,
  onTriggerAnalysis
}) => {
  const activeCount = Object.values(selectedAgents).filter(Boolean).length;

  return (
    <div className="space-y-lg" id="virtual-office-landing">
      {/* Header Info */}
      <section className="space-y-xs">
        <div className="flex items-center gap-xs text-xs font-semibold text-primary uppercase tracking-widest">
          <Activity className="w-3.5 h-3.5 text-secondary animate-pulse" />
          HIPAA Secure Environment
        </div>
        <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
          Clinical Virtual-Office Portal
        </h2>
        <p className="font-body-lg text-on-surface-variant max-w-3xl">
          A multi-agent medical analysis workplace. Coordinate four specialized clinical AI agents to analyze patient experiences, evaluate service safety risks, and discover operational intelligence.
        </p>
      </section>

      {/* Dataset Upload Quick Action Widget */}
      <section className="glass-card rounded-xl p-6 relative overflow-hidden ai-insight-border">
        <div className="absolute top-0 right-0 w-36 h-36 bg-secondary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
          <div className="flex items-center gap-md">
            <div className="p-3 bg-secondary/10 text-secondary rounded-xl">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline-md text-lg text-on-surface font-bold">
                Patient Experience Dataset Status
              </h3>
              <p className="font-body-sm text-on-surface-variant mt-0.5">
                {comments.length > 0 ? (
                  <span className="text-secondary font-semibold flex items-center gap-1">
                    <Check className="w-4 h-4 inline" /> De-identified dataset active with {comments.length} patient comments loaded.
                  </span>
                ) : (
                  'No patient database loaded. Upload a CSV file or initialize the system sample.'
                )}
              </p>
            </div>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button
              onClick={() => onNavigateToScreen('upload')}
              id="upload-data-btn"
              className="flex-1 md:flex-none border border-outline-variant text-on-surface hover:bg-surface-container-low px-4 py-2 rounded-full font-label-md text-sm transition-colors flex items-center justify-center gap-1"
            >
              Configure Dataset
            </button>
            <button
              onClick={() => onNavigateToScreen('config')}
              id="configure-agents-btn"
              className="flex-1 md:flex-none bg-primary text-on-primary hover:opacity-90 px-5 py-2 rounded-full font-label-md text-sm transition-colors flex items-center justify-center gap-1"
            >
              Agent Workspace <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Grid of Agent Offices */}
      <section className="space-y-md">
        <div className="flex justify-between items-center">
          <h3 className="font-headline-md text-xl text-on-surface font-bold">
            Four specialized clinical AI agents
          </h3>
          <span className="font-label-sm text-xs text-outline">
            HIPAA Compliant LLM Nodes
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(Object.keys(AGENT_INFO) as AgentId[]).map((id) => {
            const info = AGENT_INFO[id];
            const isSelected = selectedAgents[id];
            const status = agentStatuses[id];
            const progress = agentProgress[id];
            const isProcessing = status === 'Processing';

            return (
              <div
                key={id}
                id={`room-card-${id}`}
                className={`glass-card rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 border ${
                  isSelected ? 'border-primary ring-1 ring-primary/20 bg-white' : 'border-outline-variant/50'
                } ${info.color}`}
              >
                {/* Visual Header representing their office space */}
                <div className="relative h-44 bg-surface-container overflow-hidden group">
                  <img
                    src={info.avatar}
                    alt={info.name}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      isProcessing ? 'scale-105 saturate-120' : ''
                    }`}
                  />
                  
                  {/* Status Indicator inside the office */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-1 bg-white/95 backdrop-blur-sm shadow-sm text-[10px] uppercase font-bold tracking-wider rounded-full flex items-center gap-1.5 text-on-surface">
                      <span className={`w-2 h-2 rounded-full ${
                        isProcessing ? 'bg-amber-500 animate-ping' :
                        status === 'Completed' ? 'bg-secondary' :
                        isSelected ? 'bg-primary' : 'bg-outline-variant'
                      }`} />
                      {status}
                    </span>
                  </div>

                  {/* Representative Animated working overlay */}
                  <AnimatePresence>
                    {isProcessing && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] flex items-center justify-center"
                      >
                        <div className="bg-white/95 px-4 py-2.5 rounded-xl shadow-lg border border-primary/20 flex items-center gap-3">
                          <div className="flex gap-1 items-center">
                            <span className="w-2.5 h-2.5 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-2.5 h-2.5 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-2.5 h-2.5 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                          <span className="text-xs font-bold text-on-surface font-mono">Analyzing {progress}%</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Office content & configurations */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="font-headline-md text-base text-on-surface font-bold group-hover:text-primary transition-colors">
                          {info.name}
                        </h4>
                        <p className="text-xs font-semibold text-primary/80 mt-0.5">{info.role}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleAgent(id)}
                        id={`checkbox-select-${id}`}
                        className="w-5.5 h-5.5 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-2 cursor-pointer"
                      />
                    </div>
                    <p className="font-body-sm text-on-surface-variant text-xs leading-relaxed">
                      {info.description}
                    </p>
                  </div>

                  {/* Progress bar */}
                  {isProcessing && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-outline">
                        <span>Executing pipelines...</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                        <motion.div
                          className="bg-primary h-full rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.1 }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Footer actions */}
                  <div className="flex justify-between items-center pt-2 border-t border-outline-variant/30 text-xs">
                    <button
                      onClick={() => onSelectAgentTab(id)}
                      className="text-primary hover:underline font-semibold flex items-center gap-1"
                    >
                      <Cpu className="w-3.5 h-3.5" /> View capabilities
                    </button>
                    {status === 'Completed' && (
                      <button
                        onClick={() => onNavigateToScreen('results')}
                        className="text-secondary hover:underline font-semibold flex items-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> View findings
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Shared Activity Overview Card */}
      <section className="glass-card rounded-xl p-5 border border-outline-variant/50 space-y-3">
        <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" /> Multi-Agent Workspace Status
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-3 bg-surface-container-low rounded-lg border border-outline-variant/20">
            <span className="text-xl font-bold text-on-surface block">
              {Object.values(selectedAgents).filter(Boolean).length}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-outline">Selected</span>
          </div>
          <div className="p-3 bg-surface-container-low rounded-lg border border-outline-variant/20">
            <span className="text-xl font-bold text-secondary block">
              {Object.values(agentStatuses).filter(s => s === 'Completed').length}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-outline">Completed</span>
          </div>
          <div className="p-3 bg-surface-container-low rounded-lg border border-outline-variant/20">
            <span className="text-xl font-bold text-amber-500 block">
              {Object.values(agentStatuses).filter(s => s === 'Processing').length}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-outline">Processing</span>
          </div>
          <div className="p-3 bg-surface-container-low rounded-lg border border-outline-variant/20">
            <span className="text-xl font-bold text-on-surface-variant block">
              {comments.length}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-outline">Loaded Rows</span>
          </div>
        </div>
      </section>

      {/* Sticky Execution Panel (Bottom) */}
      <div className="fixed bottom-0 left-0 lg:left-64 right-0 bg-white/95 backdrop-blur-md border-t border-outline-variant/30 shadow-2xl z-40 p-4 md:px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {(Object.keys(selectedAgents) as AgentId[]).map((id, index) => {
                const isSelected = selectedAgents[id];
                if (!isSelected) return null;
                return (
                  <div
                    key={id}
                    className="w-8 h-8 rounded-full bg-primary border-2 border-white flex items-center justify-center text-[10px] text-white font-bold"
                  >
                    {index + 1}
                  </div>
                );
              })}
              {activeCount === 0 && (
                <div className="w-8 h-8 rounded-full bg-outline-variant border-2 border-white flex items-center justify-center text-xs text-on-surface-variant">
                  ?
                </div>
              )}
            </div>
            <div>
              <span className="font-label-md text-sm text-on-surface block font-bold">
                {activeCount} {activeCount === 1 ? 'Agent' : 'Agents'} Selected
              </span>
              <span className="font-label-sm text-xs text-on-surface-variant">
                {activeCount > 0 ? 'Ready for multi-agent clinical synthesis' : 'Please select at least one agent'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => onNavigateToScreen('config')}
              className="flex-1 md:flex-none border border-outline-variant text-on-surface px-6 py-2.5 rounded-full font-label-md text-sm hover:bg-surface-container-low transition-colors"
            >
              Configure Parameters
            </button>
            <button
              disabled={activeCount === 0 || comments.length === 0}
              onClick={onTriggerAnalysis}
              id="sticky-run-analysis-btn"
              className={`flex-1 md:flex-none bg-primary text-on-primary px-8 py-2.5 rounded-full font-label-md text-sm transition-all shadow-lg flex items-center justify-center gap-2 ${
                activeCount === 0 || comments.length === 0
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:bg-primary-container active:scale-95'
              }`}
            >
              <Cpu className="w-4 h-4 animate-spin-slow" />
              Run Multi-Agent Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
