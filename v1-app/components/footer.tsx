import Link from "next/link"
import { Instagram, Facebook, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">ARTIFACT©</h3>
            <p className="text-sm text-background/70 leading-relaxed">
              Desarrollos arquitectónicos de lujo que redefinen el estándar de vida residencial.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-4">Oficinas</h4>
            <div className="space-y-3 text-sm text-background/70">
              <div>
                <p className="font-medium text-background">Santa Fe</p>
                <p>Av. Vasco de Quiroga 3800</p>
                <p>+52 55 1234 5678</p>
              </div>
              <div>
                <p className="font-medium text-background">Polanco</p>
                <p>Av. Presidente Masaryk 111</p>
                <p>+52 55 8765 4321</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <Link href="#" className="hover:opacity-70 transition-opacity">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="hover:opacity-70 transition-opacity">
                <Facebook size={20} />
              </Link>
              <Link href="#" className="hover:opacity-70 transition-opacity">
                <Linkedin size={20} />
              </Link>
            </div>
            <p className="text-sm text-background/70 mt-6">info@artifact-properties.mx</p>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-background/70">
          <p>© 2025 ARTIFACT Property Development Ltd</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-background transition-colors">
              Privacidad
            </Link>
            <Link href="#" className="hover:text-background transition-colors">
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
