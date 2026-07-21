"use client";

import { Github, Linkedin, Mail, Twitter, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-br from-[#fef7f4] to-[#f3d0c8] py-16 mt-24">
      <div className="max-w-7xl mx-auto px-[5%]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#de6b5d]"></div>
            <span className="text-2xl font-bold text-gray-900 tracking-tighter">Portfolio</span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm font-bold text-gray-700">
            <a href="#about" className="hover:text-[#de6b5d] transition-colors">About</a>
            <a href="#skills" className="hover:text-[#de6b5d] transition-colors">Skills</a>
            <a href="#experience" className="hover:text-[#de6b5d] transition-colors">Experience</a>
            <a href="#projects" className="hover:text-[#de6b5d] transition-colors">Projects</a>
            <a href="#education" className="hover:text-[#de6b5d] transition-colors">Education</a>
            <a href="#contact" className="hover:text-[#de6b5d] transition-colors">Contact</a>
          </div>

          <div className="flex gap-3">
            <a href="https://github.com/bariraazaib" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/60 text-gray-600 hover:text-[#de6b5d] hover:bg-white border border-gray-200 transition-all duration-200 hover:-translate-y-0.5">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/barira-aurangzaib/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/60 text-gray-600 hover:text-[#de6b5d] hover:bg-white border border-gray-200 transition-all duration-200 hover:-translate-y-0.5">
              <Linkedin size={18} />
            </a>
            <a href="mailto:bariraaurangzaib@gmail.com" aria-label="Email" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/60 text-gray-600 hover:text-[#de6b5d] hover:bg-white border border-gray-200 transition-all duration-200 hover:-translate-y-0.5">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-bold">
          <p>&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-xs font-medium text-gray-500 hover:text-[#de6b5d] hover:-translate-y-0.5 transition-all"
          >
            Back to top
            <ArrowUpRight size={14} className="-rotate-45" />
          </button>
        </div>
      </div>
    </footer>
  );
}
