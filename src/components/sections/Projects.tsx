"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  // Placeholder projects since specifics weren't on LinkedIn
  const projects = [
    {
      title: "Event Management Dashboard",
      description: "A comprehensive dashboard for managing university events, tracking attendance, and coordinating logistics efficiently. Built specifically addressing pain points observed during IC3-2025 conference planning.",
      techStack: ["Next.js", "Tailwind CSS", "Supabase", "Framer Motion"],
      github: "https://github.com/",
      demo: "https://demo.com"
    },
    {
      title: "LocalVibez Admin Portal",
      description: "An internal tool developed for LocalVibez to manage hyperlocal networking events, coordinate vendors, and schedule venue requirements.",
      techStack: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/",
      demo: "https://demo.com"
    },
    {
      title: "Portfolio Template",
      description: "A premium, dark-themed portfolio template featuring smooth glassmorphism UI, advanced animations, and a modern component architecture.",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      github: "https://github.com/",
      demo: "https://demo.com"
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 flex items-center gap-4">
            <span className="text-gradient">03.</span> Featured Projects
            <div className="h-[1px] bg-white/20 flex-grow ml-4"></div>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-6 rounded-3xl group hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href={project.demo} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="text-xs font-mono text-accent bg-accent/10 px-2 py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
