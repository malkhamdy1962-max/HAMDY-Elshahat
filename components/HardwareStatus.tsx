import React, { useEffect, useState } from 'react';
import { Cpu, Server, Bot, Grid, ShieldCheck } from 'lucide-react';
import { HardwareNode } from '../types';

const HardwareStatus: React.FC = () => {
  const [quantumNodes, setQuantumNodes] = useState<HardwareNode[]>([
    { name: 'IBM Quantum 127-qubit Eagle', status: 'Online', load: 42, type: 'QPU' },
    { name: 'Google Quantum AI Willow', status: 'Online', load: 38, type: 'QPU' },
    { name: 'AraLegal-BERT Engine', status: 'Online', load: 85, type: 'Algorithm' },
    { name: 'CAMeLBERT Dialect Core', status: 'Online', load: 45, type: 'Algorithm' },
  ]);

  const [securityNodes, setSecurityNodes] = useState<HardwareNode[]>([
    { name: 'NIST-PQC Kyber-1024', status: 'Secure', load: 95, type: 'Security' },
    { name: 'QKD Quantum Key Dist.', status: 'Active', load: 60, type: 'Security' },
    { name: 'Quantum Privacy Shield', status: 'Online', load: 22, type: 'Security' },
  ]);

  const [agentNodes, setAgentNodes] = useState<HardwareNode[]>([
    { name: 'Quantum RAG Agent', status: 'Online', load: 92, type: 'Agent' },
    { name: 'Gemini 2.5 Pro Core', status: 'Online', load: 78, type: 'Agent' },
    { name: 'Contract Review Agent', status: 'Online', load: 45, type: 'Agent' },
    { name: 'Litigation QML Agent', status: 'Online', load: 30, type: 'Agent' },
    { name: 'Compliance Agent', status: 'Online', load: 20, type: 'Agent' },
  ]);

  // Live Telemetry Stream
  useEffect(() => {
    const interval = setInterval(() => {
      setQuantumNodes(prev => prev.map(node => ({
        ...node,
        load: Math.min(100, Math.max(10, node.load + (Math.random() * 15 - 7.5)))
      })));
      setSecurityNodes(prev => prev.map(node => ({
        ...node,
        load: Math.min(100, Math.max(20, node.load + (Math.random() * 10 - 5)))
      })));
      setAgentNodes(prev => prev.map(node => ({
        ...node,
        load: Math.min(100, Math.max(5, node.load + (Math.random() * 25 - 12.5)))
      })));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const renderBar = (load: number, colorClass: string) => (
    <div className="flex-1 bg-gray-800 h-1.5 rounded-full overflow-hidden">
      <div 
        className={`h-full transition-all duration-700 ease-out ${colorClass}`}
        style={{ width: `${load}%` }}
      ></div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Quantum Processors Column */}
      <div className="glass-panel p-5 rounded-lg border-l-4 border-l-quantum-500 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-4 opacity-5"><Cpu size={80} /></div>
         <h3 className="text-xs font-mono text-quantum-400 uppercase tracking-widest mb-4 flex items-center gap-2">
           <Cpu size={14} /> Quantum Core & LLMs
         </h3>
         <div className="space-y-3 relative z-10">
           {quantumNodes.map(node => (
             <div key={node.name} className="flex flex-col space-y-1">
               <div className="flex justify-between items-center text-[10px] font-bold text-quantum-100 uppercase">
                 <span>{node.name}</span>
                 <span className="text-green-400">{node.status}</span>
               </div>
               <div className="flex items-center gap-2">
                 {renderBar(node.load, 'bg-gradient-to-r from-quantum-500 to-blue-600 shadow-[0_0_10px_rgba(6,182,212,0.5)]')}
                 <span className="text-[9px] font-mono text-gray-500 w-6 text-right">{Math.round(node.load)}%</span>
               </div>
             </div>
           ))}
         </div>
      </div>

      {/* Security Framework Column */}
      <div className="glass-panel p-5 rounded-lg border-l-4 border-l-green-500 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-4 opacity-5"><ShieldCheck size={80} /></div>
         <h3 className="text-xs font-mono text-green-400 uppercase tracking-widest mb-4 flex items-center gap-2">
           <ShieldCheck size={14} /> Post-Quantum Security
         </h3>
         <div className="space-y-3 relative z-10">
           {securityNodes.map(node => (
             <div key={node.name} className="flex flex-col space-y-1">
               <div className="flex justify-between items-center text-[10px] font-bold text-gray-200 uppercase">
                 <span>{node.name}</span>
                 <span className="text-green-300">{node.status}</span>
               </div>
               <div className="flex items-center gap-2">
                 {renderBar(node.load, 'bg-gradient-to-r from-green-500 to-emerald-600 shadow-[0_0_10px_rgba(16,185,129,0.5)]')}
                 <span className="text-[9px] font-mono text-gray-500 w-6 text-right">{Math.round(node.load)}%</span>
               </div>
             </div>
           ))}
         </div>
      </div>

      {/* Multi-Agent Swarm Column */}
      <div className="glass-panel p-5 rounded-lg border-l-4 border-l-orange-500 relative overflow-hidden md:col-span-2 lg:col-span-1">
         <div className="absolute top-0 right-0 p-4 opacity-5"><Bot size={80} /></div>
         <h3 className="text-xs font-mono text-orange-400 uppercase tracking-widest mb-4 flex items-center gap-2">
           <Grid size={14} /> Multi-Agent Swarm (2025)
         </h3>
         <div className="space-y-3 relative z-10">
           {agentNodes.map(node => (
             <div key={node.name} className="flex flex-col space-y-1">
               <div className="flex justify-between items-center text-[10px] font-bold text-gray-200 uppercase">
                 <span>{node.name}</span>
                 <span className="text-orange-300">{node.status}</span>
               </div>
               <div className="flex items-center gap-2">
                 {renderBar(node.load, 'bg-gradient-to-r from-orange-500 to-red-600 shadow-[0_0_8px_rgba(249,115,22,0.5)]')}
                 <span className="text-[9px] font-mono text-gray-500 w-6 text-right">{Math.round(node.load)}%</span>
               </div>
             </div>
           ))}
         </div>
      </div>
    </div>
  );
};

export default HardwareStatus;