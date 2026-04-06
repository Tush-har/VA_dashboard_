import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Users, Camera, X, BarChart3 } from "lucide-react";
import { useDeepAnalytics } from "@/hooks/use-api";
import { Skeleton } from "@/components/ui/skeleton";

const DeepAnalytics = () => {
  const [expanded, setExpanded] = useState<number | null>(null);
  const { data, isLoading } = useDeepAnalytics();

  const analyticsCards = [
    {
      icon: Brain,
      title: "Engagement Insights",
      summary: data ? `Avg session: ${data.avg_session_time}` : "Loading...",
      detail: "Peak engagement occurs between 10 AM–12 PM. Viewers spend 68% more time on AI-flagged events. Top content: intrusion alerts (32%), motion events (28%), behavioral anomalies (22%).",
    },
    {
      icon: Users,
      title: "Viewer Behavior",
      summary: data ? `${data.returning_users} returning users` : "Loading...",
      detail: "Returning operators check dashboards 3.2x daily on average. Mobile usage has increased 15% MoM. Most operators prefer the heatmap view over raw feeds.",
    },
    {
      icon: Camera,
      title: "Camera-wise Analysis",
      summary: data ? `${data.active_cameras} cameras active` : "Loading...",
      detail: "Camera #7 (Entrance A) has the highest activity at 12,400 events/day. Camera #19 (Parking B) shows 40% more motion at night. 3 cameras flagged for repositioning.",
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-5 w-40" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-32" />)}
        </div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.7 }}>
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 size={18} className="text-primary" />
        <h2 className="text-base font-semibold text-foreground">Deep Analytics</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {analyticsCards.map((card, i) => (
          <motion.div
            key={card.title}
            className="glass-card p-5 cursor-pointer group hover:border-primary/30 transition-all duration-300"
            onClick={() => setExpanded(expanded === i ? null : i)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <card.icon size={20} className="text-accent" />
              </div>
              {expanded === i && (
                <button onClick={(e) => { e.stopPropagation(); setExpanded(null); }} className="p-1 rounded hover:bg-secondary/60 transition-colors">
                  <X size={14} className="text-muted-foreground" />
                </button>
              )}
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-1">{card.title}</h3>
            <p className="text-xs text-muted-foreground">{card.summary}</p>

            <AnimatePresence>
              {expanded === i && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <p className="text-xs text-secondary-foreground leading-relaxed">{card.detail}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default DeepAnalytics;
