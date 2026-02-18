"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-serif font-bold text-foreground">
            ARTIFACT©
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              (PROYECTOS)
            </Link>
            <Link href="#practice" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              (PRÁCTICA)
            </Link>
            <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contacto
            </Link>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-foreground" aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="px-4 py-4 space-y-4">
            <Link
              href="#projects"
              className="block text-sm text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              (PROYECTOS)
            </Link>
            <Link
              href="#practice"
              className="block text-sm text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              (PRÁCTICA)
            </Link>
            <Link
              href="#contact"
              className="block text-sm text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              Contacto
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
