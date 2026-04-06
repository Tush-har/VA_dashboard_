import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings as SettingsIcon, Plus, Link, MapPin, Cpu, CheckCircle, Loader2, Camera } from "lucide-react";
import GridBackground from "@/components/GridBackground";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { useAddCamera } from "@/hooks/use-api";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

const zones = ["Entrance", "Parking", "Lobby", "Warehouse", "Production Floor"];
const aiModels = [
  { value: "person-detection", label: "Person Detection", desc: "Detect and track human presence" },
  { value: "vehicle-detection", label: "Vehicle Detection", desc: "Identify vehicles and license plates" },
  { value: "face-recognition", label: "Face Recognition", desc: "Facial identification & matching" },
  { value: "ppe-detection", label: "PPE Detection", desc: "Safety gear compliance monitoring" },
];

const Settings = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const addCameraMutation = useAddCamera();
  const [rtspUrl, setRtspUrl] = useState("");
  const [zone, setZone] = useState("");
  const [model, setModel] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!rtspUrl.trim()) e.rtspUrl = "RTSP URL is required";
    else if (!rtspUrl.startsWith("rtsp://")) e.rtspUrl = "URL must start with rtsp://";
    if (!zone) e.zone = "Please select a zone";
    if (!model) e.model = "Please select an AI model";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const selectedModel = aiModels.find((m) => m.value === model);
    addCameraMutation.mutate(
      {
        name: `${zone} - ${selectedModel?.label ?? "Camera"}`,
        rtsp_url: rtspUrl,
        zone,
        model,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["cameras"] });
          queryClient.invalidateQueries({ queryKey: ["dashboard-summary"] });
          setSuccess(true);
        },
        onError: () => {
          setErrors({ submit: "Failed to add camera. Please try again." });
        },
      }
    );
  };

  const resetForm = () => {
    setRtspUrl("");
    setZone("");
    setModel("");
    setErrors({});
    setSuccess(false);
  };

  const isValid = rtspUrl.trim() && zone && model;

  return (
    <div className="min-h-screen bg-background relative">
      <GridBackground />
      <div className="relative z-10 flex flex-col h-screen">
        <DashboardNavbar />
        <div className="flex flex-1 overflow-hidden">
          <DashboardSidebar />
          <main className="flex-1 overflow-y-auto p-6 flex flex-col items-center">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg mb-6">
              <div className="flex items-center gap-3">
                <SettingsIcon size={20} className="text-primary" />
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Settings</h2>
                  <p className="text-xs text-muted-foreground">System Configuration • Camera Management</p>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card w-full max-w-lg p-8">
              <div className="flex items-center gap-3 mb-1">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                  <Plus size={18} className="text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">Add New Camera</h3>
                  <p className="text-xs text-muted-foreground">Configure camera stream for live monitoring</p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">RTSP URL</label>
                  <div className="relative">
                    <Link size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      value={rtspUrl}
                      onChange={(e) => { setRtspUrl(e.target.value); setErrors((p) => ({ ...p, rtspUrl: "" })); }}
                      placeholder="rtsp://username:password@ip-address:port/stream"
                      className={`input-float pl-10 !py-2.5 text-sm font-mono ${errors.rtspUrl ? "border-destructive focus:border-destructive" : ""}`}
                    />
                  </div>
                  {errors.rtspUrl && (
                    <p className="mt-1 text-xs text-destructive flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-destructive inline-block" />
                      {errors.rtspUrl}
                    </p>
                  )}
                  <p className="mt-1 text-[10px] text-muted-foreground/60">Ensure RTSP URL is accessible from this network</p>
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Select Zone</label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none z-10" />
                    <select
                      value={zone}
                      onChange={(e) => { setZone(e.target.value); setErrors((p) => ({ ...p, zone: "" })); }}
                      className={`input-float pl-10 !py-2.5 text-sm appearance-none cursor-pointer ${!zone ? "text-muted-foreground" : ""} ${errors.zone ? "border-destructive focus:border-destructive" : ""}`}
                    >
                      <option value="" disabled>Choose a zone...</option>
                      {zones.map((z) => (
                        <option key={z} value={z} className="bg-card text-foreground">{z}</option>
                      ))}
                    </select>
                  </div>
                  {errors.zone && (
                    <p className="mt-1 text-xs text-destructive flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-destructive inline-block" />
                      {errors.zone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Select AI Model</label>
                  <div className="relative">
                    <Cpu size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none z-10" />
                    <select
                      value={model}
                      onChange={(e) => { setModel(e.target.value); setErrors((p) => ({ ...p, model: "" })); }}
                      className={`input-float pl-10 !py-2.5 text-sm appearance-none cursor-pointer ${!model ? "text-muted-foreground" : ""} ${errors.model ? "border-destructive focus:border-destructive" : ""}`}
                    >
                      <option value="" disabled>Choose an AI model...</option>
                      {aiModels.map((m) => (
                        <option key={m.value} value={m.value} className="bg-card text-foreground">{m.label}</option>
                      ))}
                    </select>
                  </div>
                  {model && (
                    <p className="mt-1 text-[10px] text-muted-foreground/60">
                      {aiModels.find((m) => m.value === model)?.desc}
                    </p>
                  )}
                  {errors.model && (
                    <p className="mt-1 text-xs text-destructive flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-destructive inline-block" />
                      {errors.model}
                    </p>
                  )}
                </div>

                {errors.submit && (
                  <div className="px-3 py-2.5 rounded-lg bg-destructive/10 border border-destructive/30">
                    <p className="text-xs text-destructive">{errors.submit}</p>
                  </div>
                )}

                <button
                  onClick={handleSubmit}
                  disabled={!isValid || addCameraMutation.isPending}
                  className="btn-primary-gradient w-full flex items-center justify-center gap-2 text-sm !py-3 mt-2"
                >
                  {addCameraMutation.isPending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Adding Camera...
                    </>
                  ) : (
                    <>
                      <Camera size={16} />
                      Add Camera
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </main>
        </div>
      </div>

      <AnimatePresence>
        {success && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex items-center justify-center p-6" onClick={() => setSuccess(false)}>
            <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }} transition={{ type: "spring", damping: 22 }} onClick={(e) => e.stopPropagation()} className="glass-card w-full max-w-sm p-8 text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: "spring", damping: 15 }} className="w-16 h-16 rounded-full bg-success/15 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-success" />
              </motion.div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Camera Added Successfully</h3>
              <p className="text-sm text-muted-foreground mb-6">The camera is now live and streaming</p>
              <div className="flex gap-3">
                <button onClick={() => { resetForm(); navigate("/camera-view"); }} className="btn-primary-gradient flex-1 text-sm !py-2.5">
                  View Live Feed
                </button>
                <button onClick={resetForm} className="flex-1 py-2.5 rounded-lg border border-border text-sm text-foreground hover:bg-secondary/50 transition-all">
                  Add Another
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Settings;
