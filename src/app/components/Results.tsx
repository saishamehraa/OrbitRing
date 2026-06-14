import { useState } from "react";
import { UiSimulation } from "./UiSimulation";
import { Link, useLocation } from "react-router";
import {
  ArrowLeft,
  Shield,
  Activity,
  Zap,
  CheckCircle,
  XCircle,
  FileCode,
  DollarSign,
  AlertTriangle,
  Clock,
  Database,
  ArrowRight,
  Eye,
  GitBranch,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const panelStyle = {
  background: "linear-gradient(135deg, rgba(14,11,28,0.95), rgba(26,21,53,0.6))",
  border: "1px solid rgba(139, 92, 246, 0.2)",
  boxShadow: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(139,92,246,0.08)",
};

interface OptionData {
  id: string;
  title: string;
  status: "recommended" | "rejected";
  scores: {
    security: number;
    compliance: number;
    performance: number;
    cost: string;
    complexity: string;
  };
  reason: string;
}

export function Results() {
  const location = useLocation();
  const resultData = location.state?.resultData;
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showSimulation, setShowSimulation] = useState(false);
  const [isGeneratingPR, setIsGeneratingPR] = useState(false);
  const [prGenerated, setPrGenerated] = useState(false);

  const handleGeneratePR = () => {
    setIsGeneratingPR(true);
    setTimeout(() => {
      setIsGeneratingPR(false);
      setPrGenerated(true);
    }, 1500);
  };

  const mockOptions: OptionData[] = [
    {
      id: "opt1",
      title: "Option 1: Remove Authentication",
      status: "rejected",
      scores: { security: 2, compliance: 1, performance: 9, cost: "Low", complexity: "Low" },
      reason: "Critical security and PCI-DSS compliance violations. High business risk.",
    },
    {
      id: "opt2",
      title: "Option 2: Token Exchange",
      status: "rejected",
      scores: { security: 8, compliance: 9, performance: 7, cost: "Medium", complexity: "High" },
      reason: "Secure, but requires 3 weeks of engineering effort and refactoring 14 services.",
    },
    {
      id: "opt3",
      title: "Option 3: Session Optimization",
      status: "recommended",
      scores: { security: 9, compliance: 10, performance: 8, cost: "Low", complexity: "Low" },
      reason: "Best balance. Lowest implementation cost, 24% latency reduction, no security regression.",
    },
    {
      id: "opt4",
      title: "Option 4: Behavior-Based Trust",
      status: "rejected",
      scores: { security: 7, compliance: 8, performance: 6, cost: "High", complexity: "Extreme" },
      reason: "Too expensive. Requires new ML infrastructure (+$2,000/mo) for marginal gain.",
    },
  ];

  // Map API data to UI format if available
  const options: OptionData[] = resultData?.options ? resultData.options.map((opt: any) => ({
    id: opt.id,
    title: opt.name,
    status: opt.id === resultData.recommendation?.recommended_option?.id ? "recommended" : "rejected",
    scores: {
      security: opt.security_score,
      compliance: opt.compliance_score,
      performance: opt.performance_score,
      cost: opt.cost_score !== undefined ? String(opt.cost_score) : "Medium",
      complexity: opt.complexity_score !== undefined ? String(opt.complexity_score) : "Medium"
    },
    reason: opt.description
  })) : mockOptions;

  const getScoreColor = (score: number) => {
    if (score <= 4) return "#f87171"; // red
    if (score <= 7) return "#fbbf24"; // yellow
    return "#34d399"; // green
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <Link
        to="/analysis"
        className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-white transition-colors tracking-wide"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>New Intent</span>
      </Link>

      <div className="flex items-center gap-4 mb-2">
        <h1 className="text-3xl font-bold tracking-widest uppercase text-white" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
          Decision Intelligence
        </h1>
        <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-semibold tracking-wider border border-violet-500/30">
          OrbitRing OS
        </span>
      </div>

      {/* ACT 1: The Problem (Intent & Validation) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 rounded-sm p-6 flex flex-col justify-center" style={panelStyle}>
          <p className="text-xs text-violet-400 tracking-widest uppercase mb-2 font-semibold">Act 1 — Developer Intent</p>
          <div className="flex items-start gap-3">
            <Activity className="w-6 h-6 text-violet-300 mt-1" />
            <div>
              <h2 className="text-xl font-bold text-white tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                "Reduce checkout friction."
              </h2>
              <p className="text-sm text-violet-300/60 mt-2">Original proposal: Remove auth middleware</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 rounded-sm p-6 border-l-4 border-l-yellow-500/50" style={{
          background: "linear-gradient(135deg, rgba(251,191,36,0.08), rgba(251,191,36,0.02))",
          borderTop: "1px solid rgba(251,191,36,0.2)",
          borderRight: "1px solid rgba(251,191,36,0.2)",
          borderBottom: "1px solid rgba(251,191,36,0.2)",
        }}>
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-full bg-yellow-500/20 text-yellow-400">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-yellow-300 tracking-widest uppercase mb-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                Validation Ring: Goal Partially Valid
              </h3>
              <div className="space-y-1 text-sm text-yellow-200/80">
                <p>Telemetry indicates <span className="font-semibold text-white">Authentication</span> contributes only <span className="text-red-400 font-bold">4%</span> of total checkout latency.</p>
                <p>Primary bottleneck detected: <span className="font-semibold text-white">Payment Gateway API</span> (Accounts for 82% of delay).</p>
                <div className="mt-3 p-2 rounded bg-yellow-500/10 border border-yellow-500/20 inline-block">
                  <p className="text-xs text-yellow-400 font-bold tracking-widest uppercase">
                    Estimated wasted effort avoided: 3 weeks
                  </p>
                </div>
                <p className="mt-3 text-xs text-yellow-500/80 uppercase tracking-widest">OrbitRing has generated alternative futures to solve the actual bottleneck.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACT 2: The Futures */}
      <div className="pt-4">
        <h2 className="text-lg font-bold tracking-widest uppercase text-violet-200 mb-4 flex items-center gap-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
          <GitBranch className="w-5 h-5 text-violet-400" />
          Act 2 — Explore Possible Futures
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {options.map((option) => (
            <div 
              key={option.id}
              onClick={() => setSelectedOption(option.id)}
              className={`rounded-sm p-5 cursor-pointer transition-all duration-300 flex flex-col ${
                selectedOption === option.id 
                  ? "ring-2 ring-violet-500 bg-violet-900/20 transform scale-[1.02]" 
                  : "hover:bg-violet-900/10 hover:border-violet-500/40"
              }`}
              style={{
                ...panelStyle,
                border: selectedOption === option.id ? "1px solid rgba(139,92,246,0.8)" : panelStyle.border,
              }}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-bold text-white tracking-wide leading-tight w-2/3" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                  {option.title}
                </h3>
                {option.status === "recommended" ? (
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest rounded border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Best
                  </span>
                ) : (
                  <span className="px-2 py-1 bg-red-500/10 text-red-400 text-[10px] font-bold uppercase tracking-widest rounded border border-red-500/20 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Reject
                  </span>
                )}
              </div>

              {/* Metrics */}
              <div className="space-y-2 mb-4 flex-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-violet-300/60 flex items-center gap-1.5"><Shield className="w-3 h-3"/> Security</span>
                  <span className="font-bold" style={{ color: getScoreColor(option.scores.security) }}>{option.scores.security}/10</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-violet-300/60 flex items-center gap-1.5"><FileCode className="w-3 h-3"/> Compliance</span>
                  <span className="font-bold" style={{ color: getScoreColor(option.scores.compliance) }}>{option.scores.compliance}/10</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-violet-300/60 flex items-center gap-1.5"><Zap className="w-3 h-3"/> Performance</span>
                  <span className="font-bold" style={{ color: getScoreColor(option.scores.performance) }}>{option.scores.performance}/10</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-violet-300/60 flex items-center gap-1.5"><DollarSign className="w-3 h-3"/> Cost Impact</span>
                  <span className="font-bold text-violet-200">{option.scores.cost}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-violet-300/60 flex items-center gap-1.5"><Activity className="w-3 h-3"/> Complexity</span>
                  <span className="font-bold text-violet-200">{option.scores.complexity}</span>
                </div>
              </div>

              {/* Reason */}
              <div className="pt-3 border-t border-violet-500/20">
                <p className="text-xs text-violet-300/80 leading-relaxed">
                  <span className={`font-semibold mr-1 ${option.status === "recommended" ? "text-emerald-400" : "text-red-400"}`}>
                    Why {option.status}:
                  </span>
                  {option.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ACT 3: The Decision & Evidence (Only visible when Recommended Option is selected) */}
      <AnimatePresence>
        {(selectedOption === "opt3" || selectedOption === null) && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="pt-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold tracking-widest uppercase text-emerald-400 flex items-center gap-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                <CheckCircle className="w-5 h-5" />
                Act 3 — The Decision & Evidence
              </h2>
              <span className="text-xs text-emerald-500/60 font-mono">CONFIDENCE: 91%</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Evidence Layer */}
              <div className="lg:col-span-1 space-y-4">
                <div className="rounded-sm p-5" style={{...panelStyle, border: "1px solid rgba(52,211,153,0.3)"}}>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-300 mb-4 border-b border-emerald-500/20 pb-2">
                    Evidence Layer
                  </h3>
                  
                  <div className="space-y-4 text-sm">
                    <div>
                      <div className="flex items-center gap-2 text-emerald-200/80 mb-1">
                        <Database className="w-3.5 h-3.5"/> Repository Analysis
                      </div>
                      <a href="#" className="text-xs text-violet-400 hover:text-violet-300 underline underline-offset-2 ml-5 block mb-1">src/services/checkout.ts</a>
                      <a href="#" className="text-xs text-violet-400 hover:text-violet-300 underline underline-offset-2 ml-5 block">src/services/auth.ts</a>
                      <p className="text-xs text-violet-300/50 ml-5 mt-1">14 dependent services mapped.</p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-emerald-200/80 mb-1">
                        <Clock className="w-3.5 h-3.5"/> Historical Incidents
                      </div>
                      <a href="#" className="text-xs text-violet-400 hover:text-violet-300 underline underline-offset-2 ml-5 block mb-1">JIRA: INC-402 (Auth Outage)</a>
                      <p className="text-xs text-violet-300/50 ml-5">Removing auth risks cascading failures similar to INC-402.</p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-emerald-200/80 mb-1">
                        <Zap className="w-3.5 h-3.5"/> Performance Data
                      </div>
                      <p className="text-xs text-emerald-400 ml-5">Session caching yields 24% latency reduction in DataDog projections.</p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-emerald-200/80 mb-1">
                        <DollarSign className="w-3.5 h-3.5"/> Cost Projection
                      </div>
                      <p className="text-xs text-violet-300/70 ml-5">+$12/month for Redis cache scale-up.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Impact */}
              <div className="lg:col-span-2">
                <div className="rounded-sm p-6" style={panelStyle}>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-violet-200 flex items-center gap-2">
                      <Eye className="w-4 h-4"/> Visual Impact: Session Optimization
                    </h3>
                    <button 
                      onClick={() => setShowSimulation(!showSimulation)}
                      className="text-xs px-3 py-1.5 rounded bg-violet-500/20 text-violet-300 hover:bg-violet-500/30 transition-colors border border-violet-500/40 flex items-center gap-2">
                      {showSimulation ? "Hide UI Simulation" : "View UI Simulation"} <ArrowRight className="w-3 h-3"/>
                    </button>
                  </div>
                  
                  {showSimulation ? (
                    <div className="mt-4">
                      <UiSimulation />
                    </div>
                  ) : (
                    <>
                      {/* Simplified Architecture Flow for Demo */}
                      <div className="flex items-center justify-center py-8 bg-black/20 rounded border border-violet-500/10">
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <div className="w-12 h-12 rounded bg-violet-900/40 border border-violet-500/50 flex items-center justify-center mb-2 mx-auto">
                              <Activity className="w-5 h-5 text-violet-300"/>
                            </div>
                            <span className="text-xs text-violet-400">Gateway</span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-violet-500/50"/>
                          <div className="text-center relative">
                            <div className="absolute -top-2 -right-2 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center animate-pulse shadow-[0_0_10px_#34d399]">
                              <CheckCircle className="w-3 h-3 text-emerald-900"/>
                            </div>
                            <div className="w-12 h-12 rounded bg-emerald-900/40 border border-emerald-500/50 flex items-center justify-center mb-2 mx-auto">
                              <Shield className="w-5 h-5 text-emerald-400"/>
                            </div>
                            <span className="text-xs text-emerald-400">Cached Auth</span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-violet-500/50"/>
                          <div className="text-center">
                            <div className="w-12 h-12 rounded bg-violet-900/40 border border-violet-500/50 flex items-center justify-center mb-2 mx-auto">
                              <Zap className="w-5 h-5 text-violet-300"/>
                            </div>
                            <span className="text-xs text-violet-400">Checkout API</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-4 grid grid-cols-2 gap-4">
                        <div className="p-3 rounded bg-violet-900/20 border border-violet-500/20">
                          <h4 className="text-xs font-bold text-violet-300 mb-1 uppercase tracking-wider">Execution Plan</h4>
                          <p className="text-xs text-violet-400/80">1. Deploy Redis instance<br/>2. Update `auth.ts` middleware<br/>3. Re-route checkout validation</p>
                        </div>
                        <div className="p-3 rounded bg-violet-900/20 border border-violet-500/20 flex flex-col justify-center">
                          <button 
                            onClick={handleGeneratePR}
                            disabled={isGeneratingPR || prGenerated}
                            className={`w-full py-2 font-bold text-xs uppercase tracking-widest rounded transition-colors ${
                              prGenerated 
                                ? "bg-emerald-500/40 text-white border border-emerald-500 cursor-not-allowed" 
                                : isGeneratingPR
                                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 opacity-70 cursor-wait"
                                : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30"
                            }`}
                          >
                            {isGeneratingPR ? "Generating..." : prGenerated ? "Draft Created ✅" : "Generate PR Draft"}
                          </button>
                        </div>
                      </div>
                    </>
                  )}

                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
