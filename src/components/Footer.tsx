export function Footer() {
  return (
    <footer className="w-full py-12 bg-[#050505] border-t border-white/[0.02] flex items-center justify-center relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute bottom-[-50px] left-1/2 -translate-x-1/2 w-48 h-24 bg-purple-900/30 blur-[50px] rounded-full pointer-events-none" />
      
      <p className="text-[#888888] text-xs md:text-sm tracking-[0.2em] font-light z-10">
        design by kritagya
      </p>
    </footer>
  );
}
