import { motion } from "framer-motion";
import {
  PieChart, Pie, Cell, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { useViewsTrend, useEngagement, useZoneAnalytics } from "@/hooks/use-api";
import { Skeleton } from "@/components/ui/skeleton";

const chartTooltipStyle = {
  contentStyle: {
    background: "hsl(222 44% 9%)",
    border: "1px solid hsl(215 25% 18%)",
    borderRadius: "8px",
    fontSize: "12px",
    color: "hsl(210 40% 96%)",
  },
  itemStyle: { color: "hsl(210 40% 85%)" },
};

const engagementColors: Record<string, string> = {
  High: "hsl(217 91% 60%)",
  Medium: "hsl(263 70% 58%)",
  Low: "hsl(152 69% 45%)",
  Inactive: "hsl(215 25% 30%)",
};

const ChartSkeleton = () => (
  <div className="glass-card p-5 space-y-4">
    <Skeleton className="h-4 w-40" />
    <Skeleton className="h-3 w-56" />
    <Skeleton className="h-64 w-full" />
  </div>
);

const DashboardCharts = () => {
  const { data: viewsTrend, isLoading: loadingViews } = useViewsTrend();
  const { data: engagement, isLoading: loadingEngagement } = useEngagement();
  const { data: zoneData, isLoading: loadingZones } = useZoneAnalytics();

  const viewsData = (viewsTrend ?? []).map((d) => ({
    name: new Date(d.date).toLocaleDateString("en-US", { weekday: "short" }),
    views: d.views,
  }));

  const engagementData = engagement
    ? [
        { name: "Gloves", value: engagement.high, color: engagementColors.High },
        { name: "Helmet", value: engagement.medium, color: engagementColors.Medium },
        { name: "Shoe", value: engagement.low, color: engagementColors.Low },
        { name: "Jacket", value: engagement.inactive, color: engagementColors.Inactive },
      ]
    : [];

  const categoryData = (zoneData ?? []).map((z) => ({ name: z.zone, value: z.count }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Views over time */}
      {loadingViews ? (
        <div className="col-span-1 lg:col-span-2"><ChartSkeleton /></div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 }} className="glass-card p-5 col-span-1 lg:col-span-2">
          <h3 className="text-sm font-semibold text-foreground mb-1">Violations Over Time</h3>
          <p className="text-xs text-muted-foreground mb-4">Weekly camera view analytics</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={viewsData}>
                <defs>
                  <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(217 91% 60%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(217 91% 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 25% 18%)" />
                <XAxis dataKey="name" stroke="hsl(215 20% 55%)" fontSize={12} />
                <YAxis stroke="hsl(215 20% 55%)" fontSize={12} />
                <Tooltip {...chartTooltipStyle} />
                <Area type="monotone" dataKey="views" stroke="hsl(217 91% 60%)" fill="url(#viewsGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Engagement Pie */}
      {loadingEngagement ? <ChartSkeleton /> : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-1">Overall Violations</h3>
          {/* <p className="text-xs text-muted-foreground mb-4">Viewer engagement breakdown</p> */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={engagementData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                  {engagementData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip {...chartTooltipStyle} />
                <Legend formatter={(value) => <span className="text-xs text-muted-foreground">{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Zone Bar Chart */}
      {loadingZones ? <ChartSkeleton /> : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.6 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-1">Camera Zone Analytics</h3>
          <p className="text-xs text-muted-foreground mb-4">Activity by camera zone</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 25% 18%)" />
                <XAxis dataKey="name" stroke="hsl(215 20% 55%)" fontSize={11} />
                <YAxis stroke="hsl(215 20% 55%)" fontSize={11} />
                <Tooltip {...chartTooltipStyle} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={i % 2 === 0 ? "hsl(217 91% 60%)" : "hsl(263 70% 58%)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default DashboardCharts;
