import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Camera, FileBarChart, AlertTriangle } from "lucide-react";

import GridBackground from "@/components/GridBackground";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import KPICard from "@/components/dashboard/KPICard";
import DashboardCharts from "@/components/dashboard/DashboardCharts";
import DeepAnalytics from "@/components/dashboard/DeepAnalytics";
import ReportModal from "@/components/dashboard/ReportModal";
import { useDashboardSummary } from "@/hooks/use-api";

const Dashboard = () => {
  const navigate = useNavigate();
  const [reportOpen, setReportOpen] = useState(false);
  const { data: summary, isLoading } = useDashboardSummary();

  const kpiData = [
    {
      title: "Active Cameras",
      value: summary ? `${summary.active_cameras}/${summary.total_cameras ?? 28}` : "—",
      change: "",
      trend: "up" as const,
      icon: Camera,
    },
    {
      title: "Total Violations Today",
      value: summary ? String(summary.total_violations_today) : "—",
      change: "",
      trend: "up" as const,
      icon: AlertTriangle,
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center animate-pulse" style={{ background: "var(--gradient-primary)" }}>
            <Camera size={20} className="text-primary-foreground" />
          </div>
          <p className="text-xs text-muted-foreground">Loading analytics...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      <GridBackground />
      <div className="relative z-10 flex flex-col h-screen">
        <DashboardNavbar />
        <div className="flex flex-1 overflow-hidden">
          <DashboardSidebar />
          <main className="flex-1 overflow-y-auto p-6 space-y-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="flex flex-wrap items-center gap-3 justify-end">
              {/* <button onClick={() => navigate("/camera-view")} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:border-primary/50 hover:shadow-[0_0_12px_hsl(var(--primary)/0.1)] transition-all duration-200">
                <Camera size={16} /> Camera View
              </button> */}
              <button onClick={() => setReportOpen(true)} className="btn-primary-gradient flex items-center gap-2 text-sm !py-2 !px-4 ">
                <FileBarChart size={16} /> Generate Report
              </button>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              {kpiData.map((kpi, i) => (
                <KPICard key={kpi.title} {...kpi} delay={0.15 + i * 0.05} />
              ))}
            </div>

            <DashboardCharts />
            <DeepAnalytics />

            <div className="pt-4 pb-2 text-center">
              <p className="text-[10px] text-muted-foreground/40">© 2026 Trident Information Systems • v1.0.0</p>
            </div>
          </main>
        </div>
      </div>
      <ReportModal open={reportOpen} onClose={() => setReportOpen(false)} />
    </div>
  );
};

export default Dashboard;
