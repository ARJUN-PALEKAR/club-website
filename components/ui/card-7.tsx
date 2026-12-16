"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface InteractiveEventCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  title: string;
  description: string;
  date: string;
  location: string;
}

export function InteractiveEventCard({
  className,
  imageUrl,
  title,
  description,
  date,
  location,
  ...props
}: InteractiveEventCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [style, setStyle] = React.useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    const rotateX = (y - height / 2) / (height / 2) * -8;
    const rotateY = (x - width / 2) / (width / 2) * 8;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: "transform 0.1s ease-out",
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.4s ease-in-out",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={cn(
        "group relative w-full aspect-[4/3] sm:aspect-square md:aspect-[3/4] lg:aspect-square xl:aspect-[4/3] rounded-3xl bg-zinc-900 shadow-xl overflow-hidden border border-white/10 hover:border-primary/50",
        "transform-style-3d", 
        className
      )}
      {...props}
    >
      {/* Blurred background layer to fill empty space without cropping */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 blur-xl scale-110"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      
      {/* Main Image - uncropped vertically/horizontally */}
      <img
        src={imageUrl}
        alt={title}
        className="absolute inset-0 h-full w-full object-contain rounded-3xl transition-transform duration-500 group-hover:scale-105"
        style={{ transform: "translateZ(-10px)" }}
      />

      {/* Gradient Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 rounded-3xl pointer-events-none" />

      {/* Main Content with 3D effect */}
      <div
        className="absolute inset-0 p-6 flex flex-col justify-end pointer-events-none"
        style={{ transform: "translateZ(30px)" }}
      >
        {/* Glassmorphism Header */}
        <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/40 p-5 backdrop-blur-md">
          <h3 className="text-2xl font-black text-white uppercase tracking-wide leading-tight">{title}</h3>
          <p className="text-sm text-zinc-300 font-medium line-clamp-2">{description}</p>
          
          <div className="flex flex-wrap gap-3 mt-3">
             <div className="rounded-full bg-primary/20 border border-primary/50 px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-primary backdrop-blur-sm">
              {date}
            </div>
             <div className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-white backdrop-blur-sm">
              {location}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
