
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111] py-8 border-t border-gray-800 text-center">
      <div className="flex justify-center space-x-6 mb-4">
        <a href="https://github.com/galibhub" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <FaGithub size={20} />
        </a>
        <a href="https://linkedin.com/in/ibrahim-ahmed-galib" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">
            <FaLinkedin size={20} />
        </a>
        <a href="mailto:ibrahimgalib00@gmail.com" className="text-gray-400 hover:text-red-500 transition-colors">
            <FaEnvelope size={20} />
        </a>
      </div>
      <p className="text-gray-500 text-sm">
        © {currentYear} Ibrahim Ahmed Galib. Built with Next.js & Tailwind CSS.
      </p>
    </footer>
  );
}
