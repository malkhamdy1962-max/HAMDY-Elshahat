import React, { useState, useEffect, useRef } from 'react';
import HardwareStatus from './components/HardwareStatus';
import QuantumLoader from './components/QuantumLoader';
import AnalysisDashboard from './components/AnalysisDashboard';
import { analyzeLegalCase } from './services/geminiService';
import { EngineStatus, AnalysisResult } from './types';
import { Upload, Cpu, Zap, Mic, Paperclip, Send, Activity, X, Globe, Fingerprint, ChevronUp, ChevronDown, User, Bot, StopCircle, Sparkles, FileText } from 'lucide-react';

const SAMPLE_CASE = `نزاع تعاقدي بين شركة "النيل للإنشاءات" (المدعي) وشركة "الأهرام للتطوير العقاري". تأخر التسليم 3 أشهر بسبب "القوة القاهرة". المطلوب: تحليل احتمالية تطبيق الشرط الجزائي.`;

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string | AnalysisResult;
  timestamp: Date;
  isThinking?: boolean;
}

const App: React.FC = () => {
  const [inputData, setInputData] = useState<string>('');
  const [imageBase64, setImageBase64] = useState<string | undefined>(undefined);
  const [imageName, setImageName] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<EngineStatus>(EngineStatus.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [showHardware, setShowHardware] = useState(false);
  
  // Chat History State
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Audio Refs
  const sendSound = useRef<HTMLAudioElement | null>(null);
  const receiveSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize dummy sounds (in a real app, load real assets)
    // For now, we simulate visual feedback which is robust enough
  }, []);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, status]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [inputData]);

  // Voice Recognition Logic
  const startListening = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.lang = 'ar-EG'; 
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputData(prev => (prev ? prev + " " : "") + transcript);
      };
      recognition.start();
    } else {
      setError("Voice input requires a Chrome-based browser.");
      setTimeout(() => setError(null), 3000);
    }
  };

  const processFile = (file: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setImageBase64(base64String.split(',')[1]);
      setImageName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) processFile(file);
  };

  const handleStop = () => {
      if (status === EngineStatus.PROCESSING) {
          setStatus(EngineStatus.IDLE);
          // Remove the "thinking" message
          setMessages(prev => prev.filter(m => !m.isThinking));
      }
  };

  const runQuantumAnalysis = async () => {
    if ((!inputData.trim() && !imageBase64) || status === EngineStatus.PROCESSING) return;

    const currentInput = inputData;
    const currentImage = imageBase64;
    const currentImageName = imageName;

    // 1. Add User Message
    const userMsg: Message = {
        id: Date.now().toString(),
        type: 'user',
        content: currentInput + (currentImageName ? ` [Attached: ${currentImageName}]` : ''),
        timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    
    // Clear Input
    setInputData('');
    setImageBase64(undefined);
    setImageName(undefined);
    if (textareaRef.current) textareaRef.current.style.height = '44px';

    // 2. Set Thinking State
    setStatus(EngineStatus.PROCESSING);
    // Add temporary thinking message
    const thinkingId = 'thinking-' + Date.now();
    setMessages(prev => [...prev, { id: thinkingId, type: 'bot', content: '', timestamp: new Date(), isThinking: true }]);

    try {
      // playSendSound(); // Simulate sound
      const analysis = await analyzeLegalCase(currentInput, currentImage);
      
      // 3. Replace Thinking with Result
      setMessages(prev => prev.map(msg => {
          if (msg.id === thinkingId) {
              return { ...msg, content: analysis, isThinking: false };
          }
          return msg;
      }));
      setStatus(EngineStatus.COMPLETE);
      // playReceiveSound(); // Simulate sound

    } catch (err: any) {
      // Replace thinking with error
      setMessages(prev => prev.map(msg => {
          if (msg.id === thinkingId) {
              return { ...msg, content: `Error: ${err.message || "Quantum Interference detected."}`, isThinking: false }; // Simplified error content for now
          }
          return msg;
      }));
      setError(err.message || "Quantum Interference detected.");
      setStatus(EngineStatus.ERROR);
      setTimeout(() => setError(null), 5000);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      runQuantumAnalysis();
    }
  };

  const suggestionChips = [
      { label: 'تحليل عقد مقاولات', icon: <FileText size={12}/>, prompt: SAMPLE_CASE },
      { label: 'قانونية الكريبتو', icon: <Bot size={12}/>, prompt: 'ما هو الموقف القانوني للعملات المشفرة في مصر 2025؟' },
      { label: 'مسؤولية الذكاء الاصطناعي', icon: <Cpu size={12}/>, prompt: 'من يتحمل المسؤولية الجنائية عن أخطاء الذكاء الاصطناعي في الجراحة الطبية؟' },
  ];

  return (
    <div className="flex flex-col h-[100dvh] bg-quantum-900 text-gray-200 font-sans overflow-hidden relative selection:bg-quantum-500 selection:text-white">
      
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none z-0">
         <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px] animate-pulse"></div>
         <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-quantum-500/10 rounded-full blur-[120px] animate-pulse"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]"></div>
      </div>

      {/* Header */}
      <header className="absolute top-0 w-full z-50 px-6 py-4 flex justify-between items-start pointer-events-none">
        <div className="flex flex-col pointer-events-auto">
           <h1 className="text-2xl font-bold tracking-tighter text-white font-mono flex items-center gap-2 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
             <Zap size={20} className="text-quantum-400 fill-quantum-400" />
             Q-LEX <span className="text-quantum-400">ARCHITECT</span>
           </h1>
           <span className="text-[10px] font-mono text-gray-500 tracking-[0.3em] uppercase opacity-70 pl-7">2025 Legal Intelligence</span>
        </div>

        <button 
            onClick={() => setShowHardware(!showHardware)}
            className={`pointer-events-auto flex items-center gap-2 px-4 py-2 rounded-full border transition-all text-xs font-bold font-mono z-50 backdrop-blur-md shadow-lg ${showHardware ? 'bg-quantum-500/20 border-quantum-500 text-quantum-300' : 'bg-slate-900/50 border-white/10 text-gray-400 hover:border-white/30 hover:bg-white/5'}`}
        >
            <Activity size={14} className={showHardware ? "animate-pulse" : ""} />
            {showHardware ? 'HIDE TELEMETRY' : 'SYSTEM STATUS'}
        </button>
      </header>

      {/* Hardware Overlay */}
      <div className={`absolute top-20 right-6 z-40 transition-all duration-500 ease-in-out origin-top-right ${showHardware ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
          <div className="w-[400px] shadow-2xl shadow-black/80 rounded-xl overflow-hidden backdrop-blur-xl">
             <HardwareStatus />
          </div>
      </div>

      {/* Error Toast */}
      <div className={`absolute top-24 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${error ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
          <div className="bg-red-500/10 border border-red-500/50 text-red-200 px-6 py-3 rounded-full shadow-[0_0_30px_rgba(239,68,68,0.3)] backdrop-blur-md flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              <span className="font-mono text-sm">{error}</span>
          </div>
      </div>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto relative z-10 scroll-smooth px-4 pb-48 pt-32" id="chat-container">
        <div className="max-w-4xl mx-auto min-h-full flex flex-col justify-end">
            
            {/* Empty State Hero */}
            {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center text-center space-y-10 pb-10 animate-fade-in select-none">
                    <div className="relative group cursor-default">
                        <div className="w-32 h-32 bg-gradient-to-tr from-slate-800 to-slate-900 rounded-[2rem] rotate-45 border border-white/5 flex items-center justify-center shadow-[0_0_80px_rgba(34,211,238,0.15)] group-hover:shadow-[0_0_120px_rgba(34,211,238,0.25)] transition-all duration-700">
                             <div className="w-24 h-24 bg-black/40 rounded-2xl flex items-center justify-center backdrop-blur-md relative overflow-hidden">
                                 <div className="absolute inset-0 bg-gradient-to-br from-quantum-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                 <Cpu size={48} className="text-quantum-400 -rotate-45 relative z-10 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                             </div>
                        </div>
                        {/* Orbitals */}
                        <div className="absolute inset-[-20px] border border-dashed border-gray-700/30 rounded-full animate-spin-slow pointer-events-none"></div>
                        <div className="absolute inset-[-40px] border border-dashed border-gray-800/30 rounded-full animate-[spin_8s_linear_infinite_reverse] pointer-events-none"></div>
                    </div>
                    
                    <div className="space-y-4 max-w-lg">
                        <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 font-legal tracking-tight">
                            الذكاء القانوني الكمي
                        </h2>
                        <p className="text-gray-400 text-lg font-light leading-relaxed font-arabic">
                            نظام تشغيل قانوني متكامل.
                            <br/>
                            <span className="text-sm opacity-60 font-mono">Powered by Gemini 2.5 Pro & IBM Eagle</span>
                        </p>
                    </div>
                </div>
            )}

            {/* Message Stream */}
            <div className="space-y-8">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex w-full ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
                        <div className={`flex gap-4 max-w-[90%] md:max-w-[85%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            
                            {/* Avatar */}
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 shadow-lg ${msg.type === 'user' ? 'bg-slate-800 text-gray-300' : 'bg-gradient-to-br from-quantum-500 to-purple-600 text-white shadow-[0_0_15px_rgba(34,211,238,0.3)]'}`}>
                                {msg.type === 'user' ? <User size={16}/> : <Bot size={16}/>}
                            </div>

                            {/* Content Bubble */}
                            <div className={`relative ${msg.type === 'user' ? 'chat-bubble-user p-4 text-right' : 'chat-bubble-bot w-full'}`}>
                                {msg.type === 'user' ? (
                                    <p className="text-gray-200 font-arabic leading-relaxed text-sm md:text-base whitespace-pre-wrap">{msg.content as string}</p>
                                ) : (
                                    <div className="w-full">
                                        {msg.isThinking ? (
                                            <div className="p-4 bg-slate-900/50 rounded-2xl border border-white/5 backdrop-blur-sm w-fit">
                                                <div className="flex items-center gap-3">
                                                    <span className="relative flex h-3 w-3">
                                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-quantum-400 opacity-75"></span>
                                                      <span className="relative inline-flex rounded-full h-3 w-3 bg-quantum-500"></span>
                                                    </span>
                                                    <span className="text-xs font-mono text-quantum-400 animate-pulse">
                                                        PROCESSING QUANTUM TENSORS...
                                                    </span>
                                                </div>
                                                <div className="mt-3">
                                                    <QuantumLoader message="" />
                                                </div>
                                            </div>
                                        ) : (
                                            typeof msg.content === 'object' ? (
                                                <AnalysisDashboard result={msg.content as AnalysisResult} />
                                            ) : (
                                                <div className="p-4 bg-red-900/20 border border-red-500/30 rounded-xl text-red-200 font-mono text-xs">
                                                    {msg.content as string}
                                                </div>
                                            )
                                        )}
                                    </div>
                                )}
                                <div className={`text-[10px] text-gray-600 mt-2 font-mono ${msg.type === 'user' ? 'text-right' : 'text-left'}`}>
                                    {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>
        </div>
      </main>

      {/* Bottom Floating Chat Bar */}
      <div className="absolute bottom-0 w-full z-50 bg-gradient-to-t from-quantum-900 via-quantum-900/95 to-transparent pt-12 pb-6 px-4">
        <div className="max-w-3xl mx-auto relative group">
            
            {/* Suggestion Chips (Only show if idle) */}
            {status === EngineStatus.IDLE && (
                <div className="flex gap-2 mb-3 overflow-x-auto pb-1 scrollbar-hide justify-center">
                    {suggestionChips.map((chip, idx) => (
                        <button 
                            key={idx}
                            onClick={() => setInputData(chip.prompt)}
                            className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700/80 border border-white/5 rounded-full text-[11px] text-gray-300 transition-all hover:scale-105 hover:border-quantum-500/30 whitespace-nowrap backdrop-blur-md"
                        >
                            {chip.icon}
                            <span>{chip.label}</span>
                        </button>
                    ))}
                </div>
            )}

            {/* Glowing Border Effect */}
            <div className="absolute -inset-[1px] bg-gradient-to-r from-quantum-500 via-purple-500 to-quantum-500 rounded-[24px] opacity-20 group-hover:opacity-50 transition duration-700 blur-sm"></div>
            
            <div className="relative bg-slate-950/90 backdrop-blur-2xl rounded-[23px] border border-white/10 p-2 flex flex-col gap-2 shadow-2xl ring-1 ring-white/5">
                
                {/* Image Preview Tag */}
                {imageBase64 && (
                    <div className="mx-2 mt-2 p-2 bg-slate-800/50 rounded-lg flex items-center justify-between border border-white/5 animate-fade-in">
                        <div className="flex items-center gap-2">
                             <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center">
                                 <Zap size={14} className="text-yellow-400"/>
                             </div>
                             <span className="text-xs text-gray-300 font-mono truncate max-w-[200px]">{imageName}</span>
                        </div>
                        <button onClick={() => {setImageBase64(undefined); setImageName(undefined);}} className="p-1 hover:bg-white/10 rounded-full text-gray-500 hover:text-white transition-colors">
                            <X size={14} />
                        </button>
                    </div>
                )}

                {/* Input Area */}
                <div className="flex items-end gap-2 p-1 pl-2">
                    {/* Attach Button */}
                    <label className="p-2.5 rounded-xl hover:bg-white/10 text-gray-400 hover:text-quantum-400 cursor-pointer transition-colors" title="Attach Document (Quantum OCR)">
                        <Paperclip size={20} />
                        <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                    </label>

                    {/* Text Area */}
                    <textarea 
                        ref={textareaRef}
                        value={inputData}
                        onChange={(e) => setInputData(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={status === EngineStatus.PROCESSING ? "Processing quantum tensors..." : "Type your legal query... (Shift+Enter for new line)"}
                        disabled={status === EngineStatus.PROCESSING}
                        className="flex-1 bg-transparent border-none outline-none text-gray-100 placeholder-gray-500 font-arabic text-base resize-none py-3 custom-scrollbar min-h-[44px] max-h-[150px]"
                        rows={1}
                        dir="auto"
                    />

                    {/* Mic Button */}
                    <button 
                        onClick={startListening}
                        className={`p-2.5 rounded-xl transition-all ${isListening ? 'bg-red-500/20 text-red-400 animate-pulse' : 'hover:bg-white/10 text-gray-400 hover:text-white'}`}
                        title="Voice Input"
                        disabled={status === EngineStatus.PROCESSING}
                    >
                        <Mic size={20} />
                    </button>

                    {/* Send / Stop Button */}
                    <button 
                        onClick={status === EngineStatus.PROCESSING ? handleStop : runQuantumAnalysis}
                        disabled={(!inputData.trim() && !imageBase64) && status !== EngineStatus.PROCESSING}
                        className={`p-2.5 rounded-xl transition-all duration-300 ${
                            status === EngineStatus.PROCESSING 
                            ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30' 
                            : (!inputData.trim() && !imageBase64) 
                                ? 'bg-slate-800 text-gray-600 cursor-not-allowed' 
                                : 'bg-gradient-to-tr from-quantum-600 to-purple-600 text-white shadow-lg hover:shadow-quantum-500/40 hover:scale-105 active:scale-95'
                        }`}
                        title={status === EngineStatus.PROCESSING ? "Stop Generation" : "Execute Analysis"}
                    >
                        {status === EngineStatus.PROCESSING ? (
                            <div className="flex items-center gap-1 px-1">
                                <span className="animate-spin w-4 h-4 border-2 border-red-400/30 border-t-red-400 rounded-full"></span>
                            </div>
                        ) : (
                            <Send size={20} className={inputData ? "ml-0.5" : ""} />
                        )}
                    </button>
                </div>
            </div>
            
            {/* Footer Text */}
            <div className="text-center mt-3 opacity-60 hover:opacity-100 transition-opacity">
                <p className="text-[9px] text-gray-500 font-mono flex items-center justify-center gap-2 tracking-wider">
                    <Globe size={10} /> 
                    <span>SECURE QUANTUM LINK: ACTIVE</span>
                    <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_#22c55e]"></span>
                    <span className="mx-1">|</span>
                    <Fingerprint size={10} />
                    <span>NIST-PQC ENCRYPTED</span>
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default App;