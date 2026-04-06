import { motion } from "framer-motion";

interface CameraCardProps {
  id: number;
  name: string;
  status: "active" | "offline";
  delay?: number;
  onClick?: () => void;
}

const CameraCard = ({ id, name, status, delay = 0, onClick }: CameraCardProps) => {
  const timestamp = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      onClick={onClick}
      className="group relative aspect-video rounded-xl border border-border/50 bg-card/60 backdrop-blur-xl overflow-hidden cursor-pointer
                 hover:border-primary/40 hover:shadow-[0_0_20px_hsl(var(--primary)/0.12)] transition-all duration-300 hover:scale-[1.02]"
    >
      {/* Camera feed placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-card to-background flex items-center justify-center">
        <div className="text-muted-foreground/20 text-xs font-mono">FEED {String(id).padStart(2, "0")}</div>
      </div>

      {/* Scan line effect */}
      {status === "active" && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div
            className="absolute left-0 right-0 h-px bg-primary/30"
            style={{ animation: "scan-line 4s linear infinite" }}
          />
        </div>
      )}

      {/* Top overlay */}
      <div className="absolute top-0 left-0 right-0 p-2.5 flex items-center justify-between bg-gradient-to-b from-background/70 to-transparent">
        <span className="text-[11px] font-medium text-foreground/80 font-mono">{name}</span>
        <div className="flex items-center gap-1.5">
          <div
            className={`w-2 h-2 rounded-full ${
              status === "active"
                ? "bg-success animate-pulse-glow"
                : "bg-destructive"
            }`}
          />
          <span className="text-[10px] text-muted-foreground uppercase">
            {status === "active" ? "Live" : "Off"}
          </span>
        </div>
      </div>

      {/* Bottom overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-2.5 flex items-center justify-between bg-gradient-to-t from-background/70 to-transparent">
        <span className="text-[10px] text-muted-foreground font-mono">{timestamp}</span>
        <span className="text-[10px] text-muted-foreground/50">REC ●</span>
      </div>
    </motion.div>
  );
};

export default CameraCard;
