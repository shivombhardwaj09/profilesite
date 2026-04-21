"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-12 flex items-center gap-4">
            <span className="text-gradient">01.</span> About Me
            <div className="h-[1px] bg-white/20 flex-grow ml-4"></div>
          </h2>

          <div className="glass p-8 md:p-12 rounded-3xl">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I am an aspiring technology professional and student leader currently pursuing my Bachelor of Technology (B.Tech) at the <span className="text-white font-medium">Jaypee Institute of Information Technology (JIIT), Noida</span>. Expected to graduate in 2028, I am exploring the depths of contemporary computing and information technology.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              My passion lies at the intersection of technology, project management, and community engagement. Over the course of my academic journey, I have gained valuable experience leading hyperlocal networking initiatives and helping organize international technical conferences, focusing on strategic coordination and effective communication.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Whether it&apos;s managing teams for large-scale events like the IC3-2025 conference or contributing to student-led initiatives at the JIIT Youth Club, I thrive in environments that challenge my problem-solving abilities and allow me to foster meaningful connections.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
