"use client";
import { useEffect, useRef } from "react";
import { useLenisSnap } from "@/hooks/useLenisSnap";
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
import ContactSection from "@/components/sections/contact-section";
import PremiumMainSection from "@/components/premium-main-section";
import HeroScrollReveal from "@/components/hero-scroll";

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  useLenisSnap(scrollContainerRef, {
    duration: 1.1,       
    wheelThreshold: 80,  
    idleDelay: 100,   
  });
 

  return (
    <main className="relative h-screen overflow-hidden">
      <Preloader/>
  
      <ScrollProgressBar containerRef={scrollContainerRef} />
      <SiteHeader /> 
      <div ref={scrollContainerRef} className="relative h-screen overflow-hidden lenis lenis-smooth">
        <div id="lenis-container">
          <Hero/>
          <AboutSection/>
          <ProcessSection />
          <PortfolioSection/>
          <ContactSection/>
          
          <Footer/>
        </div>
      </div>
    </main>
  );
}
