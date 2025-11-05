"use client";
import { useEffect, useRef } from "react";
import { useLenis } from "@/hooks/useLenis";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { Preloader } from "@/components/Preloader";
import { ScrollProgressBar } from "@/components/scroll-ptrogress-bar";
import MainSection from "@/components/main-section";
import Hero from "@/components/sections/hero";
import AboutSection from "@/components/sections/about-section";
import ProcessSection from "@/components/sections/process-section";
import PortfolioSection from "@/components/sections/portfolio-section";
import PartnerSection from "@/components/partner";
import PartnershipSection from "@/components/sections/partnership-section";
import ClientsSection from "@/components/sections/clients-section";
import TestimonialsSection from "@/components/sections/testimonials-section";
import ContactSection from "@/components/sections/contact-section";
import PremiumMainSection from "@/components/premium-main-section";
import HeroScrollReveal from "@/components/hero-scroll";

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  useLenis(scrollContainerRef, {
    duration: 1.2,       
    wheelThreshold: 100,  
    idleDelay: 150,   
  });
  
  useEffect(() => {
    if (sessionStorage.getItem("scrollTo") !== "portfolio") return;
    sessionStorage.removeItem("scrollTo");

    const go = () => {
      const el = document.getElementById("portfolio");
      const lenis: any = (window as any).__lenis; 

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
      <div ref={scrollContainerRef} className="relative h-screen md:overflow-hidden lenis lenis-smooth">
        <div id="lenis-content">
          <Hero/>
          <AboutSection/>
          <ProcessSection />
          <PortfolioSection/>
          <PartnershipSection/>
          <ClientsSection/>
          <TestimonialsSection/>
          <ContactSection/>
          
          <Footer/>
        </div>
      </div>
    </main>
  );
}
