import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  Search, 
  AlertTriangle, 
  UserCheck, 
  Clock, 
  Activity,
  TextCursorInput,
  Info,
  ChevronRight,
  ShieldCheck,
  BrainCircuit,
  Loader2
} from 'lucide-react';
import { analyzeText, AnalysisResult } from './services/gemini';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async () => {
    if (!inputText.trim()) return;
    
    setIsAnalyzing(true);
    setError(null);
    try {
      const data = await analyzeText(inputText);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0E] text-[#E4E3E0] font-sans selection:bg-[#4F46E5] selection:text-white">
      {/* HUD Header */}
      <header className="border-b border-[#2A2A2D] p-6 sticky top-0 bg-[#0D0D0E]/80 backdrop-blur-md z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#4F46E5]/10 rounded-lg border border-[#4F46E5]/20">
              <ShieldAlert className="w-6 h-6 text-[#4F46E5]" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight uppercase">Forensic Linguist</h1>
              <p className="text-[10px] text-[#8E9299] font-mono uppercase tracking-widest">Psychological Threat Analysis Unit</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-[#4F46E5] font-mono">SYSTEM_STATUS</span>
              <span className="text-xs font-mono uppercase">Operational</span>
            </div>
            <div className="w-12 h-1 bg-[#2A2A2D] rounded-full overflow-hidden">
              <div className="w-full h-full bg-[#4F46E5] animate-pulse" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Input Section */}
          <section className="lg:col-span-12 xl:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TextCursorInput className="w-4 h-4 text-[#4F46E5]" />
                  <h2 className="text-sm font-mono uppercase tracking-wider">Evidence_Input</h2>
                </div>
                <button 
                  onClick={() => setInputText("Subject: URGENT: Your Apple Account will be PERMANENTLY DELETED in 2 hours.\n\nFrom: Apple Security Team <security-alert@verify-apple-secure.com>\n\nDear Customer,\n\nOur system detected unauthorized login attempts to your Apple ID. To protect your privacy and personal data, your account has been temporarily locked. If you do not verify your identity within 2 hours, your account and all associated iCloud data will be permanently deleted to prevent further breach.\n\nClick here to verify now: http://verify-apple-secure.com/auth/login\n\nfailure to act will result in loss of access to your photos, contacts, and emails.\n\nApple Security Support")}
                  className="text-[10px] text-[#4F46E5] hover:text-[#4338CA] font-mono border border-[#4F46E5]/30 px-2 py-1 rounded hover:bg-[#4F46E5]/10 transition-all uppercase tracking-widest"
                >
                  Load_Sample_Data
                </button>
              </div>
              <div className="relative group">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="PASTE TEXT HERE (Phishing emails, suspicious messages, etc.)"
                  className="w-full h-[400px] bg-[#151619] border border-[#2A2A2D] rounded-xl p-6 text-sm font-mono leading-relaxed focus:outline-none focus:border-[#4F46E5] transition-all resize-none placeholder:text-[#3F3F46]"
                />
                <div className="absolute top-0 right-0 p-4 opacity-20 group-focus-within:opacity-100 transition-opacity">
                  <div className="text-[10px] font-mono text-[#4F46E5]">RAW_LOG_ENTRY</div>
                </div>
              </div>
            </div>

            <button
              onClick={handleAnalysis}
              disabled={isAnalyzing || !inputText.trim()}
              className="w-full py-4 bg-[#4F46E5] hover:bg-[#4338CA] disabled:bg-[#2A2A2D] disabled:text-[#3F3F46] rounded-xl font-bold transition-all flex items-center justify-center gap-3 overflow-hidden relative"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="uppercase tracking-widest text-sm">Processing Analysis...</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span className="uppercase tracking-widest text-sm">Analyze Linguistic Patterns</span>
                </>
              )}
            </button>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <p className="text-xs text-red-500 font-mono">{error}</p>
              </div>
            )}
          </section>

          {/* Results Section */}
          <section className="lg:col-span-12 xl:col-span-7">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <BrainCircuit className="w-4 h-4 text-[#4F46E5]" />
                    <h2 className="text-sm font-mono uppercase tracking-wider">Psychological_Threat_Profile</h2>
                  </div>

                  {/* Header Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <MetricCard 
                      icon={<Activity className="w-4 h-4 text-[#4F46E5]" />}
                      label="Emotional Pressure"
                      value={`${result.emotionalPressure}/10`}
                      color={result.emotionalPressure > 7 ? 'text-red-500' : result.emotionalPressure > 4 ? 'text-orange-500' : 'text-[#4F46E5]'}
                    />
                    <MetricCard 
                      icon={result.authorityImpersonation.detected ? <UserCheck className="w-4 h-4 text-red-500" /> : <ShieldCheck className="w-4 h-4 text-green-500" />}
                      label="Authority Impersonation"
                      value={result.authorityImpersonation.detected ? 'DETECTED' : 'NOT DETECTED'}
                      color={result.authorityImpersonation.detected ? 'text-red-500' : 'text-green-500'}
                    />
                  </div>

                  {/* Detailed Profile */}
                  <div className="bg-[#151619] border border-[#2A2A2D] rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                       <ShieldAlert className="w-32 h-32" />
                    </div>
                    <div className="relative z-10 space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                           <Info className="w-4 h-4 text-[#4F46E5]" />
                           <h3 className="text-xs font-mono uppercase tracking-widest text-[#8E9299]">Analysis Summary</h3>
                        </div>
                        <p className="text-lg font-light leading-relaxed">
                          {result.threatProfile}
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#2A2A2D]">
                        <div className="space-y-4">
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#8E9299]">Psychological Triggers</h4>
                          <div className="flex flex-wrap gap-2">
                            {result.psychologicalTriggers.map((trigger, idx) => (
                              <span key={idx} className="px-3 py-1 bg-[#2A2A2D] rounded-full text-[10px] font-mono uppercase tracking-wider border border-white/5">
                                {trigger}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-4">
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#8E9299]">Authority Context</h4>
                          <p className="text-xs text-[#8E9299] leading-relaxed">
                            {result.authorityImpersonation.explanation}
                            {result.authorityImpersonation.mimickedEntity && (
                              <span className="block mt-2 font-mono text-[#4F46E5]">Target: {result.authorityImpersonation.mimickedEntity}</span>
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Urgency Phrases */}
                  <div className="bg-[#151619] border border-[#2A2A2D] rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Clock className="w-4 h-4 text-orange-500" />
                      <h3 className="text-xs font-mono uppercase tracking-widest text-[#8E9299]">Artificial Urgency Detection</h3>
                    </div>
                    <div className="space-y-2">
                      {result.urgencyPhrases.map((phrase, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 bg-[#0D0D0E] border border-[#2A2A2D] rounded-lg group hover:border-orange-500/50 transition-colors">
                          <ChevronRight className="w-3 h-3 text-[#4F46E5]" />
                          <span className="text-sm font-mono text-orange-400">"{phrase}"</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              ) : isAnalyzing ? (
                <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-6">
                  <div className="relative">
                    <div className="w-24 h-24 border-2 border-[#4F46E5]/20 rounded-full animate-ping absolute inset-0" />
                    <div className="w-24 h-24 border-b-2 border-[#4F46E5] rounded-full animate-spin" />
                    <BrainCircuit className="w-10 h-10 text-[#4F46E5] absolute inset-0 m-auto" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-mono uppercase tracking-widest">Scanning Linguistics</h3>
                    <p className="text-sm text-[#8E9299] max-w-xs mx-auto italic">
                      Cross-referencing psychological manipulation patterns in global threat database...
                    </p>
                  </div>
                </div>
              ) : (
                <div className="h-full border-2 border-dashed border-[#2A2A2D] rounded-3xl flex flex-col items-center justify-center p-12 text-center">
                  <ShieldAlert className="w-16 h-16 text-[#2A2A2D] mb-6" />
                  <h3 className="text-xl font-medium mb-4">Awaiting Input Data</h3>
                  <p className="text-[#8E9299] max-w-sm mx-auto text-sm leading-relaxed">
                    Paste the suspicious text content into the Evidence Input area and initiate patterns scan to generate a Psychological Threat Profile.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </section>

        </div>
      </main>

      {/* Footer Info */}
      <footer className="border-t border-[#2A2A2D] p-12 mt-12 bg-[#0D0D0E]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 opacity-40 grayscale hover:grayscale-0 transition-all">
          <div className="flex gap-12 font-mono text-[10px] uppercase tracking-widest">
            <div className="space-y-2">
              <span className="block text-[#4F46E5]">Forensic_Node</span>
              <span>AIS_DEVI3FS3S</span>
            </div>
            <div className="space-y-2">
              <span className="block text-[#4F46E5]">Analysis_Eng</span>
              <span>Gemini-3-Flash</span>
            </div>
          </div>
          <p className="text-[10px] text-center md:text-right font-mono uppercase tracking-[0.2em] leading-loose">
            Disclaimer: This tool is for behavioral research and digital literacy training. <br/>
            Always verify identity via official out-of-band communication channels.
          </p>
        </div>
      </footer>
    </div>
  );
}

function MetricCard({ icon, label, value, color }: { icon: ReactNode, label: string, value: string, color: string }) {
  return (
    <div className="bg-[#151619] border border-[#2A2A2D] rounded-xl p-4 flex items-center justify-between group hover:border-[#4F46E5]/40 transition-colors">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-[#0D0D0E] rounded-lg">
          {icon}
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#8E9299]">{label}</span>
      </div>
      <span className={`text-sm font-mono font-bold ${color}`}>{value}</span>
    </div>
  );
}
