
"use client";

import { skills } from "@/data";
import { motion } from "framer-motion";
import { useState } from "react";
import {
    SiCss3,
    SiExpress,
    SiFirebase,
    SiGit,
    SiHtml5,
    SiJavascript,
    SiMongodb,
    SiNextdotjs,
    SiNodedotjs,
    SiPostman,
    SiReact,
    SiRedux, SiTailwindcss
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

const iconMap: { [key: string]: any } = {
  SiReact, SiNextdotjs, SiRedux, SiTailwindcss, SiJavascript, SiHtml5, SiCss3,
  SiNodedotjs, SiExpress, SiMongodb, SiFirebase,
  SiGit, SiPostman, 
  VscCode
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState<"frontend" | "backend" | "tools">("frontend");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-16 bg-[#1a1a1a] text-center relative overflow-hidden">
      <div className="max-w-3xl mx-auto mb-12">
        <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl lg:text-5xl font-bold mb-6 text-white"
        >
            Technical Stack
        </motion.h2>
        <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg"
        >
            I combine a strong Computer Science foundation with modern MERN stack expertise. 
            Constantly learning technologies like Next.js and exploring AI/ML.
        </motion.p>
      </div>

      <div className="flex justify-center mb-16">
        <div className="bg-[#2a2a2a] p-1.5 rounded-full inline-flex space-x-2 border border-gray-700">
          {(["frontend", "backend", "tools"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 sm:px-8 py-3 rounded-full font-semibold transition-all capitalize ${
                activeTab === tab
                  ? "bg-[#3a3a3a] text-white shadow-sm ring-1 ring-primary"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab === "tools" ? "Tools" : tab}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={activeTab}
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {skills[activeTab].map((skill: any) => {
          const Icon = iconMap[skill.icon] || SiReact;
          return (
            <motion.div
              key={skill.name}
              variants={item}
              className="bg-[#2a2a2a] p-6 rounded-3xl hover:bg-[#323232] transition-all group border border-gray-800 hover:border-primary flex flex-col items-center"
            >
              <div className="w-16 h-16 mb-4 bg-[#3a3a3a] rounded-full flex items-center justify-center group-hover:bg-primary transition-all">
                <Icon className="text-3xl text-gray-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">{skill.name}</h3>
              {skill.level && (
                  <div className="w-full bg-gray-700 rounded-full h-2.5 mb-2">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="bg-primary h-2.5 rounded-full"
                    ></motion.div>
                  </div>
              )}
               {skill.level && <span className="text-primary font-semibold">{skill.level}%</span>}
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
