"use client";
import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "Hard Skills",
      skills: ["Project Management", "Contemporary Computing", "Logistics", "Operations"]
    },
    {
      title: "Technical Knowledge",
      skills: ["Microsoft Office", "Information Technology", "Basic Programming", "Data Management"]
    },
    {
      title: "Soft Skills",
      skills: ["Strategic Planning", "Leadership", "Event Coordination", "Public Speaking", "Team Collaboration"]
    }
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 flex items-center gap-4 text-right justify-end">
            <div className="h-[1px] bg-white/20 flex-grow mr-4"></div>
            <span className="text-gradient">04.</span> Skills & Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-8 rounded-3xl"
              >
                <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4 mb-6">
                  {category.title}
                </h3>
                <ul className="space-y-4">
                  {category.skills.map((skill, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-gray-300 font-medium">{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
