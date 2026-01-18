
"use client";

import { motion } from "framer-motion";
import { FaCheckCircle, FaGamepad, FaGraduationCap, FaRoad, FaTrophy } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-16 bg-[#1a1a1a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Introduction</span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 mt-2 text-white">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="text-gray-300 space-y-6"
          >
            <p className="text-lg leading-relaxed">
              I am a <strong className="text-white">MERN Stack Web Developer</strong> based in Dhaka, Bangladesh. My passion lies in building modern, scalable, and responsive web applications.
            </p>
            <p className="leading-relaxed">
              I specialize in creating role-based dashboards, managing REST APIs, and implementing secure authentication workflows. Currently, I am deeply focused on mastering <span className="text-primary">Next.js</span> for building high-performance applications. My long-term vision is to evolve into an <strong>AI/ML Expert</strong>, bridging the gap between intelligent algorithms and seamless web experiences.
            </p>

            <div className="bg-[#2a2a2a] border border-gray-700 rounded-2xl p-6 mt-6">
              <h4 className="text-white font-bold text-xl mb-4 flex items-center gap-2">
                <FaTrophy className="text-yellow-400" /> Key Achievements
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <FaCheckCircle className="text-primary mt-1 shrink-0" />
                  <span><strong>Competitive Programming:</strong> Finalist in University Contest (1st Semester, Top 100) & "Unlock the Algorithm" (3rd Semester, Top 50) at DIU.</span>
                </li>
                <li className="flex items-start gap-3">
                  <FaCheckCircle className="text-primary mt-1 shrink-0" />
                  <span>Developed <strong>3+ Full Stack MERN Applications</strong> with secure Auth & Payments.</span>
                </li>
                <li className="flex items-start gap-3">
                  <FaCheckCircle className="text-primary mt-1 shrink-0" />
                  <span>Consistent problem solver focusing on DSA and System Design.</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <div className="grid gap-6">
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-[#2a2a2a] p-6 rounded-2xl border border-gray-700 hover:border-primary transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-[#3a3a3a] rounded-lg flex items-center justify-center mb-4 text-primary">
                <FaRoad className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">My Journey</h3>
              <p className="text-gray-400">Started with C/C++ in university, fell in love with Web Development. Now mastering the MERN stack to build production-ready apps.</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="bg-[#2a2a2a] p-6 rounded-2xl border border-gray-700 hover:border-primary transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-[#3a3a3a] rounded-lg flex items-center justify-center mb-4 text-blue-400">
                <FaGraduationCap className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Education</h3>
              <p className="text-gray-400">BSc in CSE @ Daffodil International University. Active participant in coding contests & tech clubs.</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6 }}
                className="bg-[#2a2a2a] p-6 rounded-2xl border border-gray-700 hover:border-primary transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-[#3a3a3a] rounded-lg flex items-center justify-center mb-4 text-purple-400">
                 <FaGamepad className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Beyond Code</h3>
              <p className="text-gray-400">When not debugging, I enjoy gaming, exploring new tech trends, and traveling. I believe in continuous learning.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
