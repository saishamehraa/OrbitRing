import { Outlet, Link, useLocation } from "react-router";
import { Activity, Home, FileSearch, Shield, Hexagon } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: Home },
    { path: "/analysis", label: "New Analysis", icon: FileSearch },
  ];

  return (
    <div
      className="min-h-screen relative"
      style={{
        background: "radial-gradient(ellipse at top, #150d2e 0%, #070510 50%, #07050f 100%)",
      }}
    >
      {/* Subtle hex grid texture overlay */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 66L0 50V16L28 0l28 16v34L28 66zm0-6l22-12.7V22.7L28 10 6 22.7v24.6L28 60z' fill='%238b5cf6'/%3E%3C/svg%3E")`,
          backgroundSize: "56px 100px",
        }}
      />

      {/* Header */}
      <header className="border-b border-violet-500/20 bg-black/30 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div
                  className="w-10 h-10 flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                    boxShadow: "0 0 20px rgba(139, 92, 246, 0.7)",
                  }}
                >
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <div
                  className="absolute inset-0 blur-md opacity-60"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                />
              </div>
              <div>
                <h1
                  className="text-2xl font-bold tracking-widest uppercase"
                  style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    background: "linear-gradient(90deg, #c084fc, #a855f7, #7c3aed)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textShadow: "none",
                    filter: "drop-shadow(0 0 8px rgba(168, 85, 247, 0.8))",
                  }}
                >
                  OrbitRing
                </h1>
                <p className="text-xs text-violet-400 tracking-wider uppercase">Consequence Intelligence Platform</p>
              </div>
            </div>

            <nav className="flex gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 transition-all text-sm font-medium tracking-wide ${
                      isActive
                        ? "text-white border border-violet-500/60"
                        : "text-violet-300 hover:text-white border border-transparent hover:border-violet-500/30"
                    }`}
                    style={
                      isActive
                        ? {
                            background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(168,85,247,0.2))",
                            boxShadow: "0 0 12px rgba(139, 92, 246, 0.3), inset 0 0 12px rgba(139, 92, 246, 0.05)",
                          }
                        : {}
                    }
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-violet-500/20 bg-black/20 backdrop-blur-xl mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between text-sm text-violet-400">
            <p className="tracking-wide">© 2026 OrbitRing. See the future before you commit.</p>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span className="tracking-wide">Enterprise-grade security</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
