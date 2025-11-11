"use client";
import { ModeToggle } from "@/components/mode-toggle";
import { LayoutGroup, motion } from "framer-motion"
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu, X, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useMemo } from "react";
import type { LenisInstance } from "@/types/lenis";

export function SiteHeader() {
  const navItems = [
    {id: "#about-us", name: "Faisons Connaissance"},
    {id: "#expertise", name:"Notre Expertise"},
    {id: "#portfolio", name: "Nos réalisations"},
    {id: "#partnership", name: "Notre partenaire"},
    {id: "#client", name: "Ils nous font confiance"},
    {id: "#contact", name: "Contactez-nous"}
  ];

  const observerItems = useMemo(() => [
    {id: "#hero", name: "EPF PRojets"},
    {id: "#about-us", name: "Faisons Connaissance"},
    {id: "#expertise", name:"Notre Expertise"},
    {id: "#portfolio", name: "Nos réalisations"},
    {id: "#partnership", name: "Notre partenaire"},
    {id: "#client", name: "Ils nous font confiance"},
    {id: "#contact", name: "Contactez-nous"}
  ], []);
  
  const [active, setActive] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  const scrollToSection = (targetId: string) => {
    const target = document.querySelector(targetId);
    if (!target) return;

    setIsScrolling(true);
    setActive(targetId);
    
    const lenis = (window as Window & { __lenis?: LenisInstance }).__lenis;
    setIsOpen(false);
    setTimeout(() => {
      if (lenis?.scrollTo) {
        // Lenis est actif (desktop)
        console.log('Using Lenis to scroll');
        lenis.scrollTo(target as HTMLElement);
      } else {
        console.log('Using native scroll');
        const scrollContainer = document.querySelector('.lenis') as HTMLElement;
        if (scrollContainer) {
          const currentScroll = scrollContainer.scrollTop;
          const targetRect = target.getBoundingClientRect();
          const containerRect = scrollContainer.getBoundingClientRect();
          const targetPosition = currentScroll + targetRect.top - containerRect.top - 80;
          
          console.log('Current scroll:', currentScroll);
          console.log('Target position:', targetPosition);
          
          scrollContainer.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        } else {
          console.log('Using scrollIntoView');
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
      
      setTimeout(() => {
        setIsScrolling(false);
      }, 1500);
    }, 250);
  };

  useEffect(() => {
    const sections = observerItems.map((item) => document.querySelector(item.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {

        if (isScrolling) return;
        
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
        rootMargin: "-80px 0px -20% 0px",

      }
    );

    sections.forEach((sec) => sec && observer.observe(sec));

    return () => {
      sections.forEach((sec) => sec && observer.unobserve(sec));
    };
  }, [observerItems, isScrolling]);

  return (
    <header className="sticky top-3 md:fixed md:top-0 inset-x-0 z-50">
      <div className="mx-auto md:max-w-10/12 max-h-17 px-4 py-3 flex items-center justify-between my-3 backdrop-blur-md supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-stone-500/30 rounded-2xl border border-slate-200/60 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-none">
        <div className="flex flex-row justify-center items-center gap-3.5">
          <Image src={"/EPF_Projets_Logo.svg"} alt="EPF Projets" width={50} height={50} className="object-cover transition-transform duration-700 group-hover:scale-110" />
          <Link href="/" className="font-semibold tracking-tight">EPF Projets</Link>
        </div>
        <LayoutGroup>
          <nav className="relative hidden lg:flex gap-6 text-sm">
            {navItems.map((item) => (
              <motion.button layout key={item.id} data-id={item.id} className={`relative px-4 py-2 opacity-80 hover:opacity-100 transition-opacity cursor-pointer ${active === item.id ? "scale-110" : ""}`} onClick={() => scrollToSection(item.id)}>
                
              {active === item.id && (
                <motion.span layoutId="activeLink" className="absolute inset-0 rounded-xl bg-white/5 dark:bg-white/10 border border-[#15ACCD]/40 dark:border-[#15ACCD]/50" animate={{textShadow: active ? "0 0 15px rgba(255,255,255,0.5)" : "0 0 0px rgba(0,0,0,0)"}} transition={{ type: "spring", stiffness: 220, damping: 26, mass: 0.9}}/>
              )}
        
              <span className="relative z-10">{item.name}</span>
              </motion.button>
            ))}
          </nav>
        </LayoutGroup>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <Button asChild className="hidden lg:inline-flex">
            <a href="#contact" onClick={(e) => {e.preventDefault(); scrollToSection('#contact')}}>
              Obtenir un devis
            </a>
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen} modal={false}>
            <SheetTrigger asChild>
              <Button size="icon" variant="ghost" className="lg:hidden relative overflow-hidden group">
                <motion.div
                  animate={{ rotate: isOpen ? 90 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </motion.div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#15ACCD]/20 to-purple-500/20 rounded-md"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Button>
            </SheetTrigger>
            <SheetContent 
              side="right" 
              className="bg-background/40 backdrop-blur-lg border-l border-white/10 w-[85vw] sm:w-[400px] p-0 overflow-hidden"
            >
              <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
              {/* Gradient overlay animé */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#15ACCD]/5 via-purple-500/5 to-pink-500/5 z-0 "
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%"],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                style={{
                  backgroundSize: "200% 200%",
                }}
              />
              
              {/* Effet de particules flottantes */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-[#15ACCD]/30 rounded-full"
                    initial={{
                      x: Math.random() * 400,
                      y: -20,
                      opacity: 0,
                    }}
                    animate={{
                      y: 800,
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                      ease: "linear",
                    }}
                  />
                ))}
              </div>

              {/* Contenu du menu */}
              <div className="relative z-[2] flex flex-col h-full">
                {/* Header avec logo */}
                <motion.div 
                  className="p-6 border-b border-white/10 backdrop-blur-sm"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    >
                      <Image 
                        src={"/EPF_Projets_Logo.svg"} 
                        alt="EPF Projets" 
                        width={40} 
                        height={40} 
                        className="object-cover"
                      />
                    </motion.div>
                    <div>
                      <h2 className="font-bold text-lg">EPF Projets</h2>
                      <p className="text-xs text-muted-foreground">Navigation</p>
                    </div>
                  </div>
                </motion.div>

                {/* Items de navigation */}
                <nav className="flex-1 overflow-y-auto px-4 py-6">
                  <div className="space-y-2">
                    {navItems.map((item, index) => {
                      const isActive = active === item.id;
                      return (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: -50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.1 + index * 0.05,
                            duration: 0.5,
                            ease: [0.23, 1, 0.32, 1],
                          }}
                        >
                          <motion.button
                            onClick={() => scrollToSection(item.id)}
                            className={`
                              relative w-full text-left px-5 py-4 rounded-2xl
                              transition-all duration-300 group overflow-hidden
                              ${isActive 
                                ? 'bg-gradient-to-r from-[#15ACCD]/20 to-purple-500/20 shadow-lg shadow-[#15ACCD]/10' 
                                : 'hover:bg-white/5'
                              }
                            `}
                            whileHover={{ x: 8, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            {/* Effet de brillance au survol */}
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                              initial={{ x: "-100%" }}
                              whileHover={{ x: "100%" }}
                              transition={{ duration: 0.6, ease: "easeInOut" }}
                            />
                            
                            {/* Bordure animée pour l'item actif */}
                            {isActive && (
                              <motion.div
                                className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/4 bg-gradient-to-b from-[#15ACCD] to-purple-500 rounded-full"
                                layoutId="activeMobileBorder"
                                transition={{ 
                                  type: "spring", 
                                  stiffness: 300, 
                                  damping: 30 
                                }}
                              />
                            )}

                            <div className="relative flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <motion.div
                                  className={`w-2 h-2 rounded-full ${
                                    isActive 
                                      ? 'bg-[#15ACCD]' 
                                      : 'bg-muted-foreground/30'
                                  }`}
                                  animate={{
                                    scale: isActive ? [1, 1.3, 1] : 1,
                                    opacity: isActive ? [1, 0.6, 1] : 0.5,
                                  }}
                                  transition={{
                                    duration: 2,
                                    repeat: isActive ? Infinity : 0,
                                  }}
                                />
                                <span className={`
                                  font-medium transition-colors relative
                                  ${isActive 
                                    ? 'text-foreground' 
                                    : 'text-muted-foreground group-hover:text-foreground'
                                  }
                                `}>
                                  {item.name}
                                </span>
                              </div>
                              <motion.div
                                animate={{
                                  x: isActive ? [0, 5, 0] : 0,
                                }}
                                transition={{
                                  duration: 1.5,
                                  repeat: isActive ? Infinity : 0,
                                }}
                              >
                                <ChevronRight 
                                  className={`h-4 w-4 transition-all ${
                                    isActive 
                                      ? 'text-[#15ACCD]' 
                                      : 'text-muted-foreground/50 group-hover:text-muted-foreground'
                                  }`}
                                />
                              </motion.div>
                            </div>
                          </motion.button>
                        </motion.div>
                      );
                    })}
                  </div>
                </nav>

                {/* Footer avec CTA */}
                <motion.div 
                  className="p-6 border-t border-white/10 backdrop-blur-sm space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      className="w-full bg-gradient-to-r from-[#15ACCD] to-purple-500 hover:from-[#15ACCD]/90 hover:to-purple-500/90 text-white shadow-lg shadow-[#15ACCD]/25 relative overflow-hidden group"
                      onClick={() => scrollToSection('#contact')}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                        animate={{
                          x: ["-200%", "200%"],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 1,
                        }}
                      />
                      <span className="relative z-10 font-semibold">Obtenir un devis</span>
                    </Button>
                  </motion.div>
                  
                  <p className="text-xs text-center text-muted-foreground">
                    Transformez vos idées en réalité
                  </p>
                </motion.div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
