"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const basePath = process.env.NODE_ENV === "production" ? "/cinematic-portfolio" : "";

const frameCount = 120;
const currentFrame = (index: number) =>
  `${basePath}/sequence/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Preload images into memory
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll progress 0..1 to frame index 1..120
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

  const renderFrame = (index: number) => {
    if (!images[index - 1] || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    
    const img = images[index - 1];
    if (!img.complete) return;

    // Draw image scaling to fit cover
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(
      img,
      0, 0, img.width, img.height,
      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
    );
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    renderFrame(Math.round(latest));
  });

  // Handle Resize & Initial Draw
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderFrame(Math.round(frameIndex.get()));
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial setup

    // If first image loads after setup, trigger a render
    if (images[0]) {
      images[0].onload = () => renderFrame(1);
      // Fallback in case it's already cached
      if (images[0].complete) renderFrame(1);
    }

    return () => window.removeEventListener("resize", handleResize);
  }, [images]);

  return (
    <section ref={containerRef} className="relative w-full h-[300vh] bg-[#050505]">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Canvas Sequence Background */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-80"
        />

        {/* Hero Content Overlay */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 mix-blend-difference pointer-events-none">
          <motion.h1 
            style={{ 
              y: useTransform(scrollYProgress, [0, 1], [0, -300]),
              opacity: useTransform(scrollYProgress, [0, 0.5], [1, 0])
            }}
            className="text-7xl md:text-[9rem] font-extrabold tracking-tighter text-white/90 leading-none mb-4"
          >
            Kritagya Goel.
          </motion.h1>

          <motion.p 
            style={{ 
              y: useTransform(scrollYProgress, [0, 1], [0, -200]),
              opacity: useTransform(scrollYProgress, [0, 0.3], [1, 0])
            }}
            className="text-lg md:text-2xl text-slate-300 font-light max-w-xl mx-auto"
          >
            16-Year-Old Developer. Building the Future of Web & AI.
          </motion.p>
        </div>

        {/* Subtle bottom glow */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-purple-900/10 to-transparent pointer-events-none z-0" />
        
        {/* Scroll indicator - Fades out on scroll */}
        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0]) }}
          className="absolute bottom-10 z-10 flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
