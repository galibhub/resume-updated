
"use client";

import { education, experience } from "@/data";
import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-16 bg-[#1a1a1a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center text-white">Experience & Education</h2>

        <div className="grid lg:grid-cols-2 gap-12">
            {/* Experience Column */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-primary">
                    <FaBriefcase /> Professional Experience
                </h3>
                <div className="space-y-6">
                    {experience.map((exp) => (
                        <div key={exp.id} className="bg-[#2a2a2a] p-6 rounded-2xl border border-gray-700 relative pl-8 border-l-4 border-l-primary hover:bg-[#323232] transition-colors">
                            <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                            <p className="text-primary font-medium text-sm mb-2">{exp.company} | {exp.duration}</p>
                            <p className="text-gray-400">{exp.description}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Education Column */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-primary">
                    <FaGraduationCap /> Education
                </h3>
                <div className="space-y-6">
                    {education.map((edu) => (
                        <div key={edu.id} className="bg-[#2a2a2a] p-6 rounded-2xl border border-gray-700 relative pl-8 border-l-4 border-l-purple-500 hover:bg-[#323232] transition-colors">
                            <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                            <p className="text-purple-400 font-medium text-sm mb-2">{edu.institution} | {edu.duration}</p>
                            <p className="text-gray-400">{edu.details}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
