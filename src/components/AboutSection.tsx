import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext";

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const { t } = useLanguage();

  // Dramatic scroll reveal text
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.1, 1, 1, 0.1]);
  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section id="about" ref={containerRef} data-section className="relative h-[120vh] flex flex-col items-center py-24 px-6 md:px-12 bg-[#E0E0D5]">
      <div className="sticky top-[30vh] max-w-5xl mx-auto text-center">
        <h2 className="text-[10px] md:text-xs font-sans uppercase tracking-[0.2em] font-semibold text-gray-500 mb-8 md:mb-12">
          {t("about.title")}
        </h2>
        <motion.p style={{ opacity, y }} className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-serif leading-[1.1] tracking-tighter text-[#1A1A1A]">
          <span className="italic">"</span>{t("about.quote")}<span className="italic">"</span>
        </motion.p>
      </div>
    </section>
  );
}
