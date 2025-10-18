"use client"

import { useState } from "react"
import { Github, ExternalLink, X, Play } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    id: 1,
    title: "POULTIX",
    category: "AI / Animal Keeping",
    description:
      "Poutlix is a smart poultry shelter that detects sick chickens using sensors and confirms illness through stool analysis. It helps prevent disease spread by combining early detection with a reliable verification step.",
    image: "/poultix.png",
    video: null,
    github: "https://github.com/usanasenice/poultix",
    demo: "https://ai-tutor.demo",
    tags: ["React", "TensorFlow.js", "Python", "NLP"],
    year: "2025",
    impact: "100 local farmers helped",
  },
  {
    id: 2,
    title: "Pulse",
    category: "Healthcare / Impact",
    description:
      "Pulse is an integrated hospital management platform designed to optimize resource allocation by tracking donor information, bed availability, and facility status in real-time. It also assists ambulance services by providing dynamic routing to ensure the fastest and most efficient patient transport.",
    image: "/pulse.png",
    video: "/pulse_web_demo.mp4",
    github: "https://github.com/usanasenice/Pulse",
    demo: "https://health-dashboard.demo",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "WebRTC"],
    year: "2025",
    impact: "Not yet launched",
  },
]

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 text-center">
          <div className="inline-block mb-4">
            <span className="text-sm font-mono text-primary border border-primary/30 px-4 py-2 rounded-full">
              {"// IMPACT PORTFOLIO"}
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-white">
              Projects That Matter
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-lg">
            Building technology solutions that create real-world impact and help communities thrive
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative bg-black border-2 border-border rounded-xl overflow-hidden hover:border-primary transition-all duration-500 cursor-pointer animate-robotic"
              onClick={() => setSelectedProject(project)}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-primary/50 z-10 group-hover:border-primary transition-colors" />
              <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-primary/50 z-10 group-hover:border-primary transition-colors" />
              <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-primary/50 z-10 group-hover:border-primary transition-colors" />
              <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-primary/50 z-10 group-hover:border-primary transition-colors" />

              <div className="aspect-video relative overflow-hidden bg-secondary">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                {/* Hover overlay with play icon */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center animate-pulse-glow">
                    <Play className="w-8 h-8 text-white fill-white" />
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-xs font-mono text-black bg-primary px-3 py-1 rounded-full font-bold">
                    {project.category}
                  </span>
                </div>

                {/* Impact badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="text-xs font-mono text-primary bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full border border-primary/50">
                    {project.impact}
                  </span>
                </div>

                {/* Action buttons */}
                <div className="absolute bottom-4 right-4 flex gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-10 h-10 bg-black/80 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-primary hover:text-black transition-all border border-primary/30"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-10 h-10 bg-black/80 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-primary hover:text-black transition-all border border-primary/30"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-b from-card to-black">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">{project.year}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">{project.description}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono text-primary/70 border border-primary/20 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Scanning line effect */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-scan" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal remains the same */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/98 backdrop-blur-xl flex items-center justify-center p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-black border-2 border-primary/50 rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Corner brackets */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary z-20" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary z-20" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary z-20" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary z-20" />

            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 z-30 w-12 h-12 bg-black/90 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-primary hover:text-black transition-all border-2 border-primary/50"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="aspect-video relative overflow-hidden bg-secondary">
              <Image
                src={selectedProject.image || "/placeholder.svg"}
                alt={selectedProject.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              {/* Impact badge in modal */}
              <div className="absolute top-6 left-6 z-10">
                <div className="bg-black/90 backdrop-blur-sm border-2 border-primary/50 px-6 py-3 rounded-lg">
                  <div className="text-xs text-muted-foreground font-mono mb-1">IMPACT</div>
                  <div className="text-lg text-primary font-bold">{selectedProject.impact}</div>
                </div>
              </div>
            </div>

            <div className="p-10">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="text-sm font-mono text-primary mb-3 block border border-primary/30 px-3 py-1 rounded-full inline-block">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-4xl font-display font-bold mb-3">{selectedProject.title}</h2>
                  <span className="text-sm font-mono text-muted-foreground">{selectedProject.year}</span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8 text-lg">{selectedProject.description}</p>

              <div className="mb-8">
                <h3 className="text-sm font-mono text-primary mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-glow" />
                  TECH STACK
                </h3>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-secondary text-foreground font-mono text-sm rounded-lg border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-8 py-4 bg-secondary text-foreground font-mono text-sm rounded-lg hover:bg-secondary/80 transition-all flex items-center justify-center gap-3 border border-border hover:border-primary"
                >
                  <Github className="w-5 h-5" />
                  VIEW SOURCE CODE
                </a>
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-8 py-4 bg-primary text-black font-mono text-sm rounded-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-3 font-bold"
                >
                  <ExternalLink className="w-5 h-5" />
                  LIVE DEMO
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
