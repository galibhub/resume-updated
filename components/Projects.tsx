
"use client";

import { projects } from "@/data";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-16 bg-[#1a1a1a] relative overflow-hidden">
      <div className="max-w-3xl mb-16 relative z-10">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">Recent Work.</h2>
        <p className="text-gray-400 text-lg">
          Selected MERN stack and client-side projects. <br />
          Check my <a href="https://github.com/galibhub" target="_blank" className="text-primary underline">GitHub</a> for source code.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 relative z-10">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-[#2a2a2a] rounded-3xl overflow-hidden group hover:shadow-2xl hover:shadow-primary/10 transition-all border border-gray-800 flex flex-col h-full"
          >
            <div className="relative overflow-hidden h-64 bg-gray-800">
                {/* Image */}
                <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                
                <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm gap-4">
                     <Link 
                        href={`/projects/${project.id}`}
                        className="px-6 py-2 bg-primary text-white rounded-full font-bold hover:bg-white hover:text-black transition-colors"
                     >
                        View Details
                     </Link>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-primary font-medium text-sm mb-3">
                 {project.techStack.slice(0, 3).join(" • ")}
              </p>
              <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
                {project.description}
              </p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-700">
                <Link href={`/projects/${project.id}`} className="text-sm font-bold text-white hover:text-primary flex items-center gap-1">
                    Details <FaArrowRight size={12} />
                </Link>
                <div className="flex gap-3">
                    {project.githubLink && (
                        <a href={project.githubLink} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                            <FaGithub size={20} />
                        </a>
                    )}
                     {project.liveLink && project.liveLink !== "#" && (
                        <a href={project.liveLink} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                            <FaExternalLinkAlt size={18} />
                        </a>
                    )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center space-x-6">
        <a
          href="https://github.com/galibhub"
          target="_blank"
          className="px-8 py-3 rounded-full border border-[#3a3a3a] hover:bg-[#3a3a3a] text-gray-300 transition-all flex items-center gap-2"
        >
          See More on GitHub <FaArrowRight />
        </a>
      </div>
    </section>
  );
}
