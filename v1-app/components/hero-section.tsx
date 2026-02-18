export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-primary px-4 pt-16">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16 space-y-8">
          <div className="flex justify-center gap-16 text-sm uppercase tracking-wider mb-12">
            <a
              href="#projects"
              className="text-foreground hover:opacity-70 transition-opacity"
            >
              (Proyectos)
            </a>
            <a
              href="#practice"
              className="text-foreground hover:opacity-70 transition-opacity"
            >
              (Práctica)
            </a>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif font-bold text-foreground mb-8 tracking-tight">
            ARTIFACT©
          </h1>
        </div>

        <div className="flex justify-center mb-16">
          <div className="max-w-md w-full aspect-[3/4] bg-muted overflow-hidden">
            <img
              alt="Featured architectural project"
              className="w-full h-full object-cover"
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-luxury-residential-building-with-clean-line-5lDIqfBe6JJn4MqBsikQGukJl0p2ZP.jpg"
            />
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm leading-relaxed text-foreground/80 mb-8">
            ARTIFACT es una expresión tranquila y compuesta de arquitectura
            residencial contemporánea por arquitectos galardonados. El
            desarrollo boutique en dirección norte ofrece impresionantes vistas
            al puerto, con apartamentos que disfrutan de privacidad y
            luminosidad con amplias vistas interiores hacia el exterior,
            invitando a la luz y las sombras a crear aspectos interrumpidos. La
            excelencia arquitectónica se encuentra con la perfección en cada
            detalle. (VER PROYECTO)
          </p>
        </div>
      </div>
    </section>
  );
}
