import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2, Monitor } from "lucide-react";
import GridBackground from "@/components/GridBackground";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import CameraCard from "@/components/camera/CameraCard";
import { useCameras as useCamerasApi } from "@/hooks/use-api";
import { Skeleton } from "@/components/ui/skeleton";

const CameraView = () => {
  const { data: camerasFromApi, isLoading } = useCamerasApi();
  const [expandedCamera, setExpandedCamera] = useState<string | null>(null);

  const cameras = (camerasFromApi ?? []).map((c) => ({
    id: c._id,
    name: c.name,
    status: c.status,
  }));

  const expanded = cameras.find((c) => c.id === expandedCamera);

  return (
    <div className="min-h-screen bg-background relative">
      <GridBackground />
      <div className="relative z-10 flex flex-col h-screen">
        <DashboardNavbar />
        <div className="flex flex-1 overflow-hidden">
          <DashboardSidebar />
          <main className="flex-1 overflow-y-auto p-6 space-y-4">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Monitor size={20} className="text-primary" />
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Camera View</h2>
                  <p className="text-xs text-muted-foreground">Live Monitoring • Real-time Feeds</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-glow" />
                <span className="text-xs text-muted-foreground">
                  {cameras.filter((c) => c.status === "active").length}/{cameras.length} Active
                </span>
              </div>
            </motion.div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-xl" />)}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {cameras.map((cam, i) => (
                  <CameraCard key={cam.id} id={Number(cam.id) || i + 1} name={cam.name} status={cam.status} delay={0.05 * i} onClick={() => setExpandedCamera(cam.id)} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md flex items-center justify-center p-6" onClick={() => setExpandedCamera(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", damping: 25 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-5xl aspect-video rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-card to-background flex items-center justify-center">
                <div className="text-muted-foreground/20 text-lg font-mono">FEED • {expanded.name}</div>
              </div>
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <Maximize2 size={14} className="text-primary" />
                <span className="text-sm font-medium text-foreground">{expanded.name}</span>
                <div className={`w-2 h-2 rounded-full ml-1 ${expanded.status === "active" ? "bg-success animate-pulse-glow" : "bg-destructive"}`} />
              </div>
              <button onClick={() => setExpandedCamera(null)} className="absolute top-4 right-4 p-2 rounded-lg bg-secondary/60 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all">
                <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CameraView;
