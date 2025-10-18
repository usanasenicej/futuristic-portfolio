"use client"

export function Experience() {
  const experiences = [
    {
      year: " June 2025",
      title: "Full Stack Developer",
      company: "Rwanda Tvet Board",
      description:
        "Developed Spring Boot microservices for managing schools, instructors, and student data — including authentication, attendance, and course management modules.",
      technologies: ["React", "Next.js", "AI/ML", "Node.js","Spring Boot"],
    },
    {
      year: "Oct 2024 – Dec 2024",
      title: "Software Developer Intern",
      company: "MHAB tech Center",
      description:
        "Developed ReactJS front-end components and optimizedreusable UI elements using React Hooks, Context API,and Tailwind CSS.",
      technologies: ["FastAPI","React","Material UI","Context API"],
    },
  
  ]

  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-mono text-primary border border-primary/30 px-4 py-2 rounded-full">
              {"<JOURNEY />"}
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-white">
              Impact Journey
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-lg">
            Creating meaningful change through technology and innovation
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary to-primary/50" />

          <div className="space-y-16">
            {experiences.map((exp, idx) => (
              <div
                key={exp.year}
                className={`relative flex items-center ${
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col md:gap-16`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background animate-glow z-10 -translate-x-1.5 md:-translate-x-2" />

                {/* Content card */}
                <div className="w-full md:w-[calc(50%-2rem)] ml-20 md:ml-0">
                  <div className="group relative bg-black border-2 border-border rounded-xl p-6 hover:border-primary transition-all duration-500 hover:scale-105">
                    {/* Corner brackets */}
                    <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/0 group-hover:border-primary transition-colors" />
                    <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary/0 group-hover:border-primary transition-colors" />
                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary/0 group-hover:border-primary transition-colors" />
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/0 group-hover:border-primary transition-colors" />

                    <div className="mb-3">
                      <span className="inline-block px-4 py-1 bg-primary/10 border border-primary/30 rounded-full text-primary font-mono text-sm mb-3">
                        {exp.year}
                      </span>
                      <h3 className="text-2xl font-display font-bold mb-1 group-hover:text-primary transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-primary/80 font-mono text-sm">{exp.company}</p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-4">{exp.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-3 py-1 bg-secondary text-foreground border border-border rounded-full hover:border-primary hover:text-primary transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
