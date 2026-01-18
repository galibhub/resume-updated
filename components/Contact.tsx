
"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here (e.g., Formspree or EmailJS)
    alert("Thank you for your message! (Demo functionality)");
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-16 bg-[#1a1a1a] relative border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="space-y-8"
          >
            <div>
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Get in Touch</span>
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 mt-2 text-white">Let's Work Together</h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Have a project in mind or want to discuss modern web technologies? I'm currently open to new opportunities and collaborations.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#2a2a2a] rounded-full flex items-center justify-center text-primary border border-gray-700">
                  <FaEnvelope className="text-xl" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Email</h4>
                  <a href="mailto:ibrahimgalib00@gmail.com" className="text-gray-400 hover:text-primary transition-colors">
                    ibrahimgalib00@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#2a2a2a] rounded-full flex items-center justify-center text-primary border border-gray-700">
                  <FaMapMarkerAlt className="text-xl" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Location</h4>
                  <p className="text-gray-400">Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="text-white font-bold mb-4">Follow Me</h4>
              <div className="flex gap-4">
                <a href="https://github.com/galibhub" target="_blank" className="w-10 h-10 rounded-full bg-[#2a2a2a] flex items-center justify-center text-white hover:bg-primary transition-all border border-gray-700">
                  <FaGithub />
                </a>
                <a href="https://linkedin.com/in/ibrahim-ahmed-galib" target="_blank" className="w-10 h-10 rounded-full bg-[#2a2a2a] flex items-center justify-center text-white hover:bg-[#0077b5] transition-all border border-gray-700">
                  <FaLinkedin />
                </a>
                <a href="mailto:ibrahimgalib00@gmail.com" className="w-10 h-10 rounded-full bg-[#2a2a2a] flex items-center justify-center text-white hover:bg-red-500 transition-all border border-gray-700">
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="bg-[#2a2a2a] p-8 rounded-3xl border border-gray-700 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-300">Your Name</label>
                  <input type="text" id="name" placeholder="John Doe" required className="w-full px-4 py-3 bg-[#1a1a1a] border border-gray-700 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white transition-all" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-300">Your Email</label>
                  <input type="email" id="email" placeholder="john@example.com" required className="w-full px-4 py-3 bg-[#1a1a1a] border border-gray-700 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white transition-all" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
                <input type="text" id="subject" placeholder="Project Inquiry" required className="w-full px-4 py-3 bg-[#1a1a1a] border border-gray-700 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white transition-all" />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                <textarea id="message" rows={4} placeholder="Tell me about your project..." required className="w-full px-4 py-3 bg-[#1a1a1a] border border-gray-700 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white transition-all resize-none"></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-primary hover:bg-[#21867a] text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-primary/25 flex items-center justify-center gap-2">
                Send Message <FaPaperPlane />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
