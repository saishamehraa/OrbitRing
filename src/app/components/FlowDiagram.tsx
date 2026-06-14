import { ArrowRight, User, Lock, ShoppingCart, CreditCard, AlertTriangle, CheckCircle } from "lucide-react";

const panelStyle = {
  background: "linear-gradient(135deg, rgba(14,11,28,0.95), rgba(26,21,53,0.6))",
  border: "1px solid rgba(139, 92, 246, 0.2)",
  boxShadow: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(139,92,246,0.08)",
};

export function FlowDiagram() {
  const currentFlow = [
    { icon: User, label: "User", accent: "#8b5cf6" },
    { icon: Lock, label: "Authentication", accent: "#34d399" },
    { icon: ShoppingCart, label: "Checkout", accent: "#a855f7" },
    { icon: CreditCard, label: "Payment", accent: "#8b5cf6" },
    { icon: CheckCircle, label: "Success", accent: "#34d399" },
  ];

  const futureFlow = [
    { icon: User, label: "User", accent: "#8b5cf6", warning: false },
    { icon: ShoppingCart, label: "Checkout", accent: "#fbbf24", warning: true },
    { icon: CreditCard, label: "Payment", accent: "#f87171", warning: true },
    { icon: AlertTriangle, label: "Unauthorized Access", accent: "#f87171", warning: false },
  ];

  return (
    <div className="space-y-6">
      {/* Current State */}
      <div className="rounded-sm p-6" style={panelStyle}>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-4 h-4 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px rgba(52,211,153,0.6)" }} />
          <h3
            className="text-base font-bold tracking-widest uppercase text-emerald-300"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            Current Flow — Protected
          </h3>
        </div>
        <div className="flex items-center justify-center gap-3 flex-wrap py-8">
          {currentFlow.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex items-center gap-3">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className="w-16 h-16 flex items-center justify-center"
                    style={{
                      background: `${step.accent}15`,
                      border: `1px solid ${step.accent}50`,
                      clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                      boxShadow: `0 0 12px ${step.accent}30`,
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: step.accent }} />
                  </div>
                  <span className="text-xs text-violet-300/70 tracking-wide text-center max-w-[80px]">{step.label}</span>
                </div>
                {index < currentFlow.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-violet-500/50 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>
        <div
          className="mt-2 p-4 rounded-sm"
          style={{ background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.2)" }}
        >
          <p className="text-sm text-emerald-300/80">✓ Authentication layer ensures only authorized users can access checkout</p>
          <p className="text-sm text-emerald-300/80 mt-1">✓ Payment processing protected by session validation</p>
        </div>
      </div>

      {/* Future State */}
      <div className="rounded-sm p-6" style={panelStyle}>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-4 h-4 rounded-full bg-red-400 animate-pulse" style={{ boxShadow: "0 0 8px rgba(248,113,113,0.7)" }} />
          <h3
            className="text-base font-bold tracking-widest uppercase text-red-300"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            Future Flow — After Change
          </h3>
        </div>
        <div className="flex items-center justify-center gap-3 flex-wrap py-8">
          {futureFlow.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex items-center gap-3">
                <div className="flex flex-col items-center gap-2 relative">
                  {step.warning && (
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full animate-pulse" style={{ boxShadow: "0 0 6px rgba(239,68,68,0.8)" }} />
                  )}
                  <div
                    className={`w-16 h-16 flex items-center justify-center ${step.warning ? "animate-pulse" : ""}`}
                    style={{
                      background: `${step.accent}15`,
                      border: `1px solid ${step.accent}50`,
                      clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                      boxShadow: step.warning ? `0 0 16px ${step.accent}50` : `0 0 8px ${step.accent}20`,
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: step.accent }} />
                  </div>
                  <span className="text-xs text-violet-300/70 tracking-wide text-center max-w-[80px]">{step.label}</span>
                </div>
                {index < futureFlow.length - 1 && (
                  <ArrowRight className="w-5 h-5 flex-shrink-0" style={{ color: step.warning ? "#f87171" : "rgba(139,92,246,0.5)" }} />
                )}
              </div>
            );
          })}
        </div>
        <div
          className="mt-2 p-4 rounded-sm space-y-1"
          style={{ background: "rgba(248,113,113,0.06)", border: "1px solid rgba(248,113,113,0.25)" }}
        >
          <p className="text-sm text-red-300/80">✗ No authentication layer — anyone can access checkout endpoint</p>
          <p className="text-sm text-red-300/80">✗ Payment processing exposed to unauthorized requests</p>
          <p className="text-sm text-red-300/80">✗ User impersonation possible via arbitrary user IDs</p>
        </div>
      </div>

      {/* Impact Summary */}
      <div
        className="rounded-sm p-6"
        style={{
          background: "linear-gradient(135deg, rgba(220,38,38,0.1), rgba(251,146,60,0.06))",
          border: "1px solid rgba(239,68,68,0.25)",
        }}
      >
        <h4
          className="text-base font-bold tracking-widest uppercase text-red-300 mb-5"
          style={{ fontFamily: "'Rajdhani', sans-serif" }}
        >
          Behavioral Impact
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h5 className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">Before (Current)</h5>
            <ul className="space-y-2 text-sm text-violet-300/70">
              <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs text-emerald-400">1</span> User logs in</li>
              <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs text-emerald-400">2</span> Session validated</li>
              <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs text-emerald-400">3</span> Checkout authorized</li>
              <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs text-emerald-400">4</span> Payment processed securely</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h5 className="text-xs font-semibold tracking-widest uppercase text-red-400 mb-3">After (Proposed)</h5>
            <ul className="space-y-2 text-sm text-red-300/70">
              <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center text-xs text-red-400">1</span> User (or attacker) sends request</li>
              <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center text-xs text-red-400">2</span> No session check ⚠️</li>
              <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center text-xs text-red-400">3</span> Checkout processes any request ⚠️</li>
              <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center text-xs text-red-400">4</span> Unauthorized payment possible ⚠️</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
