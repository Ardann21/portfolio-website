import { motion, useScroll, useSpring } from "motion/react";
import { useActiveSection } from "../hooks/useActiveSection";
import { useLanguage } from "../contexts/LanguageContext";

export function ScrollytellingSidebar() {
  const { scrollYProgress } = useScroll();
  const { sectionsCount, activeIndex } = useActiveSection();
  const { t } = useLanguage();

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed left-0 top-0 bottom-0 w-12 md:w-20 lg:w-24 border-r border-black/5 hidden md:flex flex-col justify-center items-center z-50 bg-[#FFFFFF]/80 backdrop-blur-md transition-all duration-300">
      <span className="text-[10px] rotate-[-90deg] text-[#1A1A1A]/40 uppercase tracking-[0.2em] mb-32 font-semibold whitespace-nowrap mt-[-100px]">
        {t("sidebar.scroll")}
      </span>
      <div className="w-px h-32 bg-black/10 relative overflow-hidden rounded-full font-sans">
        <motion.div
          className="absolute top-0 left-0 w-full h-full bg-[#1A1A1A] origin-top"
          style={{ scaleY }}
        />
      </div>
      <div className="flex flex-col gap-3 mt-12">
        {Array.from({ length: Math.max(sectionsCount, 4) }).map((_, idx) => (
          <div
            key={idx}
            className={`w-1 h-1 rounded-full transition-all duration-300 ${
              idx === activeIndex
                ? "bg-[#1A1A1A] scale-150"
                : "border border-black/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
