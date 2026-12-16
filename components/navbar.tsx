"use client"

import React, { useRef, useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Team", href: "/team" },
  { name: "Events", href: "/events" },
  { name: "Gallery", href: "/gallery" },
  { name: "Recruitment", href: "/recruitment" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact Us", href: "/contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border font-[-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,Helvetica,Arial,sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* LOGO */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <Link href="/" className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-primary">
              <Image src="/images/cyborg-logo.jpg" alt="Cyborg Logo" fill className="object-cover" />
            </Link>
            <span className="text-2xl font-bold tracking-tighter text-white hidden sm:block">CYBORG</span>
          </div>

          {/* SLIDE TABS (DESKTOP) */}
          <div className="hidden lg:flex flex-1 justify-center">
            <SlideTabs currentPath={pathname} />
          </div>

          {/* MOBILE TOGGLE */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="lg:hidden bg-background border-b border-border animate-in slide-in-from-top duration-300 font-[-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,Helvetica,Arial,sans-serif]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 text-base font-bold tracking-widest uppercase transition-colors ${
                  pathname === link.href ? "text-primary bg-white/5" : "text-white hover:bg-primary/50"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

const SlideTabs = ({ currentPath }: { currentPath: string }) => {
  const [position, setPosition] = useState({ left: 0, width: 0, opacity: 0 })
  const [hovered, setHovered] = useState<number | null>(null)
  const tabsRef = useRef<(HTMLLIElement | null)[]>([])

  // Find index of current path to persist the active state if not hovering
  const activeIndex = navLinks.findIndex(l => l.href === currentPath)
  const selected = hovered !== null ? hovered : (activeIndex !== -1 ? activeIndex : 0)

  useEffect(() => {
    const selectedTab = tabsRef.current[selected]
    if (selectedTab) {
      const { width } = selectedTab.getBoundingClientRect()
      setPosition({
        left: selectedTab.offsetLeft,
        width,
        opacity: 1,
      })
    }
  }, [selected, currentPath])

  return (
    <ul
      onMouseLeave={() => setHovered(null)}
      className="relative mx-auto flex w-fit rounded-full border-2 border-white/20 bg-zinc-950 p-1"
    >
      {navLinks.map((link, i) => (
        <Tab
          key={link.name}
          ref={(el) => { tabsRef.current[i] = el; }}
          onMouseEnter={() => setHovered(i)}
          href={link.href}
        >
          {link.name}
        </Tab>
      ))}
      <Cursor position={position} />
    </ul>
  )
}

const Tab = React.forwardRef<HTMLLIElement, any>(({ children, onMouseEnter, href }, ref) => {
  return (
    <li
      ref={ref}
      onMouseEnter={onMouseEnter}
      className="relative z-10 block cursor-pointer px-3 py-2 text-[10px] xl:text-xs font-bold uppercase tracking-widest text-white mix-blend-difference"
    >
      <Link href={href} className="w-full h-full block">
        {children}
      </Link>
    </li>
  )
})
Tab.displayName = "Tab"

const Cursor = ({ position }: { position: any }) => {
  return (
    <motion.li
      animate={{ ...position }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="absolute z-0 h-[80%] top-[10%] rounded-full bg-white"
    />
  )
}