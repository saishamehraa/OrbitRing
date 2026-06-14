import { Link } from "react-router";
import {
  ArrowRight,
  Shield,
  GitBranch,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Users,
  FileCode,
  Activity,
  Zap,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const panelStyle = {
  background: "linear-gradient(135deg, rgba(14,11,28,0.9), rgba(26,21,53,0.6))",
  border: "1px solid rgba(139, 92, 246, 0.2)",
  boxShadow: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(139,92,246,0.1)",
};

const glowButtonStyle = {
  background: "linear-gradient(135deg, #7c3aed, #a855f7)",
  boxShadow: "0 0 20px rgba(139, 92, 246, 0.5), 0 4px 16px rgba(0,0,0,0.4)",
};

export function Dashboard() {
  const recentAnalyses = [
    {
      id: "1",
      intent: "Remove authentication middleware from Checkout API",
      timestamp: "2 hours ago",
      risk: "high",
      decision: "reject",
      score: 2,
    },
    {
      id: "2",
      intent: "Upgrade React dependency to v19",
      timestamp: "5 hours ago",
      risk: "medium",
      decision: "approve",
      score: 7,
    },
    {
      id: "3",
      intent: "Add caching layer to Product Service",
      timestamp: "1 day ago",
      risk: "low",
      decision: "approve",
      score: 9,
    },
  ];

  const weeklyData = [
    { day: "Mon", analyses: 12, rejected: 3 },
    { day: "Tue", analyses: 19, rejected: 5 },
    { day: "Wed", analyses: 15, rejected: 2 },
    { day: "Thu", analyses: 22, rejected: 7 },
    { day: "Fri", analyses: 18, rejected: 4 },
    { day: "Sat", analyses: 8, rejected: 1 },
    { day: "Sun", analyses: 5, rejected: 0 },
  ];

  const riskDistribution = [
    { name: "Low Risk", value: 45, color: "#8b5cf6" },
    { name: "Medium Risk", value: 32, color: "#a855f7" },
    { name: "High Risk", value: 23, color: "#ec4899" },
  ];

  const stats = [
    { label: "Total Analyses", value: "1,247", icon: Activity, accent: "#8b5cf6" },
    { label: "High Risk Blocked", value: "89%", icon: Shield, accent: "#10b981" },
    { label: "Services Protected", value: "156", icon: GitBranch, accent: "#a855f7" },
    { label: "Teams Active", value: "23", icon: Users, accent: "#ec4899" },
  ];

  const getRiskBadgeStyle = (risk: string) => {
    switch (risk) {
      case "high": return "bg-red-500/15 text-red-300 border border-red-500/40";
      case "medium": return "bg-yellow-500/15 text-yellow-300 border border-yellow-500/40";
      case "low": return "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40";
      default: return "bg-violet-500/15 text-violet-300 border border-violet-500/40";
    }
  };

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case "approve": return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case "reject": return <XCircle className="w-4 h-4 text-red-400" />;
      default: return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm text-xs tracking-[0.2em] uppercase font-semibold text-violet-300 border border-violet-500/30 bg-violet-500/10 mb-2">
          <Zap className="w-3 h-3" />
          AI-Powered Consequence Intelligence
        </div>
        <h2
          className="text-6xl font-bold tracking-wider uppercase"
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            background: "linear-gradient(180deg, #ffffff 0%, #c4b5fd 60%, #8b5cf6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 30px rgba(139, 92, 246, 0.4))",
          }}
        >
          See the Future<br />of Your Change
        </h2>
        <p className="text-lg text-violet-300/80 max-w-2xl mx-auto tracking-wide">
          Experience the consequences of code changes before they reach production
        </p>
        <Link
          to="/analysis"
          className="inline-flex items-center gap-2 px-7 py-3.5 text-white font-semibold tracking-widest uppercase text-sm transition-all hover:scale-105"
          style={glowButtonStyle}
        >
          <Activity className="w-4 h-4" />
          Start New Analysis
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="rounded-sm p-5 hover:scale-[1.02] transition-transform" style={panelStyle}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-violet-400 tracking-widest uppercase mb-1">{stat.label}</p>
                  <p
                    className="text-3xl font-bold"
                    style={{
                      fontFamily: "'Rajdhani', sans-serif",
                      color: stat.accent,
                      textShadow: `0 0 20px ${stat.accent}80`,
                    }}
                  >
                    {stat.value}
                  </p>
                </div>
                <div
                  className="w-11 h-11 flex items-center justify-center"
                  style={{
                    background: `${stat.accent}20`,
                    border: `1px solid ${stat.accent}40`,
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: stat.accent }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <div className="rounded-sm p-6" style={panelStyle}>
          <h3
            className="text-base font-semibold tracking-widest uppercase text-violet-200 mb-6"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            Weekly Activity
          </h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.15)" />
              <XAxis dataKey="day" stroke="#9b8ec4" tick={{ fontSize: 12 }} />
              <YAxis stroke="#9b8ec4" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0e0b1c",
                  border: "1px solid rgba(139,92,246,0.4)",
                  borderRadius: "2px",
                  color: "#f0ebff",
                  boxShadow: "0 0 16px rgba(139,92,246,0.2)",
                }}
              />
              <Bar dataKey="analyses" fill="#8b5cf6" radius={[2, 2, 0, 0]} />
              <Bar dataKey="rejected" fill="#ef4444" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Distribution */}
        <div className="rounded-sm p-6" style={panelStyle}>
          <h3
            className="text-base font-semibold tracking-widest uppercase text-violet-200 mb-6"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            Risk Distribution
          </h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                dataKey="value"
                strokeWidth={0}
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0e0b1c",
                  border: "1px solid rgba(139,92,246,0.4)",
                  borderRadius: "2px",
                  color: "#f0ebff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Analyses */}
      <div className="rounded-sm p-6" style={panelStyle}>
        <div className="flex items-center justify-between mb-6">
          <h3
            className="text-base font-semibold tracking-widest uppercase text-violet-200"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            Recent Analyses
          </h3>
          <TrendingUp className="w-4 h-4 text-violet-400" />
        </div>
        <div className="space-y-3">
          {recentAnalyses.map((analysis) => (
            <Link
              key={analysis.id}
              to={`/results/${analysis.id}`}
              className="block rounded-sm p-4 transition-all group hover:scale-[1.01]"
              style={{
                background: "rgba(139, 92, 246, 0.05)",
                border: "1px solid rgba(139, 92, 246, 0.15)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.4)";
                (e.currentTarget as HTMLElement).style.background = "rgba(139, 92, 246, 0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.15)";
                (e.currentTarget as HTMLElement).style.background = "rgba(139, 92, 246, 0.05)";
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <FileCode className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    <p className="text-white font-medium truncate">{analysis.intent}</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-violet-400/70">{analysis.timestamp}</span>
                    <span className={`px-2 py-0.5 rounded-sm text-xs font-medium tracking-wide ${getRiskBadgeStyle(analysis.risk)}`}>
                      {analysis.risk} risk
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p
                      className="text-2xl font-bold"
                      style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        color: analysis.score <= 3 ? "#f87171" : analysis.score <= 6 ? "#fbbf24" : "#34d399",
                      }}
                    >
                      {analysis.score}/10
                    </p>
                    <p className="text-xs text-violet-400 tracking-wide">Score</p>
                  </div>
                  {getDecisionIcon(analysis.decision)}
                  <ArrowRight className="w-4 h-4 text-violet-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: Activity,
            title: "Consequence Visualization",
            desc: "See exactly what will happen to your system before making any changes",
            accent: "#8b5cf6",
            grad: "from-violet-600/15 to-violet-900/10",
            border: "rgba(139, 92, 246, 0.3)",
          },
          {
            icon: GitBranch,
            title: "Impact Simulation",
            desc: "Interactive simulations showing current vs future state of your workflows",
            accent: "#a855f7",
            grad: "from-purple-600/15 to-purple-900/10",
            border: "rgba(168, 85, 247, 0.3)",
          },
          {
            icon: Shield,
            title: "Governance Intelligence",
            desc: "Automatic evaluation of security, compliance, and architecture implications",
            accent: "#ec4899",
            grad: "from-pink-600/15 to-pink-900/10",
            border: "rgba(236, 72, 153, 0.3)",
          },
        ].map((feature, i) => {
          const Icon = feature.icon;
          return (
            <div
              key={i}
              className={`bg-gradient-to-br ${feature.grad} rounded-sm p-6`}
              style={{ border: `1px solid ${feature.border}` }}
            >
              <div
                className="w-11 h-11 flex items-center justify-center mb-4"
                style={{
                  background: `${feature.accent}20`,
                  clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                }}
              >
                <Icon className="w-5 h-5" style={{ color: feature.accent }} />
              </div>
              <h3
                className="text-base font-bold tracking-wide uppercase mb-2"
                style={{ fontFamily: "'Rajdhani', sans-serif", color: feature.accent }}
              >
                {feature.title}
              </h3>
              <p className="text-sm text-violet-300/70">{feature.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
