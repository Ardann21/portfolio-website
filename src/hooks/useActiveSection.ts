import { useState, useEffect } from "react";

export function useActiveSection() {
  const [sectionsCount, setSectionsCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateSections = () => {
      const elements = Array.from(document.querySelectorAll("[data-section]")) as HTMLElement[];
      setSectionsCount(elements.length);
      
      if (elements.length === 0) return;

      let currentIdx = 0;
      // We check which section is closest to the top of the viewport
      const threshold = window.innerHeight / 2;

      for (let i = 0; i < elements.length; i++) {
        const el = elements[i];
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          currentIdx = i;
        }
      }
      setActiveIndex(currentIdx);
    };

    window.addEventListener("scroll", updateSections);
    window.addEventListener("resize", updateSections);
    
    // Initial check
    updateSections();
    
    // Use an interval to catch dynamically rendered items when they appear
    const interval = setInterval(updateSections, 500);

    return () => {
      window.removeEventListener("scroll", updateSections);
      window.removeEventListener("resize", updateSections);
      clearInterval(interval);
    };
  }, []);

  return { sectionsCount, activeIndex };
}
