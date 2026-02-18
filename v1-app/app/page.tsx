import { HeroSection } from "@/components/hero-section"
import { NavBar } from "@/components/nav-bar"
import { FeaturedProjects } from "@/components/featured-projects"
import { AboutSection } from "@/components/about-section"
import { InterestForm } from "@/components/interest-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <HeroSection />
      <FeaturedProjects />
      <AboutSection />
      <InterestForm />
      <Footer />
    </main>
  )
}
