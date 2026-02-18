"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Menu, X, ChevronDown, Home, Building2, MapPin, Phone, Mail } from "lucide-react"

export default function RealEstatePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [windowWidth, setWindowWidth] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)
  const featuredRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    const handleResize = () => {
      setWindowWidth(window.innerWidth)
    }

    setWindowWidth(window.innerWidth)
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const properties = [
    {
      id: 1,
      title: "Residencial Vista Moderna",
      location: "Ciudad Empresarial",
      price: "$450,000",
      beds: 3,
      baths: 2,
      sqft: "2,400",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-luxury-apartment-exterior-pj6SOH3ZdEULIpBUTHtJWTzYIOZec1.jpg",
    },
    {
      id: 2,
      title: "Torre Ejecutiva Central",
      location: "Centro Financiero",
      price: "$680,000",
      beds: 4,
      baths: 3,
      sqft: "3,200",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-skyscraper-building-exterior-bIrgHdmAKsDP51zWTqz6DfspmDhwjS.jpg",
    },
    {
      id: 3,
      title: "Penthouse Skyline",
      location: "Zona Exclusiva",
      price: "$1,200,000",
      beds: 5,
      baths: 4,
      sqft: "4,800",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/luxury-penthouse-exterior-view-uvWJJ4JBshaZq0hjLp58tBN3yqCKlF.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground tracking-tight">LUXESTATE</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#projects" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
                Proyectos
              </a>
              <a href="#about" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
                Nosotros
              </a>
              <a href="#contact" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
                Contacto
              </a>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Agendar Visita</Button>
            </div>

            <button className="md:hidden text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-6 py-4 flex flex-col gap-4">
              <a href="#projects" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
                Proyectos
              </a>
              <a href="#about" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
                Nosotros
              </a>
              <a href="#contact" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
                Contacto
              </a>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Agendar Visita</Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-background z-10" />
          <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-luxury-building-architecture-kOcgUQ8K2uSYaSw5R7tUXGY5P1gsBz.jpg" alt="Hero" className="w-full h-[120vh] object-cover" />
        </div>

        {/* Hero Content */}
        <div
          className="relative z-20 text-center px-6 max-w-5xl"
          style={{
            transform: `translateY(${scrollY * 0.2}px)`,
            opacity: Math.max(1 - scrollY / 500, 0),
          }}
        >
          <h1 className="text-6xl md:text-8xl font-bold text-foreground mb-6 tracking-tight">ARQUITECTURA</h1>
          <p className="text-xl md:text-2xl text-foreground/70 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
            Donde el diseño vanguardista se encuentra con la perfección arquitectónica
          </p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6">
            Explorar Proyectos
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
          style={{
            opacity: Math.max(1 - scrollY / 300, 0),
          }}
        >
          <ChevronDown className="animate-bounce text-foreground/60" size={32} />
        </div>
      </section>

      {/* Featured Projects with Parallax */}
      <section id="projects" ref={featuredRef} className="py-72 md:py-24 relative overflow-hidden">
        {/* Parallax Decorative Element */}
        <div
          className="absolute right-0 top-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          style={{
            transform: `translate(${scrollY * 0.1}px, ${scrollY * -0.1}px)`,
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">(PROYECTOS)</p>
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 tracking-tight">
              Desarrollos Destacados
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cada proyecto es una expresión única de diseño contemporáneo y excelencia arquitectónica
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8">
            {properties.map((property, index) => (
              <Card
                key={property.id}
                className="group overflow-hidden border-border hover:shadow-2xl transition-all duration-500"
                style={{
                  transform: `translateY(${scrollY * 0.05 * (index + 1) - (windowWidth < 768 ? 90 : 120)}px)`,
                  opacity: Math.min(Math.max((scrollY - 300) / 300, 0), 1),
                }}
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={property.image || "/placeholder.svg"}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-bold mb-1">{property.title}</h3>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin size={16} />
                      <span>{property.location}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-card">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold text-foreground">{property.price}</span>
                  </div>
                  <div className="flex items-center gap-6 text-muted-foreground text-sm">
                    <div className="flex items-center gap-1">
                      <Home size={16} />
                      <span>{property.beds} hab</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>🚿</span>
                      <span>{property.baths} baños</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>📏</span>
                      <span>{property.sqft} m²</span>
                    </div>
                  </div>
                  <Button className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                    Ver Detalles
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section with Parallax */}
      <section id="about" ref={aboutRef} className="py-24 bg-muted/30 relative overflow-hidden">
        {/* Parallax Background Image */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            transform: `translateY(${(scrollY - 1000) * 0.3}px)`,
          }}
        >
          <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/architectural-blueprint-pattern-pzfzWjRIpiObpV8rLDkkU7gNCxmt8L.jpg" alt="Background" className="w-full h-full object-cover" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div
              style={{
                transform: `translateX(${Math.min((scrollY - 1200) * 0.1, 0)}px)`,
                opacity: Math.min(Math.max((scrollY - 1200) / 300, 0), 1),
              }}
            >
              <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">(NOSOTROS)</p>
              <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 tracking-tight">
                Pasión por los detalles
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Con más de 15 años de experiencia, somos líderes en el desarrollo de proyectos de alto nivel. Cada
                desarrollo refleja nuestro compromiso con la excelencia en diseño, gerencia y ejecución.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Nuestra visión combina arquitectura vanguardista con funcionalidad excepcional, creando espacios que
                elevan la calidad de vida de nuestros clientes.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">150+</div>
                  <div className="text-muted-foreground">Proyectos Completados</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">15+</div>
                  <div className="text-muted-foreground">Años de Experiencia</div>
                </div>
              </div>
            </div>

            <div
              className="relative h-[600px] hover:scale-105 transition-discrete duration-500"
              style={{
                transform: `translateY(${(scrollY - (windowWidth < 768 ? 3600 : 1900)) * -0.15}px)`,
                opacity: Math.min(Math.max((scrollY - 1200) / 300, 0), 1),
              }}
            >
              <div className="absolute inset-0 bg-primary/10 rounded-lg transform rotate-3" />
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-architecture-building-detail-FBHqJlvLqFMV9chz82KISrojmiwqEX.jpg"
                alt="Architecture"
                className="relative w-full h-full object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            transform: `scale(${1 + scrollY * 0.0001})`,
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.1),transparent_50%)]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Comienza tu proyecto</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Agenda una visita y descubre cómo podemos hacer realidad tu visión
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-4 bg-primary-foreground/10 p-6 rounded-lg backdrop-blur-sm">
                <Phone className="h-6 w-6" />
                <div>
                  <div className="text-sm opacity-75">Teléfono</div>
                  <div className="font-semibold">+57 300 123 4567</div>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-primary-foreground/10 p-6 rounded-lg backdrop-blur-sm">
                <Mail className="h-6 w-6" />
                <div>
                  <div className="text-sm opacity-75">Email</div>
                  <div className="font-semibold">info@luxestate.com</div>
                </div>
              </div>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Nombre completo"
                  className="px-6 py-4 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30 backdrop-blur-sm"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="px-6 py-4 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30 backdrop-blur-sm"
                />
              </div>
              <input
                type="tel"
                placeholder="Teléfono"
                className="w-full px-6 py-4 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30 backdrop-blur-sm"
              />
              <textarea
                placeholder="Cuéntanos sobre tu proyecto"
                rows={4}
                className="w-full px-6 py-4 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30 backdrop-blur-sm resize-none"
              />
              <Button
                size="lg"
                className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg py-6"
              >
                Enviar Mensaje
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold text-foreground">LUXESTATE</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Desarrollando el futuro de la arquitectura residencial de lujo
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Proyectos</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Residenciales
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Comerciales
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    En Desarrollo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Compañía</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Nosotros
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Equipo
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Carreras
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacidad
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Términos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 Luxestate Property Limited. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
