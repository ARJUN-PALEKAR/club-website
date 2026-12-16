"use client"
import { ShaderAnimation } from "@/components/shader-animation";
import { SplineScene } from "@/components/ui/splite";
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TextPlugin } from "gsap/TextPlugin"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Marquee } from "@/components/ui/marquee"
import PixelBlast from "@/components/PixelBlast";
import HalftoneFlow from "@/components/ui/halftone-flow";
import { CyberFrame } from "@/components/ui/cyber-frame";



gsap.registerPlugin(ScrollTrigger, TextPlugin)

// --- ALUMNI DATA ---
const alumni = [
  {
    name: "stud1",
    company: "Google",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Selection_G_Suite_Name_Logo_2015.png",
    batch: "Batch 2020-2024",
    offer: " LPA Package",
    img: "https://avatar.vercel.sh/alex",
  },
  {
    name: "stud2",
    company: "NVIDIA",
    companyLogo: "https://upload.wikimedia.org/wikipedia/sco/2/21/Nvidia_logo.svg",
    batch: "Batch 2021-2025",
    offer: "PPO Secured",
    img: "https://avatar.vercel.sh/sarah",
  },
  {
    name: "stud3",
    company: "Tesla",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
    batch: "Batch 2019-2023",
    offer: " LPA",
    img: "https://avatar.vercel.sh/marcus",
  },
  {
    name: "stud4",
    company: "Microsoft",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    batch: "Batch 2020-2024",
    offer: " LPA",
    img: "https://avatar.vercel.sh/priya",
  },
]

