import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Users, HardHat, Shield, LogOut, ArrowRight } from "lucide-react";
import GridBackground from "@/components/GridBackground";
import logo from "@/assets/company_logo.jpg";

const features = [
  {
    id: "people-count",
    title: "People Counting",
    description:
      "Real-time people detection & counting with live video feed, historical trends, and hourly analytics.",
    icon: Users,
    path: "/people-counter",
    gradient: "from-blue-500 to-indigo-600",
    glowColor: "hsl(217 91% 60% / 0.25)",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-500",
    tags: ["Live Feed", "Analytics", "Trends"],
  },
  {
    id: "ppe-detection",
    title: "PPE Detection",
    description:
      "Monitor safety compliance with AI-powered PPE detection across all camera feeds in real time.",
    icon: HardHat,
    path: "/dashboard",
    gradient: "from-violet-500 to-purple-600",
    glowColor: "hsl(263 70% 58% / 0.25)",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-500",
    tags: ["Safety", "Compliance", "Alerts"],
  },
];

const FeatureSelection = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background relative">
      <GridBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navbar */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="sticky top-0 z-50 w-full border-b border-border/50 bg-card/60 backdrop-blur-xl"
        >
          <div className="flex h-16 items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center overflow-hidden"
                style={{ background: "var(--gradient-primary)" }}
              >
                <img
                  src={logo}
                  alt="Trident Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="text-sm font-semibold text-foreground leading-tight">
                  Trident Information Systems
                </h1>
                <p className="text-[11px] text-muted-foreground">
                  Video Analytics Platform
                </p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-glow" />
              <span className="text-xs text-muted-foreground">
                Secure Analytics • Select a Module
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </motion.header>

        {/* Main content */}
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center mb-12 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 mb-6">
              <Shield size={14} className="text-primary" />
              <span className="text-xs font-medium text-primary">
                AI-Powered Video Analytics
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Select a Module
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Choose an analytics module to get started. Each module provides
              real-time insights powered by advanced AI detection.
            </p>
          </motion.div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
            {features.map((feature, index) => (
              <motion.button
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                onClick={() => navigate(feature.path)}
                className="group relative text-left rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_8px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at 50% 0%, ${feature.glowColor}, transparent 70%)`,
                  }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl ${feature.iconBg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
                  >
                    <feature.icon size={28} className={feature.iconColor} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-foreground mb-2 flex items-center gap-2">
                    {feature.title}
                    <ArrowRight
                      size={18}
                      className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary"
                    />
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {feature.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {feature.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-secondary/60 text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom gradient bar */}
                  <div
                    className={`mt-6 h-1 w-0 group-hover:w-full rounded-full bg-gradient-to-r ${feature.gradient} transition-all duration-500`}
                  />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="text-[10px] text-muted-foreground/40">
              © 2026 Trident Information Systems • v1.0.0
            </p>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default FeatureSelection;
