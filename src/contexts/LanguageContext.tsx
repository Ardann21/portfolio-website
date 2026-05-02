import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'tr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.work": "Work",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.share": "Share",
    "nav.copied": "Link copied to clipboard!",
    "hero.role": "Web Developer",
    "hero.title1": "Immersive digital",
    "hero.title2": "experiences.",
    "hero.step1.title1": "Creative",
    "hero.step1.title2": "Development",
    "hero.step1.desc": "Crafting visually stunning websites",
    "hero.step2.title1": "Smooth",
    "hero.step2.title2": "Animations",
    "hero.step2.desc": "Interaction and fluid motion",
    "hero.scroll": "Scroll",
    "work.selected": "Selected Works",
    "work.livePreview": "Live Preview",
    "work.viewLive": "View Live",
    "about.title": "Philosophy",
    "about.quote": "As a Computer Engineer, I blend robust system architecture with modern web technologies. I build digital experiences that are not only visually engaging, but fundamentally sound and highly performant.",
    "contact.title1": "Let's ",
    "contact.title2": "talk.",
    "contact.description": "Interested in working together or just want to say hi? I'd love to hear from you.",
    "contact.name": "Your Name",
    "contact.email": "Email Address",
    "contact.message": "Message",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.success": "Sent Successfully",
    "sidebar.scroll": "Scroll Progress",
    "footer.rights": "All rights reserved.",
  },
  tr: {
    "nav.work": "İşler",
    "nav.about": "Hakkında",
    "nav.contact": "İletişim",
    "nav.share": "Paylaş",
    "nav.copied": "Bağlantı kopyalandı!",
    "hero.role": "Web Geliştirici",
    "hero.title1": "Sürükleyici dijital",
    "hero.title2": "deneyimler.",
    "hero.step1.title1": "Yenilikçi",
    "hero.step1.title2": "Geliştirme",
    "hero.step1.desc": "Görsel olarak çarpıcı web siteleri tasarlama",
    "hero.step2.title1": "Akıcı",
    "hero.step2.title2": "Animasyonlar",
    "hero.step2.desc": "Etkileşim ve pürüzsüz hareket",
    "hero.scroll": "Kaydır",
    "work.selected": "Seçili İşler",
    "work.livePreview": "Projeyi İncele",
    "work.viewLive": "Canlı Gör",
    "about.title": "Felsefe",
    "about.quote": "Bir Bilgisayar Mühendisi olarak, sağlam sistem mimarisini modern web teknolojileriyle harmanlıyorum. Sadece görsel olarak ilgi çekici değil, aynı zamanda temelden sağlam ve yüksek performanslı dijital deneyimler geliştiriyorum.",
    "contact.title1": "Hadi ",
    "contact.title2": "konuşalım.",
    "contact.description": "Birlikte çalışmak ister misiniz veya sadece merhaba demek mi istiyorsunuz? Sizinle iletişim kurmaktan memnuniyet duyarım.",
    "contact.name": "İsminiz",
    "contact.email": "E-posta Adresi",
    "contact.message": "Mesaj",
    "contact.send": "Mesaj Gönder",
    "contact.sending": "Gönderiliyor...",
    "contact.success": "Başarıyla Gönderildi",
    "sidebar.scroll": "Kaydırma İlerlemesi",
    "footer.rights": "Tüm hakları saklıdır.",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
