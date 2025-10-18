"use client"

import { useEffect, useRef, useState } from "react"

export function About() {
  const [counts, setCounts] = useState({ projects: 0, experience: 0, clients: 0, technologies: 0 })
  const sectionRef = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const targets = { projects: 50, experience: 5, clients: 30, technologies: 20 }
          const duration = 2000
          const steps = 60
          const increment = duration / steps

          let currentStep = 0
          const timer = setInterval(() => {
            currentStep++
            const progress = currentStep / steps
            setCounts({
              projects: Math.floor(targets.projects * progress),
              experience: Math.floor(targets.experience * progress),
              clients: Math.floor(targets.clients * progress),
              technologies: Math.floor(targets.technologies * progress),
            })

            if (currentStep >= steps) {
              clearInterval(timer)
              setCounts(targets)
            }
          }, increment)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated])

  return (
    <section id="about" className="py-32 relative" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block mb-4">
              <span className="text-sm font-mono text-primary border border-primary/30 px-4 py-2 rounded-full">
                {"// MY MISSION"}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-balance">
              Driven to make a difference through technology
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I'm passionate about solving real-world problems with innovative technology solutions. My goal is to
              create applications that don't just function well, but genuinely improve people's lives and make a lasting
              impact on communities.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Whether it's building accessible web platforms, developing AI-powered tools for education, or creating
              blockchain solutions for transparency, I believe technology should serve humanity and drive positive
              change.
            </p>

            <div className="relative mt-12 inline-block group">
              {/* Glowing background effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-cyan-400 to-primary rounded-xl blur-lg opacity-50 group-hover:opacity-100 transition-opacity animate-pulse-glow" />

              {/* Button */}
              <a
                href="#projects"
                className="relative flex items-center gap-3 px-8 py-4 bg-black border-2 border-primary rounded-xl font-mono text-sm hover:bg-primary/10 transition-all group-hover:scale-105"
              >
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />

                <span className="text-primary font-bold">EXPLORE MY IMPACT</span>
                <svg
                  className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>

          <div className="relative h-[500px]">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Animated 3D grid effect */}
              <div className="relative w-full h-full perspective-1000">
                <div className="absolute inset-0 transform-gpu">
                  <div
                    className="w-full h-full opacity-30"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(96, 165, 250, 0.4) 2px, transparent 2px),
                        linear-gradient(90deg, rgba(96, 165, 250, 0.4) 2px, transparent 2px)
                      `,
                      backgroundSize: "60px 60px",
                      transform: "rotateX(60deg) rotateZ(45deg)",
                      transformStyle: "preserve-3d",
                    }}
                  />
                </div>
              </div>

              {/* Floating data cubes with robotic animation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 border-2 border-primary/50 animate-robotic bg-primary/5 backdrop-blur-sm" />
                <div
                  className="absolute w-24 h-24 border-2 border-cyan-400/50 animate-robotic bg-cyan-400/5 backdrop-blur-sm"
                  style={{ animationDelay: "1s", top: "20%", right: "20%" }}
                />
                <div
                  className="absolute w-20 h-20 border-2 border-primary/30 animate-robotic bg-primary/5 backdrop-blur-sm"
                  style={{ animationDelay: "2s", bottom: "20%", left: "20%" }}
                />
              </div>

              {/* Scanning lines */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"
                  style={{ animation: "scan 3s linear infinite" }}
                />
              </div>

              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/50" />
              <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary/50" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-primary/50" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
