/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AgentId, AgentStatus, PatientComment } from '../types';
import { AGENT_INFO } from './VirtualOffice';
import { motion } from 'motion/react';
import { Terminal, Cpu, Play, Square, RefreshCw, AlertCircle, CheckCircle, ArrowRight, ShieldAlert } from 'lucide-react';

interface LiveProcessingProps {
  comments: PatientComment[];
  selectedAgents: Record<AgentId, boolean>;
  agentStatuses: Record<AgentId, AgentStatus>;
  agentProgress: Record<AgentId, number>;
  liveLogs: string[];
  onCancelAgent: (id: AgentId) => void;
  onRestartAgent: (id: AgentId) => void;
  onNavigateToScreen: (screen: string) => void;
}

export const LiveProcessing: React.FC<LiveProcessingProps> = ({
  comments,
  selectedAgents,
  agentStatuses,
  agentProgress,
  liveLogs,
  onCancelAgent,
  onRestartAgent,
  onNavigateToScreen
}) => {
  const activeAgents = (Object.keys(selectedAgents) as AgentId[]).filter(id => selectedAgents[id]);
  const isFinished = activeAgents.every(id => agentStatuses[id] === 'Completed' || agentStatuses[id] === 'Idle');

  function getCurrentStepText(id: AgentId, progress: number): string {
    if (progress === 0) return 'Initializing model environment...';
    if (id === 'insight') {
      if (progress < 30) return 'Classifying primary healthcare themes...';
      if (progress < 60) return 'Applying clinical sentiment models...';
      if (progress < 85) return 'Investigating operational process breakdowns...';
      return 'Formulating final managerial action steps...';
    }
    if (id === 'monitor') {
      if (progress < 25) return 'Extracting key HCAHPS experience scores...';
      if (progress < 50) return 'Mapping accessibility & digital literacy barriers...';
      if (progress < 75) return 'Evaluating organizational risk and severity levels...';
      return 'Generating executive summary dashboard metrics...';
    }
    if (id === 'triage') {
      if (progress < 30) return 'Classifying grievance categories & severity...';
      if (progress < 60) return 'Auditing compliance, HIPAA, and safety flags...';
      if (progress < 85) return 'Formulating hospital leadership routing recommendation...';
      return 'Verifying required clinical human review status...';
    }
    // analytics
    if (progress < 30) return 'Aggregating general patient satisfaction scores...';
    if (progress < 60) return 'Compiling NLP keyword clouds & theme distributions...';
    if (progress < 80) return 'Mapping inter-departmental complaint bottlenecks...';
    return 'Recommending long-term organizational AI opportunities...';
  }

  return (
    <div className="space-y-lg" id="live-processing-screen">
      {/* Title */}
      <section className="space-y-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-headline-lg text-3xl text-on-surface font-bold tracking-tight">
            Live Clinical Processing Center
          </h2>
          <p className="font-body-lg text-on-surface-variant max-w-3xl">
            Simultaneous HIPAA-compliant model nodes executing multi-agent clinical synthesis.
          </p>
        </div>
        {isFinished && (
          <button
            onClick={() => onNavigateToScreen('results')}
            id="view-results-dashboard-btn"
            className="bg-secondary text-on-secondary hover:opacity-90 px-6 py-3 rounded-full font-label-md text-sm transition-all shadow-md flex items-center gap-1.5 animate-bounce"
          >
            Go to Results Dashboard <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </section>

      {/* Grid of active processes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeAgents.map((id) => {
          const info = AGENT_INFO[id];
          const status = agentStatuses[id];
          const progress = agentProgress[id];
          const isProcessing = status === 'Processing';

          return (
            <div
              key={id}
              id={`processing-card-${id}`}
              className={`glass-card rounded-2xl p-5 border transition-all ${
                isProcessing ? 'border-primary ring-1 ring-primary/10' : 'border-outline-variant/50'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  {/* Pulsating Avatar wrapper */}
                  <div className="relative">
                    <img
                      src={info.avatar}
                      alt={info.name}
                      className={`w-14 h-14 rounded-full object-cover border-2 border-white shadow-md ${
                        isProcessing ? 'animate-pulse scale-105 shadow-primary/20 ring-4 ring-primary/10' : ''
                      }`}
                    />
                    {isProcessing && (
                      <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-amber-500 rounded-full border-2 border-white animate-ping" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-headline-md text-sm text-on-surface font-bold">{info.name}</h3>
                    <p className="text-[10px] uppercase font-bold tracking-wider text-outline">{status}</p>
                  </div>
                </div>

                {/* Individual agent controls */}
                <div className="flex gap-1">
                  <button
                    onClick={() => onRestartAgent(id)}
                    title="Rerun agent pipeline"
                    className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onCancelAgent(id)}
                    title="Stop agent"
                    className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error/5 rounded-lg transition-colors"
                  >
                    <Square className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Progress Detail */}
              <div className="mt-5 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-on-surface-variant italic truncate max-w-[70%]">
                    {isProcessing ? getCurrentStepText(id, progress) : status === 'Completed' ? 'Analysis successfully compiled!' : 'Process idle.'}
                  </span>
                  <span className="font-mono font-bold text-on-surface">{progress}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${status === 'Completed' ? 'bg-secondary' : 'bg-primary'}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </div>

              {/* Sneak Preview of compiled outputs if completed */}
              {status === 'Completed' && (
                <div className="mt-4 p-3 bg-secondary/5 rounded-xl border border-secondary/10 text-xs">
                  <span className="font-bold text-secondary flex items-center gap-1 mb-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Pipeline Complete
                  </span>
                  <p className="text-on-surface-variant leading-relaxed text-[11px]">
                    {id === 'insight' && 'Classified quality themes, extracted emotional narrative sentiment, and proposed 10 diagnostic rows.'}
                    {id === 'monitor' && 'Assessed global HCAHPS scores, compiled equity reports, and predicted risk barriers.'}
                    {id === 'triage' && 'Prioritized grievances into four severity models and routed critical safety cases to compliance.'}
                    {id === 'analytics' && 'Compiled aggregate metrics, satisfaction service lines, and identified hidden bottlenecks.'}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Terminal Live logs */}
      <section className="glass-card rounded-2xl overflow-hidden border border-outline-variant/50">
        <div className="bg-inverse-surface px-5 py-3 flex justify-between items-center text-white text-xs">
          <span className="font-mono flex items-center gap-2 font-bold">
            <Terminal className="w-4 h-4 text-secondary" /> SECURE AGENT CONTAINER CONSOLE
          </span>
          <span className="bg-secondary/20 text-secondary px-2.5 py-0.5 rounded text-[10px] font-bold font-mono">
            HIPAA LOGGING ACTIVE
          </span>
        </div>

        <div className="bg-neutral-950 p-5 font-mono text-[11px] leading-relaxed text-neutral-300 min-h-60 max-h-80 overflow-y-auto space-y-1">
          {liveLogs.map((log, idx) => (
            <div key={idx} className="flex gap-2">
              <span className="text-neutral-500 shrink-0 select-none">[{new Date().toLocaleTimeString()}]</span>
              <span className={
                log.includes('CRITICAL') || log.includes('HIPAA') ? 'text-red-400 font-bold' :
                log.includes('WARNING') ? 'text-amber-400' :
                log.includes('complete') || log.includes('Success') ? 'text-emerald-400' : 'text-neutral-300'
              }>
                {log}
              </span>
            </div>
          ))}
          {liveLogs.length === 0 && (
            <div className="text-neutral-500 italic">Console starting up. Awaiting agent pipelines...</div>
          )}
        </div>
      </section>
    </div>
  );
};
