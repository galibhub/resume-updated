
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { SiMongodb, SiNextdotjs, SiNodedotjs, SiReact } from "react-icons/si";

export default function Hero() {
  const floatAnimation = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <section
      id="home"
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between min-h-screen bg-gradient-to-br from-[#1f1216] via-[#1a1a1a] to-[#0f1f1a] overflow-hidden"
    >
      <div className="lg:w-1/2 text-center lg:text-left z-10 mt-10 lg:mt-0 order-2 lg:order-1">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
        >
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight text-white">
            Hello,<br />
            I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500">Ibrahim Ahmed</span>
            </h2>
            <p className="text-xl lg:text-2xl mb-6">
            I&apos;m a <span className="text-primary font-semibold">MERN Stack Developer</span>
            </p>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto lg:mx-0 mb-8">
            Based in Dhaka, Bangladesh. I build modern, scalable, and production-ready web applications. Currently exploring AI & Machine Learning.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
                href="#contact"
                className="px-8 py-3 border-2 border-primary bg-primary text-white hover:bg-transparent hover:text-primary rounded-full transition-all font-semibold tracking-wider shadow-[0_0_15px_rgba(42,157,143,0.4)] hover:shadow-[0_0_25px_rgba(42,157,143,0.6)]"
            >
                HIRE ME
            </Link>
            <a
                href="https://github.com/galibhub"
                target="_blank"
                className="px-8 py-3 border-2 border-gray-600 text-gray-300 hover:border-white hover:text-white rounded-full transition-all font-semibold tracking-wider flex items-center justify-center gap-2"
            >
                <FaGithub /> GITHUB
            </a>
            </div>

            <div className="mt-8 flex justify-center lg:justify-start gap-4">
            <a href="https://linkedin.com/in/ibrahim-ahmed-galib" target="_blank" className="w-10 h-10 rounded-full bg-[#2a2a2a] flex items-center justify-center hover:bg-[#0077b5] transition text-white hover:-translate-y-1">
                <FaLinkedin />
            </a>
            <a href="mailto:ibrahimgalib00@gmail.com" className="w-10 h-10 rounded-full bg-[#2a2a2a] flex items-center justify-center hover:bg-red-500 transition text-white hover:-translate-y-1">
                <FaEnvelope />
            </a>
            </div>
        </motion.div>
      </div>

      <div className="lg:w-1/2 relative flex justify-center items-center z-0 mt-12 lg:mt-0 order-1 lg:order-2">
        <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[450px] lg:h-[450px]"
        >
          {/* Main Profile Image */}
          <div className="w-full h-full rounded-full bg-primary relative overflow-hidden border-[6px] border-primary shadow-2xl z-10 group">
             {/* Use existing GitHub avatar logic */}
            <img
              src="https://github.com/galibhub.png"
              alt="Ibrahim Ahmed Galib"
              className="w-full h-full object-cover hover:scale-110 transition duration-500 rounded-full"
            />
          </div>

          {/* Floating Icons */}
          <motion.div
            variants={floatAnimation}
            animate="animate"
            className="absolute -top-6 -left-6 w-16 h-16 bg-[#2a2a2a] rounded-xl flex items-center justify-center shadow-lg border border-gray-700 z-20"
          >
            <SiNodedotjs className="text-4xl text-green-500" />
          </motion.div>

          <motion.div
            variants={floatAnimation}
            animate="animate"
            transition={{ delay: 1 }} // Override slightly or let variants handle consistent loop. Actually delay needs strictly distinct variants or just offset
            style={{ animationDelay: "1s" }} // Simple CSS delay fallback if framer variants sync up
            className="absolute top-10 -right-8 w-20 h-20 bg-white rounded-xl flex items-center justify-center shadow-lg transform rotate-12 z-20"
          >
            <SiReact className="text-5xl text-blue-500" />
          </motion.div>

          <motion.div
            variants={floatAnimation}
            animate="animate"
            style={{ animationDelay: "2s" }}
            className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-lg transform -rotate-12 z-20"
          >
            <SiMongodb className="text-4xl text-green-600" />
          </motion.div>

          <motion.div
            variants={floatAnimation}
            animate="animate"
            style={{ animationDelay: "3s" }}
            className="absolute bottom-8 -right-6 w-16 h-16 bg-[#2a2a2a] rounded-xl flex items-center justify-center shadow-lg border border-gray-700 z-20"
          >
             <SiNextdotjs className="text-white text-4xl" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
