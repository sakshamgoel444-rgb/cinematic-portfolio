"use client";

import { motion } from "framer-motion";
import type { SkillCategory } from "@/utils/parseSkills";

export function SkillsMatrix({ skillsData }: { skillsData: SkillCategory[] }) {
  return (
    <section className="relative w-full min-h-screen py-32 bg-[#050505] overflow-hidden flex flex-col items-center justify-center">
      
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">The Matrix</h2>
          <p className="text-slate-400">Navigating the intersection of design, code, and intelligence.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-md overflow-hidden"
            >
              {/* Hover gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="relative z-10 text-2xl font-bold mb-6 flex items-center gap-4 text-purple-200">
                <span className="w-8 h-[1px] bg-purple-500/50" />
                {cat.category}
              </h3>
              
              <div className="relative z-10 flex flex-wrap gap-3">
                {cat.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-black/40 border border-white/10 text-slate-300 shadow-xl"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
