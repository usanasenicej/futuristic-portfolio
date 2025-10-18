"use client"

import Image from "next/image"

export function TechStack() {
  const technologies = [
    {
      category: "Frontend",
      techs: [
        { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
        {
          name: "TypeScript",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        },
        {
          name: "Tailwind",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        },
        { name: "Sass", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" },
        { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      ],
    },
    {
      category: "Backend",
      techs: [
        { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
        { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
        {
          name: "PostgreSQL",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
        },
        { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      ],
    },
    {
      category: "Web3 & Blockchain",
      techs: [
        { name: "Ethereum", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ethereum/ethereum-original.svg" },
        { name: "Solidity", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg" },
        {
          name: "Web3.js",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        },
      ],
    },
    {
      category: "AI & Machine Learning",
      techs: [
        {
          name: "TensorFlow",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
        },
        { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
        { name: "Jupyter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
        { name: "Keras", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/keras/keras-original.svg" },
        { name: "Pandas", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
        { name: "NumPy", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
      ],
    },
  ]

  return (
    <section id="tech-stack" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="text-sm font-mono text-primary border border-primary/30 px-4 py-2 rounded-full">
              {"<TECH_ARSENAL />"}
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-white">
              Technology Stack
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-lg">
            Leveraging cutting-edge tools to build impactful solutions
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-20">
          {technologies.map((category, idx) => (
            <div key={category.category} className="relative">
              {/* Category header with dramatic styling */}
              <div className="flex items-center justify-center mb-12 relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t-2 border-primary/20" />
                </div>
                <div className="relative bg-black px-8 py-3 border-2 border-primary rounded-xl">
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />
                  <h3 className="text-2xl font-display font-bold text-primary">{category.category}</h3>
                </div>
              </div>

              {/* Tech grid with larger, more dramatic cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                {category.techs.map((tech, techIdx) => (
                  <div key={tech.name} className="group relative" style={{ animationDelay: `${techIdx * 100}ms` }}>
                    {/* Glowing background */}
                    <div className="absolute -inset-1 bg-gradient-to-br from-primary/20 to-cyan-400/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Card */}
                    <div className="relative bg-black border-2 border-border rounded-2xl p-8 hover:border-primary transition-all duration-300 hover:scale-110 cursor-pointer h-full flex flex-col items-center justify-center">
                      {/* Corner accents */}
                      <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/0 group-hover:border-primary transition-colors" />
                      <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary/0 group-hover:border-primary transition-colors" />
                      <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary/0 group-hover:border-primary transition-colors" />
                      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/0 group-hover:border-primary transition-colors" />

                      <div className="flex flex-col items-center gap-4">
                        <div className="relative w-20 h-20 flex items-center justify-center">
                          <Image
                            src={tech.logo || "/placeholder.svg"}
                            alt={tech.name}
                            width={80}
                            height={80}
                            className="object-contain filter brightness-90 group-hover:brightness-110 transition-all group-hover:scale-110"
                          />
                        </div>
                        <span className="text-sm font-mono text-muted-foreground group-hover:text-primary transition-colors text-center font-bold">
                          {tech.name}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
