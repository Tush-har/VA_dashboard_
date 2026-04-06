import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HardHat, Footprints, Hand, ShieldAlert, Camera,
  Search, TrendingUp, AlertTriangle, X, BarChart3
} from "lucide-react";
import GridBackground from "@/components/GridBackground";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, CartesianGrid
} from "recharts";
import { useAllCameraAnalytics } from "@/hooks/use-api";

interface ViolationItem {
  label: string;
  key: string;
  count: number;
  icon: React.ElementType;
}

interface CameraAnalytic {
  id: string;
  name: string;
  status: "active" | "offline";
  violations: ViolationItem[];
  hourlyTrend: { hour: string; count: number }[];
}

/* ─── Summary Card ─── */
const SummaryCard = ({ icon: Icon, label, value, color }: {
  icon: React.ElementType; label: string; value: string; color: string;
}) => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5 flex items-center gap-4">
    <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${color}`}>
      <Icon size={20} />
    </div>
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-xl font-bold text-foreground">{value}</p>
    </div>
  </motion.div>
);

/* ─── Violation Row ─── */
const ViolationRow = ({ v, maxCount }: { v: ViolationItem; maxCount: number }) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">
        <v.icon size={14} />
        {v.label}
      </span>
      <span className={`font-mono font-bold ${v.count > 0 ? "text-destructive" : "text-muted-foreground"}`}>
        {v.count}
      </span>
    </div>
    <Progress value={maxCount > 0 ? (v.count / maxCount) * 100 : 0} className="h-1.5 bg-secondary" />
  </div>
);

/* ─── Camera Analytics Card ─── */
const CameraAnalyticsCard = ({ cam, delay, onSelect }: {
  cam: CameraAnalytic; delay: number; onSelect: () => void;
}) => {
  const maxCount = Math.max(...cam.violations.map((v) => v.count), 1);
  const total = cam.violations.reduce((s, v) => s + v.count, 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay }}
      onClick={onSelect}
      className="glass-card p-5 cursor-pointer hover:border-primary/40 hover:shadow-[0_0_20px_hsl(var(--primary)/0.12)] transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Camera size={16} className="text-primary" />
          <span className="font-semibold text-sm text-foreground">{cam.name}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${cam.status === "active" ? "bg-[hsl(var(--success))] animate-pulse" : "bg-destructive"}`} />
          <span className="text-[10px] text-muted-foreground uppercase">{cam.status}</span>
        </div>
      </div>
      <div className="space-y-3">
        {cam.violations.map((v) => <ViolationRow key={v.key} v={v} maxCount={maxCount} />)}
      </div>
      <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Total</span>
        <span className="text-sm font-bold text-destructive">{total}</span>
      </div>
    </motion.div>
  );
};

/* ─── Detail Modal ─── */
const AnalyticsModal = ({ cam, onClose }: { cam: CameraAnalytic; onClose: () => void }) => {
  const chartData = cam.violations.map((v) => ({ name: v.label.replace(" (NG)", ""), count: v.count }));

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 backdrop-blur-sm p-4" onClick={onClose}>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", damping: 25 }} onClick={(e) => e.stopPropagation()} className="glass-card w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Camera size={20} className="text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">{cam.name}</h2>
                <p className="text-xs text-muted-foreground">Detailed Violation Analytics</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <X size={18} className="text-muted-foreground" />
            </button>
          </div>

          <div className="glass-card p-4 mb-5 bg-card/40">
            <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
              <BarChart3 size={14} className="text-primary" /> Violation Breakdown
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "hsl(222 44% 9%)", border: "1px solid hsl(215 25% 18%)", borderRadius: 8, fontSize: 12 }} itemStyle={{ color: "hsl(210 40% 96%)" }} />
                  <Bar dataKey="count" fill="hsl(0 72% 55%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-4 bg-card/40">
            <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
              <TrendingUp size={14} className="text-primary" /> Hourly Trend (Today)
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cam.hourlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 25% 18%)" />
                  <XAxis dataKey="hour" tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }} axisLine={false} tickLine={false} interval={3} />
                  <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "hsl(222 44% 9%)", border: "1px solid hsl(215 25% 18%)", borderRadius: 8, fontSize: 12 }} itemStyle={{ color: "hsl(210 40% 96%)" }} />
                  <Area type="monotone" dataKey="count" stroke="hsl(0 72% 55%)" fill="hsl(0 72% 55% / 0.15)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/* ─── Main Page ─── */
const Analytics = () => {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<CameraAnalytic | null>(null);
  const { data: rawData, isLoading } = useAllCameraAnalytics();

  // Transform API data to component format
  const cameraAnalytics: CameraAnalytic[] = (rawData ?? []).map((item) => ({
    id: item.camera._id,
    name: item.camera.name,
    status: item.camera.status,
    violations: [
      { label: "Helmet (NG)", key: "helmet", count: item.violations.helmet_ng, icon: HardHat },
      { label: "Shoes (NG)", key: "shoes", count: item.violations.shoes_ng, icon: Footprints },
      { label: "Gloves (NG)", key: "gloves", count: item.violations.gloves_ng, icon: Hand },
      { label: "Vest (NG)", key: "vest", count: item.violations.vest_ng, icon: ShieldAlert },
    ],
    hourlyTrend: item.hourly_trend ?? [],
  }));

  const filtered = cameraAnalytics.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  const totalViolations = cameraAnalytics.reduce((sum, cam) => sum + cam.violations.reduce((s, v) => s + v.count, 0), 0);
  const mostViolatingCamera = cameraAnalytics.length > 0
    ? cameraAnalytics.reduce((max, cam) => {
        const total = cam.violations.reduce((s, v) => s + v.count, 0);
        const maxTotal = max.violations.reduce((s, v) => s + v.count, 0);
        return total > maxTotal ? cam : max;
      })
    : null;

  const violationTotals = cameraAnalytics.reduce<Record<string, number>>((acc, cam) => {
    cam.violations.forEach((v) => { acc[v.label] = (acc[v.label] || 0) + v.count; });
    return acc;
  }, {});
  const mostCommonViolation = Object.entries(violationTotals).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="min-h-screen bg-background relative">
      <GridBackground />
      <div className="relative z-10 flex flex-col h-screen">
        <DashboardNavbar />
        <div className="flex flex-1 overflow-hidden">
          <DashboardSidebar />
          <main className="flex-1 overflow-y-auto p-6 space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Camera-wise Analytics</h1>
                <p className="text-sm text-muted-foreground mt-1">Monitor PPE violations across all active cameras</p>
                <p className="text-[10px] text-primary/60 mt-0.5 tracking-widest uppercase">AI-driven PPE Monitoring</p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search camera..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-card/60 border-border/50" />
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <SummaryCard icon={AlertTriangle} label="Total Violations Today" value={String(totalViolations)} color="bg-destructive/10 text-destructive" />
              <SummaryCard icon={Camera} label="Most Violating Camera" value={mostViolatingCamera?.name ?? "—"} color="bg-primary/10 text-primary" />
              <SummaryCard icon={HardHat} label="Most Common Violation" value={mostCommonViolation?.[0] ?? "—"} color="bg-accent/10 text-accent" />
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((cam, i) => (
                  <CameraAnalyticsCard key={cam.id} cam={cam} delay={i * 0.04} onSelect={() => setSelected(cam)} />
                ))}
                {filtered.length === 0 && (
                  <div className="col-span-full text-center py-16 text-muted-foreground">No cameras match your search.</div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
      {selected && <AnalyticsModal cam={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default Analytics;
