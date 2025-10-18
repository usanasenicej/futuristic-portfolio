"use client"

import type React from "react"

import { useState } from "react"
import { Send } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-sm font-mono text-primary">{"// GET IN TOUCH"}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Build Something Amazing</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
                <h3 className="font-mono text-sm text-primary mb-2">EMAIL</h3>
                <a href="mailto:hello@example.com" className="text-lg hover:text-primary transition-colors">
                  hello@example.com
                </a>
              </div>

              <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
                <h3 className="font-mono text-sm text-primary mb-2">LOCATION</h3>
                <p className="text-lg">San Francisco, CA</p>
              </div>

              <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
                <h3 className="font-mono text-sm text-primary mb-2">SOCIAL</h3>
                <div className="flex gap-4 mt-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Twitter
                  </a>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-mono text-primary mb-2">
                  NAME
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-foreground"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-mono text-primary mb-2">
                  EMAIL
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-foreground"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-mono text-primary mb-2">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none text-foreground"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground font-mono text-sm rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>

      <footer className="mt-32 border-t border-border">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground font-mono">© 2025 PORTFOLIO. All rights reserved.</p>
            <p className="text-sm text-muted-foreground font-mono">Built with Next.js & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </section>
  )
}
