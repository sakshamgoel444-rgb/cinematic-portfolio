"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export function ContactTerminal() {
  return (
    <section className="relative w-full py-32 bg-[#050505] flex items-center justify-center px-4">
      <div className="w-full max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-xl overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-2xl"
        >
          {/* CLI Header */}
          <div className="flex items-center px-4 py-3 border-b border-white/10 bg-black/50">
            <div className="flex gap-2 mr-4">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-xs font-mono">
              <Terminal className="w-4 h-4" />
              <span>kritagya@system:~/contact</span>
            </div>
          </div>

          {/* CLI Body */}
          <div className="p-6 md:p-10 font-mono text-sm">
            <div className="mb-8">
              <p className="text-green-400 mb-2">{">"} Initializing connection protocol...</p>
              <p className="text-slate-300">{">"} Awaiting transmission details.</p>
              <div className="mt-4 flex flex-col md:flex-row gap-4 text-slate-500">
                <span>[PHONE]: +91 7906024935</span>
                <span>[EMAIL]: sakshamgoel444@gmail.com</span>
                <span>[INSTA]: @sakshamgoel.__</span>
              </div>
            </div>

            <form className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end gap-2">
                <span className="text-purple-400 shrink-0">{"~"} name_var =</span>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-white/20 focus:border-purple-500 focus:outline-none text-slate-200 px-2 py-1 placeholder:text-slate-700 transition-colors"
                  placeholder="'insert name here'"
                />
              </div>

              <div className="flex flex-col md:flex-row md:items-end gap-2">
                <span className="text-cyan-400 shrink-0">{"~"} email_var =</span>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-white/20 focus:border-cyan-500 focus:outline-none text-slate-200 px-2 py-1 placeholder:text-slate-700 transition-colors"
                  placeholder="'insert email here'"
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-yellow-400 shrink-0">{"~"} payload_msg =</span>
                <textarea 
                  rows={4}
                  className="w-full bg-white/[0.02] border border-white/10 rounded-lg focus:border-yellow-500 focus:outline-none text-slate-200 p-4 placeholder:text-slate-700 transition-colors resize-none"
                  placeholder="> Write your encrypted transmission here..."
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 px-8 py-3 border border-white/20 rounded text-slate-300 font-semibold tracking-wider hover:text-white transition-colors flex items-center gap-3"
              >
                EXECUTE ./send_message.sh
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
