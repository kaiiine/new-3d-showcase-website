"use client";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/hooks/useLenis";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { Preloader } from "@/components/Preloader";
import { ScrollProgressBar } from "@/components/scroll-ptrogress-bar";
import { LenisInstance } from "@/types/lenis";
import Main from "@/components/sections/main-section";
import AboutSection from "@/components/sections/about-section";
import ProcessSection from "@/components/sections/expertise-section";
import PortfolioSection from "@/components/sections/portfolio-section";
import PartnershipSection from "@/components/sections/partnership-section";
import ContactSection from "@/components/sections/contact-section";
import TestimonialsWithClientsSection from "@/components/sections/client-section";


export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px) or (pointer: coarse)").matches)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useLenis(scrollContainerRef, {
    duration: isMobile ? 0.8 : 1.2,       
    wheelThreshold: 100,  
    idleDelay: 150,
    disableOnMobile: true, 
  });
  
  useEffect(() => {
    if (sessionStorage.getItem("scrollTo") !== "portfolio") return;
    sessionStorage.removeItem("scrollTo");

    const go = () => {
      const el = document.getElementById("portfolio");
      const lenis = (window as Window & { __lenis?: LenisInstance }).__lenis; 

      if (lenis && el) {
        lenis.scrollTo(el, { duration: 1.1, offset: 0 });
      } else if (el && scrollContainerRef.current) { // Fallback if lenis doesn't exist
        const container = scrollContainerRef.current;
        const containerTop = container.getBoundingClientRect().top;
        const elTop = el.getBoundingClientRect().top;
        const targetTop = container.scrollTop + (elTop - containerTop);
        container.scrollTo({ top: targetTop, behavior: "smooth" });
      }
    };
    requestAnimationFrame(() => requestAnimationFrame(go));
  }, []);



  return (
    <main className="relative h-screen md:overflow-hidden">
      <Preloader/>
  
      <ScrollProgressBar containerRef={scrollContainerRef} />
      <SiteHeader /> 
      <div 
        ref={scrollContainerRef} 
        className={`relative h-screen md:overflow-hidden ${!isMobile ? 'lenis lenis-smooth' : ''}`}
        style={isMobile ? { overflow: 'auto' } : undefined}
      >
        <div id="lenis-content">
          <Main isMobile={isMobile} />
          <AboutSection/>
          <ProcessSection />
          <PortfolioSection/>
          <PartnershipSection/>
          <TestimonialsWithClientsSection />
          <ContactSection/>
          
          <Footer/>
        </div>
      </div>
    </main>
  );
}
