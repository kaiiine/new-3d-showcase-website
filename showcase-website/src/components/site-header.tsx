"use client";
import { ModeToggle } from "@/components/mode-toggle";
import { LayoutGroup, motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export function SiteHeader() {
  const navItems = [
    {id: "#about-us", name: "Faisons Connaissance"},
    {id: "#expertise", name:"Notre Expertise"},
    {id: "#portfolio", name: "Nos réalisations"},
    {id: "#contact", name: "Contactez-nous"}
  ];

  const observerItems = [
    {id: "#hero", name: "EPF PRojets"},
    {id: "#about-us", name: "Faisons Connaissance"},
    {id: "#expertise", name:"Notre Expertise"},
    {id: "#portfolio", name: "Nos réalisations"},
    {id: "#contact", name: "Contactez-nous"}
  ];
  const [active, setActive] = useState("");

  const scrollToSection = (targetId: string) => {
    const target = document.querySelector(targetId);
    if (!target) return;

    const lenis = (window as any).lenis;
    setActive(targetId);
    if (lenis?.scrollTo) {
      lenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const sections = observerItems.map((item) => document.querySelector(item.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if(visible){
          console.log(visible.target.id)
        }
        if(visible && visible.target.id === "hero"){
          setActive("")
        }
        if (visible) {
          setActive(`#${visible.target.id}`);
        }
      },
      {
        root: null,
        threshold: 0.6,
        // décaler si tu as un header haut (~80px) :
        rootMargin: "-80px 0px -20% 0px",

      }
    );

    sections.forEach((sec) => sec && observer.observe(sec));

    return () => {
      sections.forEach((sec) => sec && observer.unobserve(sec));
    };
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between my-3 backdrop-blur supports-[backdrop-filter]:bg-stone-200/30 dark:supports-[backdrop-filter]:bg-stone-500/30 rounded-2xl">
        <div className="flex flex-row justify-center items-center gap-3.5">
          <Image src={"/EPF_Projets_Logo.svg"} alt="EPF Projets" width={50} height={50} className="object-cover transition-transform duration-700 group-hover:scale-110" />
          <Link href="#" className="font-semibold tracking-tight" onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}>EPF Projets</Link>
        </div>
        <LayoutGroup>
          <nav className="relative hidden md:flex gap-6 text-sm">
            {navItems.map((item) => (
              <motion.button layout key={item.id} data-id={item.id} className={`relative px-4 py-2 opacity-80 hover:opacity-100 transition-opacity cursor-pointer ${active === item.id ? "text-white scale-110" : "text-gray-300 hover:text-white"}`} onClick={() => scrollToSection(item.id)}>
                
              {active === item.id && (
                <motion.span layoutId="activeLink" className="absolute inset-0 rounded-xl backdrop-blur-lg bg-white/10 dark:bg-white/5 border border-white/20 shadow-[inset_0_0_20px_rgba(255,255,255,0.25)]" animate={{textShadow: active ? "0 0 15px rgba(255,255,255,0.5)" : "0 0 0px rgba(0,0,0,0)"}} transition={{ type: "spring", stiffness: 220, damping: 26, mass: 0.9}}/>
              )}
        
              <span className="relative z-10">{item.name}</span>
              </motion.button>
            ))}
          </nav>
        </LayoutGroup>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <Button asChild className="hidden md:inline-flex">
            <a href="#contact" onClick={(e) => {e.preventDefault(); scrollToSection('#contact')}}>
              Obtenir un devis
            </a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="ghost" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/70 backdrop-blur">
              <div className="mt-8 flex flex-col gap-4">
                <a href="#services" onClick={(e) => {e.preventDefault(); scrollToSection('#services')}} className="cursor-pointer">
                  Faisons Connaissance
                </a>
                <a href="#works" onClick={(e) => {e.preventDefault(); scrollToSection('#works')}} className="cursor-pointer">
                  Références
                </a>
                <a href="#contact" onClick={(e) => {e.preventDefault(); scrollToSection('#contact')}} className="cursor-pointer">
                  Contact
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
