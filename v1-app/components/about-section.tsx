import { Building2, Users, Award, TrendingUp } from "lucide-react"

const stats = [
  {
    icon: Building2,
    value: "15+",
    label: "Años de experiencia",
  },
  {
    icon: Award,
    value: "45+",
    label: "Proyectos completados",
  },
  {
    icon: Users,
    value: "800+",
    label: "Clientes satisfechos",
  },
  {
    icon: TrendingUp,
    value: "98%",
    label: "Tasa de satisfacción",
  },
]

export function AboutSection() {
  return (
    <section id="practice" className="py-24 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
              Excelencia en cada detalle
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              ARTIFACT es pasión por los detalles, perfección arquitectónica y diseño vanguardista. Somos líderes en el
              desarrollo de proyectos de alto nivel, en los que por más de 15 años hemos logrado la excelencia en
              diseño, gerencia y ejecución de cada uno de ellos.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Nuestro enfoque integra arquitectura contemporánea con funcionalidad excepcional, creando espacios que
              elevan la experiencia de vida residencial a un nuevo nivel de sofisticación.
            </p>
          </div>
          <div className="aspect-[4/3] bg-muted overflow-hidden">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/architectural-blueprint-and-modern-building-design-wfefdx1m3C7kreZfgEgpczZdG0OZGL.jpg"
              alt="Architectural excellence"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 mb-4 bg-primary/10 text-primary">
                  <Icon size={24} />
                </div>
                <div className="text-3xl font-serif font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
