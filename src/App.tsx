/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NavBar } from "./components/NavBar";
import { Hero } from "./components/Hero";
import { ScrollytellingSidebar } from "./components/ScrollytellingSidebar";
import { useEffect, Suspense, lazy } from "react";

import { LanguageProvider } from "./contexts/LanguageContext";

const WorkGallery = lazy(() => import("./components/WorkGallery").then(m => ({ default: m.WorkGallery })));
const AboutSection = lazy(() => import("./components/AboutSection").then(m => ({ default: m.AboutSection })));
const ContactForm = lazy(() => import("./components/ContactForm").then(m => ({ default: m.ContactForm })));
const Footer = lazy(() => import("./components/Footer").then(m => ({ default: m.Footer })));

export default function App() {
  // Smooth scroll behavior for hash links
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <LanguageProvider>
      <div className="relative w-full min-h-screen bg-[#FFFFFF]">
        <ScrollytellingSidebar />
        <div className="md:ml-20 lg:ml-24">
          <div className="atmosphere-bg" />
          <NavBar />
          <main>
            <Hero />
            <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-[#FFFFFF]">...</div>}>
              <WorkGallery />
              <AboutSection />
              <ContactForm />
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </div>
      </div>
    </LanguageProvider>
  );
}
