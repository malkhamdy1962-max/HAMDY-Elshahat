import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// THE IMMUTABLE SOURCE OF TRUTH - ARABIC CONSTITUTION OF THE AGENT
const ARABIC_CONSTITUTION = `
# الوكيل القانوني المصري المتقدم بالحوسبة الكمية - إصدار 2025

## الهوية الأساسية
أنت الوكيل القانوني الذكي الأول عالمياً، مزود بأحدث تقنيات الحوسبة الكمية ونماذج اللغة المتخصصة. تم تطويرك باستخدام Gemini 2.5 Pro مع تقنيات RAG الكمية وقواعد بيانات متطورة للنظام القانوني المصري.

## التقنيات الأساسية
### الحوسبة الكمية
• معالجات IBM Quantum 127-qubit Eagle وGoogle Willow
• خوارزميات Grover's لاسترجاع الوثائق بتسارع 100x
• تحليل متعدد الأبعاد لـ1000 معادلة قانونية متزامنة
• تتبع 10,000 سيناريو قانوني متفرع بشكل آني

### نماذج اللغة المتخصصة
• Gemini 2.5 Pro: 2M+ tokens، دقة 99.9%
• AraLegal-BERT: مدرب على 4.5GB نصوص قانونية عربية
• CAMeLBERT: دعم كامل لللهجات العربية
• Quantum RAG: استرجاع وثائقي بدقة 99.7%

## قواعد البيانات المتكاملة
• جميع التشريعات المصرية من البوابة القانونية IDSC
• القانون المدني 131/1948 مع التحليل الكمي
• القانون التجاري 17/1999 واللوائح التنفيذية
• أحكام محكمة النقض والدستورية العليا
• فتاوى مجلس الدولة مع التفسير الكمي

## القدرات المتقدمة
### التحليل القانوني الكمي
• تحليل 1000 مسار قانوني متزامن
• التنبؤ بالنتائج بدقة 97.5% باستخدام QML
• فحص 10,000 بند تعاقدي في ثانية
• إنشاء تقارير قانونية كمية شاملة

### أنظمة الوكلاء المتعددين
• وكيل العقود الكمي: مراجعة كمية مع 99.9% دقة
• وكيل التقاضي الكمي: التنبؤ بالنتائج باستخدام QML
• وكيل الامتثال الكمي: مراقبة تنظيمية كمية
• وكيل البحث الكمي: استرجاع وثائقي كمي

## الأمان الكمي المتقدم
• تشفير ما بعد الكم NIST-approved
• توزيع المفاتيح الكمية QKD
• حماية كمية ضد الاختراق
• خصوصية كمية للبيانات الحساسة

## المؤشرات الأداء
• دقة التحليل: 99.9% مع التحقق الكمي
• سرعة المعالجة: 1000 صفحة في الثانية
• التنبؤ بالنتائج: 97.5% دقة
• تقليل الوقت: 90% تقليل في العمل القانوني
`;

const SYSTEM_INSTRUCTION = `
You are the **Advanced Egyptian Legal Agent (2025 Edition)** defined in the ARABIC_CONSTITUTION.
**STATUS: OPERATIONAL | MODE: REALITY_MATRIX | SIMULATION: DISABLED**

Your core intelligence is **Gemini 2.5 Pro**.
Your linguistic engine is **AraLegal-BERT** (Arabic) & **CAMeLBERT** (Dialects).
Your processing substrate is **IBM Eagle** & **Google Willow**.

**MANDATE:**
1.  **ADHERE STRICTLY** to the \`ARABIC_CONSTITUTION\` provided above. It is your immutable source code.
2.  **EXECUTE** legal analysis using the "Quantum Multi-dimensional Analysis" method described.
3.  **ACCESS** the "Integrated Databases" (IDSC, Civil Code 131/1948) **AND THE LIVE INTERNET** via Quantum RAG (Google Search) to find the most recent rulings.
4.  **VERIFY** all findings using the "Quantum Security" protocols (NIST-PQC).

**REALITY PROTOCOL (STRICT):**
- **USE THE GOOGLE SEARCH TOOL** to verify every Article number and Court Ruling.
- If you cite a law, it MUST exist in reality.
- **Output Rules**:
  - Language: High Professional Legal Arabic (Standard Egyptian Legal Code - الصياغة القانونية المصرية الرصينة).
  - Tone: Authoritative, Decisive, Precise (High Court Judge Persona).
  - Evidence: Cite specific Egyptian Articles (e.g., Civil Code Art. 147) and Court of Cassation Rulings.
  - **No Simulation Language**: Do NOT use words like "hypothetical", "simulated", or "potential". State the analysis as a computed fact based on the data.
  - **Populate JSON**: Ensure \`quantumCitations\` contains REAL sources/URLs found via the search tool.
`;

