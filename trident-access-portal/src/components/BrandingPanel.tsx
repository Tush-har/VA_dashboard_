// import { motion } from "framer-motion";
// import { Shield, Camera, Cpu, Activity } from "lucide-react";

// const BrandingPanel = () => {
//   const features = [
//     { icon: Camera, label: "Real-Time Surveillance" },
//     { icon: Cpu, label: "AI-Powered Detection" },
//     { icon: Activity, label: "Predictive Analytics" },
//   ];

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: -30 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.7, ease: "easeOut" }}
//       className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden"
//     >
//       <div className="relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 0.6 }}
//           className="flex items-center gap-3 mb-8"
//         >
//           <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
//             <Shield size={22} className="text-primary-foreground" />
//           </div>
//           <span className="text-lg font-semibold text-foreground tracking-tight">Trident</span>
//         </motion.div>

//         <motion.h1
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4, duration: 0.6 }}
//           className="text-4xl font-bold text-foreground leading-tight mb-4"
//         >
//          Video Analytics
//           <br />
//           {/* <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-primary)" }}>
//           </span> */}
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5, duration: 0.6 }}
//           className="text-muted-foreground text-base max-w-sm leading-relaxed mb-10"
//         >
//           Enterprise-grade AI surveillance with real-time threat detection, behavioral analysis, and intelligent alerting.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.6, duration: 0.6 }}
//           className="space-y-4"
//         >
//           {features.map((f, i) => (
//             <motion.div
//               key={f.label}
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
//               className="flex items-center gap-3 text-muted-foreground"
//             >
//               <div className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center">
//                 <f.icon size={16} className="text-primary" />
//               </div>
//               <span className="text-sm font-medium">{f.label}</span>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>

//       {/* Decorative element */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1, duration: 0.8 }}
//         className="relative z-10"
//       >
//         <div className="neon-line mb-4" />
//         <p className="text-xs text-muted-foreground">
//           Trusted by 200+ enterprises worldwide
//         </p>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default BrandingPanel;

// working code after changes----------------------


// import { motion } from "framer-motion";
// import { Shield, Camera, Cpu, Activity } from "lucide-react";

// const BrandingPanel = () => {
//   const features = [
//     { icon: Camera, label: "Real-Time Surveillance" },
//     { icon: Cpu, label: "AI-Powered Detection" },
//     { icon: Activity, label: "Predictive Analytics" },
//   ];

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: -30 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.7 }}
//       className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden"
//     >
//       {/* 🔥 DARK OVERLAY (IMPORTANT) */}
//       <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

//       <div className="relative z-10">
//         {/* LOGO */}
//         <div className="flex items-center gap-3 mb-8">
//           <div
//             className="w-10 h-10 rounded-lg flex items-center justify-center"
//             style={{ background: "var(--gradient-primary)" }}
//           >
//             <Shield size={22} className="text-white" />
//           </div>

//           <span className="text-lg font-semibold text-white tracking-tight">
//             Trident
//           </span>
//         </div>

//         {/* TITLE */}
//         <h1 className="text-4xl font-bold text-white leading-tight mb-4">
//           Video Analytics
//         </h1>

//         {/* DESCRIPTION */}
//         <p className="text-gray-300 text-base max-w-sm leading-relaxed mb-10">
//           Enterprise-grade AI surveillance with real-time threat detection,
//           behavioral analysis, and intelligent alerting.
//         </p>

//         {/* FEATURES */}
//         <div className="space-y-4">
//           {features.map((f, i) => (
//             <div
//               key={f.label}
//               className="flex items-center gap-3 text-gray-200"
//             >
//               <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center">
//                 <f.icon size={16} className="text-blue-400" />
//               </div>

//               <span className="text-sm font-medium text-gray-200">
//                 {f.label}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* FOOTER */}
//       <div className="relative z-10">
//         <div className="h-[1px] w-full bg-white/20 mb-4" />
//         <p className="text-xs text-gray-400">
//           Trusted by 200+ enterprises worldwide
//         </p>
//       </div>
//     </motion.div>
//   );
// };

// export default BrandingPanel;


// adding logo 2
import { motion } from "framer-motion";
import { Camera, Cpu, Activity } from "lucide-react";
import companyLogo from "../assets/logo_1.png";
import logoImage from "../assets/logo_va.png";

const BrandingPanel = () => {
  const features = [
    { icon: Camera, label: "Real-Time Surveillance" },
    { icon: Cpu, label: "AI-Powered Detection" },
    { icon: Activity, label: "Predictive Analytics" },
  ];

  const companyLogos = [
    { src: companyLogo, alt: "Company" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden"
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      <div className="relative z-10">

        {/* BRAND ROW — logo image + Trident name */}
        <div className="flex items-center gap-3 mb-6">
          <motion.img
            src={logoImage}
            alt="Trident Logo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-50 h-20 object-contain rounded-lg"
            style={{
              mixBlendMode: "screen",
              filter: "drop-shadow(0 0 8px rgba(99,102,241,0.6)) brightness(1.15)",
            }}
          />
          {/* <span className="text-lg font-semibold text-white tracking-tight">
            Trident Information Systems
          </span> */}
        </div>

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-white leading-tight mb-4">
          Video Analytics System
        </h1>

        {/* DESCRIPTION */}
        <p className="text-gray-300 text-base max-w-sm leading-relaxed mb-10">
          Enterprise-grade AI surveillance with real-time threat detection,
          behavioral analysis, and intelligent alerting.
        </p>

        {/* FEATURES */}
        <div className="space-y-4">
          {features.map((f) => (
            <div key={f.label} className="flex items-center gap-3 text-gray-200">
              <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center">
                <f.icon size={16} className="text-blue-400" />
              </div>
              <span className="text-sm font-medium text-gray-200">{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER — trust text + company logo */}
      <div className="relative z-10">
        <div className="h-[1px] w-full bg-white/20 mb-4" />

        {/* <p className="text-xs text-gray-400 mb-3">
          Trusted by 200+ enterprises worldwide
        </p> */}

        <div className="flex items-center gap-4 flex-wrap">
          {companyLogos.map((logo) => (
            <motion.img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="h-12 w-auto object-contain  transition-transform"
              style={{
                mixBlendMode: "screen",
                opacity: 0.75,
                filter: "brightness(1.2)",
              }}
            />
          ))}
        </div>
        <p className="text-xs text-gray-400 mb-3">
          Trusted by 200+ enterprises worldwide
        </p>
      </div>
    </motion.div>
  );
};

export default BrandingPanel;