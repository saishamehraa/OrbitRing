import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, RotateCcw, AlertTriangle, CheckCircle, Lock, ShoppingCart, User, ArrowRight } from "lucide-react";

const panelStyle = {
  background: "linear-gradient(135deg, rgba(14,11,28,0.95), rgba(26,21,53,0.6))",
  border: "1px solid rgba(139, 92, 246, 0.2)",
  boxShadow: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(139,92,246,0.08)",
};

const browserHeaderStyle = {
  background: "rgba(10, 8, 20, 0.8)",
  borderBottom: "1px solid rgba(139, 92, 246, 0.15)",
};

interface MockBrowserProps {
  title: string;
  url: string;
  children: React.ReactNode;
  warning?: boolean;
}

function MockBrowser({ title, url, children, warning }: MockBrowserProps) {
  return (
    <div
      className={`rounded-md overflow-hidden flex flex-col h-[400px] transition-all duration-300 ${
        warning ? "shadow-[0_0_20px_rgba(239,68,68,0.15)]" : "shadow-[0_0_20px_rgba(52,211,153,0.1)]"
      }`}
      style={{
        background: "rgba(15, 12, 30, 0.9)",
        border: warning ? "1px solid rgba(239, 68, 68, 0.3)" : "1px solid rgba(139, 92, 246, 0.2)",
      }}
    >
      {/* Browser Header */}
      <div className="flex items-center gap-3 px-4 py-2" style={browserHeaderStyle}>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex-1 flex justify-center">
          <div
            className="px-4 py-1 rounded-sm text-xs text-violet-300/70 tracking-wide font-mono flex items-center gap-2"
            style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(139,92,246,0.1)" }}
          >
            {warning ? <AlertTriangle className="w-3 h-3 text-red-400" /> : <Lock className="w-3 h-3 text-emerald-400" />}
            {url}
          </div>
        </div>
      </div>
      {/* Browser Content */}
      <div className="flex-1 relative overflow-hidden bg-[#0B0914] p-6 flex flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
}

export function UiSimulation() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(0); // 0: Start, 1: Action 1, 2: Action 2, 3: End

  // Auto-play logic
  useEffect(() => {
    if (isPlaying && step < 3) {
      const timer = setTimeout(() => {
        setStep((s) => s + 1);
      }, 1500);
      return () => clearTimeout(timer);
    } else if (step === 3) {
      setIsPlaying(false);
    }
  }, [isPlaying, step]);

  const handlePlay = () => {
    if (step === 3) setStep(0);
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStep(0);
  };

  // --- Views for Current Flow (Protected) ---
  const currentView = () => {
    if (step === 0) {
      return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center w-full max-w-xs">
          <Lock className="w-12 h-12 text-emerald-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-6 tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Login Required</h3>
          <div className="w-full space-y-3">
            <div className="h-10 w-full rounded bg-violet-900/20 border border-violet-500/20 flex items-center px-3 text-sm text-violet-300/50">Username</div>
            <div className="h-10 w-full rounded bg-violet-900/20 border border-violet-500/20 flex items-center px-3 text-sm text-violet-300/50">Password</div>
            <button className="w-full py-2.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 font-semibold tracking-wide hover:bg-emerald-500/30 transition-colors">
              Authenticate
            </button>
          </div>
        </motion.div>
      );
    }
    if (step === 1) {
      return (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center w-full max-w-xs">
          <CheckCircle className="w-12 h-12 text-emerald-400 mb-4" />
          <h3 className="text-xl font-bold text-emerald-300 mb-2 tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Authenticated</h3>
          <p className="text-sm text-violet-300/70 mb-6 text-center">Redirecting to checkout...</p>
          <div className="w-full h-1 bg-violet-900/30 rounded overflow-hidden">
            <motion.div className="h-full bg-emerald-400" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1 }} />
          </div>
        </motion.div>
      );
    }
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center w-full max-w-xs">
        <ShoppingCart className="w-12 h-12 text-violet-400 mb-4" />
        <h3 className="text-xl font-bold text-white mb-4 tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Secure Checkout</h3>
        <div className="w-full p-4 rounded bg-violet-900/10 border border-violet-500/20 mb-4">
          <div className="flex justify-between text-sm text-violet-200 mb-2"><span>Pro Plan (Annual)</span><span>$199.00</span></div>
          <div className="w-full h-[1px] bg-violet-500/20 my-2" />
          <div className="flex justify-between font-bold text-white"><span>Total</span><span>$199.00</span></div>
        </div>
        <button className="w-full py-2.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/50 font-semibold tracking-wide hover:bg-violet-500/30 transition-colors">
          Confirm Payment
        </button>
      </motion.div>
    );
  };

  // --- Views for Future Flow (Vulnerable) ---
  const futureView = () => {
    if (step === 0) {
      return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center w-full max-w-xs text-center">
          <User className="w-12 h-12 text-violet-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2 tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Anonymous User</h3>
          <p className="text-sm text-violet-300/70 mb-6">Attempting to access checkout directly...</p>
          <button className="w-full py-2.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/50 font-semibold tracking-wide flex justify-center items-center gap-2">
            Go to /checkout <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      );
    }
    // Skipped auth entirely, straight to checkout
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center w-full max-w-xs relative">
        <div className="absolute -top-6 text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/30 px-3 py-1 rounded animate-pulse tracking-widest uppercase">
          Auth Bypass Detected
        </div>
        <ShoppingCart className="w-12 h-12 text-red-400 mb-4 mt-4" />
        <h3 className="text-xl font-bold text-red-100 mb-4 tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Unsecured Checkout</h3>
        <div className="w-full p-4 rounded bg-red-900/10 border border-red-500/30 mb-4">
          <div className="flex justify-between text-sm text-red-200 mb-2"><span>Pro Plan (Annual)</span><span>$199.00</span></div>
          <div className="w-full h-[1px] bg-red-500/20 my-2" />
          <div className="flex justify-between font-bold text-white"><span>Total</span><span>$199.00</span></div>
        </div>
        <button className="w-full py-2.5 rounded bg-red-500/20 text-red-300 border border-red-500/50 font-semibold tracking-wide flex justify-center items-center gap-2">
          Process Unauthorized Payment
        </button>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Simulation Controls */}
      <div className="rounded-sm p-4 flex items-center justify-between" style={panelStyle}>
        <div>
          <h3 className="text-lg font-bold tracking-widest uppercase text-violet-100" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
            Consequence UI Simulation
          </h3>
          <p className="text-sm text-violet-300/70">Visualize the exact user flow before and after the proposed change.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="p-2 rounded bg-violet-900/30 text-violet-400 hover:text-white hover:bg-violet-800/50 transition-colors"
            title="Reset Simulation"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button
            onClick={handlePlay}
            disabled={isPlaying}
            className="flex items-center gap-2 px-4 py-2 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold tracking-wide hover:bg-emerald-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4" />
            {isPlaying ? "Simulating..." : step === 3 ? "Replay Simulation" : "Run Simulation"}
          </button>
        </div>
      </div>

      {/* Simulation Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current State Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <div className="w-3 h-3 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px rgba(52,211,153,0.6)" }} />
            <span className="font-bold tracking-widest uppercase text-emerald-300 text-sm" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
              Current Experience
            </span>
          </div>
          <MockBrowser 
            title="Current Flow" 
            url={step < 2 ? "https://app.orbitring.com/login" : "https://app.orbitring.com/checkout"}
          >
            <AnimatePresence mode="wait">
              <div key={`current-${step}`} className="w-full flex justify-center">
                {currentView()}
              </div>
            </AnimatePresence>
          </MockBrowser>
        </div>

        {/* Future State Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <div className="w-3 h-3 rounded-full bg-red-400 animate-pulse" style={{ boxShadow: "0 0 8px rgba(248,113,113,0.7)" }} />
            <span className="font-bold tracking-widest uppercase text-red-300 text-sm" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
              Future Experience (Impact)
            </span>
          </div>
          <MockBrowser 
            title="Future Flow" 
            url="https://app.orbitring.com/checkout"
            warning={step > 0}
          >
            <AnimatePresence mode="wait">
              <div key={`future-${step}`} className="w-full flex justify-center">
                {futureView()}
              </div>
            </AnimatePresence>
          </MockBrowser>
        </div>
      </div>
    </div>
  );
}
