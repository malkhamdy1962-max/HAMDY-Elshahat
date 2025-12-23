import React, { useState, useEffect } from 'react';

const QuantumLoader: React.FC<{ message: string }> = ({ message }) => {
  const [techDetails, setTechDetails] = useState("Initializing Quantum Core...");

  useEffect(() => {
    const steps = [
      "Authenticating via Quantum Key Distribution (QKD)...",
      "Encrypting Data Stream (NIST-PQC Kyber-1024)...",
      "Engaging IBM Eagle 127-qubit Processor...",
      "Connecting to Egyptian Court Database...",
      "Retrieving Global Legal Precedents...",
      "Executing Shor's Algorithm for Factorization...",
      "Processing 10,000 Monte Carlo Iterations...",
      "Optimizing Legal Strategy via Quantum Annealing...",
      "Synthesizing Gemini 3 Pro Reasoning..."
    ];
    let i = 0;
    const interval = setInterval(() => {
      setTechDetails(steps[i % steps.length]);
      i++;
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-6 p-12 glass-panel rounded-xl border border-quantum-500/30 bg-black/40 backdrop-blur-xl">
      <div className="relative w-32 h-32">
        {/* Core */}
        <div className="absolute inset-0 m-auto w-6 h-6 bg-white rounded-full shadow-[0_0_40px_rgba(34,211,238,0.8)] animate-pulse"></div>
        
        {/* Orbital 1 */}
        <div className="absolute inset-0 w-full h-full border-[1px] border-quantum-500/40 rounded-full animate-spin-slow"></div>
        
        {/* Orbital 2 - Offset */}
        <div className="absolute inset-0 w-24 h-24 m-auto border-[1px] border-purple-500/40 rounded-full animate-[spin_2s_linear_infinite_reverse]" style={{transform: 'rotateX(60deg)'}}></div>
        
        {/* Orbital 3 - Offset */}
        <div className="absolute inset-0 w-24 h-24 m-auto border-[1px] border-blue-500/40 rounded-full animate-[spin_3s_linear_infinite]" style={{transform: 'rotateY(60deg)'}}></div>
        
        {/* Shield Effect */}
        <div className="absolute inset-0 w-32 h-32 border border-green-500/20 rounded-full animate-pulse-fast"></div>

        {/* Particles */}
        <div className="absolute top-0 left-1/2 w-1 h-1 bg-quantum-400 rounded-full animate-ping"></div>
      </div>
      
      <div className="flex flex-col items-center gap-2">
        <div className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-quantum-400 to-purple-400 text-lg tracking-widest uppercase animate-pulse">
          EXECUTING
        </div>
        <div className="font-mono text-xs text-gray-400">
          {techDetails}
        </div>
      </div>
      
      <div className="w-full max-w-sm h-0.5 bg-gray-800 rounded-full overflow-hidden relative">
        <div className="absolute h-full w-1/3 bg-gradient-to-r from-transparent via-white to-transparent blur-[2px] animate-[translateX_1s_linear_infinite]"></div>
      </div>
    </div>
  );
};

export default QuantumLoader;