const AlumniCard = ({ img, name, company, companyLogo, batch, offer }: any) => (
  <figure
    className={cn(
      "relative w-[280px] sm:w-[500px] h-[160px] sm:h-[240px] cursor-pointer overflow-hidden rounded-2xl border flex items-center p-0 mx-3 sm:mx-6",
      "border-white/10 bg-zinc-900/50 hover:bg-zinc-800 transition-all duration-300",
    )}
  >
    <div className="w-[50%] sm:w-2/5 h-full relative border-r border-white/5 shrink-0">
      <img className="object-cover w-full h-full" src={img || "/placeholder.svg"} alt={name} />
    </div>
    
    <div className="w-[50%] sm:w-3/5 p-3 sm:p-8 flex flex-col justify-center gap-1 sm:items-center sm:text-center">
      <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
        <img
          src={companyLogo || "/placeholder.svg"}
          alt={company}
          className="h-3 sm:h-5 w-auto object-contain opacity-80"
        />
        <p className="hidden sm:block text-primary font-bold text-[10px] sm:text-xs tracking-widest uppercase">{company}</p>
      </div>
      
      <figcaption className="text-base sm:text-2xl font-black text-white tracking-tight leading-none mb-1 text-balance">
        {name}
      </figcaption>
      
      <p className="text-zinc-500 text-[9px] sm:text-sm font-medium">{batch}</p>
      
      <div className="mt-1.5 sm:mt-4">
        <span className="text-[9px] sm:text-[10px] font-black text-green-400 bg-green-400/10 px-1.5 sm:px-3 py-0.5 sm:py-1.5 rounded-md border border-green-400/20 uppercase tracking-widest whitespace-nowrap">
          {offer}
        </span>
      </div>
    </div>
  </figure>
)

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  
  const containerRef = useRef<HTMLDivElement>(null)
  const heroSectionRef = useRef<HTMLElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)
  const titleTextRef = useRef<HTMLDivElement>(null) 
  const visionStickyRef = useRef<HTMLDivElement>(null)
  const loaderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem("cyborg_loaded");
    let interval: NodeJS.Timeout;

    if (hasLoaded) {
      setIsLoading(false);
      setProgress(100);
    } else {
      sessionStorage.setItem("cyborg_loaded", "true");
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
      }, 20);
    }

    const ctx = gsap.context(() => {
      // --- 0. ENTRANCE ANIMATION (Triggered when loading finishes) ---
      if (!isLoading) {
        const entryTl = gsap.timeline();

        entryTl
          .to(loaderRef.current, {
            clipPath: "inset(0 0 100% 0)", // Slide up reveal
            duration: 1.2,
            ease: "power4.inOut",
          })
          .from(heroTextRef.current?.querySelectorAll("h1, p, div"), {
            scale: 1.5,
            opacity: 0,
            filter: "blur(20px)",
            duration: 1.5,
            stagger: 0.1,
            ease: "power3.out",
          }, "-=0.8")
          .fromTo(".stat-counter-1", { innerText: 0 }, { innerText: 6, duration: 2, ease: "power2.out", snap: { innerText: 1 } }, "-=1.5")
          .fromTo(".stat-counter-2", { innerText: 0 }, { innerText: 110, duration: 2, ease: "power2.out", snap: { innerText: 1 } }, "-=2")
          .fromTo(".stat-counter-3", { innerText: 0 }, { innerText: 5, duration: 2, ease: "power2.out", snap: { innerText: 1 } }, "-=2");
     }
    // --- 0. MOUSE MOVE TILT LOGIC (Applied to Text Only) ---
    // This creates the quick setter functions for high performance 
    const xTo = gsap.quickTo(titleTextRef.current, "rotationY", { duration: 0.3, ease: "power3" })
    const yTo = gsap.quickTo(titleTextRef.current, "rotationX", { duration: 0.3, ease: "power3" })

    const handleMouseMove = (e: MouseEvent) => {
      if (!titleTextRef.current) return
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      
      // Calculate mouse position from center (-1 to 1)
      const xPos = (clientX / innerWidth - 0.5) * 2
      const yPos = (clientY / innerHeight - 0.5) * 2
      
      // Apply rotation (Multiplier 20 for subtle, 50 for extreme)
      xTo(xPos * 30) 
      yTo(-yPos * 30)
    }

    window.addEventListener("mousemove", handleMouseMove)

    // --- EXISTING GSAP CONTEXT ---
    
      const mm = gsap.matchMedia()

      // 1. ZOOM OUT & FADE IN LOAD ANIMATION (Updated)
      const tl = gsap.timeline();
      
   

      // 2. VISION ANIMATION (DESKTOP PIN)
      mm.add("(min-width: 1024px)", () => {
        if (visionStickyRef.current) {
          const stickyTl = gsap.timeline({
            scrollTrigger: {
              trigger: visionStickyRef.current,
              start: "top top",
              end: "+=3000",
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
          stickyTl
            .to(".vision-sticky-header h1", { opacity: 1, y: 0, duration: 2 })
            .to(".vision-card-container", { width: "60%", duration: 2 }, "<")
            .to(".vision-card-container", { gap: "30px", duration: 2 })
            .to("#v-card-1", { x: -30, borderRadius: "20px", duration: 2 }, "<")
            .to("#v-card-3", { x: 30, borderRadius: "20px", duration: 2 }, "<")
            .to(".vision-card-3d", { borderRadius: "20px", duration: 2 }, "<")
            .to(".vision-card-3d", { rotationY: 180, duration: 3, stagger: 0.1, ease: "power2.inOut" })
            .to(["#v-card-1", "#v-card-3"], { y: 30, rotationZ: (i: number) => (i === 0 ? -15 : 15), duration: 3 }, "<")
        }
      })

      // 3. VISION ANIMATION (MOBILE)
      mm.add("(max-width: 1023px)", () => {
        gsap.to(".vision-sticky-header h1", {
          opacity: 1,
          y: 0,
          scrollTrigger: { trigger: visionStickyRef.current, start: "top 70%", end: "top 40%", scrub: 1 },
        })
        gsap.to(".vision-card-container", {
          gap: "40px",
          force3D: true, // Force hardware acceleration
          scrollTrigger: { trigger: visionStickyRef.current, start: "top 60%", end: "bottom bottom", scrub: 1 }
        });
        gsap.utils.toArray(".vision-card-3d").forEach((card: any) => {
          // Set willChange before animating to prevent stutter
          gsap.set(card, { willChange: "transform, border-radius" });
          gsap.to(card, {
            rotationY: 180,
            borderRadius: "20px", 
            force3D: true, // Force hardware acceleration
            scrollTrigger: { trigger: card, start: "top 35%", end: "top 0%", scrub: 1 },
          })
        })
      })

      // 4. TEXT POPUP
      gsap.from(".scroll-text-reveal", {
        scrollTrigger: {
          trigger: ".scroll-text-reveal-container",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
        y: 100, opacity: 0, rotateX: -45, stagger: 0.1, duration: 0.8, ease: "back.out(1.7)",
      })

    }, containerRef)

    const timeout = hasLoaded ? undefined : setTimeout(() => setIsLoading(false), 2500);
    
    return () => {
     ctx.revert();
      if (timeout) clearTimeout(timeout);
      if (interval) clearInterval(interval);
    }
  }, [isLoading])

  return (
    <div ref={containerRef} className="bg-black text-white selection:bg-primary">

      {/* --- PRELOADER OVERLAY --- */}
      {isLoading && (
        <div 
          ref={loaderRef}
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="relative w-full max-w-md px-10">
            {/* Cyberpunk Progress Bar */}
            <div className="h-[2px] w-full bg-white/10 relative overflow-hidden">
              <div 
                className="absolute inset-y-0 left-0 bg-primary transition-all duration-100" 
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between mt-4 font-mono text-[10px] tracking-widest uppercase text-zinc-500">
              <span>Initializing System</span>
              <span className="text-white">{progress}%</span>
            </div>
          </div>
          
          {/* Big Background Text for Loader */}
          <h2 className="absolute text-[20vw] font-black text-white/5 select-none pointer-events-none uppercase">
            Cyborg
          </h2>
        </div>
      )}
   {/* HERO SECTION */}
      <section 
        ref={heroSectionRef} 
        className={cn(
          "relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-32 lg:pt-0 pb-12 lg:pb-0 perspective-2000",
          isLoading ? "invisible" : "visible" // Hide content until loader finishes
        )}
      >
        {/* HALFTONE FLOW BACKGROUND */}
        <div className="absolute inset-0 z-0">
          <HalftoneFlow className="absolute inset-0 h-full w-full" />
        </div>

        <div className="container mx-auto relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 h-full">
          
          {/* LEFT SIDE: LOGO & CONTENT */}
          <div ref={heroTextRef} className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start relative z-20 [transform-style:preserve-3d]">
            
            {/* 3D TILT LOGO */}
            <div 
              ref={titleTextRef}
              className="mb-6 drop-shadow-2xl will-change-transform flex justify-center lg:justify-start"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img 
                src="/images/cyborg-logo-red.png" 
                alt="Cyborg Club Logo" 
                className="w-[50vw] sm:w-[40vw] lg:w-full max-w-[200px] sm:max-w-[250px] lg:max-w-[350px] xl:max-w-[400px] h-auto object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              />
            </div>
            
            <p className="text-xl md:text-3xl text-zinc-300 max-w-2xl mb-12 leading-relaxed font-semibold">
              Inspired by thought, shaped by action, the Cyborg spirit!
            </p>

            {/* QUICK STATS */}
            <div className="flex items-center justify-between lg:justify-start gap-4 sm:gap-10 mb-10 w-full max-w-lg lg:max-w-none border-y border-white/10 py-6 relative">
              <div className="absolute left-0 top-0 w-1 sm:w-2 h-full bg-primary shadow-[0_0_10px_rgba(255,0,0,0.5)]"></div>
              
              <div className="flex flex-col items-center lg:items-start pl-3 sm:pl-4">
                <span className="text-3xl sm:text-5xl font-black text-white font-mono flex items-center drop-shadow-md">
                  <span className="stat-counter-2">110</span><span className="text-xl sm:text-3xl text-primary ml-0.5">+</span>
                </span>
                <span className="text-[9px] sm:text-xs text-zinc-400 font-bold uppercase tracking-[0.2em] mt-1">Members</span>
              </div>
              
              <div className="w-[1px] h-10 bg-white/10 hidden sm:block"></div>
              
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-3xl sm:text-5xl font-black text-white font-mono drop-shadow-md">
                  <span className="stat-counter-1">6</span>
                </span>
                <span className="text-[9px] sm:text-xs text-zinc-400 font-bold uppercase tracking-[0.2em] mt-1">Domains</span>
              </div>
              
              <div className="w-[1px] h-10 bg-white/10 hidden sm:block"></div>
              
              <div className="flex flex-col items-center lg:items-start pr-2">
                <span className="text-3xl sm:text-5xl font-black text-white font-mono flex items-center drop-shadow-md">
                  <span className="stat-counter-3">5</span><span className="text-xl sm:text-3xl text-primary ml-0.5">+</span>
                </span>
                <span className="text-[9px] sm:text-xs text-zinc-400 font-bold uppercase tracking-[0.2em] mt-1">Events</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto justify-center lg:justify-start">
              <Link href="/recruitment" className="bg-primary text-black px-10 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white hover:scale-105 transition-all duration-300 group text-lg">
                Join the Hub <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/events" className="border border-white/20 bg-white/5 backdrop-blur-sm px-10 py-4 rounded-full font-bold hover:bg-white/10 hover:border-white/40 transition-all duration-300 flex items-center justify-center text-lg">
                Explore Events
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE: TEAM PHOTO */}
          <div className="flex-1 w-full flex justify-center lg:justify-end relative z-20 mt-10 mb-8 lg:mt-0 lg:mb-0">
            <CyberFrame className="w-full max-w-[550px] lg:max-w-[600px] xl:max-w-[620px] aspect-[4/3] hover:scale-[1.02] transition-transform duration-500 cursor-pointer overflow-hidden">
              <img 
                src="/team/team13.jpg" 
                alt="Cyborg Team"
                className="w-full h-full object-cover scale-110 sm:scale-100 lg:grayscale lg:hover:grayscale-0 transition-all duration-700"
              />
            </CyberFrame>
          </div>

        </div>
      </section>
   {/* VISION SECTION */}
      <section ref={visionStickyRef} className="relative w-full min-h-auto lg:min-h-screen flex flex-col justify-start lg:justify-center items-center bg-black overflow-hidden py-32 lg:py-0 border-t border-zinc-900">
        <div className="vision-sticky-header px-6 mb-16 lg:mb-0 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-[-apple-system,BlinkMacSystemFont,'Inter',sans-serif] font-bold tracking-tighter text-white opacity-0 translate-y-10">Three pillars with one purpose</h1>
        </div>

        <div className="vision-card-container flex flex-col lg:flex-row items-center lg:gap-0 mt-20 lg:mt-0 w-full lg:w-auto px-6 md:px-0 pt-8">
          
          <div className="vision-card-3d" id="v-card-1">
            {/* Front */}
            <div className="vision-card-front !bg-white !text-black border-2 border-transparent">
              <h2 className="vision-front-text font-apple !text-black">OUR</h2>
            </div>
            {/* Back */}
            <div className="vision-card-back !text-black border-0">
              <span>01</span>
              <p className="text-2xl sm:text-3xl md:text-4xl mt-2">Tech Hub</p>
              <p className="text-sm mt-4 opacity-80 font-sans">Where students explore intelligence beyond the classroom</p>
            </div>
          </div>

          <div className="vision-card-3d" id="v-card-2">
              {/* Front */}
              <div className="vision-card-front !bg-white !text-black border-2 border-transparent">
                <h2 className="vision-front-text font-apple !text-black">SHARED</h2>
              </div>
              {/* Back */}
            <div className="vision-card-back !text-white border-0">
              <span>02</span>
              <p className="text-2xl sm:text-3xl md:text-4xl mt-2">Innovation First</p>
              <p className="text-sm mt-4 opacity-80 font-sans">Turning ideas into reality, the Cyborg way.</p>
            </div>
          </div>

          <div className="vision-card-3d" id="v-card-3">
              {/* Front */}
              <div className="vision-card-front !bg-white !text-black border-2 border-transparent">
                <h2 className="vision-front-text font-apple !text-black">VISION</h2>
              </div>
              {/* Back */}
            <div className="vision-card-back !text-white border-0">
              <span>03</span>
              <p className="text-2xl sm:text-3xl md:text-4xl mt-2">Community Impact</p>
              <p className="text-sm mt-4 opacity-80 font-sans">Building connections beyond the classroom.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BIG TEXT REVEAL & ROBOT SECTION */}
<section className="py-0 px-6 bg-zinc-950 overflow-hidden scroll-text-reveal-container">
  <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
    
    {/* LEFT: Text Reveal */}
    <div className="flex-1 mt-10">
      <h2 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black leading-[1] tracking-tighter">
        {["BUILDING THE", "NEXT GENERATION", "OF CYBERNETIC", "INTELLIGENCE."].map((t, i) => (
          <span 
            key={i} 
            className={cn(
              "scroll-text-reveal block [transform-style:preserve-3d]", 
              i === 2 ? "text-primary" : "text-white"
            )}
          >
            {t}
          </span>
        ))}
      </h2>
    </div>

    {/* RIGHT: Robot Spline Scene */}
    <div className="flex-1 w-full h-[400px] sm:h-[500px] lg:h-[600px] relative flex items-center justify-center overflow-visible">
      <div className="w-full h-full scale-125 transform origin-center">
        <SplineScene 
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full pointer-events-none"
        />
      </div>
      {/* Optional: Add the radial glow behind the robot to make it pop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-white opacity-10 blur-[100px] rounded-full pointer-events-none" />
    </div>

  </div>
</section>
      {/* ALUMNI MARQUEE */}
      <section className="py-32 bg-black overflow-hidden relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase">Our Alumini's</h2>
        </div>
        
        <Marquee 
          pauseOnHover 
          className="[--duration:40s] active:[&_div]:[animation-play-state:paused] select-none"
        >
          {alumni.map((person) => <AlumniCard key={person.name} {...person} />)}
        </Marquee>
        
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black z-10 hidden sm:block"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black z-10 hidden sm:block"></div>
      </section>

      {/* QUOTE SECTION */}
      <section className="py-32 bg-zinc-950 text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-light italic leading-tight">
            The best way to predict the future is to <span className="text-primary font-bold not-italic uppercase">design it</span> yourself.
          </h2>
          <p className="mt-8 text-xl font-bold uppercase tracking-widest text-muted-foreground">— Cyborg Motto</p>
        </div>
      </section>   
      <style jsx global>{`
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          50% { opacity: 0.5; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan {
          animation: scan 4s linear infinite;
        }
      `}</style>
    </div>
  )
}