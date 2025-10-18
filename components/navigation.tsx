"use client"

import { useState, useEffect } from "react"
import { Github, Linkedin, Mail } from "lucide-react"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : ""
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-glow" />
            <span className="text-lg font-mono font-bold tracking-wider">USANASE</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-mono hover:text-primary transition-colors">
              HOME
            </a>
            <a href="#about" className="text-sm font-mono hover:text-primary transition-colors">
              ABOUT
            </a>
            <a href="#projects" className="text-sm font-mono hover:text-primary transition-colors">
              PROJECTS
            </a>
            <a href="#contact" className="text-sm font-mono hover:text-primary transition-colors">
              CONTACT
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/usanasenice"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a href="mailto:itsmeusnice@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
