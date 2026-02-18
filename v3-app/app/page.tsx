"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Menu, X, Sparkles, MapPin, Phone, Mail, ArrowRight, Zap } from "lucide-react"

export default function FuturisticRealEstate() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    const handleResize = () => setIsMobile(window.innerWidth < 768)

    handleResize()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const properties = [
    {
      id: 1,
      title: "NEXUS TOWER",
      location: "Distrito Financiero",
      price: "$2.8M",
      type: "Penthouse",
      units: "280m²",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-luxury-apartment-exterior-pj6SOH3ZdEULIpBUTHtJWTzYIOZec1.jpg",
    },
    {
      id: 2,
      title: "QUANTUM RESIDENCE",
      location: "Tech Valley",
      price: "$1.5M",
      type: "Smart Loft",
      units: "180m²",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-skyscraper-building-exterior-bIrgHdmAKsDP51zWTqz6DfspmDhwjS.jpg",
    },
    {
      id: 3,
      title: "HELIX COMPLEX",
      location: "Innovation Hub",
      price: "$3.2M",
      type: "Sky Villa",
      units: "350m²",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/luxury-penthouse-exterior-view-uvWJJ4JBshaZq0hjLp58tBN3yqCKlF.jpg",
    },
    {
      id: 4,
      title: "VERTEX HEIGHTS",
      location: "Neo District",
      price: "$1.9M",
      type: "Smart Suite",
      units: "220m²",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-luxury-building-architecture-kOcgUQ8K2uSYaSw5R7tUXGY5P1gsBz.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none" />

      <div
        className="fixed w-96 h-96 rounded-full pointer-events-none z-0 transition-all duration-300"
        style={{
          background: `radial-gradient(circle, oklch(0.65 0.25 200 / 0.15) 0%, transparent 70%)`,
          left: mousePos.x - 192,
          top: mousePos.y - 192,
        }}
      />

      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-primary/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Sparkles className="h-8 w-8 text-primary neon-text" />
              </div>
              <span className="text-2xl font-bold tracking-tighter text-primary">NEXUS</span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">REALTY</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a
                href="#properties"
                className="text-sm uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
              >
                Propiedades
              </a>
              <a
                href="#tech"
                className="text-sm uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
              >
                Tecnología
              </a>
              <a
                href="#contact"
                className="text-sm uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
              >
                Contacto
              </a>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 neon-text">Tour Virtual</Button>
            </div>

            <button className="md:hidden text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden glass border-t border-primary/20">
            <div className="px-6 py-4 flex flex-col gap-4">
              <a href="#properties" className="text-sm uppercase tracking-wider text-foreground/80">
                Propiedades
              </a>
              <a href="#tech" className="text-sm uppercase tracking-wider text-foreground/80">
                Tecnología
              </a>
              <a href="#contact" className="text-sm uppercase tracking-wider text-foreground/80">
                Contacto
              </a>
              <Button className="w-full bg-primary text-primary-foreground">Tour Virtual</Button>
            </div>
          </div>
        )}
      </nav>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Multiple parallax layers */}
        <div
          className="absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.6}px) scale(${1 + scrollY * 0.0002})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-luxury-building-architecture-kOcgUQ8K2uSYaSw5R7tUXGY5P1gsBz.jpg"
            alt="Hero"
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            transform: `translateX(${scrollY * 0.3}px) rotate(-12deg)`,
          }}
        >
          <div className="absolute top-1/4 -left-20 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />
          <div className="absolute top-1/2 -left-20 w-full h-2 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-40" />
          <div className="absolute top-3/4 -left-20 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />
        </div>

        {/* Hero content */}
        <div
          className="relative z-20 text-center px-6 max-w-6xl"
          style={{
            transform: `translateY(${scrollY * 0.2}px)`,
            opacity: Math.max(1 - scrollY / 500, 0),
          }}
        >
          <div className="mb-6 flex items-center justify-center gap-2">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Bienvenido al Futuro</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 tracking-tighter leading-none">
            <span className="block text-foreground">VIVE EN</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent neon-text">
              EL FUTURO
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Propiedades inteligentes con tecnología de vanguardia. Bienvenido a la nueva era de la vida urbana.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 neon-text group px-8">
              Explorar Propiedades
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="glass border-primary/40 text-foreground hover:bg-primary/10 px-8 bg-transparent"
            >
              <Zap className="mr-2 h-5 w-5" />
              Tour 3D
            </Button>
          </div>

          <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { value: "250+", label: "Unidades" },
              { value: "15+", label: "Ciudades" },
              { value: "98%", label: "Satisfacción" },
            ].map((stat, i) => (
              <div key={i} className="glass p-6 rounded-lg">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="properties" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/50" />
              <span className="text-xs uppercase tracking-[0.3em] text-primary">Propiedades Disponibles</span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/50" />
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-center mb-6 tracking-tighter">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                PRÓXIMA GENERACIÓN
              </span>
            </h2>
            <p className="text-center text-muted-foreground text-lg max-w-2xl mx-auto">
              Cada propiedad integra IA, automatización y diseño arquitectónico de última generación
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {properties.map((property, index) => (
              <Card
                key={property.id}
                className="group relative overflow-hidden glass border-primary/20 hover:border-primary/60 transition-all duration-500"
                style={{
                  transform: isMobile ? 'none' : `translateY(${Math.max(0, (scrollY - 600) * 0.08 * (index % 2 === 0 ? 1 : -1))}px)`,
                  opacity: Math.min(Math.max((scrollY - 400) / 400, 0), 1),
                }}
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={property.image || "/placeholder.svg"}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

                  <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-primary" />

                  <div className="absolute top-6 left-6">
                    <div className="text-xs uppercase tracking-wider text-accent font-mono">{property.type}</div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2 tracking-tight">{property.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin size={14} className="text-primary" />
                        <span>{property.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-primary">{property.price}</div>
                      <div className="text-xs text-muted-foreground">{property.units}</div>
                    </div>
                  </div>

                  <Button className="w-full bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-primary-foreground group">
                    Ver Detalles
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-secondary opacity-60" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="tech" className="py-32 relative overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
          style={{
            transform: `translate(${scrollY * 0.05}px, ${scrollY * -0.05}px)`,
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
          style={{
            transform: `translate(${scrollY * -0.05}px, ${scrollY * 0.05}px)`,
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent/50" />
              <span className="text-xs uppercase tracking-[0.3em] text-accent">Tecnología Integrada</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent/50" />
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-secondary">
                SMART LIVING
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "IA Integrada",
                description: "Asistente virtual que aprende tus preferencias y optimiza tu hogar automáticamente",
                icon: "🤖",
              },
              {
                title: "Energía Verde",
                description: "Paneles solares de última generación y sistemas de gestión energética inteligente",
                icon: "⚡",
              },
              {
                title: "Seguridad 24/7",
                description: "Biométricos, reconocimiento facial y monitoreo en tiempo real desde tu smartphone",
                icon: "🔒",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="glass p-8 rounded-xl border border-primary/20 hover:border-primary/60 transition-all duration-500"
                style={{
                  transform: `translateY(${Math.max(0, (scrollY - (isMobile ? 3700 : 2000)) * 0.05 * (i + 1))}px)`,
                  opacity: Math.min(Math.max((scrollY - 1600) / 400, 0), 1),
                }}
              >
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent transform -rotate-12" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary to-transparent transform rotate-12" />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent neon-text">
                CONECTA CON NOSOTROS
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">Agenda tu tour virtual y descubre el futuro del living</p>
          </div>

          <div className="glass p-12 rounded-2xl border border-primary/30">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Nombre"
                  className="px-6 py-4 bg-background/50 border border-primary/30 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="px-6 py-4 bg-background/50 border border-primary/30 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
              <input
                type="tel"
                placeholder="Teléfono"
                className="w-full px-6 py-4 bg-background/50 border border-primary/30 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
              <textarea
                placeholder="Mensaje"
                rows={4}
                className="w-full px-6 py-4 bg-background/50 border border-primary/30 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none transition-all"
              />
              <Button
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 neon-text py-6"
              >
                Enviar Mensaje
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>

            <div className="mt-12 pt-8 border-t border-primary/20 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Teléfono</div>
                  <div className="font-semibold">+57 300 123 4567</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                  <div className="font-semibold">contact@nexusrealty.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-primary/20 py-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-10" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold tracking-tighter text-primary">NEXUS</span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">REALTY</span>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Pioneros en propiedades inteligentes con tecnología de vanguardia. Construyendo el futuro del living
                urbano.
              </p>
              <div className="flex items-center gap-4">
                {["X", "Instagram", "LinkedIn"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-full glass border border-primary/30 flex items-center justify-center hover:border-primary transition-colors text-xs"
                  >
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4 uppercase tracking-wider text-sm">Propiedades</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {["Penthouses", "Smart Lofts", "Sky Villas", "Tech Suites"].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-primary transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4 uppercase tracking-wider text-sm">Compañía</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {["Nosotros", "Equipo", "Carreras", "Prensa"].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-primary transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-primary/20 text-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Nexus Realty. Powered by AI. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
