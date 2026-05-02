import { PORTFOLIO_DATA } from "../data";
import { useLanguage } from "../contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="w-full bg-[#FFFFFF] border-t border-black/5 py-12 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="font-sans font-bold tracking-tighter text-xl text-[#1A1A1A]">
        {PORTFOLIO_DATA.personal.name}
      </div>

      <div className="flex items-center gap-6 md:gap-12 text-[10px] uppercase tracking-[0.2em] font-semibold text-gray-500">
        {PORTFOLIO_DATA.socials.map((platform) => (
          <a
            key={platform.name}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black hover:line-through transition-all"
          >
            {platform.name}
          </a>
        ))}
      </div>

      <div className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gray-400">
        © {new Date().getFullYear()} {t("footer.rights")}
      </div>
    </footer>
  );
}
