"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function CyberTeamCard({ member }: { member: any }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device based on hover capability
    const checkTouch = () => setIsTouchDevice(window.matchMedia("(hover: none)").matches);
    checkTouch();
    // Re-check on resize in case of device changes (e.g. rotating tablet or dev tools)
    window.addEventListener("resize", checkTouch);
    return () => window.removeEventListener("resize", checkTouch);
  }, []);

  // Polygon formula to cut the top-left and bottom-right corners
  const cutCorners = "polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%)";

  return (
    <motion.div 
      className="relative w-full max-w-[288px] mx-auto h-96 group cursor-pointer font-sans"
      initial="rest"
      whileHover="hover"
      animate="rest"
      onClick={() => { if (isTouchDevice) setIsFlipped(!isFlipped); }}
      onHoverStart={() => { if (!isTouchDevice) setIsFlipped(true); }}
      onHoverEnd={() => { if (!isTouchDevice) setIsFlipped(false); }}
      style={{ perspective: 1200 }}
    >
      {/* 
        Solid Black Shadow Layer 
        Uses the exact same clip-path as the main card to match the cut corners
      */}
      <motion.div
        className="absolute inset-0 bg-primary/20 lg:group-hover:bg-primary/50"
        style={{ clipPath: cutCorners }}
        variants={{
          rest: { x: 8, y: 8 },
          hover: { x: 14, y: 14 }
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />

      {/* Front Face - Main Card */}
      <motion.div
        className="absolute inset-0 bg-white p-2 flex flex-col z-10"
        initial={false}
        animate={{ rotateY: isFlipped ? -180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        style={{ 
          clipPath: cutCorners, 
          backfaceVisibility: "hidden", 
          WebkitBackfaceVisibility: "hidden"
        }}
      >
        {/* Dark Image Area */}
        <div className="flex-1 bg-[#111] relative overflow-hidden flex items-end justify-center">
          
          {/* Tech Barcode Detailing on Left Edge */}
          <div className="absolute left-1 bottom-4 flex flex-col gap-[2px] opacity-70 z-10">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className={`h-[2px] bg-white ${i % 4 === 0 ? 'w-4' : 'w-2'}`} 
              />
            ))}
          </div>

          {/* Member Portrait */}
          <motion.img
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.08 }
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            src={member.image || "/placeholder.svg"}
            alt={member.name}
            className="w-[85%] h-[90%] object-cover object-bottom relative z-0"
          />
        </div>

        {/* Text Details Area */}
        <div className="bg-white pt-4 pb-3 flex flex-col items-center justify-center">
          <h2 className="text-xl font-black uppercase tracking-widest text-black text-center px-2 leading-tight">
            {member.name}
          </h2>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-black mt-1 text-center px-2 leading-tight">
            {member.role}
          </h3>
        </div>
      </motion.div>

      {/* Back Face - Bio Details */}
      <motion.div
        className="absolute inset-0 bg-zinc-950 p-6 flex flex-col items-center justify-center text-center border-4 border-white z-20"
        initial={{ rotateY: 180 }}
        animate={{ rotateY: isFlipped ? 0 : 180 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        style={{ 
          clipPath: cutCorners, 
          backfaceVisibility: "hidden", 
          WebkitBackfaceVisibility: "hidden",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" 
        }}
      >
        <div className="w-full h-full flex flex-col">
          <h2 className="text-2xl font-black text-white mb-2">{member.name}</h2>
          <div className="h-[2px] w-12 bg-primary mx-auto mb-6"></div>
          <div className="flex-1 overflow-y-auto scrollbar-hide">
            <p className="text-sm text-zinc-300 leading-relaxed font-medium">
              {member.bio || "No bio information provided."}
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 w-full">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold block mb-2">Connect</span>
            <div className="flex gap-4 justify-center">
              <a href={member.socials?.linkedin || "#"} onClick={(e) => e.stopPropagation()} className="text-zinc-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={member.socials?.github || "#"} onClick={(e) => e.stopPropagation()} className="text-zinc-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
