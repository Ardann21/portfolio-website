import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  
  const { t } = useLanguage();

  // Create a smoother spring for the scrub to avoid jitter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 90,
    restDelta: 0.001
  });

  const frameCount = 192;
  const currentFrame = useTransform(smoothProgress, [0, 0.85], [1, frameCount]);

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    
    // Safety check for bounds
    const safeIndex = Math.max(1, Math.min(frameCount, Math.floor(index)));
    const img = imagesRef.current[safeIndex - 1];
    
    if (!img || !img.complete) return;

    // Use object-cover sizing
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio  = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, 0, 0, img.width, img.height,
                          centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);  
  };

  useEffect(() => {
    // Preload images optimally
    const loadedImages: HTMLImageElement[] = [];
    
    const loadImage = (i: number) => {
        const img = new Image();
        img.src = `/portfolio2/${String(i).padStart(4, '0')}.jpg`;
        img.onload = () => {
             // Re-render if this is the currently active frame
             const currentIdx = Math.floor(currentFrame.get()) || 1;
             if (i === currentIdx) {
                 renderFrame(currentIdx);
             }
        };
        loadedImages[i - 1] = img;
    };

    // Load first 20 frames immediately for quick visual feedback
    const initialFramesToLoad = Math.min(20, frameCount);
    for (let i = 1; i <= initialFramesToLoad; i++) {
        loadImage(i);
    }
    
    // Defer loading the remaining frames to avoid blocking initial network requests
    // and main thread during page load
    const loadRemaining = setTimeout(() => {
        for (let i = initialFramesToLoad + 1; i <= frameCount; i++) {
            loadImage(i);
        }
    }, 1000);

    imagesRef.current = loadedImages;

    const handleResize = () => {
       if (canvasRef.current) {
           // use devicePixelRatio for sharper rendering
           const dpr = window.devicePixelRatio || 1;
           canvasRef.current.width = window.innerWidth * dpr;
           canvasRef.current.height = window.innerHeight * dpr;
           
           const ctx = canvasRef.current.getContext('2d');
           if (ctx) ctx.scale(dpr, dpr);
           // Restore apparent scale with css
           canvasRef.current.style.width = `${window.innerWidth}px`;
           canvasRef.current.style.height = `${window.innerHeight}px`;

           renderFrame(currentFrame.get() || 1);
       }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(loadRemaining);
    };
  }, []);

  useMotionValueEvent(currentFrame, "change", (latest) => {
    renderFrame(latest);
  });

  // Text 1 (Starts visible, then fades out smoothly)
  const text1Opacity = useTransform(smoothProgress, [0.0, 0.15, 0.35], [1, 1, 0]);
  const text1Y = useTransform(smoothProgress, [0.0, 0.15, 0.35], [0, 0, -40]);
  const text1Display = useTransform(smoothProgress, (p) => p > 0.36 ? "none" : "block");

  // Text 2 (Fades in smoothly, then stays until end)
  const text2Opacity = useTransform(smoothProgress, [0.35, 0.55, 0.85], [0, 1, 1]);
  const text2Y = useTransform(smoothProgress, [0.35, 0.55, 0.85], [40, 0, -10]);
  const text2Display = useTransform(smoothProgress, (p) => p < 0.34 ? "none" : "block");

  // Overall Hero opacity transition at the end
  const heroOpacity = useTransform(scrollYProgress, [0.95, 1.0], [1, 0]);
  
  // Color transition for the background matching the website theme
  const heroBgColor = useTransform(scrollYProgress, [0, 0.8, 1.0], ["#F5F5F3", "#F5F5F3", "#FFFFFF"]);

  return (
    <section 
      ref={containerRef} 
      id="hero" 
      data-section
      className="relative w-full"
      style={{ height: "300vh" }}
    >
      <motion.div style={{ backgroundColor: heroBgColor }} className="sticky top-0 left-0 w-full h-[100svh] overflow-hidden">
        
        {/* Canvas sequence layer */}
        <motion.div style={{ opacity: heroOpacity }} className="absolute inset-0 w-full h-full z-0 flex items-center justify-center">
          <canvas ref={canvasRef} className="w-full h-full object-cover block mx-auto mix-blend-multiply opacity-90" />
          
          {/* Central glow to ensure text is highly readable */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.4)_30%,transparent_70%)] pointer-events-none" />
          
          {/* Subtle gradient overlay to lighten corners */}
          <div className="absolute inset-0 bg-white/20 pointer-events-none" />
          
          {/* Fade out mask at the top to blend with nav/header */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent pointer-events-none" />

          {/* Fade out mask at the bottom to blend with next section */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        </motion.div>

        {/* Text Layers Container */}
        <div className="absolute inset-0 z-10 pointer-events-none grid place-items-center content-center px-6 md:px-16 lg:px-24">
          
          {/* Step 1 */}
          <motion.div style={{ opacity: text1Opacity, y: text1Y, display: text1Display }} className="col-start-1 row-start-1 w-full max-w-3xl px-6 text-center">
            <h1 className="font-serif font-bold md:font-normal text-[12vw] md:text-[8vw] leading-[0.85] tracking-tighter mb-4 text-[#1A1A1A] drop-shadow-[0_0_30px_rgba(255,255,255,1)]">
              {t("hero.step1.title1")} <br />
              <span className="italic">{t("hero.step1.title2")}</span>
            </h1>
            <p className="font-sans text-xs md:text-sm text-[#1A1A1A] uppercase tracking-[0.2em] font-semibold drop-shadow-[0_0_15px_rgba(255,255,255,1)]">
              {t("hero.step1.desc")}
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div style={{ opacity: text2Opacity, y: text2Y, display: text2Display }} className="col-start-1 row-start-1 w-full max-w-3xl px-6 text-center">
            <h2 className="font-serif font-bold md:font-normal text-[12vw] md:text-[8vw] leading-[0.85] tracking-tighter mb-4 text-[#1A1A1A] drop-shadow-[0_0_30px_rgba(255,255,255,1)]">
              {t("hero.step2.title1")} <br />
              <span className="italic">{t("hero.step2.title2")}</span>
            </h2>
            <p className="font-sans text-xs md:text-sm text-[#1A1A1A] uppercase tracking-[0.2em] font-semibold drop-shadow-[0_0_15px_rgba(255,255,255,1)]">
              {t("hero.step2.desc")}
            </p>
          </motion.div>

        </div>

        {/* Scroll indicator fades out slightly earlier than title */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
          className="absolute bottom-12 left-6 md:left-12 hidden sm:flex items-center gap-4 z-20 pointer-events-none"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1A1A1A]/40">{t("hero.scroll")}</span>
          <div className="w-12 h-[1px] bg-black/10 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full h-full bg-black/40"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
