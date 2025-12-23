export enum EngineStatus {
  IDLE = 'IDLE',
  CALIBRATING = 'CALIBRATING',
  PROCESSING = 'PROCESSING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface LegalEntity {
  name: string;
  type: string; // e.g., "Plaintiff", "Statute", "Evidence"
  relevance: number; // 0-100
  detectedBy: string; // e.g., "AraLegal-BERT", "Jais Legal", "Gemini 3 Pro"
}

export interface Scenario {
  id: string;
  title: string;
  probability: number;
  outcome: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface ContractClause {
  id: string;
  text: string;
  category: 'Obligation' | 'Right' | 'Risk' | 'Definition';
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  analysis: string; // Brief QNLP analysis
}

export interface QuantumAgentReport {
  agentId: string;
  name: string;
  specialization: string;
  capabilitiesUsed: string[];
  findings: string[];
  confidence: number;
}

export interface SecurityAudit {
  encryptionStandard: string; // e.g., "NIST-PQC Kyber-1024"
  qkdStatus: 'Active' | 'Inactive' | 'Negotiating';
  integrityScore: number; // 0-100
  threatLevel: 'None' | 'Low' | 'Moderate' | 'High' | 'Critical';
  activeProtocols: string[]; // List of active protocols (e.g., "SHA-3", "Dilithium Signatures")
}

export interface Innovation {
  name: string;
  metric: string;
  description: string;
  status: 'Active' | 'Standby' | 'Optimizing';
}

export interface SystemCapabilities {
  technicalSuperiority: string[]; // e.g. "Quantum computing integration", "Multi-modal processing"
  legalExpertise: string[]; // e.g. "Complete Egyptian legal system coverage"
  securityProtocols: string[]; // e.g. "Quantum-resistant cryptography"
}

export interface PerformanceMetrics {
    accuracy_metrics: {
        legal_analysis: string;
        document_retrieval: string;
        case_prediction: string;
        contract_analysis: string;
    };
    speed_metrics: {
        document_processing: string;
        legal_research: string;
        contract_review: string;
        case_analysis: string;
    };
    quantum_metrics: {
        quantum_supremacy: string;
        superposition_states: string;
        quantum_entanglement: string;
        quantum_tunnelling: string;
    };
    efficiency_metrics: {
        time_savings: string;
        cost_reduction: string;
        productivity_gain: string;
        error_reduction: string;
    };
}

export interface AnalysisResult {
  summary: string;
  winProbability: number; // 0-100
  entropyScore: number; // 0-10 (Randomness/Chaos)
  complexityIndex: number; // 0-100
  entities: LegalEntity[];
  scenarios: Scenario[];
  rawAnalysis: string;
  quantumCitations: string[]; // List of references retrieved by Quantum RAG
  activeIntegrations?: string[]; // List of external quantum systems accessed
  
  // Real-time verification of competitive advantages used
  systemCapabilities?: SystemCapabilities;
  
  // Confirmed Performance Metrics for this session
  performanceMetrics?: PerformanceMetrics;

  // Exclusive Egyptian Legal Agent Innovations
  exclusiveInnovations?: Innovation[];

  // Contract Analysis Module
  contractAnalysis?: {
    isContract: boolean;
    clauses: ContractClause[];
    overallRiskScore: number;
  };

  // Monte Carlo Simulation Results
  monteCarloSimulation?: {
    iterations: number; // e.g., 10000
    successRate: number; // Percentage
    volatility: number; // 0-100 (how much outcomes vary)
    bestCaseScenario: string;
    worstCaseScenario: string;
  };

  // Quantum Multi-Agent Reports
  agentReports?: QuantumAgentReport[];

  // Quantum Security Framework Audit
  securityAudit?: SecurityAudit;
}

export interface HardwareNode {
  name: string;
  status: 'Online' | 'Offline' | 'Busy' | 'Secure';
  load: number;
  type: 'QPU' | 'Algorithm' | 'Agent' | 'Security';
}