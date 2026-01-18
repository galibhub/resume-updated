
"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaBars, FaGithub, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Experience", href: "/#experience" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={clsx(
        "fixed w-full z-50 px-4 sm:px-6 lg:px-16 py-4 transition-all duration-300",
        scrolled
          ? "bg-[#1a1a1a]/90 backdrop-blur-md border-b border-gray-800"
          : "bg-transparent"
      )}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 lg:w-12 lg:h-12">
               {/* Replace with actual image in production */}
              <img
                src="https://github.com/galibhub.png"
                alt="Galib"
                className="w-full h-full rounded-full border-2 border-primary object-cover group-hover:scale-105 transition-transform"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#1a1a1a] rounded-full"></span>
            </div>
            <span className="text-xl font-bold tracking-wide text-white group-hover:text-primary transition-colors">
              Galib
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8 text-gray-300 font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-primary transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Resume Button & Github */}
        <div className="hidden lg:flex items-center space-x-4">
             <a
            href="https://github.com/galibhub"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors text-xl"
          >
            <FaGithub />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            className="px-6 py-2.5 border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full transition-all font-medium tracking-wider"
          >
            RESUME
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-2xl text-white focus:outline-none hover:text-primary transition"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="lg:hidden bg-[#2a2a2a] rounded-xl shadow-2xl overflow-hidden absolute w-[90%] left-[5%] top-20 border border-gray-700"
          >
            <div className="flex flex-col p-4 space-y-4 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-white font-medium py-2 hover:bg-white/5 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
               <a
                href="/resume.pdf"
                 target="_blank"
                className="px-6 py-2.5 bg-primary text-white rounded-full transition-all font-medium tracking-wider w-full inline-block mt-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                RESUME
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
