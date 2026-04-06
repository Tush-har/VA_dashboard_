// import { useState, useEffect, useRef, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import { Users, ArrowLeft, Video, Activity, WifiOff } from "lucide-react";
// import GridBackground from "@/components/GridBackground";
// import DashboardNavbar from "@/components/dashboard/DashboardNavbar";

// // ── Config ─────────────────────────────────────────────────────────────────
// // const COUNT_API_URL   = "http://localhost:8000/api/get_count"; 
// const COUNT_API_URL = "http://localhost:8000/api/people-counter/get_count";                   // GET endpoint
// const WS_URL          = "ws://localhost:8765";  // WebSocket endpoint
// const POLL_INTERVAL_MS = 2_000;                              // 2 s



// // ══════════════════════════════════════════════════════════════════════════
// const PeopleCounterDashboard = () => {
//   const navigate = useNavigate();

//   const [count, setCount]           = useState<number | null>(null);
//   const [frame, setFrame]           = useState<string | null>(null);  // base64 data URL
//   const [countError, setCountError] = useState(false);
//   const [wsStatus, setWsStatus]     = useState<"connecting" | "open" | "closed">("connecting");

//   const wsRef = useRef<WebSocket | null>(null);

//   // ── Poll count every 2 s ──────────────────────────────────────────────
//   const fetchCount = useCallback(async () => {
//     try {
//       const res = await fetch(COUNT_API_URL);
//       if (!res.ok) throw new Error();
//       const data = await res.json();
//       setCount(data.count);          // adjust key to match your API response
//       setCountError(false);
//     } catch {
//       setCountError(true);
//     }
//   }, []);

//   useEffect(() => {
//     fetchCount();
//     const id = setInterval(fetchCount, POLL_INTERVAL_MS);
//     return () => clearInterval(id);
//   }, [fetchCount]);

//   // ── WebSocket – base64 frames ─────────────────────────────────────────
//   useEffect(() => {
//     const connect = () => {
//       const ws = new WebSocket(WS_URL);
//       wsRef.current = ws;

//       ws.onopen  = () => setWsStatus("open");
//       ws.onclose = () => {
//         setWsStatus("closed");
//         // auto-reconnect after 2 s
//         setTimeout(connect, 2_000);
//       };
//       ws.onerror = () => ws.close();

//       ws.onmessage = (evt) => {
//         try {
//           /*
//             Expected message formats (pick whichever your backend sends):

//             A) JSON:   { "frame": "<base64-string>", "mime": "image/jpeg" }
//             B) Plain:  raw base64 string (no JSON wrapper)

//             Adjust the lines below to match your backend.
//           */
//           let b64: string;
//           let mime = "image/jpeg";

//           if (typeof evt.data === "string") {
//             try {
//               const parsed = JSON.parse(evt.data);
//               b64  = parsed.frame;
//               mime = parsed.mime ?? mime;
//             } catch {
//               b64 = evt.data;           // plain base64 string
//             }
//           } else {
//             // Binary blob → base64
//             const blob = evt.data as Blob;
//             const reader = new FileReader();
//             reader.onload = () =>
//               setFrame(reader.result as string);   // already a data URL
//             reader.readAsDataURL(blob);
//             return;
//           }

//           setFrame(`data:${mime};base64,${b64}`);
//         } catch {
//           // malformed frame – ignore
//         }
//       };
//     };

//     connect();
//     return () => {
//       wsRef.current?.close();
//     };
//   }, []);

//   // ── Render ─────────────────────────────────────────────────────────────
//   return (
//     <div className="min-h-screen bg-background relative">
//       <GridBackground />

//       <div className="relative z-10 flex flex-col h-screen">
//         {/* Navbar */}
//         <DashboardNavbar />

//         {/* Sub-header */}
//         <motion.div
//           initial={{ opacity: 0, y: -5 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.3, delay: 0.1 }}
//           className="border-b border-border/50 bg-card/40 backdrop-blur-xl px-6 py-3 flex items-center justify-between"
//         >
//           <div className="flex items-center gap-3">
//             <button
//               onClick={() => navigate("/features")}
//               className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-200"
//             >
//               <ArrowLeft size={14} />
//               Back
//             </button>
//             <div className="h-4 w-px bg-border/50" />
//             <div className="flex items-center gap-2">
//               <Users size={16} className="text-primary" />
//               <span className="text-sm font-semibold text-foreground">People Counter</span>
//             </div>
//           </div>

