import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";
import { PORTFOLIO_DATA } from "../data";
import { useLanguage } from "../contexts/LanguageContext";

interface ProjectCardProps {
  project: typeof PORTFOLIO_DATA.projects[0];
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const { t, language } = useLanguage();

  // Parallax for the images
  const imgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={ref} data-section className="md:h-[150vh] flex flex-col md:flex-row relative w-full items-start justify-between border-b border-black/5 last:border-0 py-16 md:py-0 bg-[#FFFFFF]">
      
      {/* --- MOBILE IMAGE (Normal Flow) --- */}
      <motion.div 
        className="w-full px-6 md:hidden order-1 mb-12 relative z-10 block group"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="w-full aspect-[4/3] rounded-xl overflow-hidden shadow-xl bg-[#E0E0D5] relative">
          <div className="absolute inset-0 z-20 rounded-xl border border-black/5 group-hover:border-black/20 transition-colors duration-[1.5s] pointer-events-none"></div>
          <img src={project.imageUrl} alt={project.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
        </div>
      </motion.div>

      {/* --- SCROLLING TEXT (Left Side) --- */}
      <div className="w-full md:w-5/12 md:pt-[40vh] md:pb-[40vh] px-6 md:px-12 z-20 flex flex-col justify-center order-2">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-[10px] uppercase font-sans tracking-[0.2em] font-semibold text-gray-500 mb-4 block">
            0{index + 1} / {project.category[language]} · {project.year}
          </span>
          <motion.h2 
            className="text-4xl md:text-6xl lg:text-7xl font-serif tracking-tighter mb-6 flex flex-wrap"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: {
                transition: { staggerChildren: 0.03, delayChildren: 0.1 }
              },
              hidden: {}
            }}
          >
            {project.title.split("").map((char, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.95, filter: "blur(4px)" },
                  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] } }
                }}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.h2>
          <p className="text-sm md:text-base text-gray-600 font-sans leading-relaxed mb-8 max-w-sm">
            {project.description[language]}
          </p>
          <div className="flex">
            <a 
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col relative text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-300"
            >
              <span>{t("work.livePreview")}</span>
              <div className="h-[1px] w-full bg-black/20 mt-1 transition-all duration-300 group-hover:bg-black group-hover:scale-x-110 origin-left"></div>
            </a>
          </div>
        </motion.div>
      </div>

      {/* --- DESKTOP STICKY IMAGE (Right Side) --- */}
      <div className="hidden md:flex w-7/12 h-[100svh] sticky top-0 overflow-hidden bg-[#FFFFFF] items-center justify-center p-8 lg:p-12 order-3 z-10">
        <motion.a 
          href={project.url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="relative w-full aspect-[4/3] max-w-3xl overflow-hidden rounded-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] bg-[#E0E0D5] block group"
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 z-20 rounded-xl border border-black/5 group-hover:border-black/20 group-hover:shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)] transition-all duration-[1.5s] pointer-events-none"></div>
          
          <motion.img
            style={{ y: imgY }}
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-[110%] object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
          
          {/* Elegant Floating Badge on hover */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 text-black px-6 py-4 rounded-full shadow-2xl backdrop-blur-md bg-white/80 z-30 pointer-events-none flex items-center gap-3 transition-all duration-500 ease-out">
            <span className="text-xs tracking-[0.2em] uppercase font-bold">{t("work.viewLive")}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
          </div>
        </motion.a>
      </div>
    </div>
  );
};

export function WorkGallery() {
  const { t } = useLanguage();
  return (
    <section id="work" className="relative w-full bg-[#FFFFFF] z-20 border-t border-black/5">
      <div className="w-full mx-auto">
        <div className="hidden md:block sticky top-[4rem] z-30 pt-8 px-6 md:px-12 pointer-events-none">
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 text-[#1A1A1A]">
            {t("work.selected")}
          </h3>
        </div>
        <div>
          {PORTFOLIO_DATA.projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
