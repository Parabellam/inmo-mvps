"use client"

import { useReveal } from "@/hooks/use-reveal"
import Image from "next/image"
import { useState } from "react"

export function WorkSection() {
  const { ref, isVisible } = useReveal(0.3)
  const [expandedImageIndex, setExpandedImageIndex] = useState<number | null>(null)

  return (
    <section
      ref={ref}
      className="flex h-screen w-screen shrink-0 snap-start items-center px-6 pt-20 md:px-12 md:pt-0 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div
          className={`mb-12 transition-all duration-700 md:mb-16 ${
            isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
          }`}
        >
          <h2 className="mb-2 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Proyectos
          </h2>
          <p className="font-mono text-sm text-foreground/60 md:text-base">/ Desarrollos destacados</p>
        </div>

        <div className="space-y-6 md:space-y-8">
          {[
            {
              number: "01",
              title: "Residencias del Parque",
              category: "Apartamentos de Lujo",
              year: "2024",
              direction: "left",
              image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
            },
            {
              number: "02",
              title: "Torre Mirador",
              category: "Penthouse Exclusivos",
              year: "2024",
              direction: "right",
              image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
            },
            {
              number: "03",
              title: "Villa Esmeralda",
              category: "Casas Campestres",
              year: "2023",
              direction: "left",
              image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
            },
          ].map((project, i) => (
            <ProjectCard
              key={i}
              project={project}
              index={i}
              isVisible={isVisible}
              isExpanded={expandedImageIndex === i}
              onExpand={() => setExpandedImageIndex(i)}
              onClose={() => setExpandedImageIndex(null)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  index,
  isVisible,
  isExpanded,
  onExpand,
  onClose,
}: {
  project: { number: string; title: string; category: string; year: string; direction: string; image: string }
  index: number
  isVisible: boolean
  isExpanded: boolean
  onExpand: () => void
  onClose: () => void
}) {
  const getRevealClass = () => {
    if (!isVisible) {
      return project.direction === "left" ? "-translate-x-16 opacity-0" : "translate-x-16 opacity-0"
    }
    return "translate-x-0 opacity-100"
  }

  return (
    <>
      {isExpanded && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}
      <div
        className={`group flex items-center justify-between gap-3 border-b border-foreground/10 py-6 transition-all duration-700 hover:border-foreground/20 md:gap-6 md:py-8 ${getRevealClass()}`}
        style={{
          transitionDelay: `${index * 150}ms`,
          marginLeft: index % 2 === 0 ? "0" : "auto",
          maxWidth: index % 2 === 0 ? "85%" : "90%",
        }}
      >
        <div className="flex items-baseline gap-3 md:gap-8">
          <span className="font-mono text-xs text-foreground/30 transition-colors group-hover:text-foreground/50 md:text-sm md:text-base">
            {project.number}
          </span>
          <div>
            <h3 className="mb-1 font-sans text-xl font-light text-foreground transition-transform duration-300 group-hover:translate-x-2 md:text-2xl md:text-3xl lg:text-4xl">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-foreground/50 md:text-sm">{project.category}</p>
          </div>
        </div>
        <div
          className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-lg transition-transform duration-300 md:h-24 md:w-32 md:transition-transform md:group-hover:scale-110 lg:h-32 lg:w-48 ${
            isExpanded ? "scale-125 z-50" : "cursor-pointer md:cursor-default"
          }`}
          onClick={() => {
            if (window.innerWidth < 768) {
              if (isExpanded) {
                onClose()
              } else {
                onExpand()
              }
            }
          }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 112px, 192px"
          />
        </div>
        <span className="font-mono text-xs text-foreground/30 md:text-sm">{project.year}</span>
      </div>
    </>
  )
}
