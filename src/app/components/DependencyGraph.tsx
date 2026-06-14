import { GitBranch, AlertCircle } from "lucide-react";

const panelStyle = {
  background: "linear-gradient(135deg, rgba(14,11,28,0.95), rgba(26,21,53,0.6))",
  border: "1px solid rgba(139, 92, 246, 0.2)",
  boxShadow: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(139,92,246,0.08)",
};

export function DependencyGraph() {
  const nodes = [
    { id: "checkout", label: "Checkout API", level: 0, affected: true },
    { id: "payment", label: "Payment Service", level: 1, affected: true },
    { id: "order", label: "Order Service", level: 1, affected: true },
    { id: "inventory", label: "Inventory", level: 1, affected: true },
    { id: "notification", label: "Notification", level: 2, affected: true },
    { id: "email", label: "Email Service", level: 2, affected: true },
    { id: "analytics", label: "Analytics", level: 2, affected: true },
    { id: "fraud", label: "Fraud Detection", level: 1, affected: true },
    { id: "shipping", label: "Shipping", level: 2, affected: true },
    { id: "tax", label: "Tax Calculator", level: 2, affected: true },
  ];

  const levels = [
    nodes.filter(n => n.level === 0),
    nodes.filter(n => n.level === 1),
    nodes.filter(n => n.level === 2),
  ];

  const levelAccents = ["#ec4899", "#f87171", "#fb923c"];
  const levelLabels = ["Origin", "L1 — Direct Impact", "L2 — Cascade Impact"];

  return (
    <div className="rounded-sm p-6" style={panelStyle}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-violet-400" />
          <h3
            className="text-base font-bold tracking-widest uppercase text-violet-100"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            Service Dependency Graph
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-red-300">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>14 services affected</span>
        </div>
      </div>

      <div className="space-y-8 py-4">
        {levels.map((levelNodes, levelIndex) => (
          <div key={levelIndex}>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="px-3 py-1 text-xs font-semibold tracking-widest uppercase"
                style={{
                  background: `${levelAccents[levelIndex]}15`,
                  border: `1px solid ${levelAccents[levelIndex]}40`,
                  color: levelAccents[levelIndex],
                }}
              >
                {levelLabels[levelIndex]}
              </div>
              <div className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${levelAccents[levelIndex]}30, transparent)` }} />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {levelNodes.map((node) => (
                <div
                  key={node.id}
                  className="relative p-4 rounded-sm text-center"
                  style={{
                    background: `${levelAccents[levelIndex]}08`,
                    border: `1px solid ${levelAccents[levelIndex]}35`,
                    boxShadow: `0 0 12px ${levelAccents[levelIndex]}15`,
                  }}
                >
                  <div
                    className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full animate-pulse"
                    style={{ background: levelAccents[levelIndex], boxShadow: `0 0 6px ${levelAccents[levelIndex]}` }}
                  />
                  <p className="text-xs font-medium" style={{ color: levelAccents[levelIndex] + "cc" }}>
                    {node.label}
                  </p>
                  {node.level === 0 && (
                    <div className="mt-1 text-xs tracking-widest uppercase" style={{ color: levelAccents[0] + "80", fontSize: "0.6rem" }}>
                      Origin
                    </div>
                  )}
                </div>
              ))}
            </div>
            {levelIndex < levels.length - 1 && (
              <div className="flex justify-center my-4">
                <div className="flex flex-col items-center gap-0.5">
                  {[0, 1, 2, 3].map(i => (
                    <div key={i} className="w-px h-2" style={{ background: levelAccents[levelIndex + 1] + "60" }} />
                  ))}
                  <div className="w-0 h-0" style={{ borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: `6px solid ${levelAccents[levelIndex + 1]}60` }} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 grid grid-cols-1 md:grid-cols-3 gap-4" style={{ borderTop: "1px solid rgba(139,92,246,0.15)" }}>
        {[
          { label: "Direct Impact", value: "4", sub: "services", accent: "#f87171" },
          { label: "Indirect Impact", value: "10", sub: "services", accent: "#fb923c" },
          { label: "Cascade Risk", value: "High", sub: "3 levels deep", accent: "#fbbf24" },
        ].map((stat, i) => (
          <div
            key={i}
            className="p-3 rounded-sm"
            style={{
              background: `${stat.accent}08`,
              border: `1px solid ${stat.accent}30`,
            }}
          >
            <p className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: stat.accent }}>{stat.label}</p>
            <p className="text-2xl font-bold" style={{ fontFamily: "'Rajdhani', sans-serif", color: stat.accent, textShadow: `0 0 12px ${stat.accent}60` }}>{stat.value}</p>
            <p className="text-xs mt-0.5" style={{ color: stat.accent + "70" }}>{stat.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