//           {/* WS status pill */}
//           <div className="hidden sm:flex items-center gap-2">
//             {wsStatus === "open" ? (
//               <>
//                 <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
//                 <span className="text-[11px] text-muted-foreground">Stream live</span>
//               </>
//             ) : wsStatus === "connecting" ? (
//               <>
//                 <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
//                 <span className="text-[11px] text-muted-foreground">Connecting…</span>
//               </>
//             ) : (
//               <>
//                 <WifiOff size={12} className="text-destructive" />
//                 <span className="text-[11px] text-destructive">Reconnecting…</span>
//               </>
//             )}
//           </div>
//         </motion.div>

//         {/* Main grid */}
//         <main className="flex-1 overflow-y-auto p-6">
//           <div className="grid grid-cols-12 gap-5 min-h-[600px]">

//             {/* ─── Left: Live Feed ─── */}
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.5, delay: 0.15 }}
//               className="col-span-12 lg:col-span-8 rounded-2xl border border-border bg-card/80 backdrop-blur-xl overflow-hidden flex flex-col"
//             >
//               {/* Feed header */}
//               <div className="flex items-center justify-between px-5 py-3 border-b border-border/50">
//                 <div className="flex items-center gap-2">
//                   <Video size={14} className="text-primary" />
//                   <span className="text-xs font-semibold text-foreground">Live Camera Feed</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
//                   <span className="text-[10px] font-semibold text-red-500">REC</span>
//                 </div>
//               </div>

//               {/* Frame display */}
//               <div className="flex-1 relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-[400px]">
//                 {frame ? (
//                   <img
//                     src={frame}
//                     alt="Live feed"
//                     className="absolute inset-0 w-full h-full object-contain"
//                   />
//                 ) : (
//                   <div className="absolute inset-0 flex items-center justify-center">
//                     <div className="text-center">
//                       <Video size={48} className="text-white/10 mx-auto mb-3" />
//                       <p className="text-white/20 text-sm font-medium">
//                         {wsStatus === "open" ? "Waiting for frames…" : "Connecting to stream…"}
//                       </p>
//                     </div>
//                   </div>
//                 )}

//                 {/* Scan-line */}
//                 <motion.div
//                   className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400/30 to-transparent pointer-events-none"
//                   animate={{ top: ["0%", "100%"] }}
//                   transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
//                 />
//               </div>
//             </motion.div>

//             {/* ─── Right: Count KPI ─── */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: 0.25 }}
//               className="col-span-12 lg:col-span-4 rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-8 text-center relative overflow-hidden flex flex-col items-center justify-center"
//             >
//               <div
//                 className="absolute inset-0 opacity-30 pointer-events-none"
//                 style={{
//                   background:
//                     "radial-gradient(ellipse at 50% 50%, hsl(217 91% 60% / 0.15), transparent 70%)",
//                 }}
//               />
//               <div className="relative z-10">
//                 <div className="flex items-center justify-center gap-2 mb-4">
//                   <Activity size={16} className="text-primary" />
//                   <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
//                     Current Count
//                   </span>
//                 </div>

//                 {countError ? (
//                   <div className="flex flex-col items-center gap-2">
//                     <WifiOff size={32} className="text-destructive/60" />
//                     <span className="text-sm text-destructive/80">API unreachable</span>
//                   </div>
//                 ) : (
//                   <AnimatePresence mode="wait">
//                     <motion.div
//                       key={count ?? "loading"}
//                       initial={{ scale: 0.6, opacity: 0 }}
//                       animate={{ scale: 1, opacity: 1 }}
//                       exit={{ scale: 0.6, opacity: 0 }}
//                       transition={{ type: "spring", stiffness: 200, damping: 15 }}
//                       className="text-8xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent"
//                     >
//                       {count ?? "—"}
//                     </motion.div>
//                   </AnimatePresence>
//                 )}

//                 <p className="text-sm text-muted-foreground mt-3">People Detected</p>
//                 <p className="text-[10px] text-muted-foreground/50 mt-1">
//                   Refreshes every {POLL_INTERVAL_MS / 1000}s
//                 </p>
//               </div>
//             </motion.div>

//           </div>

//           {/* Footer */}
//           <div className="pt-4 pb-2 text-center">
//             <p className="text-[10px] text-muted-foreground/40">
//               © 2026 Trident Information Systems • v1.0.0
//             </p>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default PeopleCounterDashboard;



// the above code is working ok-----------------------------------------


// ============================================================











import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Users, ArrowLeft, Video, Activity, WifiOff,
  FileSpreadsheet, Calendar, Download, X, Loader2,
} from "lucide-react";
import GridBackground from "@/components/GridBackground";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";

// ── Config ──────────────────────────────────────────────────────────────────
const COUNT_API_URL   = "http://localhost:8000/api/people-counter/get_count";
const REPORT_API_URL  = "http://localhost:8000/api/people-counter/day_report";
const WS_URL          = "ws://localhost:8765";
const POLL_INTERVAL_MS = 2_000;

