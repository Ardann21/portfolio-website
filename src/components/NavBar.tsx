import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "../data";
import { useLanguage } from "../contexts/LanguageContext";

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: PORTFOLIO_DATA.seo.title[language],
          text: PORTFOLIO_DATA.seo.description[language],
          url: window.location.href,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(t("nav.copied"));
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'tr' : 'en');
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 md:left-20 lg:left-24 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 transition-all duration-300 border-b ${
        scrolled ? "bg-[#FFFFFF]/90 backdrop-blur-md border-black/5 py-4" : "bg-transparent border-transparent"
      }`}
    >
      <div className="font-sans font-bold tracking-tighter text-xl text-[#1A1A1A]">
        {PORTFOLIO_DATA.personal.name}
      </div>

      <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1A1A]">
        <a href="#work" className="hover:line-through transition-all duration-200">{t("nav.work")}</a>
        <a href="#about" className="hover:line-through transition-all duration-200">{t("nav.about")}</a>
        <a href="#contact" className="hover:line-through transition-all duration-200">{t("nav.contact")}</a>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleLanguage}
          className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1A1A] hover:bg-black/5 transition-colors duration-200 w-8 h-8 rounded-full flex items-center justify-center font-sans border border-black/20"
        >
          {language.toUpperCase()}
        </button>
        <button
          onClick={handleShare}
          className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1A1A] hover:bg-black/5 transition-colors duration-200 border border-black/20 rounded-full px-4 py-2"
        >
          {t("nav.share")}
        </button>
      </div>
    </motion.nav>
  );
}
