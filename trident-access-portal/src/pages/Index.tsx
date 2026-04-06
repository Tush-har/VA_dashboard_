// import GridBackground from "@/components/GridBackground";
// import BrandingPanel from "@/components/BrandingPanel";
// import LoginForm from "@/components/LoginForm";

// const Index = () => {
//   return (
//     <div className="min-h-screen bg-background relative flex">
//       <GridBackground />

//       <div className="relative z-10 flex w-full min-h-screen">
//         {/* Left: Branding */}
//         <div className="hidden lg:flex lg:w-1/2 xl:w-[55%]">
//           <BrandingPanel />
//         </div>

//         {/* Right: Login */}
//         <div className="w-full lg:w-1/2 xl:w-[45%] flex items-center justify-center p-6 sm:p-10">
//           <div className="glass-card p-8 sm:p-10 w-full max-w-md">
//             <LoginForm />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Index;


import BackgroundSlideshow from "@/components/BackgroundSlideshow";
import BrandingPanel from "@/components/BrandingPanel";
import LoginForm from "@/components/LoginForm";

const Index = () => {
  return (
    <div className="min-h-screen relative flex">

      {/* 🖼️ Background slideshow — replaces GridBackground */}
      <BackgroundSlideshow />

      <div className="relative z-10 flex w-full min-h-screen">

        {/* Left: Branding */}
        <div className="hidden lg:flex lg:w-1/2 xl:w-[55%]">
          <BrandingPanel />
        </div>

        {/* Right: Login Card */}
        <div className="w-full lg:w-1/2 xl:w-[45%] flex items-center justify-center p-6 sm:p-10">
          <div
            className="w-full max-w-md rounded-2xl p-8 sm:p-10
                       bg-white/85 backdrop-blur-2xl
                       border border-white/60
                       shadow-[0_8px_40px_rgba(0,0,0,0.25),0_0_0_1px_rgba(255,255,255,0.4)]"
          >
            <LoginForm />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Index;
