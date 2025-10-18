"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)
  const [typingSpeed, setTypingSpeed] = useState(150)

  const phrases = ["PROBLEMS", "CHALLENGES", "ISSUES", "OBSTACLES"]

  useEffect(() => {
    const handleTyping = () => {
      const currentPhrase = phrases[loopNum % phrases.length]

      if (!isDeleting) {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1))
        setTypingSpeed(150)

        if (displayText.length < currentPhrase.length) {
          const audio = new Audio(
            "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGS57OihUBELTKXh8bllHAU2jdXvzn0vBSh+zPDajzsKFGO56+mjUhELTKXh8bllHAU2jdXvzn0vBSh+zPDajzsKFGO56+mjUhELTKXh8bllHAU2jdXvzn0vBQ==",
          )
          audio.volume = 0.03
          audio.play().catch(() => {}) // Ignore errors if autoplay is blocked
        }
      } else {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1))
        setTypingSpeed(100)
      }

      if (!isDeleting && displayText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 2000)
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false)
        setLoopNum(loopNum + 1)
      }
    }

    const timer = setTimeout(handleTyping, typingSpeed)
    return () => clearTimeout(timer)
  }, [displayText, isDeleting, loopNum, typingSpeed])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
    }> = []

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
      })
    }

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(96, 165, 250, 0.5)"
        ctx.fill()
      })

      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(96, 165, 250, ${0.2 * (1 - distance / 150)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-scan opacity-30" />
        <div
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan opacity-20"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10" />

      <div className="relative z-20 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-6 text-balance leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-cyan-400">
                SOLVING
              </span>
              <br />
              <span className="text-foreground min-h-[1.2em] inline-block">
                {displayText}
                <span className="animate-blink">|</span>
              </span>
              <br />
              <span className="text-muted-foreground text-5xl md:text-6xl">WITH TECH</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
              Passionate about leveraging technology to create meaningful impact. Building innovative solutions that
              help communities and drive positive change.
            </p>

            <div className="flex items-center gap-4 flex-wrap">
              <a href="#projects" className="group relative inline-block">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-cyan-400 rounded-xl blur opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="relative px-8 py-4 bg-black border-2 border-primary rounded-xl font-mono text-sm hover:bg-primary/10 transition-all flex items-center gap-2">
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary" />
                  <span className="text-primary font-bold">VIEW IMPACT</span>
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </a>

              <a href="#about" className="group relative inline-block">
                <div className="relative px-8 py-4 bg-black border-2 border-border rounded-xl font-mono text-sm hover:border-primary transition-all flex items-center gap-2">
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-border group-hover:border-primary transition-colors" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-border group-hover:border-primary transition-colors" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-border group-hover:border-primary transition-colors" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-border group-hover:border-primary transition-colors" />
                  <span className="text-foreground group-hover:text-primary transition-colors font-bold">
                    MY MISSION
                  </span>
                </div>
              </a>
            </div>

            <div className="mt-12 flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-glow" />
                <span className="text-sm text-muted-foreground font-mono">Innovation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-glow" />
                <span className="text-sm text-muted-foreground font-mono">Impact</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-glow" />
                <span className="text-sm text-muted-foreground font-mono">Community</span>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            {/* Multiple rotating rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[400px] h-[400px] border border-primary/20 rounded-full animate-rotate-slow" />
              <div
                className="absolute w-[350px] h-[350px] border border-primary/30 rounded-full"
                style={{ animation: "rotate-slow 15s linear infinite reverse" }}
              />
              <div
                className="absolute w-[300px] h-[300px] border border-cyan-400/20 rounded-full"
                style={{ animation: "rotate-slow 25s linear infinite" }}
              />
            </div>

            <div className="relative z-10 animate-float">
              <div className="relative w-[350px] h-[450px] md:w-[450px] md:h-[550px]">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-cyan-500/30 rounded-full blur-3xl animate-glow" />
                <Image
                  src="/download__7_-removebg-preview.png"
                  alt="Futuristic Security Robot"
                  width={450}
                  height={550}
                  className="relative z-10 drop-shadow-2xl object-contain"
                  priority
                />
              </div>
            </div>

            {/* Enhanced floating data points */}
            <div className="absolute top-10 right-10 bg-black/90 backdrop-blur-sm border-2 border-primary/50 px-4 py-2 rounded-lg animate-float">
              <div className="text-xs text-muted-foreground font-mono">MISSION</div>
              <div className="text-sm text-primary font-bold">ACTIVE</div>
            </div>

            <div
              className="absolute bottom-10 left-10 bg-black/90 backdrop-blur-sm border-2 border-primary/50 px-4 py-2 rounded-lg animate-float"
              style={{ animationDelay: "1s" }}
            >
              <div className="text-xs text-muted-foreground font-mono">IMPACT</div>
              <div className="text-sm text-primary font-bold">HIGH</div>
            </div>

            <div
              className="absolute top-1/2 right-0 bg-black/90 backdrop-blur-sm border-2 border-cyan-400/50 px-4 py-2 rounded-lg animate-float"
              style={{ animationDelay: "0.5s" }}
            >
              <div className="text-xs text-muted-foreground font-mono">INNOVATION</div>
              <div className="text-sm text-cyan-400 font-bold">100%</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-glow" />
          </div>
        </div>
      </div>
    </section>
  )
}
