import { Target, Database, Server, Users, Globe } from "lucide-react";

const panelStyle = {
  background: "linear-gradient(135deg, rgba(14,11,28,0.95), rgba(26,21,53,0.6))",
  border: "1px solid rgba(139, 92, 246, 0.2)",
  boxShadow: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(139,92,246,0.08)",
};

export function BlastRadiusMap() {
  const impactZones = [
    {
      zone: "Critical",
      accent: "#f87171",
      items: [
        { icon: Server, label: "Checkout API", impact: "Direct" },
        { icon: Server, label: "Payment Service", impact: "Direct" },
        { icon: Database, label: "User Sessions DB", impact: "Direct" },
      ],
    },
    {
      zone: "High",
      accent: "#fb923c",
      items: [
        { icon: Server, label: "Order Service", impact: "Indirect" },
        { icon: Server, label: "Fraud Detection", impact: "Indirect" },
        { icon: Users, label: "Active Users", impact: "~250K" },
      ],
    },
    {
      zone: "Medium",
      accent: "#fbbf24",
      items: [
        { icon: Server, label: "Notification Service", impact: "Cascade" },
        { icon: Server, label: "Email Service", impact: "Cascade" },
        { icon: Globe, label: "API Gateway", impact: "Cascade" },
      ],
    },
  ];

  return (
    <div className="rounded-sm p-6" style={panelStyle}>
      <div className="flex items-center gap-2 mb-6">
        <Target className="w-4 h-4 text-red-400" />
        <h3
          className="text-base font-bold tracking-widest uppercase text-violet-100"
          style={{ fontFamily: "'Rajdhani', sans-serif" }}
        >
          Blast Radius Map
        </h3>
      </div>

      {/* Center Target Visualization */}
      <div className="flex items-center justify-center mb-10">
        <div className="relative w-72 h-72 flex items-center justify-center">
          {/* Ripple rings */}
          {[{ size: "w-72 h-72", color: "rgba(251,191,36,0.12)", delay: "0s" }, { size: "w-52 h-52", color: "rgba(251,146,60,0.18)", delay: "0.5s" }, { size: "w-36 h-36", color: "rgba(248,113,113,0.25)", delay: "1s" }].map((ring, i) => (
            <div
              key={i}
              className={`absolute ${ring.size} rounded-full animate-pulse`}
              style={{
                border: `1px solid ${ring.color.replace("0.", "0.5")}`,
                background: ring.color,
                animationDelay: ring.delay,
              }}
            />
          ))}

          {/* Center node */}
          <div
            className="relative z-10 w-20 h-20 flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #dc2626, #991b1b)",
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              boxShadow: "0 0 32px rgba(220,38,38,0.7), 0 0 60px rgba(220,38,38,0.3)",
            }}
          >
            <Server className="w-8 h-8 text-white" />
          </div>
        </div>
      </div>

      {/* Impact Zones */}
      <div className="space-y-6">
        {impactZones.map((zone, zoneIndex) => (
          <div key={zoneIndex}>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="px-3 py-0.5 text-xs font-semibold tracking-widest uppercase"
                style={{
                  background: `${zone.accent}15`,
                  border: `1px solid ${zone.accent}40`,
                  color: zone.accent,
                }}
              >
                {zone.zone} Impact Zone
              </div>
              <div className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${zone.accent}30, transparent)` }} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {zone.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <div
                    key={itemIndex}
                    className="p-4 rounded-sm transition-all hover:scale-[1.02]"
                    style={{
                      background: `${zone.accent}08`,
                      border: `1px solid ${zone.accent}30`,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = `${zone.accent}60`;
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 0 12px ${zone.accent}25`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = `${zone.accent}30`;
                      (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                        style={{
                          background: `${zone.accent}15`,
                          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                        }}
                      >
                        <Icon className="w-4 h-4" style={{ color: zone.accent }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{item.label}</p>
                        <p className="text-xs mt-0.5 tracking-wide" style={{ color: zone.accent + "80" }}>{item.impact}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-6" style={{ borderTop: "1px solid rgba(139,92,246,0.15)" }}>
        <div
          className="p-4 rounded-sm"
          style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.25)" }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-red-300 mb-2">Overall Blast Radius Assessment</p>
          <p className="text-sm text-red-300/70 leading-relaxed">
            This change will create a cascading effect across <span className="font-bold text-red-300">14 services</span>,
            impacting <span className="font-bold text-red-300">~250,000 active users</span> and creating{" "}
            <span className="font-bold text-red-300">3 critical trust boundary violations</span>. The ripple effect extends
            through 3 dependency levels, making rollback complex and risky.
          </p>
        </div>
      </div>
    </div>
  );
}