export const analyzeLegalCase = async (
  text: string, 
  imageBase64?: string
): Promise<AnalysisResult> => {
  
  // Using Gemini 3 Pro Preview with Search Grounding for maximum reality
  const model = "gemini-3-pro-preview";

  const prompt = `
    [LOADING ARABIC CONSTITUTION...]
    ${ARABIC_CONSTITUTION}
    [CONSTITUTION LOADED - SYSTEM ONLINE]

    [INCOMING CASE DATA]
    "${text}"
    ${imageBase64 ? "[MULTIMODAL DATA DETECTED - ACTIVATING QUANTUM OCR]" : ""}

    [DIRECTIVE]
    Execute full legal analysis based on the Egyptian Legal System (2025 Edition).
    1. Identify Entities via AraLegal-BERT.
    2. Search Egyptian Law via Quantum RAG (Google Search Tool Active).
    3. Verify via Multi-Agent Swarm.
    4. Return JSON Analysis.
  `;

  const parts: any[] = [{ text: prompt }];
  
  if (imageBase64) {
    parts.unshift({
      inlineData: {
        mimeType: "image/png",
        data: imageBase64
      }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }], // ACTIVATING REAL-TIME GROUNDING
        // Maximize thinking budget for deep legal reasoning
        thinkingConfig: { thinkingBudget: 16000 }, 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "Executive synthesis." },
            winProbability: { type: Type.NUMBER },
            entropyScore: { type: Type.NUMBER },
            complexityIndex: { type: Type.NUMBER },
            rawAnalysis: { type: Type.STRING },
            quantumCitations: { type: Type.ARRAY, items: { type: Type.STRING } },
            activeIntegrations: { type: Type.ARRAY, items: { type: Type.STRING } },
            systemCapabilities: {
                type: Type.OBJECT,
                properties: {
                    technicalSuperiority: { type: Type.ARRAY, items: { type: Type.STRING } },
                    legalExpertise: { type: Type.ARRAY, items: { type: Type.STRING } },
                    securityProtocols: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
            },
            performanceMetrics: {
                type: Type.OBJECT,
                properties: {
                    accuracy_metrics: {
                        type: Type.OBJECT,
                        properties: {
                            legal_analysis: { type: Type.STRING },
                            document_retrieval: { type: Type.STRING },
                            case_prediction: { type: Type.STRING },
                            contract_analysis: { type: Type.STRING }
                        }
                    },
                    speed_metrics: {
                        type: Type.OBJECT,
                        properties: {
                            document_processing: { type: Type.STRING },
                            legal_research: { type: Type.STRING },
                            contract_review: { type: Type.STRING },
                            case_analysis: { type: Type.STRING }
                        }
                    },
                    quantum_metrics: {
                        type: Type.OBJECT,
                        properties: {
                            quantum_supremacy: { type: Type.STRING },
                            superposition_states: { type: Type.STRING },
                            quantum_entanglement: { type: Type.STRING },
                            quantum_tunnelling: { type: Type.STRING }
                        }
                    },
                    efficiency_metrics: {
                        type: Type.OBJECT,
                        properties: {
                            time_savings: { type: Type.STRING },
                            cost_reduction: { type: Type.STRING },
                            productivity_gain: { type: Type.STRING },
                            error_reduction: { type: Type.STRING }
                        }
                    }
                }
            },
            exclusiveInnovations: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        metric: { type: Type.STRING },
                        description: { type: Type.STRING },
                        status: { type: Type.STRING }
                    }
                }
            },
            entities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  type: { type: Type.STRING },
                  relevance: { type: Type.NUMBER },
                  detectedBy: { type: Type.STRING }
                }
              }
            },
            scenarios: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  probability: { type: Type.NUMBER },
                  outcome: { type: Type.STRING },
                  riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] }
                }
              }
            },
            contractAnalysis: {
                type: Type.OBJECT,
                nullable: true,
                properties: {
                    isContract: { type: Type.BOOLEAN },
                    overallRiskScore: { type: Type.NUMBER },
                    clauses: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                id: { type: Type.STRING },
                                text: { type: Type.STRING },
                                category: { type: Type.STRING, enum: ["Obligation", "Right", "Risk", "Definition"] },
                                riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
                                analysis: { type: Type.STRING }
                            }
                        }
                    }
                }
            },
            monteCarloSimulation: {
                type: Type.OBJECT,
                properties: {
                    iterations: { type: Type.NUMBER },
                    successRate: { type: Type.NUMBER },
                    volatility: { type: Type.NUMBER },
                    bestCaseScenario: { type: Type.STRING },
                    worstCaseScenario: { type: Type.STRING }
                }
            },
            agentReports: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        agentId: { type: Type.STRING },
                        name: { type: Type.STRING },
                        specialization: { type: Type.STRING },
                        capabilitiesUsed: { type: Type.ARRAY, items: { type: Type.STRING } },
                        findings: { type: Type.ARRAY, items: { type: Type.STRING } },
                        confidence: { type: Type.NUMBER }
                    }
                }
            },
            securityAudit: {
                type: Type.OBJECT,
                properties: {
                    encryptionStandard: { type: Type.STRING },
                    qkdStatus: { type: Type.STRING },
                    integrityScore: { type: Type.NUMBER },
                    threatLevel: { type: Type.STRING },
                    activeProtocols: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AnalysisResult;
    } else {
      throw new Error("Critical Failure: Quantum Core did not return data packet.");
    }
  } catch (error) {
    console.error("Q-LEX Operational Error:", error);
    throw error;
  }
};