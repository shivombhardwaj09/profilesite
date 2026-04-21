"use client";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Project Manager",
      company: "LocalVibez",
      location: "Noida, Uttar Pradesh, India - On-site",
      duration: "Feb 2025 - Present",
      description: "Leading project management initiatives, overseeing timelines, and coordinating team activities to ensure seamless execution of localized networking and community events."
    },
    {
      role: "Logistics and Coordination Head",
      company: "LocalVibez",
      location: "Agra, Uttar Pradesh, India - On-site",
      duration: "Dec 2024 - Jan 2025 (2 mos)",
      description: "Directed logistics and coordination for key initiatives in the Agra region, managing resource allocation and event logistics."
    },
    {
      role: "Organizing Team Member",
      company: "Annual International Conference on Contemporary Computing (IC3-2025)",
      location: "Noida, Uttar Pradesh, India",
      duration: "Aug 2024 - Present",
      description: "Contributing to the organization of a premier international academic conference. Involved in strategic planning, session coordination, and ensuring a premium experience for attendees and speakers."
    },
    {
      role: "Member",
      company: "JIIT Youth Club (JYC)",
      location: "Noida, Uttar Pradesh, India",
      duration: "Aug 2024 - Present",
      description: "Participating in various youth-led initiatives, cultural events, and leadership development programs within the college."
    }
  ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 flex items-center gap-4 text-right justify-end">
            <div className="h-[1px] bg-white/20 flex-grow mr-4"></div>
            <span className="text-gradient">02.</span> Experience
          </h2>

          <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-0">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="mb-12 relative pl-8 md:pl-12"
              >
                {/* Timeline node */}
                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background z-10" />
                
                <div className="glass p-8 rounded-3xl group hover:border-primary/30 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-primary/80 font-medium text-sm md:text-base">
                        <Briefcase className="w-4 h-4" />
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm md:text-base bg-white/5 py-1 px-3 rounded-full w-fit">
                      <Calendar className="w-4 h-4" />
                      {exp.duration}
                    </div>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-4 italic">{exp.location}</p>
                  <p className="text-gray-300 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
