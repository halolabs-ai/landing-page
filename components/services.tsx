import type React from "react"
import { Code, Palette, Globe } from "lucide-react"
import { CardWrapper } from "./ui/card-wrapper"

interface ServiceProps {
  title: string
  description: string
  icon: React.ReactNode
}

function ServiceCard({ title, description, icon }: ServiceProps) {
  return (
    <CardWrapper className="hover:border-primary/40 transition-colors">
      <div className="text-primary mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </CardWrapper>
  )
}

export function Services() {
  return (
    <section className="py-16" id="services">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">What We Do</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          At Hola Labs Art, we blend creativity + technology to deliver work that’s unique, impactful, and unforgettable.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ServiceCard
          icon={<Code size={24} />}
          title="Website Builder"
          description="Modern, creative, and user-friendly web experiences"
        />
        <ServiceCard
          icon={<Palette size={24} />}
          title="Music Creator"
          description="Original compositions, sound design, audio production"
        />
        <ServiceCard
          icon={<Globe size={24} />}
          title="Art & Design"
          description="Custom visuals, branding, and illustrations"
        />
      </div>
    </section>
  )
}
