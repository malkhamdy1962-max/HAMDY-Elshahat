import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Activity, Printer, Check, Copy, Volume2, TrendingUp, Gauge, CheckCircle2, Timer, Cpu, BarChart3, Award, Scale, Zap, Lock, Key, Share2, Bot, FileCheck, FileText, Database, Info, ShieldCheck } from 'lucide-react';

interface Props {
  result: AnalysisResult;
}

const AnalysisDashboard: React.FC<Props> = ({ result }) => {
  const [speaking, setSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);

  const winData = [
    { name: 'Win', value: result.winProbability },
    { name: 'Loss', value: 100 - result.winProbability },
  ];

  const COLORS = ['#22d3ee', '#334155'];

  const getModelBadgeColor = (model: string) => {
    switch(model) {
      case 'AraLegal-BERT': return 'bg-yellow-900/40 text-yellow-400 border-yellow-700/50';
      case 'Jais Legal': return 'bg-green-900/40 text-green-400 border-green-700/50';
      case 'Quantum RAG': return 'bg-blue-900/40 text-blue-400 border-blue-700/50';
      case 'Gemini 2.5 Pro': return 'bg-purple-900/40 text-purple-400 border-purple-700/50';
      default: return 'bg-gray-800 text-gray-400';
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Critical': return 'text-red-400 border-red-500/30 bg-red-900/20';
      case 'High': return 'text-orange-400 border-orange-500/30 bg-orange-900/20';
      case 'Medium': return 'text-yellow-400 border-yellow-500/30 bg-yellow-900/20';
      default: return 'text-green-400 border-green-500/30 bg-green-900/20';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    const textToCopy = `Q-LEX LEGAL ANALYSIS REPORT\n\nSUMMARY:\n${result.summary}\n\nWIN PROBABILITY: ${result.winProbability}%\n\nDETAILED ANALYSIS:\n${result.rawAnalysis}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(result.summary);
    utterance.lang = 'ar-EG'; // Egyptian Arabic
    utterance.rate = 1.0; 
    utterance.pitch = 1.0; 
    
    utterance.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const MetricTooltip = ({ text }: { text: string }) => (
    <div className="group relative flex items-center">
      <Info size={12} className="text-gray-500 hover:text-quantum-400 cursor-help ml-2" />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 border border-slate-700 rounded text-[10px] text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl">
        {text}
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in font-arabic w-full">
      
      {/* Action Bar */}
      <div className="flex flex-wrap justify-between items-center gap-3 no-print bg-slate-800/40 p-2 rounded-lg border border-slate-700/50">
        <h2 className="text-sm font-bold text-white flex items-center gap-2 pl-2">
            <Activity size={16} className="text-quantum-400"/>
            Legal Intelligence Report
        </h2>
        
        <div className="flex items-center gap-1">
            <button onClick={handleSpeak} className={`p-2 rounded-lg transition-all border ${speaking ? 'bg-quantum-500/20 border-quantum-500 text-quantum-400 animate-pulse' : 'bg-transparent border-transparent text-gray-400 hover:text-white hover:bg-white/5'}`} title="Read Aloud">
                <Volume2 size={14} />
            </button>
            <button onClick={handleCopy} className="p-2 rounded-lg transition-all text-gray-400 hover:text-white hover:bg-white/5" title="Copy to Clipboard">
                {copied ? <Check size={14} className="text-green-400"/> : <Copy size={14} />}
            </button>
            <button onClick={handlePrint} className="p-2 rounded-lg transition-all text-gray-400 hover:text-white hover:bg-white/5" title="Print/PDF">
                <Printer size={14} />
            </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Win Probability */}
        <div className="glass-panel p-4 rounded-xl flex flex-col items-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-quantum-400 to-transparent opacity-50"></div>
          <h3 className="text-[10px] font-mono text-quantum-400 mb-2 flex items-center uppercase tracking-widest">
              Win Probability
              <MetricTooltip text="Calculated using Deductive Quantum SVM on 10,000 simulated scenarios." />
          </h3>
          <div className="h-24 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={winData} cx="50%" cy="50%" innerRadius={30} outerRadius={40} startAngle={180} endAngle={0} paddingAngle={5} dataKey="value" stroke="none">
                  {winData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="absolute bottom-4 text-xl font-bold text-white">
            {result.winProbability}%
          </div>
        </div>

        {/* Monte Carlo Results */}
        {result.monteCarloSimulation ? (
            <div className="glass-panel p-4 rounded-xl flex flex-col relative overflow-hidden justify-between">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
             <h3 className="text-[10px] font-mono text-purple-400 mb-2 flex items-center gap-2 uppercase tracking-widest">
                 <TrendingUp size={12} /> Monte Carlo (10k)
             </h3>
             <div className="space-y-2">
                 <div className="flex justify-between items-center">
                     <span className="text-[10px] text-gray-400">Success Rate</span>
                     <span className="text-sm font-bold text-green-400">{result.monteCarloSimulation.successRate}%</span>
                 </div>
                 <div className="flex justify-between items-center">
                     <span className="text-[10px] text-gray-400">Volatility</span>
                     <span className="text-[10px] font-mono text-yellow-400">{result.monteCarloSimulation.volatility}%</span>
                 </div>
             </div>
            </div>
        ) : null}

        {/* Complexity */}
        <div className="glass-panel p-4 rounded-xl flex flex-col items-center relative overflow-hidden justify-between">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-50"></div>
           <h3 className="text-[10px] font-mono text-green-400 mb-2 flex items-center uppercase tracking-widest">
               Complexity Index
           </h3>
           <div className="w-full flex-1 flex flex-col justify-center px-4">
             <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
               <div className="bg-green-400 h-full transition-all duration-1000" style={{width: `${result.complexityIndex}%`}}></div>
             </div>
             <div className="mt-2 text-center">
               <span className="text-xl font-bold">{result.complexityIndex}</span>
             </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Entities & Security & Integrations */}
        <div className="space-y-6">

             {/* COMPETITIVE SUPERIORITY MATRIX (Verified Active) */}
             {result.systemCapabilities && (
               <div className="glass-panel p-4 rounded-xl border border-quantum-500/40 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-10"><Award size={60} /></div>
                  <h4 className="text-[10px] font-mono text-quantum-400 mb-4 flex items-center gap-2 uppercase">
                       <Gauge size={12}/> Competitive Edge
                  </h4>
                  <div className="space-y-4">
                      {/* Technical */}
                      <div className="space-y-1">
                          <h5 className="text-[9px] font-bold text-gray-400 uppercase flex items-center gap-2"><Cpu size={10}/> Technical</h5>
                          <div className="flex flex-col gap-1">
                              {result.systemCapabilities.technicalSuperiority.slice(0, 3).map((cap, i) => (
                                  <div key={i} className="flex items-center gap-1.5">
                                      <Check size={8} className="text-blue-400"/>
                                      <span className="text-[9px] text-blue-200">{cap}</span>
                                  </div>
                              ))}
                          </div>
                      </div>
                      {/* Legal */}
                      <div className="space-y-1">
                          <h5 className="text-[9px] font-bold text-gray-400 uppercase flex items-center gap-2"><Scale size={10}/> Expertise</h5>
                          <div className="flex flex-col gap-1">
                              {result.systemCapabilities.legalExpertise.slice(0, 3).map((cap, i) => (
                                  <div key={i} className="flex items-center gap-1.5">
                                      <Check size={8} className="text-purple-400"/>
                                      <span className="text-[9px] text-purple-200">{cap}</span>
                                  </div>
                              ))}
                          </div>
                      </div>
                  </div>
               </div>
             )}
             
            {/* Security Audit */}
            {result.securityAudit && (
                <div className="glass-panel p-4 rounded-xl border border-green-500/20 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-3 opacity-10"><ShieldCheck size={60} /></div>
                   <h4 className="text-[10px] font-mono text-green-400 mb-4 flex items-center gap-2 uppercase">
                        <Lock size={12}/> Security Matrix
                   </h4>
                   <div className="space-y-2">
                       <div className="flex justify-between items-center border-b border-green-900/30 pb-1">
                           <span className="text-[10px] text-gray-400">Protocol</span>
                           <span className="text-[9px] font-mono text-white truncate max-w-[100px]">{result.securityAudit.encryptionStandard}</span>
                       </div>
                       <div className="flex justify-between items-center border-b border-green-900/30 pb-1">
                           <span className="text-[10px] text-gray-400 flex items-center gap-1"><Key size={8}/> QKD</span>
                           <span className={`text-[9px] px-1 py-0.5 rounded font-bold ${
                               result.securityAudit.qkdStatus === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'
                           }`}>{result.securityAudit.qkdStatus}</span>
                       </div>
                   </div>
                </div>
            )}

             {/* Entities */}
            <div className="glass-panel p-4 rounded-xl border border-gray-800">
                <h4 className="text-[10px] font-mono text-gray-500 mb-3 flex items-center gap-2 uppercase">
                    <Share2 size={12}/> Entities (AraLegal)
                </h4>
                <div className="flex flex-wrap gap-2">
                    {result.entities.map((entity, idx) => (
                    <div key={idx} className="flex flex-col p-2 bg-slate-900/50 rounded border border-slate-800 flex-1 min-w-[100px]">
                        <div className="flex justify-between items-start">
                            <span className="text-xs font-bold text-gray-200 font-legal">{entity.name}</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                             <span className="text-[8px] text-gray-500">{entity.type}</span>
                        </div>
                    </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Right Column: Analysis & Scenarios & Contracts */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Main Text */}
            <div className="glass-panel p-6 rounded-xl border border-quantum-500/20">
                <h3 className="text-base font-bold text-quantum-100 flex items-center gap-2 mb-4">
                <FileText size={18} className="text-quantum-400" /> 
                Q-LEX Executive Synthesis
                </h3>
                <p className="text-gray-300 leading-relaxed font-light mb-6 font-legal text-justify text-sm" dir="auto">{result.summary}</p>
                <div className="prose prose-invert prose-sm max-w-none border-t border-gray-800 pt-4 font-legal text-justify text-xs" dir="auto">
                    <div dangerouslySetInnerHTML={{ __html: result.rawAnalysis.replace(/\n/g, '<br/>').replace(/##/g, '') }} />
                </div>
            </div>
            
            {/* Agent Swarm Reports */}
            {result.agentReports && result.agentReports.length > 0 && (
                <div className="glass-panel p-5 rounded-xl border border-orange-500/20">
                    <h3 className="text-sm font-bold text-orange-100 flex items-center gap-2 mb-3">
                        <Bot size={16} className="text-orange-400" /> 
                        Swarm Findings
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                        {result.agentReports.slice(0, 2).map((agent, idx) => (
                            <div key={idx} className="bg-slate-900/40 p-3 rounded border border-orange-500/10 flex items-start gap-3">
                                <div className="mt-1"><Bot size={14} className="text-gray-500"/></div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="font-bold text-xs text-gray-200">{agent.name}</h4>
                                        <span className="text-[9px] text-orange-400 bg-orange-900/20 px-1 rounded">{agent.specialization}</span>
                                    </div>
                                    <ul className="space-y-1">
                                        {agent.findings.slice(0, 2).map((finding, i) => (
                                            <li key={i} className="text-[10px] text-gray-400 font-legal">
                                                - {finding}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Contract Analysis Section (Conditional) */}
            {result.contractAnalysis?.isContract && (
                <div className="glass-panel p-5 rounded-xl border border-yellow-500/20">
                    <h3 className="text-sm font-bold text-yellow-100 flex items-center gap-2 mb-3">
                        <FileCheck size={16} className="text-yellow-400" /> 
                        Contract Scan
                    </h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                        {result.contractAnalysis.clauses.map((clause, idx) => (
                            <div key={idx} className="bg-slate-900/40 p-2 rounded border border-slate-800">
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`text-[9px] px-1 py-0.5 rounded border font-bold ${getRiskColor(clause.riskLevel)}`}>
                                        {clause.riskLevel} Risk
                                    </span>
                                    <span className="text-[9px] text-gray-500 uppercase">{clause.category}</span>
                                </div>
                                <p className="text-xs text-gray-300 mb-1 font-legal">"{clause.text}"</p>
                                <p className="text-[10px] text-gray-500 italic border-l-2 border-slate-700 pl-2">{clause.analysis}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            {/* Quantum RAG Citations */}
            {result.quantumCitations && result.quantumCitations.length > 0 && (
                <div className="glass-panel p-4 rounded-xl border border-gray-800">
                    <h4 className="text-[10px] font-mono text-gray-500 mb-2 flex items-center gap-2 uppercase">
                        <Database size={10}/> Quantum RAG Citations
                    </h4>
                    <ul className="space-y-1">
                        {result.quantumCitations.map((cite, idx) => (
                            <li key={idx} className="text-[10px] text-quantum-300 font-mono border-l-2 border-quantum-900 pl-2 truncate">
                                {cite.startsWith('http') ? <a href={cite} target="_blank" rel="noopener noreferrer" className="hover:text-quantum-400 underline">{cite}</a> : cite}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AnalysisDashboard;