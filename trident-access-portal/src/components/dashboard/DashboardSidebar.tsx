import { LayoutDashboard, Camera, FileBarChart, BarChart3, Settings, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Camera, label: "Camera View", path: "/camera-view" },
  // { icon: FileBarChart, label: "Reports", path: "/reports" },
  { icon: BarChart3, label: "Analytics", path: "/analytics" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

const DashboardSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="hidden lg:flex flex-col w-60 border-r border-border/50 bg-card/40 backdrop-blur-xl"
    >
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                active
                  ? "bg-primary/10 text-primary shadow-[0_0_12px_hsl(var(--primary)/0.15)]"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
              {active && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="px-3 pb-6">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-200">
          <HelpCircle size={18} />
          <span>Help & Support</span>
        </button>
        <div className="mt-4 px-3">
          <p className="text-[10px] text-muted-foreground/50">
            © 2026 Trident Information Systems
          </p>
          <p className="text-[10px] text-muted-foreground/40">v1.0.0</p>
        </div>
      </div>
    </motion.aside>
  );
};

export default DashboardSidebar;
