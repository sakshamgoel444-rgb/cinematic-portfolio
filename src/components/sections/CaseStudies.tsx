"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

export function CaseStudies() {
  const targetRef = useRef<HTMLDivElement>(null);
  
  // Create horizontal scroll effect tied to vertical scrolling
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#050505]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        <div className="absolute top-20 left-10 md:left-20 z-20">
          <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white/90">Case Studies</h2>
        </div>

        <motion.div style={{ x }} className="flex gap-10 px-10 md:px-32 pt-20">
          
          {/* Project 1: Fussion Kitchen */}
          <div className="w-[85vw] md:w-[60vw] h-[60vh] md:h-[70vh] shrink-0 relative rounded-3xl overflow-hidden group">
            {/* Placeholder Background Video */}
            <div className="absolute inset-0 bg-slate-900">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              {/* Optional: Add video tag here later */}
            </div>

            <div className="absolute bottom-0 left-0 p-8 md:p-14 w-full md:w-3/4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-4xl md:text-5xl font-bold text-white">Fussion Kitchen</h3>
                <motion.div whileHover={{ rotate: 45 }} className="p-4 rounded-full bg-white/10 backdrop-blur-md cursor-pointer">
                  <ArrowUpRight className="w-6 h-6" />
                </motion.div>
              </div>
              <p className="text-slate-300 text-lg md:text-xl mb-8 leading-relaxed">
                An AI-powered recipe generator designed to eliminate food waste and decision paralysis. Features Pantry Check, live market search, and meal planning.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Firebase", "Gemini API", "Groq API", "Spoonacular"].map(tech => (
                  <span key={tech} className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 backdrop-blur-sm border border-white/10">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Project 2: BoardCheck AI */}
          <div className="w-[85vw] md:w-[60vw] h-[60vh] md:h-[70vh] shrink-0 relative rounded-3xl overflow-hidden group">
            <div className="absolute inset-0 bg-cyan-950/40">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 p-8 md:p-14 w-full md:w-3/4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-4xl md:text-5xl font-bold text-white">BoardCheck AI</h3>
                <motion.div whileHover={{ rotate: 45 }} className="p-4 rounded-full bg-white/10 backdrop-blur-md cursor-pointer">
                  <ArrowUpRight className="w-6 h-6" />
                </motion.div>
              </div>
              <p className="text-slate-300 text-lg md:text-xl mb-8 leading-relaxed">
                A next-generation educational audit app. Features exam importance prediction, automated note generation, voice viva, and gamified leveling.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Gemini 2.5 Flash", "Hybrid Sync", "30+ AI Tools"].map(tech => (
                  <span key={tech} className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 backdrop-blur-sm border border-white/10">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
