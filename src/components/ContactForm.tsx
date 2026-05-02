import { motion } from "motion/react";
import React, { useState } from "react";
import { PORTFOLIO_DATA } from "../data";
import { useLanguage } from "../contexts/LanguageContext";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const { t, language } = useLanguage();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch("https://formsubmit.co/ajax/akinardan@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...data,
          _subject: "New contact form submission from your Portfolio",
          _template: "table"
        }),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        console.error("Form submission failed");
        setStatus("idle"); // reset on simple error
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("idle");
    }

    setTimeout(() => {
      setStatus((current) => (current === "success" ? "idle" : current));
    }, 5000);
  };

  return (
    <section id="contact" data-section className="relative min-h-[80svh] flex flex-col justify-center py-24 px-6 md:px-12 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        
        {/* Contact Info */}
        <div className="flex flex-col justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-serif tracking-tighter mb-6">
              {t("contact.title1")}<span className="italic">{t("contact.title2")}</span>
            </h2>
            <p className="text-gray-600 font-sans text-sm leading-relaxed max-w-sm mb-12">
              {t("contact.description")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6 font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gray-500"
          >
            <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="hover:text-black transition-colors w-fit">
              {PORTFOLIO_DATA.personal.email}
            </a>
            <span>{PORTFOLIO_DATA.personal.location[language]}</span>
          </motion.div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <div className="group relative">
              <input 
                type="text" 
                id="name"
                name="name"
                required
                placeholder=" "
                className="w-full bg-transparent border-b border-black/20 pb-4 pt-4 text-[#1A1A1A] font-sans focus:outline-none focus:border-black transition-colors peer"
              />
              <label 
                htmlFor="name" 
                className="absolute left-0 top-4 text-gray-400 font-sans uppercase tracking-[0.2em] font-semibold text-[10px] transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-gray-600 peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-gray-600"
              >
                {t("contact.name")}
              </label>
            </div>

            <div className="group relative">
              <input 
                type="email" 
                id="email"
                name="email"
                required
                placeholder=" "
                className="w-full bg-transparent border-b border-black/20 pb-4 pt-4 text-[#1A1A1A] font-sans focus:outline-none focus:border-black transition-colors peer"
              />
              <label 
                htmlFor="email" 
                className="absolute left-0 top-4 text-gray-400 font-sans uppercase tracking-[0.2em] font-semibold text-[10px] transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-gray-600 peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-gray-600"
              >
                {t("contact.email")}
              </label>
            </div>

            <div className="group relative">
              <textarea 
                id="message"
                name="message"
                required
                rows={4}
                placeholder=" "
                className="w-full bg-transparent border-b border-black/20 pb-4 pt-4 text-[#1A1A1A] font-sans focus:outline-none focus:border-black transition-colors peer resize-none"
              ></textarea>
              <label 
                htmlFor="message" 
                className="absolute left-0 top-4 text-gray-400 font-sans uppercase tracking-[0.2em] font-semibold text-[10px] transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-gray-600 peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-gray-600"
              >
                {t("contact.message")}
              </label>
            </div>

            <button
              type="submit"
              disabled={status !== "idle"}
              className="mt-8 flex items-center justify-center py-4 bg-[#1A1A1A] text-white rounded-full hover:bg-black transition-colors duration-300 font-sans uppercase tracking-[0.2em] font-semibold text-[10px] sm:text-xs disabled:opacity-50 disabled:pointer-events-none"
            >
              {status === "idle" && t("contact.send")}
              {status === "submitting" && t("contact.sending")}
              {status === "success" && t("contact.success")}
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