// ── Helpers ──────────────────────────────────────────────────────────────────
const todayStr = () => new Date().toISOString().slice(0, 10);

// ══════════════════════════════════════════════════════════════════════════════
const PeopleCounterDashboard = () => {
  const navigate = useNavigate();

  const [count, setCount]         = useState<number | null>(null);
  const [frame, setFrame]         = useState<string | null>(null);
  const [countError, setCountError] = useState(false);
  const [wsStatus, setWsStatus]   = useState<"connecting" | "open" | "closed">("connecting");

  // Report modal state
  const [showModal, setShowModal]     = useState(false);
  const [startDate, setStartDate]     = useState(todayStr());
  const [endDate, setEndDate]         = useState(todayStr());
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);



  // ── Live clock ─────────────────────────────────────────────────────────────
const [now, setNow] = useState(new Date());
useEffect(() => {
  const id = setInterval(() => setNow(new Date()), 1000);
  return () => clearInterval(id);
}, []);

  // ── Poll count ─────────────────────────────────────────────────────────────
  const fetchCount = useCallback(async () => {
    try {
      const res = await fetch(COUNT_API_URL);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCount(data.count);
      setCountError(false);
    } catch {
      setCountError(true);
    }
  }, []);

  useEffect(() => {
    fetchCount();
    const id = setInterval(fetchCount, POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [fetchCount]);

  // ── WebSocket frames ───────────────────────────────────────────────────────
  useEffect(() => {
    const connect = () => {
      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;
      ws.onopen  = () => setWsStatus("open");
      ws.onclose = () => { setWsStatus("closed"); setTimeout(connect, 2_000); };
      ws.onerror = () => ws.close();
      ws.onmessage = (evt) => {
        try {
          let b64: string;
          let mime = "image/jpeg";
          if (typeof evt.data === "string") {
            try {
              const p = JSON.parse(evt.data);
              b64 = p.frame; mime = p.mime ?? mime;
            } catch { b64 = evt.data; }
          } else {
            const reader = new FileReader();
            reader.onload = () => setFrame(reader.result as string);
            reader.readAsDataURL(evt.data as Blob);
            return;
          }
          setFrame(`data:${mime};base64,${b64}`);
        } catch { /* ignore */ }
      };
    };
    connect();
    return () => wsRef.current?.close();
  }, []);

  // ── Download report ────────────────────────────────────────────────────────
  const downloadReport = async () => {
    if (!startDate || !endDate) return;
    setReportLoading(true);
    setReportError(null);
    try {
      const url = `${REPORT_API_URL}?start=${startDate}&end=${endDate}`;
      const res = await fetch(url);
      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: "Request failed" }));
        throw new Error(err.detail ?? "Request failed");
      }
      // Trigger browser download
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href     = href;
      a.download = `people_counter_${startDate}_to_${endDate}.xlsx`;
      a.click();
      URL.revokeObjectURL(href);
      setShowModal(false);
    } catch (e: any) {
      setReportError(e.message ?? "Something went wrong");
    } finally {
      setReportLoading(false);
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background relative">
      <GridBackground />

      <div className="relative z-10 flex flex-col h-screen">
        <DashboardNavbar />

        {/* Sub-header */}
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="border-b border-border/50 bg-card/40 backdrop-blur-xl px-6 py-3 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/features")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-200"
            >
              <ArrowLeft size={14} />
              Back
            </button>
            <div className="h-4 w-px bg-border/50" />
            <div className="flex items-center gap-2">
              <Users size={16} className="text-primary" />
              <span className="text-sm font-semibold text-foreground">People Counter</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Generate Report button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setReportError(null); setShowModal(true); }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-sm"
            >
              <FileSpreadsheet size={14} />
              Generate Report
            </motion.button>

            {/* WS status pill */}
            <div className="hidden sm:flex items-center gap-2">
              {wsStatus === "open" ? (
                <><div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[11px] text-muted-foreground">Stream live</span></>
              ) : wsStatus === "connecting" ? (
                <><div className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
                  <span className="text-[11px] text-muted-foreground">Connecting…</span></>
              ) : (
                <><WifiOff size={12} className="text-destructive" />
                  <span className="text-[11px] text-destructive">Reconnecting…</span></>
              )}
            </div>
          </div>
        </motion.div>

        {/* Main grid */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-12 gap-5 min-h-[600px]">

            {/* Live Feed */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="col-span-12 lg:col-span-8 rounded-2xl border border-border bg-card/80 backdrop-blur-xl overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-border/50">
                <div className="flex items-center gap-2">
                  <Video size={14} className="text-primary" />
                  <span className="text-xs font-semibold text-foreground">Live Camera Feed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[10px] font-semibold text-red-500">REC</span>
                </div>
              </div>

              <div className="flex-1 relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-[400px]">
                {frame ? (
                  <img src={frame} alt="Live feed"
                    className="absolute inset-0 w-full h-full object-contain" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Video size={48} className="text-white/10 mx-auto mb-3" />
                      <p className="text-white/20 text-sm font-medium">
                        {wsStatus === "open" ? "Waiting for frames…" : "Connecting to stream…"}
                      </p>
                    </div>
                  </div>
                )}
                <motion.div
                  className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400/30 to-transparent pointer-events-none"
                  animate={{ top: ["0%", "100%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </motion.div>

            {/* Count KPI */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="col-span-12 lg:col-span-4 rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-8 text-center relative overflow-hidden flex flex-col items-center justify-center"
            >
              <div className="absolute inset-0 opacity-30 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 50% 50%, hsl(217 91% 60% / 0.15), transparent 70%)" }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Activity size={16} className="text-primary" />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Current Count
                  </span>
                </div>

                {countError ? (
                  <div className="flex flex-col items-center gap-2">
                    <WifiOff size={32} className="text-destructive/60" />
                    <span className="text-sm text-destructive/80">API unreachable</span>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={count ?? "loading"}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="text-8xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent"
                    >
                      {count ?? "—"}
                    </motion.div>
                  </AnimatePresence>
                )}

                <p className="text-sm text-muted-foreground mt-3">People</p>
                <p className="text-[10px] text-muted-foreground/50 mt-1">
                  {/* Refreshes every {POLL_INTERVAL_MS / 1000}s */}
                  {/* <p className="text-sm text-muted-foreground mt-3">People</p> */}

                {/* Live clock */}
                <div className="mt-4 flex flex-col items-center gap-0.5">
                  <span className="text-2xl font-bold font-mono tracking-widest text-foreground">
                    {now.toLocaleTimeString("en-IN", { hour12: false })}
                  </span>
                  <span className="text-[11px] text-muted-foreground font-medium">
                    {now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                  </span>
                </div>
                </p>
              </div>
            </motion.div>
          </div>

          <div className="pt-4 pb-2 text-center">
            <p className="text-[10px] text-muted-foreground/40">
              © 2026 Trident Information Systems • v1.0.0
            </p>
          </div>
        </main>
      </div>

      {/* ── Report Modal ── */}
      <AnimatePresence>
        {showModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => !reportLoading && setShowModal(false)}
            />

            {/* Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1,    y: 0  }}
              exit={{   opacity: 0, scale: 0.92, y: 20  }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="w-full max-w-md rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">

                {/* Modal header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-secondary/30">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet size={18} className="text-primary" />
                    <span className="text-sm font-semibold text-foreground">Generate Report</span>
                  </div>
                  {!reportLoading && (
                    <button onClick={() => setShowModal(false)}
                      className="p-1.5 rounded-lg hover:bg-secondary/60 text-muted-foreground hover:text-foreground transition-colors">
                      <X size={16} />
                    </button>
                  )}
                </div>

                {/* Modal body */}
                <div className="px-6 py-5 space-y-4">
                  <p className="text-xs text-muted-foreground">
                    Select a date.
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Start date */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                        <Calendar size={12} />
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        max={endDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                    </div>

                    {/* End date */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                        <Calendar size={12} />
                        End Date
                      </label>
                      <input
                        type="date"
                        value={endDate}
                        min={startDate}
                        max={todayStr()}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                    </div>
                  </div>

                  {/* Error */}
                  {reportError && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-destructive/10 border border-destructive/20"
                    >
                      <WifiOff size={13} className="text-destructive shrink-0" />
                      <span className="text-xs text-destructive">{reportError}</span>
                    </motion.div>
                  )}
                </div>

                {/* Modal footer */}
                <div className="px-6 py-4 border-t border-border/50 bg-secondary/20 flex items-center justify-end gap-3">
                  {!reportLoading && (
                    <button
                      onClick={() => setShowModal(false)}
                      className="px-4 py-2 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-all"
                    >
                      Cancel
                    </button>
                  )}
                  <motion.button
                    whileHover={{ scale: reportLoading ? 1 : 1.03 }}
                    whileTap={{ scale: reportLoading ? 1 : 0.97 }}
                    onClick={downloadReport}
                    disabled={reportLoading}
                    className="flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-sm"
                  >
                    {reportLoading ? (
                      <><Loader2 size={13} className="animate-spin" /> Generating…</>
                    ) : (
                      <><Download size={13} /> Download Excel</>
                    )}
                  </motion.button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PeopleCounterDashboard;