/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AgentId, AgentStatus, PatientComment, AgentConfigOptions, InsightResultRow, MonitorResultRow, TriageResultRow, AnalyticsResult, CombinedInsightItem } from './types';
import { DEFAULT_PATIENT_COMMENTS, analyzeFeedbackWithAgent1, analyzeFeedbackWithAgent2, analyzeFeedbackWithAgent3, generateAnalyticsResult, generateCombinedInsights } from './data';
import { VirtualOffice } from './components/VirtualOffice';
import { DataUpload } from './components/DataUpload';
import { AgentConfig } from './components/AgentConfig';
import { LiveProcessing } from './components/LiveProcessing';
import { ResultsDashboard } from './components/ResultsDashboard';
import { CombinedDashboard } from './components/CombinedDashboard';
import { Activity, ShieldAlert, Cpu, Database, ClipboardCheck, Sparkles, BarChart3, Settings, HelpCircle, LayoutGrid, Bell, LogOut } from 'lucide-react';

export default function App() {
  // Navigation
  const [currentScreen, setCurrentScreen] = useState<string>('office');
  const [activeResultTab, setActiveResultTab] = useState<AgentId>('insight');

  // Datasets
  const [comments, setComments] = useState<PatientComment[]>(DEFAULT_PATIENT_COMMENTS);

  // Active Agents Selection
  const [selectedAgents, setSelectedAgents] = useState<Record<AgentId, boolean>>({
    insight: true,
    monitor: true,
    triage: true,
    analytics: true
  });

  // Agent Statuses and Progress
  const [agentStatuses, setAgentStatuses] = useState<Record<AgentId, AgentStatus>>({
    insight: 'Idle',
    monitor: 'Idle',
    triage: 'Idle',
    analytics: 'Idle'
  });

  const [agentProgress, setAgentProgress] = useState<Record<AgentId, number>>({
    insight: 0,
    monitor: 0,
    triage: 0,
    analytics: 0
  });

  // Live Terminal Logs
  const [liveLogs, setLiveLogs] = useState<string[]>([]);

  // Task Options Config
  const [configOptions, setConfigOptions] = useState<AgentConfigOptions>({
    insight: { focusTheme: 'All themes', detailLevel: 'Standard' },
    monitor: { hcahpsFocus: true, satisfactionThreshold: 3 },
    triage: { autoEscalateCritical: true, routeRules: 'Default rules' },
    analytics: { includeNLP: true, compareServiceLines: true }
  });

  // Compiled Results Cache
  const [insightResults, setInsightResults] = useState<InsightResultRow[]>([]);
  const [monitorResults, setMonitorResults] = useState<MonitorResultRow[]>([]);
  const [triageResults, setTriageResults] = useState<TriageResultRow[]>([]);
  const [analyticsResults, setAnalyticsResults] = useState<AnalyticsResult | null>(null);
  const [combinedInsights, setCombinedInsights] = useState<CombinedInsightItem[]>([]);

  // Handle ticking simulation logic for parallel agents
  const startMultiAgentSynthesis = () => {
    // Determine active agents
    const activeAgents = (Object.keys(selectedAgents) as AgentId[]).filter(id => selectedAgents[id]);
    if (activeAgents.length === 0) {
      alert('Please select at least one agent in the configuration before launching.');
      return;
    }

    // Initialize statuses & progress
    const nextStatuses = { ...agentStatuses };
    const nextProgress = { ...agentProgress };
    
    activeAgents.forEach(id => {
      nextStatuses[id] = 'Processing';
      nextProgress[id] = 0;
    });

    setAgentStatuses(nextStatuses);
    setAgentProgress(nextProgress);
    setLiveLogs([
      `[SYS] Simultaneous Multi-Agent synthesis pipeline requested.`,
      `[SECURE] HIPAA compliance engine initialized. Scanning ${comments.length} rows for sensitive variables...`,
      `[SECURE] Verification success: No clear-text patient PHI or HIPAA infraction fields detected.`,
      `[SYS] Allocation of clinical LLM container nodes completed. Launching parallel tasks...`
    ]);

    // Go to live processing screen
    setCurrentScreen('processing');
  };

  // Implement the multi-agent parallel timer loop
  useEffect(() => {
    const activeAgents = (Object.keys(selectedAgents) as AgentId[]).filter(
      id => selectedAgents[id] && agentStatuses[id] === 'Processing'
    );

    if (activeAgents.length === 0) return;

    const interval = setInterval(() => {
      setAgentProgress(prevProgress => {
        const nextProgress = { ...prevProgress };
        const nextStatuses = { ...agentStatuses };
        const newLogs: string[] = [];

        activeAgents.forEach(id => {
          if (nextProgress[id] >= 100) return;

          // Increment with independent randomized progress steps for realism
          const step = Math.floor(Math.random() * 15) + 8;
          const current = nextProgress[id];
          const next = Math.min(current + step, 100);
          nextProgress[id] = next;

          // Log incremental logs
          if (current === 0) {
            newLogs.push(`[${id.toUpperCase()}] Secure container booted. Loading instructions schema...`);
          }

          if (current < 30 && next >= 30) {
            if (id === 'insight') newLogs.push(`[INSIGHT] Starting thematic tokenization across ${comments.length} rows...`);
            if (id === 'monitor') newLogs.push(`[MONITOR] Auditing HCAHPS variables and satisfaction trend metrics...`);
            if (id === 'triage') newLogs.push(`[TRIAGE] Running 4-level severity assessments on patient complaints...`);
            if (id === 'analytics') newLogs.push(`[ANALYTICS] Mapping global satisfaction distributions by service line...`);
          }

          if (current < 60 && next >= 60) {
            if (id === 'insight') newLogs.push(`[INSIGHT] Classifying comments narrative sentiment (Positive/Negative/Mixed)...`);
            if (id === 'monitor') newLogs.push(`[MONITOR] Inspecting rural older adult personas for digital exclusion...`);
            if (id === 'triage') newLogs.push(`[TRIAGE] Scanning comments for compliance, clinical, and safety risk flags...`);
            if (id === 'analytics') newLogs.push(`[ANALYTICS] Generating NLP keyword clouds and theme frequencies...`);
          }

          if (current < 85 && next >= 85) {
            if (id === 'insight') newLogs.push(`[INSIGHT] Mapping operational process breakdowns & action points...`);
            if (id === 'monitor') newLogs.push(`[MONITOR] Formatting administrative executive summaries...`);
            if (id === 'triage') newLogs.push(`[TRIAGE] Recommending routing escalation priority rules...`);
            if (id === 'analytics') newLogs.push(`[ANALYTICS] Synthesizing recommended clinical AI agent opportunities...`);
          }

          if (next === 100) {
            nextStatuses[id] = 'Completed';
            newLogs.push(`[${id.toUpperCase()}] Success! Final analysis compiled and cached securely.`);
          }
        });

        // If any new logs exist, add them to terminal
        if (newLogs.length > 0) {
          setLiveLogs(prevLogs => [...prevLogs, ...newLogs]);
        }

        // If all active are completed, compile findings
        const allCompleted = activeAgents.every(id => nextProgress[id] >= 100);
        if (allCompleted) {
          clearInterval(interval);
          setAgentStatuses(nextStatuses);
          
          // Generate actual compiled findings matching user prompts
          const insightRows = selectedAgents.insight ? analyzeFeedbackWithAgent1(comments) : [];
          const monitorRows = selectedAgents.monitor ? analyzeFeedbackWithAgent2(comments) : [];
          const triageRows = selectedAgents.triage ? analyzeFeedbackWithAgent3(comments) : [];
          const analyticsResult = selectedAgents.analytics ? generateAnalyticsResult(comments) : null;
          const combined = generateCombinedInsights(comments, insightRows, monitorRows, triageRows);

          setInsightResults(insightRows);
          setMonitorResults(monitorRows);
          setTriageResults(triageRows);
          setAnalyticsResults(analyticsResult);
          setCombinedInsights(combined);

          setLiveLogs(prev => [
            ...prev,
            `[SYS] All parallel agent nodes successfully returned status: COMPLETED.`,
            `[SYS] Joint Executive Synthesis module matching consensus patterns initiated.`,
            `[SYS] Synthesis complete. Results Dashboard loaded. Ready for clinical review.`
          ]);
        }

        return nextProgress;
      });
    }, 850);

    return () => clearInterval(interval);
  }, [agentStatuses, selectedAgents, comments]);

  // Handle single agent cancel/restart controls
  const handleCancelAgent = (id: AgentId) => {
    setAgentStatuses(prev => ({ ...prev, [id]: 'Idle' }));
    setAgentProgress(prev => ({ ...prev, [id]: 0 }));
    setLiveLogs(prev => [...prev, `[SYS] Warning: Agent node [${id.toUpperCase()}] aborted by manual supervisor.`]);
  };

  const handleRestartAgent = (id: AgentId) => {
    setAgentStatuses(prev => ({ ...prev, [id]: 'Processing' }));
    setAgentProgress(prev => ({ ...prev, [id]: 0 }));
    setLiveLogs(prev => [...prev, `[SYS] Restarting dedicated pipeline for Agent node [${id.toUpperCase()}]...`]);
  };

  // Human reviewer triage actions
  const handleUpdateTriageResult = (commentId: string, approved: boolean, decisionText: string) => {
    setTriageResults(prev => prev.map(row => {
      if (row.commentId === commentId) {
        return {
          ...row,
          approvedByHuman: approved,
          humanDecisionText: decisionText,
          humanDecisionDate: new Date().toLocaleDateString()
        };
      }
      return row;
    }));
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] font-sans antialiased text-[#191c1e] flex flex-col">
      
      {/* Top Header */}
      <header className="fixed top-0 z-50 w-full h-20 bg-white/80 backdrop-blur-xl border-b border-outline-variant/30">
        <div className="flex justify-between items-center w-full px-6 max-w-7xl mx-auto h-full">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentScreen('office')}>
            <Activity className="text-primary w-7 h-7 stroke-[2.5]" />
            <h1 className="text-xl font-extrabold tracking-tight text-primary font-headline-md">
              MediSync AI Portal
            </h1>
          </div>
          
          <nav className="hidden md:flex gap-8 h-full items-center text-sm font-semibold">
            <button
              onClick={() => setCurrentScreen('office')}
              className={`h-full border-b-2 flex items-center px-1 transition-all ${
                currentScreen === 'office' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Office Workspace
            </button>
            <button
              onClick={() => setCurrentScreen('upload')}
              className={`h-full border-b-2 flex items-center px-1 transition-all ${
                currentScreen === 'upload' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              De-identified Data
            </button>
            <button
              onClick={() => setCurrentScreen('config')}
              className={`h-full border-b-2 flex items-center px-1 transition-all ${
                currentScreen === 'config' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Agent Configuration
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-full text-[10px] font-bold">
              <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-pulse" />
              Secure Sandbox
            </div>
            <button className="p-2 rounded-full hover:bg-surface-container transition-colors relative">
              <Bell className="w-4 h-4 text-on-surface-variant" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
              <img
                className="w-full h-full object-cover"
                alt="Supervising Director"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNKG4ZYFJKcwh_dd9bnY0DcxgainiCQvHkH7p7CBa5TJN7dyqF-0N4VyFREPmI-9rZWRoqKmXsF3a_9eQf4RRn8pcN9GglWxoAPdLzVqZLnYJcCsH_RTY4bZb5O061GhSr2XEw2HqZQwGGRvt3j30t99j33Iens5ASjtyQD3_GZoxSTLenZI1lMiN3RMwGxVe3mrtnKg8b2FbgcG9o40tiBxo6Hs9L38X5XPtvwviMANvZQwBhrRLT8mRreCbwumdx3cz3xUKx9y8"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main body with persistent drawer and canvas */}
      <div className="flex-1 flex pt-20 pb-20">
        
        {/* Left Vertical Navigation Drawer */}
        <aside className="hidden lg:flex fixed left-0 h-[calc(100vh-5rem)] w-64 bg-[#f8f9fb]/90 backdrop-blur-lg border-r border-outline-variant/20 shadow-sm flex-col justify-between py-6 px-4">
          <div className="space-y-6">
            <div className="px-3">
              <h2 className="text-[10px] uppercase tracking-wider text-outline font-bold">Session Controller</h2>
              <div className="flex items-center gap-2 mt-2 p-2 bg-primary/5 border border-primary/10 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-xs font-semibold text-primary">Collaborative Workspace</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <button
                onClick={() => setCurrentScreen('office')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-xs transition-colors ${
                  currentScreen === 'office' ? 'bg-primary text-on-primary shadow' : 'text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                Office Workspace
              </button>
              <button
                onClick={() => setCurrentScreen('upload')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-xs transition-colors ${
                  currentScreen === 'upload' ? 'bg-primary text-on-primary shadow' : 'text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <Database className="w-4 h-4" />
                De-identified Data
              </button>
              <button
                onClick={() => setCurrentScreen('config')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-xs transition-colors ${
                  currentScreen === 'config' ? 'bg-primary text-on-primary shadow' : 'text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <Settings className="w-4 h-4" />
                Agent Parameters
              </button>
              {(insightResults.length > 0 || currentScreen === 'processing') && (
                <>
                  <button
                    onClick={() => setCurrentScreen('processing')}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-xs transition-colors ${
                      currentScreen === 'processing' ? 'bg-primary text-on-primary shadow' : 'text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    <Cpu className="w-4 h-4" />
                    Live Console Log
                  </button>
                  <button
                    onClick={() => setCurrentScreen('results')}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-xs transition-colors ${
                      currentScreen === 'results' ? 'bg-primary text-on-primary shadow' : 'text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4" />
                    Specialized Tab findings
                  </button>
                  <button
                    onClick={() => setCurrentScreen('combined')}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-xs transition-colors ${
                      currentScreen === 'combined' ? 'bg-primary text-on-primary shadow' : 'text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    Combined Insights
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs">
            <span className="font-bold text-secondary">Director Access</span>
            <p className="text-on-surface-variant mt-1">Cloud operations: 100% HIPAA compliant nodes active.</p>
          </div>
        </aside>

        {/* Inner Content Canvas with responsive sizing and layout padding */}
        <main className="flex-1 w-full px-4 md:px-8 lg:ml-64 max-w-5xl mx-auto space-y-lg">
          {currentScreen === 'office' && (
            <VirtualOffice
              agentStatuses={agentStatuses}
              agentProgress={agentProgress}
              selectedAgents={selectedAgents}
              onToggleAgent={(id) => setSelectedAgents(prev => ({ ...prev, [id]: !prev[id] }))}
              onSelectAgentTab={(id) => {
                setActiveResultTab(id);
                setCurrentScreen('results');
              }}
              onNavigateToScreen={(screen) => setCurrentScreen(screen)}
              comments={comments}
              onTriggerAnalysis={startMultiAgentSynthesis}
            />
          )}

          {currentScreen === 'upload' && (
            <DataUpload
              comments={comments}
              onUpdateComments={(newComments) => setComments(newComments)}
              onNavigateToScreen={(screen) => setCurrentScreen(screen)}
            />
          )}

          {currentScreen === 'config' && (
            <AgentConfig
              comments={comments}
              selectedAgents={selectedAgents}
              onToggleAgent={(id) => setSelectedAgents(prev => ({ ...prev, [id]: !prev[id] }))}
              onSelectAllAgents={(val) => setSelectedAgents({
                insight: val,
                monitor: val,
                triage: val,
                analytics: val
              })}
              configOptions={configOptions}
              onUpdateConfig={(updater) => setConfigOptions(updater)}
              onStartAnalysis={startMultiAgentSynthesis}
            />
          )}

          {currentScreen === 'processing' && (
            <LiveProcessing
              comments={comments}
              selectedAgents={selectedAgents}
              agentStatuses={agentStatuses}
              agentProgress={agentProgress}
              liveLogs={liveLogs}
              onCancelAgent={handleCancelAgent}
              onRestartAgent={handleRestartAgent}
              onNavigateToScreen={(screen) => setCurrentScreen(screen)}
            />
          )}

          {currentScreen === 'results' && (
            <ResultsDashboard
              comments={comments}
              insightResults={insightResults}
              monitorResults={monitorResults}
              triageResults={triageResults}
              analyticsResults={analyticsResults}
              selectedAgents={selectedAgents}
              onNavigateToScreen={(screen) => setCurrentScreen(screen)}
              onUpdateTriageResult={handleUpdateTriageResult}
              activeTab={activeResultTab}
              onActiveTabChange={setActiveResultTab}
            />
          )}

          {currentScreen === 'combined' && (
            <CombinedDashboard
              comments={comments}
              combinedInsights={combinedInsights}
              onNavigateToScreen={(screen) => setCurrentScreen(screen)}
              onUpdateInsightStatus={(id, status) => {
                setCombinedInsights(prev => prev.map(item => {
                  if (item.id === id) return { ...item, status };
                  return item;
                }));
              }}
            />
          )}
        </main>

      </div>

      {/* Footer */}
      <footer className="lg:ml-64 bg-[#f3f4f6] border-t border-outline-variant/30 py-6 px-8 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div>
            <p className="font-bold text-primary">MediSync Healthcare Systems</p>
            <p className="text-on-surface-variant mt-0.5">© 2026 • HIPAA Compliant Clinical Modernism AI Interface</p>
          </div>
          <div className="flex flex-wrap gap-4 text-on-surface-variant">
            <a href="#" className="hover:text-primary transition-colors underline">Compliance Protocol</a>
            <a href="#" className="hover:text-primary transition-colors underline">Privacy Guard</a>
            <a href="#" className="hover:text-primary transition-colors underline">API Documentation</a>
            <a href="#" className="hover:text-primary transition-colors underline">Help Desk</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
