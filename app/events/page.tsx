"use client"

import { useEffect } from "react"
import { gsap } from "gsap"
import Image from "next/image"
import { Calendar, MapPin } from "lucide-react"
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card"

const eventsData = {
  upcoming: [
    {
      id: 1,
      title: "Coming Soon",
      date: "will announce soon",
      location: "Will announce soon",
      image: "/events/coming-soon.jpg",
      desc: "Coming soon...",
    },
  ],
  past: [
    {
      id: 2,
      title: "Tech Feud",
      date: "Mar 28, 2025",
      location: "MLCP Lab 6",
      image: "/events/event1.jpeg",
      desc: "Battle of wits in technology-themed quiz competition.",
    },
    {
      id: 3,
      title: "Spotlight Saga",
      date: "April 12, 2024",
      location: "HI-Tech Hall",
      image: "/events/event2.jpeg",
      desc: "The spotlight saga is a tech-themed storytelling competition.",
    },
    {
      id: 4,
      title: "Perspective Panaroma",
      date: "April 12, 2024",
      location: "Admin - 301, 302",
      image: "/events/event3.jpeg",
      desc: "Poster / Paper presentation competition",
    },
  ],
}

function Event3DCard({ event, isPast }: { event: any, isPast?: boolean }) {
  return (
    <CardContainer className="inter-var w-full">
      <CardBody className={`relative group/card hover:shadow-2xl hover:shadow-primary/[0.1] bg-zinc-950 border-white/[0.1] w-full h-auto rounded-xl p-6 border transition-all duration-500 ${isPast ? 'lg:grayscale hover:grayscale-0' : ''}`}>
        
        <CardItem
          translateZ="50"
          className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight leading-none"
        >
          {event.title}
        </CardItem>
        
        <CardItem
          as="p"
          translateZ="60"
          className="text-zinc-400 text-sm max-w-sm mt-2 line-clamp-2"
        >
          {event.desc}
        </CardItem>
        
        <CardItem translateZ="100" className="w-full mt-6">
          <img
            src={event.image || "/placeholder.svg"}
            className="w-full h-auto max-h-[400px] object-contain rounded-xl group-hover/card:shadow-xl bg-black/20"
            alt={event.title}
          />
        </CardItem>
        
        <div className="flex justify-between items-center mt-6">
          <CardItem
            translateZ={20}
            className="flex items-center gap-1.5 text-xs font-bold text-primary uppercase"
          >
            <Calendar size={14} /> {event.date}
          </CardItem>
          
          <CardItem
            translateZ={20}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase"
          >
            <MapPin size={12} /> {event.location}
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
  );
}

export default function EventsPage() {
  useEffect(() => {
    gsap.from(".event-section", {
      opacity: 0,
      y: 40,
      duration: 1,
      stagger: 0.3,
      ease: "power2.out",
    })
  }, [])

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <h1 className="text-5xl md:text-7xl font-bold mb-20 text-center">
        Club <span className="text-primary">Chronicles</span>
      </h1>

      {/* Upcoming */}
      <section className="event-section mb-24">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-4">
          <span className="bg-primary w-2 h-8 rounded-full" />
          Upcoming Events
        </h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {eventsData.upcoming.map((event) => (
            <Event3DCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Past */}
      <section className="event-section">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-4">
          <span className="bg-zinc-700 w-2 h-8 rounded-full" />
          Past Events
        </h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {eventsData.past.map((event) => (
            <Event3DCard key={event.id} event={event} isPast={true} />
          ))}
        </div>
      </section>
    </div>
  )
}
