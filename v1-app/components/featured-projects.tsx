import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Residencial Aurora",
    location: "Santa Fe, CDMX",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/luxury-modern-apartment-L6OgV9ZaPvCDQvYhA9AgJfLGRQdnPY.png",
    units: "24 unidades",
    status: "En construcción",
  },
  {
    id: 2,
    title: "Torre Meridian",
    location: "Polanco, CDMX",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/contemporary-high-rise-building-with-glass-facade-WzXx2AkFZfpGHsftXNpSK7hTpxDJ4D.jpg",
    units: "48 unidades",
    status: "Preventa",
  },
  {
    id: 3,
    title: "Casas del Bosque",
    location: "Bosques, CDMX",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-townhouse-architecture-minimalist-b8gRfx9FXHwWWz48fz4OPttJxhaJs2.jpg",
    units: "12 residencias",
    status: "Vendido",
  },
  {
    id: 4,
    title: "Loft Industrial",
    location: "Roma Norte, CDMX",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/industrial-loft-building-modern-architecture-knxSESmFL3ldcB0H2rKGTgdNR36tAe.jpg",
    units: "18 lofts",
    status: "Disponible",
  },
]

export function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4">
            Proyectos Destacados
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Cada desarrollo representa nuestro compromiso con la excelencia arquitectónica y la innovación en diseño
            residencial de lujo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden bg-card border-border hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-foreground mb-1">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">{project.location}</p>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-3 py-1 font-medium">{project.status}</span>
                </div>
                <p className="text-muted-foreground text-sm mb-4">{project.units}</p>
                <button className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors group">
                  Ver detalles
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
