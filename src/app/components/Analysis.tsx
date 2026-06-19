import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DecisionHistory } from "./DecisionHistory";
import {
  Sparkles,
  ArrowRight,
  Code,
  RefreshCw,
  Trash2,
  GitBranch,
  Shield,
  AlertCircle,
  CheckCircle,
  Zap,
  Database
} from "lucide-react";
import { motion } from "motion/react";

const panelStyle = {
  background: "linear-gradient(135deg, rgba(14,11,28,0.95), rgba(26,21,53,0.7))",
  border: "1px solid rgba(139, 92, 246, 0.25)",
  boxShadow: "0 4px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(139,92,246,0.08)",
};

const inputStyle = {
  background: "rgba(139, 92, 246, 0.05)",
  border: "1px solid rgba(139, 92, 246, 0.3)",
  color: "#f0ebff",
};

export function Analysis() {
  const navigate = useNavigate();
  const [intent, setIntent] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [orbitStatus, setOrbitStatus] = useState<any>(null);

  useEffect(() => {
    fetch('/api/inspect')
      .then(res => res.json())
      .then(data => setOrbitStatus(data))
      .catch(err => console.error(err));
  }, []);

  const exampleIntents = [
    "Remove authentication middleware from Checkout API",
    "Upgrade React dependency to v19",
    "Delete /api/legacy-payment endpoint",
    "Add caching layer to Product Service",
    "Refactor User Service to microservices",
    "Change database schema for Orders table",
  ];

  const services = [
    "Authentication Service",
    "Checkout API",
    "Payment Service",
    "User Service",
    "Product Service",
    "Order Service",
    "Notification Service",
    "Analytics Service",
  ];

  const handleAnalyze = async () => {
    if (!intent.trim()) return;
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal: intent })
      });
      const data = await response.json();
      navigate("/results/new", { state: { resultData: data } });
    } catch (e) {
      console.error(e);
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 text-xs tracking-[0.2em] uppercase font-semibold text-violet-300 border border-violet-500/30 bg-violet-500/10">
          <Sparkles className="w-3 h-3" />
          AI-Powered Consequence Analysis
        </div>
        <h2
          className="text-5xl font-bold tracking-wider uppercase"
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            background: "linear-gradient(180deg, #ffffff 0%, #c4b5fd 50%, #8b5cf6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 24px rgba(139, 92, 246, 0.4))",
          }}
        >
          What do you want<br />to change?
        </h2>
        <p className="text-violet-300/70 tracking-wide">
          Describe your intended change and OrbitRing will show you the consequences
        </p>
      </div>

      {/* Orbit Status Card */}
      {orbitStatus && (
        <div className="rounded-sm p-4 flex items-center justify-between" style={{ background: "rgba(16, 185, 129, 0.05)", border: "1px solid rgba(16, 185, 129, 0.3)" }}>
          <div className="flex items-center gap-3">
            <Database className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-sm font-bold text-emerald-400 tracking-wide">Orbit Status: {orbitStatus.status}</p>
              {orbitStatus.tables && (
                <p className="text-xs text-emerald-500/70">{Object.keys(orbitStatus.tables).length} Tables Found ({Object.keys(orbitStatus.tables).join(', ')})</p>
              )}
            </div>
          </div>
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      )}

      {/* Main Input Card */}
      <div className="rounded-sm p-8 space-y-6" style={panelStyle}>
        {/* Intent Input */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-xs font-semibold text-violet-300 tracking-widest uppercase">
            <Code className="w-3.5 h-3.5" />
            Change Intent
          </label>
          <textarea
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            placeholder="e.g., Remove authentication middleware from Checkout API"
            className="w-full h-32 px-4 py-3 rounded-sm text-sm resize-none outline-none transition-all placeholder-violet-500/40"
            style={inputStyle}
            onFocus={(e) => {
              (e.target as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.7)";
              (e.target as HTMLElement).style.boxShadow = "0 0 16px rgba(139, 92, 246, 0.2)";
            }}
            onBlur={(e) => {
              (e.target as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.3)";
              (e.target as HTMLElement).style.boxShadow = "none";
            }}
            disabled={isAnalyzing}
          />
        </div>

        {/* Service Selection */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-xs font-semibold text-violet-300 tracking-widest uppercase">
            <GitBranch className="w-3.5 h-3.5" />
            Target Service (Optional)
          </label>
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full px-4 py-3 rounded-sm text-sm outline-none transition-all"
            style={{ ...inputStyle, cursor: "pointer" }}
            disabled={isAnalyzing}
          >
            <option value="" style={{ background: "#0e0b1c", color: "#c4b5fd" }}>Auto-detect from intent</option>
            {services.map((service) => (
              <option key={service} value={service} style={{ background: "#0e0b1c", color: "#f0ebff" }}>
                {service}
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleAnalyze}
            disabled={!intent.trim() || isAnalyzing}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 text-white font-semibold tracking-widest uppercase text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
              boxShadow: intent.trim() && !isAnalyzing
                ? "0 0 24px rgba(139, 92, 246, 0.5), 0 4px 16px rgba(0,0,0,0.4)"
                : "none",
            }}
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Analyzing Consequences...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                Analyze Impact
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
          {intent && !isAnalyzing && (
            <button
              onClick={() => { setIntent(""); setSelectedService(""); }}
              className="px-4 py-3 rounded-sm text-violet-400 hover:text-white transition-all"
              style={{ border: "1px solid rgba(139, 92, 246, 0.3)", background: "rgba(139, 92, 246, 0.05)" }}
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Analysis Progress */}
      {isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-sm p-6"
          style={panelStyle}
        >
          <h3
            className="text-base font-bold tracking-widest uppercase text-violet-200 mb-5"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            Analysis in Progress
          </h3>
          <div className="space-y-4">
            {[
              { label: "Parsing intent", status: "complete" },
              { label: "Mapping repository context", status: "complete" },
              { label: "Analyzing dependencies", status: "complete" },
              { label: "Simulating consequences", status: "progress" },
              { label: "Evaluating governance", status: "pending" },
              { label: "Generating recommendations", status: "pending" },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.25 }}
                className="flex items-center gap-3"
              >
                {step.status === "complete" && (
                  <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "rgba(16, 185, 129, 0.2)", border: "1px solid rgba(16,185,129,0.5)" }}>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                )}
                {step.status === "progress" && (
                  <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "rgba(139, 92, 246, 0.2)", border: "1px solid rgba(139,92,246,0.5)", boxShadow: "0 0 8px rgba(139,92,246,0.4)" }}>
                    <RefreshCw className="w-3 h-3 text-violet-400 animate-spin" />
                  </div>
                )}
                {step.status === "pending" && (
                  <div className="w-5 h-5 rounded-full" style={{ border: "1px solid rgba(139,92,246,0.2)" }} />
                )}
                <div className="flex-1">
                  <span
                    className={`text-sm tracking-wide ${
                      step.status === "complete" ? "text-emerald-300" :
                      step.status === "progress" ? "text-violet-200" :
                      "text-violet-500/50"
                    }`}
                  >
                    {step.label}
                  </span>
                  {step.status === "progress" && (
                    <div className="mt-1.5 h-0.5 rounded-full overflow-hidden" style={{ background: "rgba(139,92,246,0.15)" }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: "linear-gradient(90deg, #7c3aed, #c084fc)" }}
                        initial={{ width: "0%" }}
                        animate={{ width: "65%" }}
                        transition={{ duration: 2, ease: "easeOut" }}
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Example Intents */}
      {!isAnalyzing && (
        <div className="space-y-4">
          <h3 className="text-xs font-semibold tracking-widest uppercase text-violet-400">Example Intents</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {exampleIntents.map((example, index) => (
              <button
                key={index}
                onClick={() => setIntent(example)}
                className="text-left px-4 py-3 rounded-sm text-sm text-violet-300 hover:text-white transition-all group"
                style={{
                  background: "rgba(139, 92, 246, 0.04)",
                  border: "1px solid rgba(139, 92, 246, 0.15)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.4)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(139, 92, 246, 0.1)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.15)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(139, 92, 246, 0.04)";
                }}
              >
                <div className="flex items-start gap-3">
                  <Code className="w-4 h-4 text-violet-500 mt-0.5 flex-shrink-0" />
                  <span className="leading-relaxed">{example}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Info Cards */}
      {!isAnalyzing && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: AlertCircle,
              title: "Consequence Mapping",
              desc: "Identifies all affected services, APIs, and workflows",
              accent: "#8b5cf6",
              border: "rgba(139, 92, 246, 0.3)",
              bg: "rgba(139, 92, 246, 0.06)",
            },
            {
              icon: GitBranch,
              title: "Impact Simulation",
              desc: "Visual before/after comparison of system behavior",
              accent: "#a855f7",
              border: "rgba(168, 85, 247, 0.3)",
              bg: "rgba(168, 85, 247, 0.06)",
            },
            {
              icon: Shield,
              title: "Governance Check",
              desc: "Security, compliance, and architecture validation",
              accent: "#ec4899",
              border: "rgba(236, 72, 153, 0.3)",
              bg: "rgba(236, 72, 153, 0.06)",
            },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                className="rounded-sm p-4"
                style={{ background: card.bg, border: `1px solid ${card.border}` }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${card.accent}20`,
                      clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: card.accent }} />
                  </div>
                  <div>
                    <h4
                      className="text-sm font-bold tracking-wide uppercase mb-1"
                      style={{ fontFamily: "'Rajdhani', sans-serif", color: card.accent }}
                    >
                      {card.title}
                    </h4>
                    <p className="text-xs text-violet-400/70 leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Decision History Component at the bottom */}
      {!isAnalyzing && (
        <div className="pt-8">
          <DecisionHistory />
        </div>
      )}
    </div>
  );
}
