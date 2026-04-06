// import { Shield, Bell, LogOut, ChevronDown } from "lucide-react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";

// const DashboardNavbar = () => {
//   const navigate = useNavigate();

//   return (
//     <motion.header
//       initial={{ opacity: 0, y: -10 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.4 }}
//       className="sticky top-0 z-50 w-full border-b border-border/50 bg-card/60 backdrop-blur-xl"
//     >
//       <div className="flex h-16 items-center justify-between px-6">
//         {/* Left */}
//         <div className="flex items-center gap-3">
//           <div
//             className="w-9 h-9 rounded-lg flex items-center justify-center"
//             style={{ background: "var(--gradient-primary)" }}
//           >
//             <Shield size={18} className="text-primary-foreground" />
//           </div>
//           <div>
//             <h1 className="text-sm font-semibold text-foreground leading-tight">
//               Trident Information Systems
//             </h1>
//             <p className="text-[11px] text-muted-foreground">
//               Video Analytics System
//             </p>
//           </div>
//         </div>

//         {/* Center indicator */}
//         <div className="hidden md:flex items-center gap-2">
//           <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-glow" />
//           <span className="text-xs text-muted-foreground">
//             Secure Analytics • Real-time Insights
//           </span>
//         </div>

//         {/* Right */}
//         <div className="flex items-center gap-4">
//           {/* Notification bell */}
//           <button className="relative p-2 rounded-lg hover:bg-secondary/60 transition-colors duration-200">
//             <Bell size={18} className="text-muted-foreground" />
//             <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive animate-pulse" />
//           </button>

//           {/* User */}
//           <div className="flex items-center gap-3 pl-3 border-l border-border/50">
//             <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-primary">
//               TA
//             </div>
//             <div className="hidden sm:block">
//               <p className="text-xs font-medium text-foreground">Hi, Tushar</p>
//               <p className="text-[10px] text-muted-foreground">Admin</p>
//             </div>
//             <ChevronDown size={14} className="text-muted-foreground hidden sm:block" />
//           </div>

//           <button
//             onClick={() => navigate("/")}
//             className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
//           >
//             <LogOut size={14} />
//             <span className="hidden sm:inline">Logout</span>
//           </button>
//         </div>
//       </div>
//     </motion.header>
//   );
// };

// export default DashboardNavbar;

// The above code is working OK without trident logo---------------------



import { Bell, ChevronDown, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/company_logo.jpg"; // adjust path as needed

const DashboardNavbar = () => {
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 w-full border-b border-border/50 bg-card/60 backdrop-blur-xl"
    >
      <div className="flex h-16 items-center justify-between px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center overflow-hidden"
            style={{ background: "var(--gradient-primary)" }}
          >
            <img
              src={logo}
              alt="Trident Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-foreground leading-tight">
              Trident Information Systems
            </h1>
            <p className="text-[11px] text-muted-foreground">
              Video Analytics System
            </p>
          </div>
        </div>

        {/* Center indicator */}
        <div className="hidden md:flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-glow" />
          <span className="text-xs text-muted-foreground">
            Secure Analytics • Real-time Insights
          </span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* Notification bell */}
          <button className="relative p-2 rounded-lg hover:bg-secondary/60 transition-colors duration-200">
            <Bell size={18} className="text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive animate-pulse" />
          </button>

          {/* User */}
          <div className="flex items-center gap-3 pl-3 border-l border-border/50">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-primary">
              TA
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-medium text-foreground">Hi, Tushar</p>
              <p className="text-[10px] text-muted-foreground">Admin</p>
            </div>
            <ChevronDown size={14} className="text-muted-foreground hidden sm:block" />
          </div>

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default DashboardNavbar;