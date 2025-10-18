"use client"

import { Github, Linkedin, Mail, ExternalLink } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t-2 border-primary/30 bg-black mt-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-cyan-400 rounded-lg flex items-center justify-center font-display font-bold text-2xl text-black">
                {"</>"}
              </div>
              <div>
                <div className="font-display font-bold text-xl">Problem Solver</div>
                <div className="text-xs font-mono text-primary">Building Impact Through Technology</div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-md">
              Passionate about creating technology solutions that make a real difference. Let's build something
              meaningful together.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-glow" />
              <span className="text-sm font-mono text-green-400">Open to opportunities</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold mb-6 text-foreground text-lg flex items-center gap-2">
              <div className="w-1 h-6 bg-primary" />
              Quick Links
            </h3>
            <div className="space-y-3">
              {["Home", "About", "Tech Stack", "Experience", "Projects"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(" ", "-")}`}
                  className="block text-muted-foreground hover:text-primary transition-colors text-sm font-mono group"
                >
                  <span className="inline-block group-hover:translate-x-2 transition-transform">→ {link}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-display font-bold mb-6 text-foreground text-lg flex items-center gap-2">
              <div className="w-1 h-6 bg-primary" />
              Connect
            </h3>
            <div className="space-y-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-all group"
              >
                <Github className="w-5 h-5" />
                <span className="text-sm font-mono">GitHub</span>
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-all group"
              >
                <Linkedin className="w-5 h-5" />
                <span className="text-sm font-mono">LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="mailto:contact@example.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-all group"
              >
                <Mail className="w-5 h-5" />
                <span className="text-sm font-mono">Email</span>
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground font-mono">
              © {currentYear} Built with passion for impact. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-xs text-muted-foreground font-mono">
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                Next.js
              </span>
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                TypeScript
              </span>
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                Tailwind
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
