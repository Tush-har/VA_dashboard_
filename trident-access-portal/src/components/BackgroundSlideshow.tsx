// import { useState, useEffect } from "react";

// // ✅ List your image file names here
// const images = ["public/1.jpg", "public/1.jpg", "public/1.jpg"];

// const BackgroundSlideshow = () => {
//   const [current, setCurrent] = useState(0);
//   const [next, setNext] = useState(1);
//   const [transitioning, setTransitioning] = useState(false);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       // Start fade-out of current, fade-in of next
//       setTransitioning(true);

//       setTimeout(() => {
//         setCurrent((prev) => (prev + 1) % images.length);
//         setNext((prev) => (prev + 1) % images.length);
//         setTransitioning(false);
//       }, 1000); // 1s crossfade duration

//     }, 10000); // change every 10 seconds

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="fixed inset-0 -z-10 overflow-hidden">

//       {/* Current image — fades OUT */}
//       <div
//         className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
//         style={{
//           backgroundImage: `url(${images[current]})`,
//           opacity: transitioning ? 0 : 1,
//         }}
//       />

//       {/* Next image — always behind, becomes visible when current fades */}
//       <div
//         className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//         style={{
//           backgroundImage: `url(${images[next]})`,
//           opacity: 1,
//         }}
//       />

//       {/* Dark overlay so your login form text stays readable */}
//       <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

//     </div>
//   );
// };

// export default BackgroundSlideshow;


// import { useState, useEffect } from "react";

// const images = ["public/1.png", "public/2.png", "public/1.png"];

// const BackgroundSlideshow = () => {
//   const [current, setCurrent] = useState(0);
//   const [next, setNext]       = useState(1);
//   const [fading, setFading]   = useState(false);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setFading(true); // fade out current image

//       setTimeout(() => {
//         setCurrent((prev) => (prev + 1) % images.length);
//         setNext((prev)    => (prev + 1) % images.length);
//         setFading(false); // fade in next image
//       }, 1200); // crossfade lasts 1.2 seconds

//     }, 10000); // swap image every 10 seconds

//     return () => clearInterval(interval); // cleanup on unmount
//   }, []);

//   return (
//     <div className="fixed inset-0 overflow-hidden" style={{ zIndex: -1 }}>

//       {/* Layer 1 — NEXT image sits underneath (always visible) */}
//       <div
//         className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: `url(${images[next]})` }}
//       />

//       {/* Layer 2 — CURRENT image fades out on top */}
//       <div
//         className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-[1200ms] ease-in-out"
//         style={{
//           backgroundImage: `url(${images[current]})`,
//           opacity: fading ? 0 : 1,
//         }}
//       />

//       {/* Layer 3 — dark overlay so login text stays readable */}
//       <div className="absolute inset-0 bg-black/50" />

//     </div>
//   );
// };

// export default BackgroundSlideshow;
import { useState, useEffect } from "react";

const images = ["public/1.png", "public/2.png", "public/ppe.webp"];

const styles = `
  @keyframes kb-in {
    from { transform: scale(1.08); opacity: 0; }
    to   { transform: scale(1.0);  opacity: 1; }
  }
  @keyframes kb-out {
    from { transform: scale(1.0);  opacity: 1; }
    to   { transform: scale(0.96); opacity: 0; }
  }
  .kb-in  { animation: kb-in  1.4s ease forwards; }
  .kb-out { animation: kb-out 1.4s ease forwards; }
`;

const BackgroundSlideshow = () => {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev]       = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const tag = document.createElement("style");
    tag.innerHTML = styles;
    document.head.appendChild(tag);
    return () => document.head.removeChild(tag);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (transitioning) return;           // don't stack transitions

      const nextIndex = (current + 1) % images.length;
      setPrev(current);                    // remember who's leaving
      setCurrent(nextIndex);               // bring in the next one
      setTransitioning(true);

      setTimeout(() => {
        setPrev(null);                     // remove old layer after anim
        setTransitioning(false);
      }, 1400);                            // must match animation duration

    }, 5000);                              // swap every 5 seconds
    return () => clearInterval(interval);
  }, [current, transitioning]);

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ zIndex: -1 }}>

      {/* Layer 1 — CURRENT image, always visible, fades IN */}
      <div
        key={current}                      /* key forces fresh animation on swap */
        className="absolute inset-0 bg-cover bg-center bg-no-repeat kb-in"
        style={{ backgroundImage: `url(${images[current]})`, zIndex: 1 }}
      />

      {/* Layer 2 — PREVIOUS image, fades OUT on top */}
      {prev !== null && (
        <div
          key={`prev-${prev}`}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat kb-out"
          style={{ backgroundImage: `url(${images[prev]})`, zIndex: 2 }}
        />
      )}

      {/* Layer 3 — dark overlay, always on top */}
      {/* <div className="absolute inset-0 bg-black/0" style={{ zIndex: 3 }} /> */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" style={{ zIndex: 3 }} />

    </div>
  );
};

export default BackgroundSlideshow;