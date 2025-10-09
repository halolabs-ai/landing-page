import Image from "next/image"
import { CardWrapper } from "./ui/card-wrapper"
import { Button } from "./ui/button"
import { ExternalLink, Github } from "lucide-react"

interface ProjectProps {
  title: string
  description: string
  image: string
  demoLink: string
  githubLink: string
}

function ProjectCard({ title, description, image, demoLink, githubLink }: ProjectProps) {
  return (
    <CardWrapper className="overflow-hidden group">
      <div className="relative h-48 mb-4">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover rounded-lg transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors mb-2">{title}</h3>
      <p className="text-gray-400 text-sm mb-4">{description}</p>
      
    </CardWrapper>
  )
}

export function Projects() {
  const projects = [
    {
      title: "Personal Music",
      description: "Custom-made tracks that match your style — from theme songs to soundtracks.",
      image: "/personal_music.sgv.png?height=300&width=400",
      demoLink: "#",
      githubLink: "#",
    },
    {
      title: "Image Website",
      description: "Visual-first websites designed to showcase your art, brand, or portfolio.",
      image: "/website_image.sgv.png?height=300&width=400",
      demoLink: "#",
      githubLink: "#",
    },
    {
      title: "AI News",
      description: "Simple, engaging updates that make AI trends easy to follow.",
      image: "/ai_news.sgv.png?height=300&width=400",
      demoLink: "#",
      githubLink: "#",
    },
  ]

  return (
    <section className="py-16" id="works">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A glimpse into how we bring creativity to life
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  )
}
