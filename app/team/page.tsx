"use client"

import { useEffect } from "react"
import { gsap } from "gsap"
import Image from "next/image"
import { Github, Linkedin, Twitter } from "lucide-react"
import CyberTeamCard from "@/components/ui/cyber-team-card"

// Dummy Data
const teamMembers = [
  {
    id: 1,
    name: "tbf",
    role: "President",
    image: "#",
    bio: "",
    socials: { github: "#", linkedin: "#", twitter: "#" },
  },
  {
    id: 2,
    name: "tbf",
    role: "Vice President",
    image: "#",
    bio: "",
    socials: { github: "#", linkedin: "#", twitter: "#" },
  },
  {
    id: 3,
    name: "tbf",
    role: "Secretary",
    image: "#",
    bio: "",
    socials: { github: "#", linkedin: "https://www.linkedin.com/in/jason-emmanuel-53202328b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app", twitter: "#" },
  },
   {
    id: 5,
    name: "Aasish Lebaka",
    role: "Design Lead",
    image: "/team/team2.jpg",
    bio: "Tech enthusiast and engineering student exploring cybersecurity, Web development, and emerging technologies.",
    socials: { github: "https://github.com/AASISH-06", linkedin: "https://www.linkedin.com/in/aasish-lebaka", twitter: "#" },
  },
   {
    id: 6,
    name: "Sarah Alana Robson ",
    role: "Design Lead",
    image: "/team/team3.jpg",
    bio: "Cybersecurity enthusiast decoding the aesthetics of tomorrow's machines",
    socials: { github: "https://github.com/sssxrxhhh07", linkedin: "https://www.linkedin.com/in/sarah-alana-robson-34005a335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", twitter: "https://x.com/sssxrxhhh07" },
  },
  {
    id: 10,
    name: "Shaik Abdul Zaheer",
    role: "Senior Event Organizer",
    image: "/team/team7.jpg",
    bio: "Senior Event Organizer with proven experience in planning, managing, and executing impactful events. Skilled in coordination, leadership, and delivering seamless experiences from concept to completion.",
    socials: { github: "https://github.com/Zaheershaik4023", linkedin: "https://www.linkedin.com/in/zaheer-shaik-a613ab325?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", twitter: "https://x.com/ZaheerShaik23" },
  },
  {
    id: 11,
    name: "A N Danio Stracy",
    role: "Project developer",
    image: "/team/team8.jpg",
    bio: "Project Developer who enjoys building cool projects, solving real problems, and learning something new with every line of code.",
    socials: { github: "https://github.com/Stracy-Alfred", linkedin: "https://www.linkedin.com/in/a-n-danio-stracy-099b24315?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", twitter: "#" },
  },
  {
    id: 12,
    name: "Arjun Palekar",
    role: "Tech Team Member",
    image: "/team/team9.jpeg",
    bio: "Data Analyst | Web Developer",
    socials: { github: "https://github.com/ARJUN-PALEKAR", linkedin: "https://www.linkedin.com/in/arjunpalekar/", twitter: "https://x.com/PalekarArjun" },
  },
  {
    id: 14,
    name: "S.Sudarshan",
    role: "Technical Associate",
    image: "/team/team11.jpeg",
    bio: "I help build and support the club’s tech projects by brainstorming ideas and creating simple prototypes. I enjoy learning new tools, working with others, and turning small ideas into useful solutions.",
    socials: { github: "https://github.com/Sudarshan1307-official", linkedin: "www.linkedin.com/in/sudarshan-seshadri-a68788239", twitter: "#" },
  },
  {
    id: 15,
    name: "Paavesh Pradish",
    role: "Content domain member",
    image: "/team/team12.png",
    bio: "Learn.Build.Innovate",
    socials: { github: "https://github.com/paaveshpradish05-beep", linkedin: "https://www.linkedin.com/in/paavesh-pradish-001762342?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", twitter: "#" },
  },
]

export default function TeamPage() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".team-card", {
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "all",
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 italic">
          The <span className="text-primary uppercase">Elite</span> Team
        </h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
          Meet the minds behind the machines. Our diverse team of developers, designers, and roboticists.
        </p>
      </div>

      {/* LEADS SECTION */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-8 uppercase tracking-widest text-primary border-b border-white/10 pb-4 inline-block">Club Leads</h2>
      </div>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16 mb-24 justify-items-center">
        {teamMembers.filter(m => /president|secretary|lead|head/i.test(m.role)).map((member) => (
          <CyberTeamCard key={member.id} member={member} />
        ))}
      </div>

      {/* MEMBERS SECTION */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-8 uppercase tracking-widest text-white border-b border-white/10 pb-4 inline-block">Club Members</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16 mb-24 justify-items-center">
        {teamMembers.filter(m => !/president|secretary|lead|head/i.test(m.role)).map((member) => (
          <CyberTeamCard key={member.id} member={member} />
        ))}
      </div>


    </div>
  )
}
