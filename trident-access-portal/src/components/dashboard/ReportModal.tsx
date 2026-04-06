import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarIcon, Loader2, X, FileBarChart, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import type { DateRange } from "react-day-picker";
import { useGenerateReport } from "@/hooks/use-api";

interface ReportModalProps {
  open: boolean;
  onClose: () => void;
}

const ReportModal = ({ open, onClose }: ReportModalProps) => {
  const [range, setRange] = useState<DateRange | undefined>();
  const [reportResult, setReportResult] = useState<{ total_violations: number; total_events: number; cameras_covered: number; date_range: string } | null>(null);
  const generateMutation = useGenerateReport();

  const handleGenerate = () => {
    if (!range?.from) return;
    generateMutation.mutate(
      {
        start_date: format(range.from, "yyyy-MM-dd"),
        end_date: range.to ? format(range.to, "yyyy-MM-dd") : format(range.from, "yyyy-MM-dd"),
      },
      {
        onSuccess: (data) => {
          setReportResult(data.summary);
        },
        onError: () => {
          // handle error silently, mutation state shows error
        },
      }
    );
  };

  const handleClose = () => {
    setReportResult(null);
    setRange(undefined);
    generateMutation.reset();
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex items-center justify-center p-4" onClick={handleClose}>
          <motion.div initial={{ scale: 0.92, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.92, opacity: 0, y: 20 }} transition={{ type: "spring", damping: 25 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-md glass-card p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                  <FileBarChart size={18} className="text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">Generate Report</h3>
                  <p className="text-xs text-muted-foreground">Select a date range</p>
                </div>
              </div>
              <button onClick={handleClose} className="p-2 rounded-lg hover:bg-secondary/60 text-muted-foreground hover:text-foreground transition-all">
                <X size={16} />
              </button>
            </div>

            {reportResult ? (
              <div className="text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-success/15 flex items-center justify-center mx-auto">
                  <CheckCircle size={28} className="text-success" />
                </div>
                <h4 className="text-sm font-semibold text-foreground">Report Generated</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass-card p-3 text-center">
                    <p className="text-lg font-bold text-foreground">{reportResult.total_violations}</p>
                    <p className="text-[10px] text-muted-foreground">Total Violations</p>
                  </div>
                  <div className="glass-card p-3 text-center">
                    <p className="text-lg font-bold text-foreground">{reportResult.total_events}</p>
                    <p className="text-[10px] text-muted-foreground">Total Events</p>
                  </div>
                  <div className="glass-card p-3 text-center">
                    <p className="text-lg font-bold text-foreground">{reportResult.cameras_covered}</p>
                    <p className="text-[10px] text-muted-foreground">Cameras Covered</p>
                  </div>
                  <div className="glass-card p-3 text-center">
                    <p className="text-xs font-medium text-foreground">{reportResult.date_range}</p>
                    <p className="text-[10px] text-muted-foreground">Date Range</p>
                  </div>
                </div>
                <button onClick={handleClose} className="btn-primary-gradient w-full text-sm !py-2.5">Done</button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-secondary/50 border border-border/50">
                  <CalendarIcon size={14} className="text-primary shrink-0" />
                  <span className="text-xs text-muted-foreground">
                    {range?.from ? (
                      <>
                        <span className="text-foreground font-medium">{format(range.from, "dd MMM yyyy")}</span>
                        {range.to && (
                          <>
                            {" → "}
                            <span className="text-foreground font-medium">{format(range.to, "dd MMM yyyy")}</span>
                          </>
                        )}
                      </>
                    ) : (
                      "Select start and end dates"
                    )}
                  </span>
                </div>

                <div className="flex justify-center">
                  <Calendar
                    mode="range"
                    selected={range}
                    onSelect={setRange}
                    numberOfMonths={1}
                    className="p-3 pointer-events-auto rounded-xl border border-border/30 bg-secondary/20"
                    classNames={{
                      day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                      day_range_middle: "aria-selected:bg-primary/20 aria-selected:text-foreground",
                      day_today: "bg-accent/30 text-accent-foreground font-semibold",
                    }}
                  />
                </div>

                {generateMutation.isError && (
                  <div className="px-3 py-2 rounded-lg bg-destructive/10 border border-destructive/30">
                    <p className="text-xs text-destructive">Failed to generate report. Please try again.</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={handleClose} className="flex-1 py-2.5 px-4 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-200">
                    Cancel
                  </button>
                  <button onClick={handleGenerate} disabled={!range?.from || generateMutation.isPending} className="btn-primary-gradient flex-1 flex items-center justify-center gap-2 text-sm !py-2.5">
                    {generateMutation.isPending ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Generating...
                      </>
                    ) : (
                      "Generate Report"
                    )}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReportModal;
