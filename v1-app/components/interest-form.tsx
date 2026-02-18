"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export function InterestForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
    // Handle form submission
  }

  return (
    <section id="contact" className="py-24 px-4 bg-background">
      <div className="max-w-3xl mx-auto">
        <Card className="p-8 md:p-12 bg-card border-border">
          <div className="mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">Registra tu interés</h2>
            <p className="text-muted-foreground">
              Los apartamentos se están vendiendo, exclusivo. Contáctanos para construir tu sueño junto a nosotros.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Nombre completo*
              </label>
              <Input
                id="name"
                type="text"
                placeholder="Tu nombre"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email*
              </label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                Número de teléfono*
              </label>
              <Input
                id="phone"
                type="tel"
                placeholder="+52 55 1234 5678"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full"
              />
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Enviar
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Al enviar este formulario, aceptas nuestra política de privacidad y términos de servicio.
            </p>
          </form>
        </Card>
      </div>
    </section>
  )
}
