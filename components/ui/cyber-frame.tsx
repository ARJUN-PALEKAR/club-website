import React from 'react';
import { cn } from "@/lib/utils";

interface CyberFrameProps {
  children: React.ReactNode;
  className?: string;
}

const Barcode = ({ className }: { className?: string }) => (
  <svg 
    className={className} 
    width="12" 
    height="100" 
    viewBox="0 0 12 100" 
    fill="none" 
    preserveAspectRatio="none"
  >
    <rect x="0" y="0" width="12" height="2" fill="black" />
    <rect x="0" y="4" width="12" height="4" fill="black" />
    <rect x="0" y="10" width="12" height="2" fill="black" />
    <rect x="0" y="14" width="12" height="2" fill="black" />
    <rect x="0" y="18" width="12" height="8" fill="black" />
    <rect x="0" y="28" width="12" height="2" fill="black" />
    <rect x="0" y="32" width="12" height="2" fill="black" />
    <rect x="0" y="36" width="12" height="6" fill="black" />
    <rect x="0" y="44" width="12" height="2" fill="black" />
    <rect x="0" y="48" width="12" height="2" fill="black" />
    <rect x="0" y="52" width="12" height="4" fill="black" />
    <rect x="0" y="58" width="12" height="2" fill="black" />
    <rect x="0" y="62" width="12" height="8" fill="black" />
    <rect x="0" y="72" width="12" height="2" fill="black" />
    <rect x="0" y="76" width="12" height="2" fill="black" />
    <rect x="0" y="80" width="12" height="4" fill="black" />
    <rect x="0" y="86" width="12" height="2" fill="black" />
    <rect x="0" y="90" width="12" height="2" fill="black" />
    <rect x="0" y="94" width="12" height="6" fill="black" />
  </svg>
);

export const CyberFrame = ({ children, className }: CyberFrameProps) => {
  return (
    <div className={cn("relative group", className)}>
      {/* Shadow / Accent background layer (matches the club's red theme) */}
      <div 
        className="absolute inset-0 translate-x-3 translate-y-3 bg-[#b50909] z-0 transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4"
        style={{
          clipPath: 'polygon(36px 0, 100% 0, 100% calc(100% - 36px), calc(100% - 36px) 100%, 0 100%, 0 36px)'
        }}
      />
      
      {/* Outer black border layer for definition */}
      <div 
        className="absolute inset-0 -translate-x-[2px] -translate-y-[2px] w-[calc(100%+4px)] h-[calc(100%+4px)] bg-white/20 z-0"
        style={{
          clipPath: 'polygon(38px 0, 100% 0, 100% calc(100% - 38px), calc(100% - 38px) 100%, 0 100%, 0 38px)'
        }}
      />

      {/* Main white frame layer */}
      <div 
        className="relative z-10 bg-white p-4 pb-20 flex flex-col h-full w-full"
        style={{
          clipPath: 'polygon(36px 0, 100% 0, 100% calc(100% - 36px), calc(100% - 36px) 100%, 0 100%, 0 36px)'
        }}
      >
        {/* Inner image container */}
        <div 
          className="relative w-full h-full bg-black overflow-hidden flex-1 group-hover:shadow-inner"
          style={{
            clipPath: 'polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px)'
          }}
        >
          {children}
          
          {/* Subtle overlay to blend image with theme */}
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
        </div>

        {/* Decorative elements */}
        {/* Top Right Barcode */}
        <Barcode className="absolute top-8 right-1.5 opacity-60 w-[8px] h-[120px]" />

        {/* Bottom Left Barcode */}
        <Barcode className="absolute bottom-8 left-1.5 opacity-60 w-[8px] h-[120px] rotate-180" />
        
        {/* Extra tech text */}
        <div className="absolute bottom-5 right-6 flex flex-col items-end opacity-60">
            <span className="font-mono text-[10px] font-bold tracking-widest text-black uppercase leading-none">Cyborg System</span>
            <span className="font-mono text-[8px] tracking-widest text-black/60 uppercase">Unit-01 Active</span>
        </div>
      </div>
    </div>
  );
};
